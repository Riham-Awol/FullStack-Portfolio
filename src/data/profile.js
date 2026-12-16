export const profile = {
  name: 'Riham Awol',
  title: 'Full-Stack Software Developer',
  subtitle: 'Web Applications · Mobile Applications · Backend Systems',
  location: 'Addis Ababa, Ethiopia (UTC+3) · open to international remote work',
  email: 'rihamha1920@gmail.com',
  github: 'https://github.com/Riham-Awol',
  linkedin: 'https://linkedin.com/in/riham-awol',
  qaPortfolio: 'https://riham-awol.github.io/QAPortfolio/',
  cv: './Riham-Awol-Full-Stack-Developer-CV.pdf',
  photo: './img/riham.webp',
  hero:
    'I build software that solves real problems. From web platforms and business applications to mobile experiences, I turn ideas into functional, scalable products.',
  intro: [
    'I am a Full-Stack Software Developer who builds modern web applications and mobile experiences, from intuitive user interfaces to secure backend systems and database architecture.',
    'I enjoy turning real-world problems into practical software products, building scalable application features, integrating APIs, designing databases, and delivering responsive experiences across devices.',
    'I work across the development lifecycle, from understanding requirements and designing interfaces to implementing backend logic, testing functionality, and deploying applications.',
  ],
};

export const experience = [
  {
    company: 'WeTech PLC',
    role: 'Software Engineering Intern',
    period: '2026',
    type: 'Internship · Software development',
    project: 'Das Homes Call Center',
    points: [
      'Built internal tracking tools for the call centre’s lead tracking.',
      'Built tools and data workflows for scheduling property photoshoots.',
      'Worked with the team on the project’s data workflows.',
      'Tested the lead-tracking and photoshoot-scheduling features.',
    ],
    tags: ['Internal web tools', 'Data workflows', 'Lead tracking', 'Scheduling'],
  },
  {
    company: 'Tofi Technologies',
    role: 'Frontend Developer',
    period: 'September 2024 – February 2025',
    type: 'Employment · Frontend development',
    points: [
      'Built and implemented user interfaces in production web applications.',
      'Fixed bugs in existing user interfaces.',
      'Took part in code reviews.',
      'Worked through the development cycle from requirements to deployment.',
    ],
    tags: ['Frontend development', 'UI implementation', 'Bug fixing', 'Code review'],
  },
];

export const additionalExperience = [
  {
    company: 'EthSwitch',
    role: 'QA Engineer',
    period: 'October 2026 – present',
    note: 'Quality assurance role (Shared Digital Lending project). Listed as additional technical experience; it is not a development role. Internal details are confidential.',
  },
  {
    company: 'Freelance QA projects',
    role: 'QA Tester',
    period: '2026',
    note: 'Paid QA testing for client platforms. See the QA portfolio for documented results.',
  },
];

export const education = [
  { school: 'HiLCoE School of Computer Science & Technology', degree: 'BSc Computer Science', period: 'Graduated March 2026', place: 'Addis Ababa' },
  { school: 'Hawassa University', degree: 'Previously enrolled', period: '2021 – 2022', place: 'Hawassa' },
];

export const skills = {
  used: [
    { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js (App Router)', 'Tailwind CSS', 'shadcn/ui · Radix', 'Ant Design', 'Framer Motion', 'React Query', 'Zustand', 'React Hook Form'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'Next.js server actions & route handlers', 'REST API design', 'Zod validation', 'Background jobs & cron'] },
    { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'Prisma ORM', 'MongoDB', 'SQL schema design', 'Database triggers & constraints'] },
    { group: 'Auth & Security', items: ['Session & JWT auth', 'Auth.js / NextAuth', 'Role-based access control', 'Multi-tenant data isolation', 'Password hashing (bcrypt, Argon2id, scrypt)', 'Two-factor (TOTP)', 'Rate limiting', 'Secure file uploads'] },
    { group: 'Integrations', items: ['Stripe Checkout & webhooks', 'AI APIs (Claude, Gemini, OpenRouter)', 'TMDB / OMDb / YouTube APIs', 'S3-compatible storage', 'SMTP / Resend email'] },
    { group: 'Testing', items: ['Vitest', 'Playwright', 'Supertest', 'Integration tests on real databases', 'Postman'] },
    { group: 'DevOps & Tools', items: ['Git & GitHub', 'GitHub Actions', 'Docker & Docker Compose', 'Vercel', 'Render', 'Neon / Supabase'] },
  ],
  working: [
    { group: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Dio', 'Android TWA packaging', 'Progressive Web Apps'] },
    { group: 'Platform', items: ['Redis', 'BullMQ queues', 'Cloudflare Workers & D1', 'Odoo 17 modules (Python)', 'Tesseract OCR'] },
  ],
  learning: ['Google Play release process', 'iOS builds for Flutter', 'Offline sync with SQLite in Flutter'],
  practices: ['API integration', 'Database design', 'Responsive design', 'Role-based access control', 'Authentication & authorization', 'Application deployment', 'Software architecture', 'Phase-based delivery with test reports'],
};

export const process = [
  { n: '01', title: 'Understand the problem', text: 'Who is it for, what hurts today, and what does success look like?' },
  { n: '02', title: 'Gather requirements', text: 'Turn conversations into features, rules, roles and edge cases.' },
  { n: '03', title: 'Plan the architecture', text: 'Choose the stack, the boundaries between modules and the deployment target.' },
  { n: '04', title: 'Design the UI/UX', text: 'Map flows and states (empty, loading, error) for phone, tablet and desktop.' },
  { n: '05', title: 'Build the frontend', text: 'Reusable components, accessible markup, validated forms.' },
  { n: '06', title: 'Develop backend APIs', text: 'Validated endpoints, authorization on the server, consistent errors.' },
  { n: '07', title: 'Design the database', text: 'Normalised models, constraints, migrations and seed data.' },
  { n: '08', title: 'Test the application', text: 'Unit, integration and end-to-end tests with recorded results.' },
  { n: '09', title: 'Deploy', text: 'Environment checks, migrations on deploy, health endpoints.' },
  { n: '10', title: 'Maintain & improve', text: 'Monitor, fix, document and plan the next phase.' },
];
