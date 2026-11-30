// Site-wide settings and copy. Edit here, not in individual pages.

export const site = {
  name: 'Studio Ra Hu',
  tagline: 'Be impossible to scroll past.',
  description:
    'Marketing, brand, video, software and customer success from one studio. Work that is hard to scroll past and easy to choose.',

  // Contact form goes through FormSubmit (https://formsubmit.co), because
  // GitHub Pages can't run a server. Replace with your email, submit the form
  // once, and click the activation link FormSubmit emails you.
  formEmail: 'mayur.das91@gmail.com',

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

// The two figures stamped on the home page hero.
export const stats = [
  { value: 10, suffix: '+', label: 'Years' },
  { value: 120, suffix: '+', label: 'Projects' },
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
    needs: 'You pay for traffic that leaves, or you earn none at all.',
    title: 'Digital Marketing',
    summary:
      'Search, paid, social, email and content. We pick channels by what the numbers say, then keep reading the numbers after launch.',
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
    needs: 'You look like three different companies depending on the channel.',
    title: 'Brand Management',
    summary:
      'A name, a look and a set of rules people can actually follow. So you read the same on the shop sign, the homepage and the invoice.',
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
    needs: 'You have something worth showing and no good way to show it.',
    title: 'Video Editing & Production',
    summary:
      'Script to final cut. Product demos, explainers, company films, live streams. Short enough to finish, sharp enough to share.',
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
    needs: 'A spreadsheet is doing a job that deserves software.',
    title: 'Software Development',
    summary:
      'Web apps, Android apps and custom tools. Prototype first, then the real build, then someone who picks up when it breaks.',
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
    needs: 'You win customers, then lose them without noticing.',
    title: 'Customer Success Management',
    summary:
      'The sale is the starting gun, not the finish line. Onboarding, renewals, and an early warning for the customers who are drifting.',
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
  { title: 'Discover', text: "We ask what is actually wrong. It is rarely the thing in the brief." },
  { title: 'Strategise', text: 'One plan, short enough to read twice, with a name next to every line.' },
  { title: 'Create', text: 'Make the thing. Show it early, argue about it, fix it.' },
  { title: 'Launch', text: 'Ship it where your people already are, not where it is convenient for us.' },
  { title: 'Optimise', text: 'Read the numbers. Keep what works. Bin what does not.' },
];
