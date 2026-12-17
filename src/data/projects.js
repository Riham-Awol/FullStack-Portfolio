// Every fact in this file was checked against the project's repository (README, docs, schema,
// package.json) or the QA portfolio's recorded screenshots. Screenshots are real captures of the
// running applications (December 2026). Nothing here is a mock-up presented as an interface.

const img = (p) => `./img/${p}.webp`;
const GH = 'https://github.com/Riham-Awol/';

export const FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'web', label: 'Web applications' },
  { id: 'mobile', label: 'Mobile applications' },
  { id: 'fullstack', label: 'Full-stack systems' },
  { id: 'saas', label: 'SaaS platforms' },
  { id: 'ai', label: 'AI applications' },
  { id: 'client', label: 'Paid client work' },
];

export const projects = [
  {
    slug: 'taskflow',
    tablet: './img/tablet/taskflow.webp',
    name: 'TaskFlow',
    script: 'Multi-tenant',
    display: 'SaaS Platform',
    category: 'Project & task management SaaS',
    tags: ['web', 'fullstack', 'saas', 'ai'],
    summary:
      'A multi-tenant workspace where software teams plan projects, deliver tasks and milestones, track time and manage finances, with every number calculated from the database.',
    liveUrl: 'https://shi-task-management-system.vercel.app',
    repoUrl: GH + 'Task-Management-System',
    status: 'Live',
    cover: img('taskflow/landing'),
    showcase: './img/responsive/taskflow.webp',
    gallery: [
      { src: img('taskflow/landing'), caption: 'Public landing page' },
      { src: img('taskflow/dashboard'), caption: 'Personal dashboard after sign-up' },
      { src: img('taskflow/roles'), caption: 'Organization settings: members and roles' },
      { src: img('taskflow/finance'), caption: 'Finance overview: contract value, invoices, cash flow' },
      { src: img('taskflow/new-project'), caption: 'New project form with validation' },
      { src: img('taskflow/portal'), caption: 'Separate client portal' },
    ],
    mobile: [img('taskflow/m-landing'), img('taskflow/m-login')],
    stack: {
      Frontend: ['Next.js 16 (App Router)', 'React', 'JavaScript / JSX', 'Tailwind CSS', 'Radix UI', 'React Hook Form', 'Recharts'],
      Backend: ['Next.js server actions', 'API route handlers', 'Zod validation', 'Background jobs runner'],
      Database: ['PostgreSQL', 'Prisma ORM (63 models)', 'Append-only DB triggers'],
      Infrastructure: ['Vercel', 'Neon Postgres', 'Supabase Storage (optional)', 'Docker Compose'],
      Testing: ['Vitest (165 unit + integration tests)', 'Playwright smoke test (170 checks)'],
    },
    problem:
      'Software agencies usually split work across a task tracker, a time tracker, spreadsheets for invoices and chat for client updates. Nobody can see whether a project is healthy, on budget, or who changed what.',
    solution:
      'One multi-tenant application that combines projects, tasks, milestones, time tracking, invoicing, expenses, reporting and a client portal. Project health and finance figures are calculated from data, never typed in.',
    users: ['Software agencies and product teams', 'Project managers and team leads', 'Finance managers', "Clients following their project's progress"],
    challenge:
      'Keep many organizations in one database without any data leaking between them, while giving nine different roles exactly the access they need.',
    approach:
      'Every mutation goes through a Zod-validated server action that loads the org context and re-checks permissions and tenant scope on the server, inside a transaction that also writes the audit trail.',
    steps: ['Model', 'Scope', 'Secure', 'Verify'],
    results: [
      { value: '165/165', label: 'unit & integration tests passing' },
      { value: '170', label: 'smoke-test checks (last recorded run)' },
      { value: '9', label: 'default organization roles' },
    ],
    resultsNote: 'Re-run on 17 Dec 2026: 86 unit and 79 integration tests (real PostgreSQL 16) all pass. The 63 Prisma models, 9 default roles and 6 append-only database triggers were counted in the repository. The 170 checks come from the Playwright smoke script’s last recorded run.',
    features: [
      'Projects with Kanban, table, calendar, timeline and Gantt views',
      'Task assignment with append-only assignment history and required reasons for deadline changes',
      'Milestones with client approval',
      'Time tracking through self-started timers and manual entries only, with no surveillance',
      'Invoices, payments, payment schedules, expenses and multi-currency exchange rates',
      'Calculated project health (Delayed / At Risk) with the reasons shown',
      'Nine default roles, custom roles and project-level manager rights',
      'Client portal that exposes only an explicit allow-list of fields',
      'Two-factor sign-in, invitations, email verification and password reset',
      'Scheduled reports and PDF/Excel exports',
      'Hash-chained audit trail with an integrity check',
    ],
    role:
      'Sole developer. I designed the data model and permission system, built the frontend and server logic, wrote the unit, integration and end-to-end tests, wrote the documentation and deployed it to Vercel.',
    architecture: {
      frontend:
        'Next.js App Router with route groups for auth, the staff app (/o/[org]/…), the client portal (/portal/[org]/…) and platform admin. Domain components (tasks, finance, QA) are built on shared Radix-based UI primitives.',
      backend:
        'Business logic lives in one server module per domain. Forms call server actions that parse input with Zod, load the organization context (user, membership, role, permissions) and call a server function. That function checks permissions and tenant scope, writes inside a transaction, appends to the audit trail and sends notifications.',
      database:
        'PostgreSQL through Prisma (63 models). Every tenant-owned row carries an orgId. TaskHistory and AuditLog are append-only: database triggers reject UPDATE and DELETE. Pure formulas for health and finance live in src/lib/calc and are unit-tested.',
      api:
        'Server actions for mutations, plus route handlers for file downloads (/api/files/:id with access re-check), the calendar feed and the cron endpoint (/api/cron, protected by a bearer secret).',
      auth:
        'Built-in email/password auth with database sessions: a random 256-bit token in an httpOnly cookie, with only its SHA-256 hash stored. Passwords are hashed with bcrypt, password changes revoke other sessions, and TOTP two-factor secrets are encrypted with ENCRYPTION_KEY.',
    },
    security: [
      'Server-side authorization on every function; hidden buttons are convenience only',
      'Users without a membership get a 404, so an organization’s existence is never revealed',
      'Rate limiting on sign-in, registration, password reset and verification emails',
      'Upload checks: extension allow-list, MIME match, magic bytes, size limit, random storage keys',
      'Downloads re-check access and send nosniff plus a sandboxed CSP',
    ],
    diagram: [
      { title: 'Clients', items: ['Staff app /o/[org]', 'Client portal', 'Super admin'] },
      { title: 'Next.js server', items: ['Server actions + Zod', 'Org context & permissions', 'Domain services'] },
      { title: 'Data', items: ['PostgreSQL (Prisma)', 'Append-only audit chain', 'File storage'] },
      { title: 'Jobs', items: ['Reminders', 'Budget alerts', 'Scheduled reports'] },
    ],
    challenges: [
      'Proving tenant isolation: integration tests call server functions directly with low-privilege contexts to show that restricted actions fail.',
      'Making performance figures fair: delays caused by blocked dependencies, client decisions or scope changes are recorded as excused and never counted against the employee.',
      'Running background jobs on serverless hosting: the same job runner can be triggered by cron, by an authenticated HTTP endpoint or in-process.',
    ],
    decisions: [
      'Health is derived from data with configurable thresholds instead of being a status field people edit.',
      'The audit log is hash-chained per organization under an advisory lock, so tampering can be detected.',
      'Email and cloud storage are optional and off by default, so the app runs with no paid services.',
    ],
    lessons: [
      'Authorization belongs in the server function, not in the UI. Testing it directly is what makes it trustworthy.',
      'Append-only tables enforced by the database are simpler to trust than rules enforced only in application code.',
    ],
  },
  {
    slug: 'bevsupply',
    tablet: './img/tablet/bevsupply.webp',
    name: 'BevSupply',
    script: 'Wholesale',
    display: 'B2B E-Commerce',
    category: 'B2B beverage e-commerce platform',
    tags: ['web', 'fullstack'],
    summary:
      'A B2B wholesale store for a beverage distributor, with bulk pricing tiers, coupons, Stripe checkout, order tracking and a role-based Express + MySQL API.',
    liveUrl: 'https://e-commerce-frontend-eta-lac.vercel.app',
    repoUrl: GH + 'E-Commerce',
    status: 'Live',
    cover: img('bevsupply/home'),
    gallery: [
      { src: img('bevsupply/home'), caption: 'Storefront home page' },
      { src: img('bevsupply/search'), caption: 'Search results with filters' },
      { src: img('bevsupply/category'), caption: 'Category browsing' },
      { src: img('bevsupply/bulk-tier'), caption: 'Bulk pricing tier applied at 48 units' },
      { src: img('bevsupply/coupon'), caption: 'Coupon applied in the cart' },
      { src: img('bevsupply/cart'), caption: 'Cart and order summary' },
    ],
    mobile: [img('bevsupply/m-home'), img('bevsupply/m-menu')],
    stack: {
      Frontend: ['Next.js (App Router)', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Query', 'Zustand'],
      Backend: ['Node.js', 'Express.js', 'TypeScript', 'REST API', 'RBAC middleware'],
      Database: ['MySQL (Aiven)', 'SQL schema + seed'],
      Integrations: ['Stripe Checkout + webhooks'],
      Infrastructure: ['Vercel (frontend)', 'Render (API)', 'render.yaml blueprint'],
    },
    problem:
      'A distributor sells to retailers, hotels, restaurants and individuals. Each buys in different quantities, so pricing, payment and delivery tracking cannot work like a normal consumer store.',
    solution:
      'A storefront with bulk pricing tiers, coupons and several payment methods, backed by an Express API that enforces roles for customers, sales agents, warehouse, delivery, suppliers, finance and admins.',
    users: ['Retailers, supermarkets, hotels, restaurants and cafés', 'Individual customers', 'Warehouse, delivery, finance and admin staff'],
    challenge:
      'Take real card payments without card data touching the servers, and never leave stock reserved by orders that were not paid.',
    approach:
      'Orders start as payment pending and go to Stripe’s hosted page. A webhook confirms payment, and unpaid card orders are cancelled after 30 minutes with their stock released.',
    steps: ['Catalogue', 'Cart', 'Checkout', 'Fulfil'],
    results: [
      { value: '8', label: 'user roles in the RBAC model' },
      { value: '3', label: 'hosted services' },
      { value: '30 min', label: 'unpaid-order release' },
    ],
    features: [
      'Product catalogue with categories, search and filters',
      'Product pages with gallery, nutrition information and reviews',
      'Cart with bulk pricing tiers and coupon codes',
      'Checkout with card (Stripe), bank transfer, mobile money, cash on delivery and other methods',
      'Order tracking timeline',
      'Customer dashboard: orders, invoices, wishlist, addresses and reward points',
      'JWT access and refresh token authentication',
      'Back-office API for products, suppliers, inventory, orders, deliveries and promotions',
    ],
    role:
      'Sole developer. I built the Next.js storefront and the Express API, designed the MySQL schema, integrated Stripe and deployed across Vercel, Render and Aiven.',
    architecture: {
      frontend:
        'Next.js App Router with TypeScript. React Query holds server state and Zustand holds cart and UI state. The site proxies /api/* to the backend, so no CORS setup is needed. It also falls back to built-in catalogue data while the free API instance wakes up.',
      backend:
        'Express + TypeScript organised into routes → controllers, with auth, validation and error middleware, an asyncHandler wrapper and a typed ApiError. Modules: auth, catalog, products, orders and payments.',
      database:
        'MySQL with a versioned schema.sql and seed. On first start the API creates the tables and loads the catalogue automatically (autoSetup).',
      api:
        'REST endpoints under /api, including a health check and a Stripe webhook that handles checkout.session.completed, async_payment_succeeded and expired events.',
      auth:
        'JWT access tokens with refresh tokens. Role-based access control middleware covers Guest, Customer, Sales Agent, Warehouse Manager, Delivery Driver, Supplier, Finance and Super Admin.',
    },
    security: [
      'Card details are handled only on Stripe’s hosted page',
      'Webhook signatures are verified with the endpoint secret',
      'Staff accounts use an admin password set through environment variables, not hard-coded',
      'Request validation middleware on API routes',
    ],
    diagram: [
      { title: 'Browser', items: ['Next.js storefront', 'Customer dashboard'] },
      { title: 'Vercel', items: ['/api/* proxy', 'Seed-data fallback'] },
      { title: 'Render API', items: ['Express routes', 'JWT + RBAC', 'Controllers'] },
      { title: 'Services', items: ['MySQL (Aiven)', 'Stripe Checkout'] },
    ],
    challenges: [
      'Free hosting sleeps: the storefront falls back to built-in product data so pages still render during the API’s cold start.',
      'Payment confirmation is handled on return and through the webhook, so an order is confirmed even if the customer closes the tab.',
    ],
    decisions: [
      'Split frontend and API into a monorepo so they can be deployed and scaled independently.',
      'Used a Vercel rewrite proxy instead of CORS to keep the API origin hidden from the browser.',
    ],
    lessons: [
      'Design for the slowest part of the stack. The fallback data made the free-tier deployment usable.',
      'Payment flows need a recovery path for every state: pending, paid, expired and retried.',
    ],
  },
  {
    slug: 'brandai',
    tablet: './img/tablet/brandai.webp',
    name: 'Brand AI',
    script: 'Generative',
    display: 'AI Marketing Platform',
    category: 'AI-powered branding & marketing SaaS',
    tags: ['web', 'fullstack', 'saas', 'ai'],
    summary:
      'Users describe their business once, and nine AI studios reuse that approved context to produce business plans, brand identities, marketing strategies, social content, designs and websites.',
    liveUrl: 'https://brandai-app.vercel.app',
    repoUrl: GH + 'BrandAI',
    status: 'Live',
    cover: img('brandai/landing'),
    gallery: [{ src: img('brandai/landing'), caption: 'Landing page' }],
    mobile: [img('brandai/m-landing')],
    stack: {
      Frontend: ['Next.js 16 (App Router)', 'React 19', 'Tailwind CSS 4', 'shadcn/ui (Radix)', 'React Hook Form + Zod'],
      Backend: ['Next.js route handlers (/api/v1)', 'Auth.js (NextAuth v4)', 'Cron endpoint'],
      Database: ['MySQL 8', 'Prisma 7 (59 models)'],
      'AI & integrations': ['Google Gemini (default, free tier)', 'Anthropic SDK', 'OpenRouter / Groq / Ollama fallbacks', 'S3-compatible storage', 'Resend email', 'Signed webhooks, Telegram, Facebook Pages'],
      Testing: ['Vitest unit + integration', 'Playwright E2E', 'Docker Compose'],
    },
    problem:
      'Small businesses need a business plan, a brand, a marketing plan, social content, designs and a website. Typical AI tools generate each piece from scratch, so the results contradict each other.',
    solution:
      'An approved, versioned business profile and brand identity are stored once and reused as context by every studio. Each output is editable, versioned and can be regenerated.',
    users: ['Founders launching a business', 'Small businesses without a marketing team', 'Agencies managing several brands'],
    challenge:
      'Keep AI output consistent across many features while staying free to run and never presenting sample data as real AI output.',
    approach:
      'A provider layer with configurable fallbacks (Gemini, then free OpenRouter models), structured schemas for every generation, and a mock provider that labels its results and is refused in production.',
    steps: ['Describe', 'Approve', 'Generate', 'Publish'],
    results: [
      { value: '9', label: 'AI studios' },
      { value: '59', label: 'database models' },
      { value: '4', label: 'social platforms covered' },
    ],
    features: [
      'Business Launch Studio: idea analysis, names, audience, competitors, business model and plan',
      'Brand Identity Studio: voice, taglines, palettes with contrast checks, typography and editable vector logos',
      'Marketing Strategy Studio: personas, channels, budget with computed totals, KPIs and exports',
      'Social Media Studio: monthly plan, content calendar and posts for Instagram, Facebook, TikTok and LinkedIn',
      'Creative Design Studio: posters, flyers and ads drawn as vector art with SVG/PNG/PDF export',
      'Website Builder: sites published at /sites/:slug or a DNS-verified custom domain',
      'Stationery & merchandise artwork, plus invoices and quotations with totals calculated in code',
      'Calendar & automation with approval modes, email campaigns and signed webhooks',
      'Analytics with cookieless page-view counting and AI recommendations based only on computed numbers',
    ],
    role:
      'Sole developer. I designed the multi-studio architecture, built the AI provider layer, the data model and every studio UI, and set up testing and deployment.',
    architecture: {
      frontend:
        'Next.js App Router with (auth) and (app) route groups. A shadcn/ui design system and a schema-driven structured viewer/editor display and edit AI output consistently across studios.',
      backend:
        'Each studio is a module in src/modules/<studio> with its own schemas, prompts, services and UI: launch, brand, strategy, social, design, website, stationery, automation and analytics. REST route handlers live under /api/v1.',
      database:
        'MySQL 8 through Prisma 7 (59 models) with workspaces and roles. Generated artefacts are versioned, and every query is scoped to the workspace.',
      api:
        'Versioned /api/v1 handlers. Optional integrations return 503 SERVICE_NOT_CONFIGURED until configured. Scheduled publishing runs from POST /api/v1/cron/run protected by CRON_SECRET.',
      auth:
        'Auth.js (NextAuth v4) sessions, workspaces with roles and workspace data isolation. Password-reset email goes to the console only in development; production refuses that setting.',
    },
    security: [
      'Workspace-level data isolation',
      'Mock AI output is labelled as sample data and refused in production',
      'Outgoing webhooks are signed',
      'Email campaigns only go to a consent-based audience',
    ],
    diagram: [
      { title: 'Studios', items: ['Launch → Brand', 'Strategy → Social', 'Design → Website'] },
      { title: 'Approved context', items: ['Business profile', 'Brand identity', 'Versions'] },
      { title: 'AI layer', items: ['Gemini (default)', 'OpenRouter fallback', 'Structured schemas'] },
      { title: 'Data & delivery', items: ['MySQL (Prisma)', 'S3 storage', 'Webhooks / email'] },
    ],
    challenges: [
      'Keeping studios consistent: each one reads the approved profile and brand rather than free-form prompts.',
      'Running on free AI quotas: a fallback chain keeps features working when one provider’s quota runs out.',
      'Analytics without third-party trackers: published sites count page views without cookies.',
    ],
    decisions: [
      'Calculate numbers such as invoice totals and budgets in code, never by the model.',
      'Build the project in reviewed phases (Phase 10 complete) instead of shipping every studio at once.',
    ],
    lessons: [
      'AI features need the same engineering as anything else: validation, versioning, fallbacks and honest labelling.',
    ],
  },
  {
    slug: 'cinevault',
    tablet: './img/tablet/cinevault.webp',
    name: 'CineVault',
    script: 'Discovery',
    display: 'Movie & TV Hub',
    category: 'Movie & TV discovery platform',
    tags: ['web', 'fullstack'],
    summary:
      'Browse trending titles, search movies, shows and people, watch official trailers, keep watchlists and see where each title can be watched legally in your region.',
    liveUrl: 'https://cinevault-sigma-gold.vercel.app',
    repoUrl: GH + 'Rue',
    status: 'Live',
    cover: img('cinevault/home'),
    showcase: './img/responsive/cinevault.webp',
    gallery: [
      { src: img('cinevault/home'), caption: 'Home page with rotating hero and live rows' },
      { src: img('cinevault/search'), caption: 'Unified search for movies, TV and people' },
      { src: img('cinevault/details'), caption: 'Title details with ratings and Where to Watch' },
    ],
    mobile: [img('cinevault/m-home')],
    stack: {
      Frontend: ['Next.js 15 (App Router)', 'React', 'JavaScript / JSX', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
      Backend: ['Route handlers (internal REST API)', 'Service layer per provider', 'In-memory TTL/LRU cache'],
      Database: ['PostgreSQL', 'Prisma 6'],
      Integrations: ['TMDB', 'OMDb', 'YouTube', 'Watchmode / JustWatch'],
      Testing: ['Vitest', 'Playwright smoke tests', 'Mock provider servers'],
    },
    problem:
      'Finding something to watch means jumping between trailer sites, rating sites and streaming services, and many sites point people to illegal streams.',
    solution:
      'One discovery hub that combines catalogue data, ratings and official trailers, with legal where-to-watch links for the viewer’s region (Ethiopia by default).',
    users: ['Movie and TV fans', 'Viewers looking for legal streaming options in their region'],
    challenge:
      'Combine four external APIs with different shapes, quotas and failure modes without the page breaking when one of them is down.',
    approach:
      'Every provider sits behind its own service module and is normalised into shared shapes. Calls go through a de-duplicating cache with timeouts and one retry.',
    steps: ['Fetch', 'Normalise', 'Cache', 'Render'],
    results: [
      { value: '4', label: 'external data providers' },
      { value: '180', label: 'API requests / min per IP' },
      { value: '1 file', label: 'to swap a provider' },
    ],
    features: [
      'Home rows for trending, popular, top-rated, upcoming and recommended titles',
      'Discovery filters: genre, year, rating, popularity, language and release-date range, with infinite scroll',
      'Debounced typeahead search with keyboard navigation and search history',
      'Detail pages with cast, crew, IMDb, Rotten Tomatoes and Metacritic ratings, and seasons and episodes for TV',
      'Accessible trailer modal (youtube-nocookie, focus trap, Esc to close)',
      'Region-aware Where to Watch grouped into subscription, free, rent and buy',
      'Multiple watchlists with statuses and notes, favourites, history and ratings',
      'Rule-based recommendations that explain each pick (“Because you liked X”)',
    ],
    role:
      'Sole developer. I built the service layer, caching, auth, library features and UI, and deployed the app on Vercel with Prisma Postgres.',
    architecture: {
      frontend:
        'Server components render pages. Client widgets such as search, the trailer player and library actions use Zustand stores and are wrapped in error boundaries.',
      backend:
        'lib/services contains tmdb, omdb, youtube, watchmode, streaming-availability, movie-search, recommendation, catalog and library services. normalize.js converts provider data into CineVault’s own shapes.',
      database:
        'PostgreSQL with Prisma for users, watchlists, favourites, history, ratings and search history. Every library query is scoped by userId.',
      api:
        'Internal REST API with a consistent JSON envelope, Zod-validated input and s-maxage cache headers on public responses.',
      auth:
        'Auth.js v5 credentials with JWT sessions and bcrypt hashing. Password-reset tokens are SHA-256 hashed, expire after one hour and can be used once.',
    },
    security: [
      'API keys are read only on the server (server-only guard), never with a NEXT_PUBLIC_ prefix',
      'Rate limits: 180 req/min per IP on /api, 15 per 15 min on auth routes, plus per-account login throttling',
      'Another user’s library item returns 404',
      'The reset response is identical whether or not the account exists',
    ],
    diagram: [
      { title: 'UI', items: ['Server components', 'Zustand widgets'] },
      { title: 'API & services', items: ['Route handlers + Zod', 'Catalog orchestrator', 'Recommendation engine'] },
      { title: 'Cache', items: ['TTL/LRU + de-dupe', 'Next data cache'] },
      { title: 'Sources', items: ['TMDB · OMDb', 'YouTube · Watchmode', 'PostgreSQL'] },
    ],
    challenges: [
      'API quotas: cache lifetimes range from 10 minutes for trending to 24 hours for YouTube search.',
      'Partial failure: each server-rendered row fails on its own with an inline message instead of breaking the page.',
    ],
    decisions: [
      'No hosting, scraping or embedding of copyrighted films: only metadata, official trailers and links to licensed providers.',
      'Titles available in other countries are labelled as information, never shown as available locally.',
    ],
    lessons: ['Isolating every third-party API behind its own adapter is what makes resilience and testing practical.'],
  },
  {
    slug: 'her-solution',
    tablet: './img/tablet/her-solution.webp',
    name: 'Her Solution',
    script: 'Safety-first',
    display: 'Support PWA',
    category: 'Confidential GBV reporting & support app',
    tags: ['web', 'fullstack', 'ai', 'mobile'],
    summary:
      'An installable mobile web app that helps women in Ethiopia get guidance, report gender-based violence confidentially, keep tamper-evident evidence and reach support services.',
    liveUrl: 'https://hersolution.vercel.app',
    repoUrl: GH + 'BruhEnat',
    status: 'Live (hackathon project)',
    cover: img('hersolution/desktop'),
    gallery: [{ src: img('hersolution/desktop'), caption: 'Unlocked home screen on desktop' }],
    mobile: [img('hersolution/m-calculator'), img('hersolution/m-unlocked')],
    stack: {
      Frontend: ['Vanilla JavaScript', 'HTML / CSS', 'Progressive Web App (manifest + service worker)', 'Web Speech (voice in/out)'],
      Backend: ['Node.js 22 HTTP server', 'Vercel serverless function'],
      Database: ['Upstash Redis (Vercel KV)'],
      'AI & integrations': ['Anthropic Claude API (triage + guidance)', 'Geolocation, SMS links'],
    },
    problem:
      'Women facing violence often cannot safely keep a support app on a phone that someone else checks, may not read easily, and are asked to retell their story many times.',
    solution:
      'A mobile web app that installs and looks like a calculator until a PIN is typed. It offers voice guidance in English, Amharic and Afaan Oromoo (the AI assistant also answers in Tigrinya), anonymous encrypted reports, an evidence vault and a caseworker dashboard.',
    users: ['Women and girls in Ethiopia', 'Witnesses reporting on someone’s behalf', 'Caseworkers and responders'],
    challenge:
      'Make reporting safe for a person whose phone may be watched, and keep identifying information away from the AI.',
    approach:
      'A calculator disguise, quick exit and auto-locking vault on the client, AES-256-GCM encryption of reports on the server, and AI triage that never receives the survivor’s name or phone number.',
    steps: ['Disguise', 'Report', 'Triage', 'Support'],
    results: [
      { value: '3', label: 'interface & voice languages (EN · AM · OM)' },
      { value: 'AES-256', label: 'report encryption' },
      { value: 'SHA-256', label: 'evidence fingerprints' },
    ],
    features: [
      'Pink calculator disguise with secret PIN, quick exit and erase-all',
      'Anonymous reports with a case ID and access code to follow up',
      'Offline reports queued on the phone and sent when back online',
      'Encrypted evidence vault with a SHA-256 fingerprint on every entry',
      'AI case triage for caseworkers, plus a rule-based risk score that works without AI',
      'AI assistant in Amharic, Afaan Oromoo, Tigrinya and English, recommending only listed services',
      'Silent alarm through a PIN or code word, and a live responder feed',
      'SOS with GPS location, safe-walk timer and fake incoming call',
      'Service directory with one-tap calling and distance sorting',
    ],
    role:
      'Developer of the hackathon entry (track: Reporting GBV & Accessing Support). I built the PWA, the Node.js API, the AI prompts and the caseworker dashboard, and deployed it on Vercel.',
    architecture: {
      frontend:
        'Dependency-free PWA: app.js, features.js and modules for i18n, voice recording and the fake call, cached by a service worker so core features work offline.',
      backend:
        'A Node.js server (server/server.js) and a shared request handler (lib/handler.js) exposed as a Vercel function (api/index.js). The Anthropic SDK is the only runtime dependency.',
      database:
        'Upstash Redis through the Vercel Marketplace stores encrypted reports and case messages. The evidence vault stays on the phone.',
      api:
        'JSON endpoints for reports, case follow-up, messaging, SOS alerts and AI chat or triage. Each report is triaged with a risk level, danger signs and referrals.',
      auth:
        'Survivors are anonymous by default and follow up with a case ID and access code. Caseworkers use a separate dashboard.',
    },
    security: [
      'Reports encrypted at rest with AES-256-GCM',
      'Name and phone are never sent to the AI',
      'The vault locks itself when she leaves the app',
      'The AI recommends only services from the built-in directory, so it never invents phone numbers',
    ],
    diagram: [
      { title: 'Phone (PWA)', items: ['Calculator disguise', 'Encrypted vault', 'Offline queue'] },
      { title: 'Vercel function', items: ['Node.js handler', 'Report encryption'] },
      { title: 'Services', items: ['Claude API (triage)', 'Upstash Redis'] },
      { title: 'Responders', items: ['Caseworker dashboard', 'Live SOS feed'] },
    ],
    challenges: [
      'Designing for the person watching the phone as well as the person using it: nothing visible changes when a silent alarm is triggered.',
      'Offline-first behaviour: reports and alerts are stored and sent when connectivity returns.',
    ],
    decisions: [
      'No framework: a small vanilla JS bundle loads fast on low-end phones and slow networks.',
      'A rule-based risk score runs instantly, with AI as an optional enhancement rather than a dependency.',
    ],
    lessons: ['Privacy is a product requirement here, not a setting. It shaped the UI, the API and what the AI is allowed to see.'],
  },
  {
    slug: 'paysure',
    tablet: './img/tablet/paysure.webp',
    name: 'PaySure',
    script: 'Fintech',
    display: 'Verification SaaS',
    category: 'Payment verification SaaS',
    tags: ['web', 'fullstack', 'saas'],
    summary:
      'A multi-tenant platform where businesses verify customer payments through provider integrations, with receipt upload, OCR prefill, duplicate protection and an immutable audit trail.',
    liveUrl: null,
    repoUrl: GH + 'NehasPay',
    status: 'In development: Phase 5 complete, not publicly hosted',
    cover: img('paysure/dashboard'),
    showcase: './img/responsive/paysure.webp',
    gallery: [
      { src: img('paysure/dashboard'), caption: 'Business dashboard (sandbox data)' },
      { src: img('paysure/landing'), caption: 'Marketing landing page' },
    ],
    mobile: [img('paysure/m-landing'), img('paysure/m-dashboard')],
    stack: {
      Frontend: ['Next.js 15 (App Router)', 'React 19', 'JavaScript / JSX', 'Tailwind CSS 4', 'shadcn/ui', 'Recharts'],
      Backend: ['Server actions + service layer', 'Redis + BullMQ worker', 'Tesseract OCR / Poppler', 'ClamAV scanning'],
      Database: ['PostgreSQL 16', 'Prisma 6', 'Database triggers'],
      Security: ['Argon2id', 'Database sessions', 'RBAC', 'AES-256-GCM file encryption'],
      Testing: ['Vitest integration on real PostgreSQL', 'Playwright E2E suites'],
    },
    problem:
      'Businesses accept bank-transfer and mobile-money payments based on screenshots, which can be edited, forged or reused.',
    solution:
      'Verification goes through the payment provider. Receipt OCR only prefills the request; the provider’s answer decides the outcome, and every attempt is recorded permanently.',
    users: ['Merchants and businesses accepting transfers', 'Finance and operations teams', 'Developers (public API planned)'],
    challenge:
      'Make it impossible to mark an unverified payment as verified, or to process the same transaction twice, even under concurrent submissions.',
    approach:
      'A unique index per business, provider and reference, a processing lock with a 60-second expiry, and database triggers that only allow VERIFIED when it is linked to a verified, immutable attempt.',
    steps: ['Upload', 'Extract', 'Verify', 'Audit'],
    results: [
      { value: '145/145', label: 'integration tests (Phase 5 test report)' },
      { value: '24/24', label: 'receipt E2E checks' },
      { value: '7', label: 'explicit verification outcomes' },
    ],
    features: [
      'Verify by transaction ID or uploaded receipt',
      'Receipt pipeline: magic-byte validation, malware scan, EXIF stripping, OCR and field extraction with confidence',
      'Review queue for uncertain fields, with every correction logged',
      'Outcomes: verified, mismatch, not found, failed, pending, provider error and duplicate',
      'Review actions (flag, reject, re-check) that can never promote an unverified payment',
      'Multi-tenant business workspaces with team roles',
      'Dashboard separating live and clearly labelled sandbox data',
    ],
    role:
      'Sole developer. I designed the verification engine, receipt pipeline and database safeguards, and wrote phase-by-phase test reports.',
    architecture: {
      frontend:
        'Next.js App Router with (marketing), (auth), (onboarding) and dashboard route groups, built on shadcn/ui and Recharts.',
      backend:
        'Services for verification, receipts, transactions, tenants, teams, sessions and audit. Provider adapters return FOUND, NOT_FOUND or ERROR and are evaluated by a pure function. OCR can run inline or on a BullMQ worker.',
      database:
        'PostgreSQL via Prisma with business_id on every tenant table and tenantDb(ctx.business.id) for all access. Triggers block UPDATE and DELETE on verification attempts and review actions.',
      api:
        'Route handlers for receipt upload (POST /api/receipts) and the health check. Server actions handle dashboard workflows. A public developer API is planned and marked “Soon” in the UI.',
      auth:
        'Database sessions with Argon2id password hashing, email verification and role-based access control. Rate limiting uses Redis, with an in-memory fallback.',
    },
    security: [
      'File type is decided by content (magic bytes), never by extension or declared MIME type',
      'Malware scanning fails closed',
      'Receipts stored encrypted (AES-256-GCM) or in S3 with SSE',
      'Sub-cent provider amounts are treated as unconfirmable rather than rounded',
    ],
    diagram: [
      { title: 'Business user', items: ['Verify form', 'Receipt upload'] },
      { title: 'Pipeline', items: ['Validate + scan', 'OCR + extract', 'Normalise reference'] },
      { title: 'Engine', items: ['Processing lock', 'Provider adapter', 'Pure evaluation'] },
      { title: 'PostgreSQL', items: ['Immutable attempts', 'Triggers', 'Audit log'] },
    ],
    challenges: [
      'Concurrency: two submissions of the same reference resolve to one processed attempt and one recorded duplicate.',
      'Testing found a sub-cent amount (1500.001) that crashed verification. It is now handled as unconfirmable.',
    ],
    decisions: [
      'OCR is never treated as proof of payment; there is deliberately no VERIFIED receipt status.',
      'Live providers wait for authorization. Until then the sandbox provider is clearly labelled as test data.',
    ],
    lessons: ['Business rules that matter most are enforced twice: in the service layer and in the database.'],
  },
  {
    slug: 'yora-beauty',
    tablet: './img/tablet/yora-beauty.webp',
    name: 'Yora Beauty',
    script: 'Booking',
    display: 'Beauty Marketplace',
    category: 'Salon booking marketplace',
    tags: ['web', 'fullstack', 'saas', 'mobile'],
    summary:
      'A marketplace for Addis Ababa where customers discover and book salons, spas and beauty professionals. Businesses manage bookings and settle platform fees monthly, and admins verify businesses and payments.',
    liveUrl: 'https://beautylux.onrender.com',
    repoUrl: null,
    repoNote: 'Private repository (available on request)',
    status: 'Live',
    cover: img('yora/desktop'),
    showcase: './img/responsive/yora.webp',
    gallery: [
      { src: img('yora/desktop'), caption: 'Account creation with customer / salon owner choice' },
      { src: img('yora/tablet'), caption: 'Tablet layout' },
    ],
    mobile: [img('yora/m-signup')],
    stack: {
      Frontend: ['React 18', 'Vite', 'Ant Design', 'PWA'],
      Backend: ['Node.js 22', 'Express 5', 'Job worker', 'Zod'],
      Database: ['PostgreSQL 16', 'Prisma 6 (66 models)'],
      Mobile: ['Android app (Trusted Web Activity)', 'Built and signed by GitHub Actions'],
      Infrastructure: ['Render + Supabase', 'Docker Compose + Caddy', 'S3-compatible storage'],
      Testing: ['Vitest', 'Supertest', 'Playwright'],
    },
    problem:
      'Customers in Addis Ababa find salons through word of mouth and phone calls, and salons have no simple way to manage bookings or prove they are legitimate.',
    solution:
      'Verified business listings, a booking engine with price snapshots and a tiered fee ledger. Monthly settlement means the platform never holds customer money.',
    users: ['Customers booking beauty services', 'Salons, spas and independent professionals', 'Platform administrators'],
    challenge:
      'Calculate platform fees and settlements correctly every time, and keep bookings consistent when several people book at once.',
    approach:
      'A single server-side fee calculator, exact money parsing, Addis Ababa billing periods, row locking for concurrent decisions and integration tests for every financial rule.',
    steps: ['Verify', 'Discover', 'Book', 'Settle'],
    results: [
      { value: '16', label: 'delivery phases completed' },
      { value: '66', label: 'database models' },
      { value: '61', label: 'Playwright tests written' },
    ],
    features: [
      'Business registration with a one-time fee, evidence upload and admin verification',
      'Business dashboard: profile, services, staff and availability',
      'Customer discovery by category and search, with business profiles',
      'Booking engine with concurrency control and price snapshots',
      'Tiered booking fees, monthly statements, payment allocation and reconciliation',
      'Reminders, grace period, suspension and reactivation',
      'Support messaging and notifications, including phone notifications',
      'Sponsored listings, schools and courses, offers and reviews',
      'Admin reporting, settings and CSV exports',
      'Android app (Trusted Web Activity) and iPhone home-screen install',
    ],
    role:
      'Sole developer across all 16 phases: architecture, API, database, React client, Android packaging, deployment and operations documentation.',
    architecture: {
      frontend:
        'React 18 SPA built with Vite and Ant Design, with design tokens and role-gated business and admin dashboards. It proxies /api to the Express server in development.',
      backend:
        'Express 5 API with structured logging, helmet, CORS, rate limits, central error handling and zod validation. Scheduled jobs run in the API or in a separate worker process.',
      database:
        'PostgreSQL 16 with Prisma (66 models across identity, businesses, bookings, finance, messaging, ads, education and admin) and a safeguards migration with database-level checks.',
      api:
        'REST endpoints for onboarding, discovery, bookings, ledgers, payments, messaging and admin, plus public pricing and fee-estimate endpoints.',
      auth:
        'scrypt password hashes and hashed, revocable sessions (cookie or Bearer), with CSRF protection, role guards and ownership-scoped business endpoints.',
    },
    security: [
      'Uploads: type detected from file bytes, 5 MB limit, SHA-256 recorded, private storage',
      'Reviewer must differ from the submitter and the business owner',
      'Duplicate transaction references blocked by a database index',
      'Audit log entry for every submission and decision',
    ],
    diagram: [
      { title: 'Clients', items: ['React SPA / PWA', 'Android TWA'] },
      { title: 'Express API', items: ['Auth + CSRF + roles', 'Booking engine', 'Fee calculator'] },
      { title: 'Worker', items: ['Reminders', 'Settlement jobs'] },
      { title: 'Data', items: ['PostgreSQL (Prisma)', 'Private file storage'] },
    ],
    challenges: [
      'Concurrent admin decisions are resolved to exactly one outcome with row locking.',
      'An Android app without maintaining a second codebase: a Trusted Web Activity built by CI ships site updates to the app immediately.',
    ],
    decisions: [
      'Customers pay businesses directly, so the platform only bills its own fees.',
      'Fee changes apply only to new registrations; the fee is captured at creation.',
    ],
    lessons: ['Writing tests is half the job. A recorded test run is the evidence.'],
  },
];

// ---- Paid client projects ----
const fiveC = {
  slug: '5c-mentorship',
  tablet: './img/tablet/5c-mentorship.webp',
  logo: './img/logos/5c-mentorship.png',
  name: '5C Mentorship',
  script: 'Learn & earn',
  display: 'Mentorship',
  category: 'Mentorship marketplace · web + Flutter app',
  tags: ['web', 'fullstack', 'mobile', 'client'],
  client: true,
  clientName: '5C Mentorship',
  roleLabel: 'Full-stack developer',
  summary:
    'A mentorship platform where mentors create and run programs, mentees discover and join them, and sponsors fund mentees who cannot pay. Admins review programs, manage users and handle payouts. It runs on the web and in a Flutter mobile app with Android and iOS targets, all on one API.',
  liveUrl: 'https://www.5c-mentorship.com',
  repoUrl: null,
  repoNote: 'Client project: the repository is private.',
  status: 'Live',
  cover: img('5c/guest-home'),
  showcase: './img/responsive/5c.webp',
  gallery: [
    { src: img('5c/guest-home'), caption: 'Public home page' },
    { src: img('5c/mentee-home'), caption: 'Mentee dashboard (demo account)' },
    { src: img('5c/mentor-home'), caption: 'Mentor dashboard with wallet and programs (demo account)' },
    { src: img('5c/mentor-sessions'), caption: 'Session calendar' },
    { src: img('5c/mentor-create-program'), caption: 'Creating a program' },
    { src: img('5c/admin-dashboard'), caption: 'Admin dashboard' },
  ],
  mobile: [img('5c/mobile-home'), img('5c/mobile-search'), img('5c/mobile-program')],
  mobileLabel: 'The web app on a phone',
  app: {
    title: 'The Flutter app',
    note: 'Rendered from the app’s own Flutter code at iPhone size (390 × 844), using the demo data of its test backend. These are not store builds.',
    screens: [
      { src: './img/5c/app-login.webp', caption: 'Log in' },
      { src: './img/5c/app-mentee-home.webp', caption: 'Mentee home: joined programs' },
      { src: './img/5c/app-explore.webp', caption: 'Explore programs, free and paid' },
      { src: './img/5c/app-program.webp', caption: 'Program page: paid content is locked until the fee is paid' },
      { src: './img/5c/app-profile.webp', caption: 'Profile, payments and account settings' },
    ],
  },
  stack: {
    Frontend: ['React 18', 'Vite', 'React Router', 'Redux Toolkit', 'Tailwind CSS', 'Radix UI', 'FullCalendar'],
    Backend: ['Node.js', 'Express', 'Socket.IO', 'Joi validation', 'JWT', 'bcrypt', 'Helmet', 'express-rate-limit', 'node-cron'],
    Database: ['MongoDB'],
    Mobile: ['Flutter', 'Provider', 'Dio', 'socket_io_client', 'Firebase Cloud Messaging'],
    Payments: ['Stripe', 'PayPal'],
    Infrastructure: ['Vercel (web)', 'Render (API)', 'Codemagic pipelines for TestFlight & Google Play (configured)', 'Docker Compose'],
    Testing: ['Playwright (unit, API, E2E, cross-browser)', 'Postman / Newman', 'k6', 'OWASP ZAP'],
  },
  problem:
    'People who want guidance from industry experts and academics have no simple way to find a mentor, pay for a program, or get sponsored when they cannot pay. Mentors need one place to run programs, sessions and payouts.',
  solution:
    'One platform with programs, live sessions, progress assessments, real-time chat, subscriptions and paid programs, sponsorship, mentor wallets and monthly payouts, plus an admin portal for reviews, finance and monitoring.',
  users: ['Mentees', 'Mentors', 'Sponsors', 'Platform admins'],
  challenge:
    'The build received for testing failed all 37 end-to-end cases. Every flow, from registration to payment and payouts, had to work on the web and on phones before launch.',
  approach:
    'A written test workbook drove the fixes: each defect was logged, fixed, and retested, followed by regression runs and a release gate agreed with the client.',
  steps: ['Test', 'Fix', 'Retest', 'Release'],
  results: [
    { value: '38/38', label: 'regression cases passing (latest run)' },
    { value: '281', label: 'defects fixed and closed' },
    { value: '12/12', label: 'release-gate criteria met' },
  ],
  resultsNote: 'From the project’s QA reports (regression REG-003). The Flutter app’s 120 widget and API tests were re-run on 17 Dec 2026 and all pass.',
  features: [
    'Programs with cover images, departments and subjects, free trials and activation fees',
    'Scheduled live sessions with a calendar view and shared materials',
    'Progress assessments every two weeks',
    'Group and direct chat with online status (Socket.IO)',
    'Subscriptions, paid programs, mentor wallet, withdrawals and monthly payouts (Stripe and PayPal)',
    'Sponsorship with history, totals and a wall of fame',
    'In-app, email and push notifications (Firebase Cloud Messaging)',
    'Issue reporting with screenshots and account-removal requests',
    'Admin portal: users, program review, finance, reports and monitoring',
    'Flutter app (Android and iOS targets, about 30 screens) on the same API, with 120 widget and API tests',
  ],
  role:
    'Paid freelance work for the client: development across the web app, API and mobile app, the test workbook and the fixes it led to, and the handover documents (user manuals, QA report, go-live and hosting guides).',
  diagram: [
    { title: 'Clients', items: ['React web app', 'Flutter iOS / Android', 'Admin portal'] },
    { title: 'Express API', items: ['JWT + roles', 'Joi validation', 'Socket.IO chat'] },
    { title: 'Services', items: ['Stripe · PayPal', 'Firebase push', 'Email'] },
    { title: 'Data & jobs', items: ['MongoDB', 'Cron payouts', 'Uploads'] },
  ],
  security: [
    'JWT authentication with bcrypt password hashing',
    'Helmet security headers and rate limiting on the API',
    'Request validation with Joi',
    'Payments tested without live credentials; switching on live PayPal and Stripe was left to the client',
  ],
  lessons: ['A written test workbook with a release gate turns “is it ready?” into a checklist the client can sign off.'],
};

const mawaddah = {
  slug: 'mawaddah',
  tablet: './img/tablet/mawaddah.webp',
  logo: './img/logos/mawaddah.png',
  name: 'Mawaddah',
  script: 'Two families',
  display: 'Matrimonial',
  category: 'Bilingual matrimonial platform · mobile-first',
  tags: ['web', 'fullstack', 'mobile', 'client'],
  client: true,
  clientName: 'Mawaddah',
  roleLabel: 'Full-stack developer',
  summary:
    'A bilingual (English / Amharic) matrimonial platform that runs several matrimonial sites from one deployment, each with its own members, matchmakers and admin. It is a responsive web app designed for phones first, not a native app.',
  liveUrl: 'https://matrimonial-website-woad.vercel.app',
  repoUrl: null,
  repoNote: 'Client project: the repository is private.',
  status: 'Live',
  cover: './img/responsive/mawaddah-desktop.webp',
  showcase: './img/responsive/mawaddah.webp',
  shotNote: 'Taken from a local run of the code with demo data. No member data is shown.',
  gallery: [{ src: './img/responsive/mawaddah-desktop.webp', caption: 'Home page on desktop' }],
  mobile: ['./img/responsive/mawaddah-phone.webp'],
  screens: [
    { src: './img/responsive/mawaddah-phone.webp', caption: 'Home page on a phone (390 px)' },
    { src: './img/responsive/mawaddah-tablet.webp', caption: 'Home page on a tablet (768 px)' },
  ],
  stack: {
    Frontend: ['React', 'Vite', 'React Router', 'Responsive CSS'],
    Backend: ['Node.js', 'Express', 'WebSocket (ws)', 'JWT', 'bcrypt', 'Multer uploads'],
    Database: ['PostgreSQL'],
    Testing: ['Playwright', 'Postman / Newman', 'Selenium', 'k6', 'OWASP ZAP'],
  },
  problem:
    'Families looking for a match want to know the family as well as the person, in their own language, and different communities need their own site with their own matchmakers.',
  solution:
    'One deployment that serves several matrimonial sites. A super-admin creates each site with its own link, branding, religions and ethnicities; members, matchmakers and admins only ever see their own site.',
  users: ['Members and their families', 'Matchmakers', 'Site admins', 'Platform super-admin'],
  challenge:
    'Keep each site’s members, matches, messages and staff completely separate while running everything from one codebase and one database.',
  approach:
    'Every record carries the organization it belongs to, and every API read is scoped to the site the request is for.',
  steps: ['Scope', 'Match', 'Chat', 'Verify'],
  results: [
    { value: '74', label: 'Playwright tests passed' },
    { value: '24', label: 'API assertions, 0 failed' },
    { value: '4', label: 'browsers passed the golden path' },
  ],
  resultsNote: 'Counts copied from the job logs of the CI run on 27 Nov 2026 (commit 0d0e891).',
  features: [
    'Several matrimonial sites from one deployment, each with its own link, branding, members, matchmakers and admin',
    'Every record is scoped to its site: members never see another site’s members, matches or messages',
    'English / Amharic toggle that switches the whole interface live',
    '12-step registration wizard with per-step validation and draft autosave',
    'Preference-based matching with a 0–100% compatibility score and the reasons behind it',
    'Real-time chat over WebSocket with typing indicators, presence and read receipts',
    'Family profiles and family-to-family connections',
    'Mobile navigation and layouts designed for small screens first; respects reduced-motion settings',
  ],
  role: 'Paid freelance work for the client: front end, API, matching, real-time chat and the automated test suite.',
  diagram: [
    { title: 'Phone / browser', items: ['React SPA', 'Site link /#/o/:site', 'EN / AM'] },
    { title: 'Express API', items: ['JWT auth + roles', 'Site-scoped reads', 'Matching engine'] },
    { title: 'Real time', items: ['WebSocket chat', 'Presence & receipts'] },
    { title: 'Data', items: ['PostgreSQL', 'Photo uploads'] },
  ],
  security: [
    'Passwords hashed with bcrypt; JWT sessions',
    'Organization-scoped reads on every API route',
    'OWASP ZAP baseline scan: 0 failures, 6 warnings, 65 passed',
  ],
};

const afur = {
  slug: 'afur',
  tablet: './img/tablet/afur.webp',
  logo: './img/logos/afur.svg',
  name: 'AFUR Management System',
  script: 'Point of sale',
  display: 'AFUR',
  category: 'Shop management & POS for an auto-glass importer',
  tags: ['web', 'fullstack', 'client'],
  client: true,
  clientName: 'AFUR Import PLC',
  roleLabel: 'Full-stack developer',
  summary:
    'Complete shop management for AFUR Import PLC, a windshield business: POS, inventory, purchases, expenses, customers, suppliers, staff, cash-drawer shifts and analytics.',
  liveUrl: 'https://afur-management-system.vercel.app',
  repoUrl: GH + 'AFUR-Management--System',
  status: 'Live',
  cover: img('afur/desktop'),
  showcase: './img/responsive/afur.webp',
  shotNote: 'Taken from a local run of the code with its sample products and demo sales.',
  gallery: [
    { src: img('afur/desktop'), caption: 'Dashboard: revenue, profit, unpaid sales, best sellers and low-stock alerts' },
  ],
  mobile: [img('afur/phone')],
  stack: {
    Frontend: ['React 18', 'Vite', 'React Router', 'Recharts'],
    Backend: ['Node.js', 'Express', 'JWT', 'Mongoose'],
    Database: ['MongoDB (Atlas)'],
    Infrastructure: ['Vercel (front end)', 'Render (API)'],
  },
  problem:
    'A windshield shop needs to sell, track stock by vehicle and glass type, follow unpaid invoices and close the cash drawer each day, without separate spreadsheets.',
  solution:
    'One web app covering the whole shop: a POS with split payments and offline mode, inventory with a stock-movement audit trail, purchases that update cost prices, expenses, staff commissions, shifts and profit reports.',
  users: ['Shop owner', 'Sales staff', 'Cashier'],
  challenge: 'Keep selling when the internet drops, without creating duplicate sales when the connection comes back.',
  approach:
    'Offline sales are queued in the browser and synced automatically; each carries an offline ID, so the API returns the existing sale instead of creating a duplicate.',
  steps: ['Sell', 'Stock', 'Collect', 'Report'],
  results: [
    { value: '11', label: 'app sections, POS to reports' },
    { value: '5', label: 'payment methods with split payments' },
    { value: '15%', label: 'VAT toggle on each sale' },
  ],
  features: [
    'POS: search by code, name, vehicle or category; line and order discounts; VAT 15% toggle',
    'Cash, card, mobile wallet, PayPal and bank transfer, with split payments and drafts',
    'Offline mode: sales queue in the browser and sync automatically',
    'Printable and emailed receipts',
    'Clickable PAID / UNPAID badges, partial payments, and voids that return stock',
    'Windshield categories, reorder levels, low-stock alerts, transfers and a stock-movement audit trail',
    'Purchase orders: receiving one adds stock and updates the cost price',
    'Customers, suppliers, staff performance and commission',
    'Cash-drawer shifts: expected vs counted cash',
    'P&L, sales trends, best sellers and slow movers',
  ],
  role: 'Paid freelance work for AFUR Import PLC: I built the React front end, the Express API and the MongoDB data model, and deployed it.',
  diagram: [
    { title: 'Browser', items: ['React SPA', 'Offline sale queue'] },
    { title: 'Express API', items: ['JWT auth', 'Sales · stock · purchases', 'Reports'] },
    { title: 'Data', items: ['MongoDB', 'Stock movements'] },
  ],
  security: ['Single admin login from environment variables, with JWT sessions', 'CORS restricted to the deployed front end'],
};

// ---- Independent projects ----
const xer = {
  slug: 'xer-store',
  tablet: './img/tablet/xer-store.webp',
  name: 'Xer Store',
  script: 'Many stores',
  display: 'Marketplace',
  category: 'Multi-store marketplace for resellers',
  tags: ['web', 'fullstack'],
  summary:
    'A multi-store marketplace for resellers who bring products from Shein, Amazon and other sources and sell them locally. Sellers open their own stores; shoppers buy from several stores in one cart.',
  liveUrl: null,
  repoUrl: GH + 'Xer-Store',
  status: 'Built: runs on Cloudflare Workers or Node.js',
  cover: img('xer/desktop'),
  showcase: './img/responsive/xer.webp',
  shotNote: 'Taken from a local run of the code with its built-in sample data.',
  gallery: [{ src: img('xer/desktop'), caption: 'Home: stores first, then products by category' }],
  mobile: [img('xer/phone')],
  stack: {
    Backend: ['Node.js 22', 'Express 5', 'Cloudflare Workers'],
    Database: ['Cloudflare D1 (SQLite)'],
    Frontend: ['HTML', 'CSS', 'JavaScript'],
    Testing: ['Node test runner'],
  },
  problem: 'Local resellers sell imported products through chats, with no shop, no stock count and no way for buyers to track an order.',
  solution:
    'Each seller opens a store and lists products as “available now” (stock counts down) or “by order”. A cart across stores becomes one order per store, tracked by code and phone number.',
  users: ['Resellers', 'Shoppers'],
  challenge: 'One cart can hold items from several stores, but each store must receive and manage only its own order.',
  approach: 'Checkout splits the cart into one order per store; cancelling puts in-stock items back in stock.',
  steps: ['List', 'Shop', 'Split', 'Track'],
  results: [
    { value: '7', label: 'order statuses' },
    { value: '2', label: 'runtimes from one codebase' },
    { value: 'Free', label: 'Cloudflare plan it runs on' },
  ],
  features: [
    'Seller stores with name, logo, phone / WhatsApp, city and colour',
    'Available-now products with stock that counts down; by-order products with delivery estimates',
    'Filters by category, availability, source and price, plus search',
    'Cross-store cart that becomes one order per store',
    'Order tracking by code and phone: New → Confirmed → Ordered → Arrived → Out for delivery → Delivered',
    'Sample data for a full demo; switched off with one setting before launch',
  ],
  role: 'Sole developer: data model, API, storefront, seller area and deployment setup.',
  diagram: [
    { title: 'Browser', items: ['Storefront', 'Seller area', 'Order tracking'] },
    { title: 'Server', items: ['Express (Node.js)', 'or Cloudflare Worker'] },
    { title: 'Data', items: ['Cloudflare D1', 'Photos in D1'] },
  ],
};

const erp = {
  slug: 'aifa-erp',
  tablet: './img/tablet/aifa-erp.webp',
  name: 'Aifa Foods ERP',
  script: 'Farm to shelf',
  display: 'ERP',
  category: 'Manufacturing ERP (Odoo 17 add-ons)',
  tags: ['web', 'fullstack'],
  typeLabel: 'Proposal build for a client',
  summary:
    'Seven custom Odoo 17 Community modules for Aifa Foods, an Ethiopian dried-fruit producer: farm-gate sourcing, dehydration BOMs with yield control, HACCP quality gates, farm-to-shelf traceability, retail consignment and ESG reporting.',
  liveUrl: 'https://erp-manufacturing-management.vercel.app',
  repoUrl: GH + 'ERP-manufacturing-management',
  status: 'Proposal v3.0: modules built and verified',
  cover: img('erp/desktop'),
  showcase: './img/responsive/erp.webp',
  shotNote: 'The proposal site (Next.js), from a local run of the code.',
  gallery: [{ src: img('erp/desktop'), caption: 'Proposal site presenting the build' }],
  mobile: [img('erp/phone')],
  stack: {
    ERP: ['Odoo 17 Community', 'Python', 'PostgreSQL'],
    Infrastructure: ['Docker Compose', 'Demo and smoke-test scripts'],
    'Proposal site': ['Next.js', 'Vercel'],
  },
  problem:
    'A fruit dehydration plant sourcing from 200+ smallholder farmers needs to know yields, quality and where each pouch came from; stock Odoo does not model this.',
  solution:
    'Seven add-on modules that turn Odoo Community into a dehydration plant system, with quality gates that actually block stock and a traceability lookup from pouch back to farm.',
  users: ['Plant managers', 'Quality staff', 'Sourcing officers', 'Retail partners'],
  challenge: 'One fresh-to-dry ratio does not fit pineapple, mango and tomato.',
  approach: 'Three-stage dehydration BOMs with per-fruit yield control instead of one fixed ratio.',
  steps: ['Source', 'Process', 'Check', 'Trace'],
  results: [
    { value: '7', label: 'modules built and verified' },
    { value: '26', label: 'requirements implemented' },
    { value: '0 ETB', label: 'software licence cost' },
  ],
  features: [
    'Farm-gate sourcing from outgrowers',
    'Three-stage dehydration BOMs with real yield control',
    'HACCP quality gates that block stock',
    'Farm-to-shelf traceability lookup',
    'Retail consignment',
    'ESG impact reporting',
    'One-command demo: database in ETB, all modules installed, a full seeded cycle and a smoke test',
  ],
  role: 'Sole developer: module design and code, demo tooling, documentation and the proposal site.',
  diagram: [
    { title: 'Odoo 17', items: ['aifa_sourcing', 'aifa_processing', 'aifa_quality'] },
    { title: 'Add-ons', items: ['aifa_traceability', 'aifa_consignment', 'aifa_impact'] },
    { title: 'Data', items: ['PostgreSQL', 'Filestore'] },
    { title: 'Web', items: ['Next.js proposal site', 'Trace lookup proxy'] },
  ],
};

const ancharo = {
  slug: 'rebuild-ancharo',
  tablet: './img/tablet/rebuild-ancharo.webp',
  name: 'Rebuild Ancharo',
  script: 'Our city',
  display: 'Ancharo',
  category: 'Fundraising & community website',
  tags: ['web'],
  summary:
    'A bilingual (English / Amharic) campaign site to raise money and renew the city of Ancharo, with donor receipt uploads, community votes, volunteering, project pledges and an admin panel.',
  liveUrl: 'https://ancharo.vercel.app',
  repoUrl: GH + 'Ancharo',
  status: 'Live',
  cover: img('ancharo/desktop'),
  showcase: './img/responsive/ancharo.webp',
  shotNote: 'Taken from a local run without the live database, so the fundraising total shows 0.',
  gallery: [{ src: img('ancharo/desktop'), caption: 'Home page with the fundraising panel' }],
  mobile: [img('ancharo/phone')],
  stack: {
    Frontend: ['HTML', 'CSS', 'JavaScript (no build step)'],
    Backend: ['Supabase (auth, database, storage)'],
    Infrastructure: ['Vercel'],
  },
  problem: 'A city campaign needs to collect donations transparently, show where the money went and involve people who can give time instead of money.',
  solution:
    'A static site with Supabase behind it: donors upload transfer receipts that admins approve, the progress bar and supporters wall update from approved donations, and spending is shown publicly.',
  users: ['Donors and diaspora', 'Volunteers', 'Campaign admins'],
  challenge: 'Show donations publicly without exposing donors’ details.',
  approach: 'Donors appear as “Anonymous” unless they choose to show their name; only vote totals are public.',
  steps: ['Give', 'Verify', 'Show', 'Involve'],
  results: [
    { value: '2', label: 'languages (EN / አማ)' },
    { value: '9', label: 'pages, including admin' },
    { value: '0', label: 'build steps' },
  ],
  features: [
    'Fundraising progress with animated counters and a countdown',
    'Receipt upload and review, with downloadable thank-you certificates',
    'Community votes, volunteering by profession and project pledges',
    'Gallery, news and announcements managed from the admin panel',
    'Public “where the money went” spending list',
    'Printable community member cards with a QR verification page',
    'Every page in English and Amharic; phones set to Amharic open in Amharic',
  ],
  role: 'Sole developer: design, pages, Supabase setup and the admin panel.',
  diagram: [
    { title: 'Browser', items: ['Static pages', 'EN / አማ'] },
    { title: 'Supabase', items: ['Phone + password auth', 'Receipts storage', 'Database'] },
    { title: 'Admin', items: ['Approve receipts', 'Spending', 'Votes & pledges'] },
  ],
};

projects.splice(1, 0, fiveC);
projects.splice(3, 0, mawaddah);
projects.splice(5, 0, afur);
projects.push(xer, erp, ancharo);

export const clientProjects = projects.filter((p) => p.client);

export const getProject = (slug) => projects.find((p) => p.slug === slug);
