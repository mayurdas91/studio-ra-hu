// Booking popup: shows the host's call hours next to the visitor's own time zone.
// Calendly can't display two zones, so we work it out in the browser with Intl.
// Display only: the real availability lives in Calendly and must match data-start/data-end.

type Parts = { y: number; mo: number; d: number; h: number; mi: number };

function partsIn(date: Date, zone: string): Parts {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
  const o: Record<string, number> = {};
  for (const p of f.formatToParts(date)) if (p.type !== 'literal') o[p.type] = Number(p.value);
  return { y: o.year, mo: o.month, d: o.day, h: o.hour, mi: o.minute };
}

/** The instant at which the wall clock in `zone` reads y-mo-d h:mi (handles any offset, DST included). */
function instantIn(zone: string, y: number, mo: number, d: number, h: number, mi: number): Date {
  const want = Date.UTC(y, mo - 1, d, h, mi);
  let t = want;
  for (let i = 0; i < 2; i++) {
    const p = partsIn(new Date(t), zone);
    t += want - Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi);
  }
  return new Date(t);
}

const day = (p: Parts) => Date.UTC(p.y, p.mo - 1, p.d) / 864e5;
const time = (d: Date, zone: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' }).format(d).replace(/\s/g, ' ').replace(' AM', ' am').replace(' PM', ' pm');

function zoneName(d: Date, zone: string): string {
  const city = zone.split('/').pop()!.replace(/_/g, ' ');
  const short = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'short' }).formatToParts(d).find((p) => p.type === 'timeZoneName')?.value ?? '';
  return `${city}${short ? ` (${short})` : ''}`;
}

function init() {
  const box = document.querySelector<HTMLElement>('[data-tz]');
  const dlg = document.getElementById('book-dialog') as HTMLDialogElement | null;
  if (!box || !dlg) return;
  const { zone = 'UTC', label = '', start = '09:00', end = '17:00' } = box.dataset;
  const you = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const q = (s: string) => box.querySelector<HTMLElement>(s)!;
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);

  function render() {
    const now = new Date();
    const hostDay = partsIn(now, zone);
    const s = instantIn(zone, hostDay.y, hostDay.mo, hostDay.d, sh, sm);
    const e = instantIn(zone, hostDay.y, hostDay.mo, hostDay.d, eh, em);
    const hostTxt = `${time(s, zone)} to ${time(e, zone)} ${label}`;
    const note = (d: Date) => {
      const diff = day(partsIn(d, you)) - day(hostDay);
      return diff > 0 ? ' next day' : diff < 0 ? ' previous day' : '';
    };
    const same = you === zone || (time(s, you) === time(s, zone) && day(partsIn(s, you)) === day(hostDay));
    const hours = q('[data-tz-hours]');
    if (same) {
      hours.textContent = `We take calls ${hostTxt}, which is your local time too.`;
    } else {
      const sn = note(s), en = note(e);
      const yours = `${time(s, you)}${sn} to ${time(e, you)}${en === sn ? (en ? ' ' + en.trim() : '') : en}`;
      hours.textContent = `We take calls ${hostTxt}. In your time zone (${zoneName(now, you)}) that is ${yours}.`;
    }
    const clocks = q('[data-tz-clocks]');
    clocks.hidden = false;
    q('[data-tz-host]').textContent = time(now, zone);
    q('[data-tz-host]').setAttribute('datetime', now.toISOString());
    q('[data-tz-you]').textContent = time(now, you);
    q('[data-tz-you]').setAttribute('datetime', now.toISOString());
    q('[data-tz-you-name]').textContent = `You (${zoneName(now, you).split(' (')[0]})`;
    q('[data-tz-note]').hidden = false;
    clocks.classList.toggle('is-same', same);
  }

  let timer = 0;
  const sync = () => {
    clearInterval(timer);
    if (!dlg.open) return;
    try { render(); } catch { return; } // old/odd Intl: keep the plain hours line
    timer = window.setInterval(render, 30000);
  };
  new MutationObserver(sync).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  sync();
}

init();
document.addEventListener('astro:page-load', init);
