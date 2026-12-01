// Site-wide settings and copy. Edit here, not in individual pages.

export const site = {
  name: 'Studio Ra Hu',
  tagline: 'Digital marketing, branding, video and software, planned together.',
  description:
    'Studio Ra Hu is a full-service digital marketing and branding studio. Strategy, creative, video, software and customer success from one team, built around measurable growth.',

  // Forms are sent through Web3Forms (https://web3forms.com), because static hosts can't
  // run a server. Submissions are emailed to the address tied to this access key.
  // Web3Forms access keys are designed to be public, so it is fine to keep it here.
  web3formsKey: 'ad6eb6ed-7d3a-4349-96ef-86be220bddf1',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  formSubject: 'New enquiry from studiorahu.vercel.app',

  // Your Calendly event link (a 30 minute One-on-One event). Example:
  // 'https://calendly.com/your-name/30min'. It opens inside the "Book a 30 min call" popup.
  // While this is '' the popup shows a simple request form instead, which emails the
  // preferred times to Web3Forms (above).
  bookingUrl: 'https://calendly.com/mayur-das91/new-meeting',

  // Hours shown in the booking popup's time zone panel. This is DISPLAY ONLY: set the real
  // availability in Calendly (Availability > Weekly hours) and keep these two in step.
  // zone is an IANA name, label is how it reads on the page, start/end are 24 h 'HH:MM'.
  bookingHours: { zone: 'Asia/Kolkata', label: 'IST', place: 'India', start: '14:00', end: '18:00' },

  // Optional: shown on the contact page as a fallback. Leave '' to hide.
  email: '',
  linkedin: '',
};

/** Prefix an internal path with the deploy base (needed on GitHub Pages). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

// The hero headline: a fixed first line, then each of these typed out in turn.
export const heroLead = 'You’re one click away from';
export const heroPhrases = [
  'boosting visibility',
  'strengthening identity',
  'multiplying growth',
  'increasing sales',
  'driving engagements',
  'winning customers',
  'building trust',
  'inspiring loyalty',
];

// Figures shown under the hero.
export const stats = [
  { value: 10, suffix: '+', label: 'Years of experience' },
  { value: 120, suffix: '+', label: 'Projects delivered' },
  { value: 5, suffix: '', label: 'Integrated service practices' },
];

// Clients named in the case studies. Add a name here only with the client's permission.
// `logo` is optional: put an image in /public/clients/ and set e.g. '/clients/kaeppra.svg'
// (greyscale in the marquee, colour on hover). Without one, the name is shown as a wordmark.
export const clients: { name: string; logo?: string }[] = [
  { name: 'Kaeppra' },
  { name: 'The Custom Craft' },
  { name: 'Mathura Das Mathur Hospital' },
];

export type Service = {
  id: string;
  needs: string;
  title: string;
  summary: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: 'digital-marketing',
    needs: 'Your campaigns bring clicks but few enquiries, or you are not sure which channel is actually paying for itself.',
    title: 'Digital Marketing',
    summary:
      'A measured mix of search, paid media, social, email and content, chosen for your audience and reviewed against your goals every month.',
    deliverables: [
      'Marketing strategy & consultation',
      'SEO',
      'Landing page design & optimization',
      'PPC advertising',
      'Social media management',
      'Email marketing',
      'Content marketing',
      'Marketing analytics',
      'Marketing automation',
      'Online reputation management',
    ],
  },
  {
    id: 'brand',
    needs: 'Your business looks and sounds different on every channel, or customers struggle to tell you apart from competitors.',
    title: 'Brand Management',
    summary:
      'Positioning, identity and guidelines that make your brand clear, consistent and easy to recognise, from the logo to the invoice.',
    deliverables: [
      'Brand strategy & positioning',
      'Logo design & visual identity',
      'Brand guidelines development',
      'Naming & tagline development',
      'Brand tone development',
      'Rebranding',
      'Brand audits',
      'Packaging design',
      'Brand architecture',
      'Market research',
      'Brand experience design',
      'Brand reputation management',
    ],
  },
  {
    id: 'video',
    needs: 'You have a story worth telling and need it explained in a way people will actually watch.',
    title: 'Video Editing & Production',
    summary:
      'Video from script to final cut: product demonstrations, explainers and company films, produced to support a clear business goal.',
    deliverables: [
      'Scripting & storyboarding',
      'Post-production',
      'Motion graphics & animation',
      'Sound design & audio mixing',
      'Voiceover recording & sourcing',
      'Explainer video production',
      'Product demo videos',
      'Corporate video production',
      'Live streaming production',
      'YouTube channel management',
    ],
  },
  {
    id: 'software',
    needs: 'Your team is working around spreadsheets and manual steps that software could take care of.',
    title: 'Software Development',
    summary:
      'Web applications, Android apps and custom tools, delivered from first prototype to long-term support by people who stay accountable after launch.',
    deliverables: [
      'Custom software development',
      'Web application development',
      'UI/UX design & prototyping',
      'Mobile app development (Android)',
      'API development',
      'Database design & management',
      'Software testing',
      'Software maintenance & support',
      'Legacy system modernization',
      'E-commerce development',
      'SaaS product development',
      'MVP development for startups',
    ],
  },
  {
    id: 'customer-success',
    needs: 'You are winning new customers but struggling to keep them, or you rarely hear from them after the sale.',
    title: 'Customer Success Management',
    summary:
      'Onboarding, renewal and retention programmes that keep customers supported after the sale and show you early when one is at risk.',
    deliverables: [
      'Onboarding & implementation management',
      'Customer health scoring & monitoring',
      'Renewal & retention management',
      'Upsell & cross-sell strategy',
      'Churn analysis & prevention',
      'Customer lifecycle mapping',
      'Customer feedback programs',
      'Playbook development for CS teams',
      'Customer training & enablement',
      'Escalation management',
      'Post-sale relationship management',
    ],
  },
];

export const process = [
  { title: 'Discover', text: 'We listen first: your business, your customers and the problem as you experience it.' },
  { title: 'Plan', text: 'We turn what we learn into a focused plan with clear priorities, owners and measures of success.' },
  { title: 'Create', text: 'We produce the brand, content, video or software the plan calls for, and share progress as we go.' },
  { title: 'Launch', text: 'We put the work in front of the right audience, through the channels they already use.' },
  { title: 'Improve', text: 'We review the results with you, keep what works and refine what does not.' },
];

// Short reasons to choose the studio. Kept factual: no claims we cannot back up.
export const pillars = [
  { title: 'Strategy before tactics', text: 'Every campaign, design and build starts from a plan tied to a business goal, so effort goes where it matters.' },
  { title: 'One team, joined-up work', text: 'Marketing, brand, video and software are planned together, so nothing is lost in a handover between suppliers.' },
  { title: 'Measured and reviewed', text: 'We agree what success looks like at the start, report against it, and adjust based on evidence.' },
  { title: 'Clear, honest communication', text: 'Plain language, regular updates and straight answers, including when something is not working.' },
];

export const faqs = [
  {
    q: 'What happens in the first conversation?',
    a: 'We ask about your business, your customers and what is not working today. You do not need a brief or a budget figure. By the end we can usually suggest a sensible first step, and you decide whether to take it.',
  },
  {
    q: 'Do we need to use all five services?',
    a: 'No. Many clients start with one practice, such as branding or SEO, and add others as needs grow. Where it helps, we plan the services together so the work reinforces itself.',
  },
  {
    q: 'How do you measure results?',
    a: 'We agree the measures at the start: enquiries, sales, traffic, time saved or customer retention, depending on the goal. We report against them regularly and only publish results that clients have confirmed.',
  },
  {
    q: 'How long before we see results?',
    a: 'It depends on the work. Paid campaigns and video can show a response within weeks. Search engine optimisation and brand building usually take several months. We will give you a realistic timeline before you commit.',
  },
  {
    q: 'What kinds of businesses do you work with?',
    a: 'Our case studies include a retail start-up, a 3D printing business and a hospital. We work with small and growing organisations that want a clear plan and a team they can talk to directly.',
  },
];
