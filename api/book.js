// Vercel serverless function: 30 minute call booking backed by Google Calendar.
//   GET  /api/book?date=YYYY-MM-DD  -> free slots for that day
//   POST /api/book                  -> creates the calendar event (with Google Meet link and an invite to the visitor)
// All secrets come from Vercel environment variables. Nothing is stored in the repo.
//
// Required: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN
// Optional: GOOGLE_CALENDAR_ID (default "primary"), BOOKING_TIMEZONE (default "Asia/Kolkata"),
//           BOOKING_HOURS (default "10:00-18:00"), BOOKING_DAYS (default "1,2,3,4,5", 0 = Sunday),
//           BOOKING_NOTICE_HOURS (default 12), BOOKING_WINDOW_DAYS (default 30)

const env = process.env;
const TZ = env.BOOKING_TIMEZONE || 'Asia/Kolkata';
const CAL = encodeURIComponent(env.GOOGLE_CALENDAR_ID || 'primary');
const [OPEN, CLOSE] = (env.BOOKING_HOURS || '10:00-18:00').split('-').map((t) => { const [h, m] = t.split(':').map(Number); return h * 60 + (m || 0); });
const DAYS = (env.BOOKING_DAYS || '1,2,3,4,5').split(',').map(Number);
const NOTICE_MS = Number(env.BOOKING_NOTICE_HOURS || 12) * 3600e3;
const WINDOW_DAYS = Number(env.BOOKING_WINDOW_DAYS || 30);
const SLOT_MIN = 30;

// ---- time zone maths (no dependencies) ----
function tzOffsetMs(utcMs, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - utcMs;
}
function localToUtcMs(dateStr, minutes, tz) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const guess = Date.UTC(y, m - 1, d, 0, minutes);
  return guess - tzOffsetMs(guess - tzOffsetMs(guess, tz), tz);
}
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

// ---- Google ----
async function accessToken() {
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: env.GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`token: ${j.error_description || j.error}`);
  return j.access_token;
}
async function google(path, token, init = {}) {
  const r = await fetch(`https://www.googleapis.com/calendar/v3${path}`, { ...init, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' } });
  const j = await r.json();
  if (!r.ok) throw new Error(`calendar: ${j.error?.message || r.status}`);
  return j;
}

async function freeSlots(dateStr, token) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  if (!DAYS.includes(dow)) return [];
  const dayStart = localToUtcMs(dateStr, 0, TZ);
  const busy = (await google('/freeBusy', token, {
    method: 'POST',
    body: JSON.stringify({ timeMin: new Date(dayStart).toISOString(), timeMax: new Date(dayStart + 26 * 3600e3).toISOString(), timeZone: TZ, items: [{ id: decodeURIComponent(CAL) }] }),
  })).calendars?.[decodeURIComponent(CAL)]?.busy ?? [];
  const busyMs = busy.map((b) => [Date.parse(b.start), Date.parse(b.end)]);
  const earliest = Date.now() + NOTICE_MS;
  const out = [];
  for (let t = OPEN; t + SLOT_MIN <= CLOSE; t += SLOT_MIN) {
    const s = localToUtcMs(dateStr, t, TZ), e = s + SLOT_MIN * 60e3;
    if (s < earliest) continue;
    if (busyMs.some(([bs, be]) => s < be && e > bs)) continue;
    out.push(new Date(s).toISOString());
  }
  return out;
}

const clean = (s, n) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);
const localDateOf = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date(ms));

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET || !env.GOOGLE_REFRESH_TOKEN) {
    return res.status(503).json({ error: 'Booking is not configured yet.' });
  }
  try {
    const token = await accessToken();

    if (req.method === 'GET') {
      const date = String(req.query.date || '');
      const today = localDateOf(Date.now());
      const last = localDateOf(Date.now() + WINDOW_DAYS * 86400e3);
      if (!isDate(date) || date < today || date > last) return res.status(400).json({ error: 'Choose a date in the next ' + WINDOW_DAYS + ' days.' });
      return res.status(200).json({ slots: await freeSlots(date, token), timezone: TZ });
    }

    if (req.method === 'POST') {
      const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      if (b.website) return res.status(200).json({ ok: true }); // honeypot
      const name = clean(b.name, 100), email = clean(b.email, 200), note = String(b.note ?? '').slice(0, 1000);
      const startMs = Date.parse(b.start);
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || Number.isNaN(startMs)) return res.status(400).json({ error: 'Please check your name, email and time.' });
      const start = new Date(startMs).toISOString();
      // The slot must still be on the free list (re-checked now, so double bookings are refused).
      if (!(await freeSlots(localDateOf(startMs), token)).includes(start)) return res.status(409).json({ error: 'Sorry, that time was just taken. Please pick another.' });
      const ev = await google(`/calendars/${CAL}/events?conferenceDataVersion=1&sendUpdates=all`, token, {
        method: 'POST',
        body: JSON.stringify({
          summary: `30 min call: ${name}`,
          description: `Booked through the website.\n\nName: ${name}\nEmail: ${email}\n\n${note ? 'Note: ' + note : ''}`,
          start: { dateTime: start, timeZone: TZ },
          end: { dateTime: new Date(startMs + SLOT_MIN * 60e3).toISOString(), timeZone: TZ },
          attendees: [{ email, displayName: name }],
          conferenceData: { createRequest: { requestId: `rahu-${startMs}-${Math.random().toString(36).slice(2, 8)}`, conferenceSolutionKey: { type: 'hangoutsMeet' } } },
          reminders: { useDefault: true },
        }),
      });
      return res.status(200).json({ ok: true, start, meet: ev.hangoutLink || null });
    }

    res.setHeader('allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('booking error', err.message); // never echo internals to the visitor
    return res.status(500).json({ error: 'Something went wrong on our side.' });
  }
}
