/**
 * Single source of truth for every piece of content on the site.
 * All facts come from Mohamed's CV and his previous portfolio (operative-os.vercel.app).
 * Do not add skills, metrics, employers or testimonials that are not real.
 */
import siteConfig from './site.config.json';

export const SITE = {
  url: siteConfig.siteUrl.replace(/\/$/, ''),
  contactFormEndpoint: siteConfig.contactFormEndpoint,
  cvPath: '/Mohamed_Alaa_Frontend_Developer_CV.pdf',
} as const;

export const PROFILE = {
  name: 'Mohamed Alaa',
  role: 'Angular Frontend Developer',
  tagline:
    'Angular frontends for SaaS and enterprise systems — from zero-to-launch builds to full rebuilds. 3+ years in production (Angular 12 through the latest release). Based in Cairo (UTC+2), available immediately for remote roles.',
  joke: 'Convincing Angular to behave since 2023.',
  location: 'Cairo, Egypt',
  timezone: 'UTC+2',
  email: 'mohamedalaa.ng@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/mohamed-alaa-8a386923b/',
    github: 'https://github.com/M00Alaa',
    x: 'https://x.com/MoAlaa03',
    xHandle: '@MoAlaa03',
  },
} as const;

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const STATS: readonly Stat[] = [
  { value: 3, suffix: '+', label: 'years shipping Angular in production' },
  { value: 9, suffix: '', label: 'featured projects, live or in use' },
  { value: 2, suffix: '', label: 'companies where I was the sole frontend developer' },
  { value: 22, suffix: '', label: 'latest Angular major in my toolbox (from 12 up)' },
];

export type ProjectKind = 'saas' | 'website';

export interface Project {
  slug: string;
  name: string;
  type: string;
  year?: string;
  kind: ProjectKind;
  summary: string;
  bullets: readonly string[];
  stack: readonly string[];
  url?: string;
  urlLabel?: string;
  caseStudy?: string;
  accent: 'cyan' | 'magenta' | 'blue';
}

/** His 9 projects, exactly as listed on the CV. */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'vult',
    name: 'Vult',
    type: 'Sports Academy Management SaaS',
    kind: 'saas',
    summary:
      'Rebuilt the full Angular frontend of a multi-tenant academy platform: dashboards for players, subscriptions, payments, CRM and financial reports.',
    bullets: [
      'Rebuilt the full Angular frontend of a multi-tenant academy platform, including dashboards for players, subscriptions, payments, CRM, and financial reports.',
      'Implemented role-based workflows, reusable API-connected components, and Arabic/English RTL interfaces; contributed selected Laravel backend features.',
    ],
    stack: ['Angular 19', 'TypeScript', 'RxJS', 'Laravel', 'REST APIs', 'Bootstrap', 'SCSS'],
    url: 'https://system.govult.com/',
    urlLabel: 'system.govult.com',
    caseStudy: '/work/vult',
    accent: 'cyan',
  },
  {
    slug: 'mawhoob',
    name: 'Mawhoob',
    type: 'Sports Talent Discovery Platform',
    kind: 'saas',
    summary:
      'Built the Angular frontend from scratch for players, parents and academies — talent registration, profiles, discovery and bookings, with SSR and RTL.',
    bullets: [
      'Built the Angular frontend from scratch for players, parents, and academies, including talent registration, profiles, discovery, and bookings.',
      'Implemented Angular SSR, authentication flows, responsive components, and Arabic/English RTL interfaces connected to REST APIs.',
    ],
    stack: ['Angular 19', 'TypeScript', 'RxJS', 'Angular SSR', 'NG-ZORRO', 'SCSS'],
    url: 'https://bemawhoob.com/',
    urlLabel: 'bemawhoob.com',
    caseStudy: '/work/mawhoob',
    accent: 'magenta',
  },
  {
    slug: 'pure-consulting',
    name: 'Pure Consulting',
    type: 'Corporate Website',
    year: '2026',
    kind: 'website',
    summary:
      'Multilingual Angular website covering services, media, careers, internships and job opportunities, with Arabic/English RTL layouts.',
    bullets: [
      'Built a multilingual Angular website covering services, media, careers, internships, and job opportunities.',
      'Developed reusable components, opportunity pages, and Arabic/English RTL layouts with API integration.',
    ],
    stack: ['Angular 17', 'TypeScript', 'RxJS', 'SCSS', 'ngx-translate'],
    url: 'https://pure-consulting.com/',
    urlLabel: 'pure-consulting.com',
    accent: 'blue',
  },
  {
    slug: 'zamalek-academy',
    name: 'Zamalek Sports Academy',
    type: 'Academy Website',
    kind: 'website',
    summary:
      'Bilingual Angular website with academy programs, branches, schedules, membership plans and parent-facing pages, animated with GSAP and Lenis.',
    bullets: [
      'Built a bilingual Angular website with academy programs, branches, schedules, membership plans, and parent-facing pages.',
      'Used reusable page components and GSAP/Lenis animations to build responsive public-facing sections.',
    ],
    stack: ['Angular 19', 'TypeScript', 'Bootstrap', 'SCSS', 'GSAP', 'Lenis'],
    url: 'https://zamalekacademy.com/',
    urlLabel: 'zamalekacademy.com',
    accent: 'cyan',
  },
  {
    slug: 'tcso',
    name: 'TCSO',
    type: 'Website & Content Management',
    year: '2024',
    kind: 'saas',
    summary:
      'Angular public website plus a CMS dashboard for services, products, projects, initiatives and company content.',
    bullets: [
      'Built an Angular public website and CMS dashboard for services, products, projects, initiatives, and company content.',
      'Created reusable admin forms and integrated content management workflows with backend APIs.',
    ],
    stack: ['Angular 12', 'TypeScript', 'RxJS', 'REST APIs', 'Bootstrap'],
    url: 'https://tcso.ai/',
    urlLabel: 'tcso.ai',
    accent: 'magenta',
  },
  {
    slug: 'be-cake',
    name: 'Be-Cake',
    type: 'Courses & E-commerce Web App',
    year: '2023',
    kind: 'saas',
    summary:
      'Angular storefront and admin pages for course catalogs, products, authentication, checkout and content management.',
    bullets: [
      'Built Angular storefront and admin pages for course catalogs, products, authentication, checkout, and content management.',
    ],
    stack: ['Angular 15', 'TypeScript', 'RxJS', 'REST APIs', 'Bootstrap'],
    url: 'https://be-cake.com/',
    urlLabel: 'be-cake.com',
    accent: 'blue',
  },
  {
    slug: 'discovery',
    name: 'Discovery',
    type: 'Education & Booking Platform',
    year: '2023',
    kind: 'saas',
    summary:
      'Angular screens for bookings, dashboards, courses and content management with API-connected workflows.',
    bullets: [
      'Developed Angular screens for bookings, dashboards, courses, and content management with API-connected workflows.',
    ],
    stack: ['Angular 15', 'TypeScript', 'RxJS', 'REST APIs', 'Firebase'],
    url: 'https://discoveryast.com/',
    urlLabel: 'discoveryast.com',
    accent: 'cyan',
  },
  {
    slug: 'vult-website',
    name: 'Vult',
    type: 'Product Website',
    kind: 'website',
    summary:
      'The Vult product website, built with Angular SSR and Tailwind CSS: academy registration, pricing, partner inquiries and platform information.',
    bullets: [
      'Built the Vult product website with Angular SSR and Tailwind CSS, including pages for academy registration, pricing, partner inquiries, and platform information.',
    ],
    stack: ['Angular', 'Angular SSR', 'Tailwind CSS'],
    url: 'https://www.govult.com/',
    urlLabel: 'govult.com',
    accent: 'magenta',
  },
  {
    slug: 'amasi-tech',
    name: 'Amasi Tech',
    type: 'Company Website',
    kind: 'website',
    summary:
      'Responsive company pages for digital services, solutions, products, company information and contact.',
    bullets: [
      'Developed responsive company pages for digital services, solutions, products, company information, and contact.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://www.amasi.tech/',
    urlLabel: 'amasi.tech',
    accent: 'blue',
  },
];

export interface ArchiveItem {
  name: string;
  note: string;
  stack: string;
  url?: string;
  linkStatus?: string;
}

/**
 * Other real projects from the previous portfolio. Kept, but grouped quietly
 * so recruiters focus on the Angular products above.
 */
export const ARCHIVE: readonly ArchiveItem[] = [
  { name: 'iLearn Portal', note: 'E-learning platform: course delivery, enrollment, progress tracking', stack: 'Angular · TypeScript · REST', linkStatus: 'No public link' },
  { name: 'Arbon', note: 'Bilingual deposit management system (Arabic/English)', stack: 'Angular · SCSS · .NET API', url: 'https://arbon.runasp.net/' },
  { name: 'Jusoor Hub', note: 'Informational website for a community initiative', stack: 'HTML · CSS · Bootstrap', url: 'https://jusoorhub.com/' },
  { name: 'Genesis Branding Studio', note: 'Showcase website for a branding studio', stack: 'HTML · CSS · JS', url: 'https://genesisbrandingstudio.com/' },
  { name: 'Mave Portfolio', note: 'Personal portfolio with smooth scrolling', stack: 'HTML · Bootstrap · SCSS', url: 'https://mave-portfolio-website.vercel.app/' },
  // The previous link (adbuild-fe.vercel.app) returns 404, so it is intentionally not linked.
  { name: 'Ad-Build E-commerce', note: 'Storefront with product listings, filters and checkout', stack: 'HTML · CSS · JS', linkStatus: 'Demo offline' },
  { name: 'Toro Logistics', note: 'Corporate website for a Canadian logistics company', stack: 'HTML · CSS', url: 'https://www.torologistics.ca/' },
  { name: 'Munjiz', note: 'Landing page and company site', stack: 'HTML · CSS · JS', url: 'https://munjiz.vercel.app/' },
  { name: 'IntegrityEG', note: 'Corporate website', stack: 'HTML · Bootstrap · LESS', url: 'https://www.integrityeg.com/' },
  { name: 'Eibla Electric', note: 'Website for an electrical services company', stack: 'HTML · CSS', url: 'https://www.eiblaelectric.com/' },
];

export interface Job {
  company: string;
  role: string;
  period: string;
  where: string;
  summary: string;
  bullets: readonly string[];
  stack: readonly string[];
  links?: readonly { label: string; href: string; internal?: boolean }[];
}

export const EXPERIENCE: readonly Job[] = [
  {
    company: 'Amasi Tech',
    role: 'Frontend Developer',
    period: 'Jan 2025 — Present',
    where: 'Remote · Saudi-based company',
    summary:
      'Sole frontend developer across sports academy platforms, public websites and subscription tools, responsible for frontend implementation and REST API integration.',
    bullets: [
      'Rebuilt Vult’s Angular frontend and built Mawhoob’s frontend from scratch, covering dashboards, reusable components, and API-connected business workflows.',
      'Built a standalone subscription management frontend covering plans, registration, renewals, payment status, and admin workflows.',
      'Worked with backend, design, and product teams on requirements and implementation details; contributed selected Laravel backend features and API improvements in Vult.',
    ],
    stack: ['Angular 19', 'TypeScript', 'RxJS', 'Angular SSR', 'REST APIs', 'SCSS', 'Laravel/PHP'],
    links: [
      { label: 'Vult case study', href: '/work/vult', internal: true },
      { label: 'Mawhoob case study', href: '/work/mawhoob', internal: true },
    ],
  },
  {
    company: 'El-Eshaam Company',
    role: 'Frontend Developer',
    period: 'Jun 2024 — Jan 2025',
    where: 'Egypt',
    summary:
      'Sole frontend developer on existing Angular applications for project and facility management.',
    bullets: [
      'Developed user and company management features and inspection workflows using reactive forms, search, pagination, and REST APIs.',
      'Improved dashboards with hierarchical filters, selection state handling, and API-connected data views.',
      'Built chat and conversation interfaces, maintained existing modules, and worked closely with backend developers.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Reactive Forms', 'NG-ZORRO', 'Bootstrap', 'REST APIs'],
    links: [{ label: 'El-Eshaam case study', href: '/work/el-eshaam', internal: true }],
  },
  {
    company: 'Freelance',
    role: 'Frontend Developer',
    period: 'Jun 2023 — Jun 2024',
    where: 'Remote',
    summary:
      'Websites and web applications for clients in logistics, education, e-commerce, and services, mainly using Angular and TypeScript.',
    bullets: [
      'Developed dashboards and workflows for shipping operations, orders, bookings, products, and customer management.',
      'Handled frontend work independently, from UI components and forms to authentication, responsive layouts, and REST API integration.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'JavaScript', 'REST APIs', 'Bootstrap', 'SCSS'],
  },
  {
    company: 'Sahely Company',
    role: 'Frontend Developer Intern',
    period: 'Jan 2023 — May 2023',
    where: 'Egypt',
    summary: 'Contributed to existing Angular interfaces and reusable components while working with Git and Agile workflows.',
    bullets: [],
    stack: ['Angular', 'Git', 'Agile'],
  },
];

export const EDUCATION = [
  { title: 'B.Sc. Computer Science, Menoufia University', period: '2019 — 2024', note: 'Graduation project: Excellent' },
  { title: 'Route Academy Training', period: 'Jun 2022 — Apr 2023', note: 'Frontend Development & .NET' },
] as const;

export interface SkillGroup {
  title: string;
  items: readonly string[];
  note?: string;
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Angular & state',
    items: ['Angular (12 → latest)', 'TypeScript', 'RxJS', 'Angular Signals', 'NgRx', 'SSR', 'Standalone components', 'OnPush / change detection', 'Reactive Forms', 'Route guards', 'Lazy loading'],
  },
  {
    title: 'Architecture',
    items: ['Modular Angular applications', 'Component design', 'Reusable UI components', 'Frontend modernization', 'Multi-tenant SaaS dashboards', 'Enterprise dashboards'],
  },
  {
    title: 'UI engineering',
    items: ['RTL / i18n (Arabic & English)', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Responsive design', 'Angular Material', 'NG-ZORRO', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Security & integration',
    items: ['Authentication flows', 'RBAC', 'REST APIs', 'OpenAPI / Swagger', 'Firebase / Firestore', 'SignalR', 'WebSockets'],
  },
  {
    title: 'Quality & performance',
    items: ['Frontend performance optimization', 'Rendering improvements', 'Unit testing', 'Code reviews'],
  },
  {
    title: 'Delivery',
    items: ['CI/CD workflows', 'Docker', 'Git', 'GitHub', 'npm', 'Postman', 'Agile / Scrum'],
  },
];

export const SKILLS_SECONDARY: SkillGroup = {
  title: 'Also worked with',
  items: ['Laravel / PHP (selected backend contributions)', 'Next.js (basic familiarity)'],
  note: 'Honest scope: I can contribute here and ramp up fast, but my depth is Angular.',
};

export const SKILL_EVIDENCE = [
  { name: 'Vult', href: '/work/vult', text: 'Angular 19 rebuild: multi-tenant dashboards, role-based workflows, RTL, selected Laravel contributions.' },
  { name: 'Mawhoob', href: '/work/mawhoob', text: 'Angular 19 from scratch with SSR, authentication, bookings and Arabic/English RTL.' },
  { name: 'El-Eshaam', href: '/work/el-eshaam', text: 'Enterprise Angular: reactive forms, inspection workflows, hierarchical filters, dashboards and chat.' },
] as const;

export interface CaseStudy {
  slug: string;
  name: string;
  kicker: string;
  intro: string;
  facts: readonly { label: string; value: string }[];
  context: string;
  built: readonly string[];
  engineering: readonly string[];
  stack: readonly string[];
  live?: { label: string; href: string };
  extraLinks?: readonly { label: string; href: string }[];
  privacyNote?: string;
  screens: readonly string[];
  next: string;
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: 'vult',
    name: 'Vult',
    kicker: 'Case study · Full frontend rebuild',
    intro:
      'A multi-tenant SaaS that sports academies use to run their day-to-day operations. I rebuilt its entire Angular frontend as the sole frontend developer at Amasi Tech.',
    facts: [
      { label: 'Role', value: 'Sole frontend developer' },
      { label: 'Company', value: 'Amasi Tech (remote)' },
      { label: 'Type', value: 'Multi-tenant SaaS' },
      { label: 'Status', value: 'Live in production' },
    ],
    context:
      'Academies need one place to manage players, subscriptions, payments, customer relationships and financial reporting, for several user roles and in both Arabic and English. The job was a full rebuild of the existing frontend while keeping the business working.',
    built: [
      'Dashboards for players, subscriptions, payments, CRM, and financial reports.',
      'Role-based workflows so each user role sees and does the right things.',
      'Reusable, API-connected components shared across the platform.',
      'Arabic/English interfaces with full RTL support.',
    ],
    engineering: [
      'Rebuilt the full Angular frontend (Angular 19, TypeScript, RxJS).',
      'Integrated the platform’s REST APIs throughout the new frontend.',
      'Contributed selected Laravel backend features and API improvements.',
      'Worked with backend, design and product on requirements and implementation details.',
    ],
    stack: ['Angular 19', 'TypeScript', 'RxJS', 'REST APIs', 'Laravel', 'Bootstrap', 'SCSS'],
    live: { label: 'system.govult.com', href: 'https://system.govult.com/' },
    extraLinks: [{ label: 'Product website: govult.com (Angular SSR + Tailwind)', href: 'https://www.govult.com/' }],
    screens: ['Academy dashboard', 'Players & subscriptions', 'Payments & financial reports', 'Arabic RTL view'],
    next: 'mawhoob',
  },
  {
    slug: 'mawhoob',
    name: 'Mawhoob',
    kicker: 'Case study · Built from zero to launch',
    intro:
      'A sports talent discovery platform connecting players, parents and academies. I built the Angular frontend from scratch, server-side rendered and fully bilingual.',
    facts: [
      { label: 'Role', value: 'Sole frontend developer' },
      { label: 'Company', value: 'Amasi Tech (remote)' },
      { label: 'Type', value: 'Web platform with SSR' },
      { label: 'Status', value: 'Live' },
    ],
    context:
      'Three audiences, one product: players register their talent, parents follow along, and academies discover and book. It had to be public-facing and searchable, which is why it uses Angular SSR, and it had to work in Arabic and English.',
    built: [
      'Talent registration and player profiles.',
      'Discovery and booking flows for players, parents, and academies.',
      'Authentication flows.',
      'Responsive components and Arabic/English RTL interfaces.',
    ],
    engineering: [
      'Started the Angular 19 application from an empty repository.',
      'Angular SSR for fast, crawlable public pages.',
      'NG-ZORRO-based UI with custom SCSS.',
      'Every screen connected to REST APIs.',
    ],
    stack: ['Angular 19', 'TypeScript', 'RxJS', 'Angular SSR', 'NG-ZORRO', 'SCSS', 'REST APIs'],
    live: { label: 'bemawhoob.com', href: 'https://bemawhoob.com/' },
    screens: ['Landing (SSR)', 'Talent registration', 'Player profile', 'Discovery & booking'],
    next: 'el-eshaam',
  },
  {
    slug: 'el-eshaam',
    name: 'El-Eshaam',
    kicker: 'Case study · Enterprise workflows',
    intro:
      'Existing Angular enterprise applications for project and facility management. As the sole frontend developer, I extended them with new modules, workflows and integrations without breaking what was already there.',
    facts: [
      { label: 'Role', value: 'Sole frontend developer' },
      { label: 'Company', value: 'El-Eshaam Company' },
      { label: 'Period', value: 'Jun 2024 — Jan 2025' },
      { label: 'Type', value: 'Enterprise applications' },
    ],
    context:
      'A mature codebase that real teams depended on every day. New features had to fit established patterns: form-heavy workflows, large data views and backend integrations.',
    built: [
      'User and company management modules with reactive forms, routes and detail views.',
      'Inspection workflows with dynamic forms, dependent fields, search, and pagination.',
      'Dashboards with hierarchical stakeholder filters and selection state handling.',
      'Chat and conversation interfaces integrated with backend services.',
    ],
    engineering: [
      'Maintained and extended existing Angular modules.',
      'Reactive Forms for complex, dependent form logic.',
      'API-connected data views with search and pagination.',
      'Worked closely with backend developers on requirements and integration.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Reactive Forms', 'NG-ZORRO', 'Bootstrap', 'REST APIs'],
    privacyNote: 'Internal enterprise software, so there is no public link. Screens below will be anonymised.',
    screens: ['Inspection workflow', 'Hierarchical filters', 'Company management', 'Chat interface'],
    next: 'vult',
  },
];
