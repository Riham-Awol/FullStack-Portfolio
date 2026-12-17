import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Browser, Showcase, ExternalLink, Reveal, ResultBar, Steps, TitleStack, useInView, usePageMeta } from '../components/ui.jsx';
import { projects } from '../data/projects.js';
import { profile, process } from '../data/profile.js';

const FOLDER_COLORS = ['#4263EB', '#A78BFA', '#111318', '#858B98'];
function Folder({ color }) {
  return (
    <svg width="58" height="46" viewBox="0 0 58 46" aria-hidden="true">
      <path d="M2 8a4 4 0 0 1 4-4h14l5 5h27a4 4 0 0 1 4 4v27a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8Z" fill={color} />
      <path d="M2 15h54v25a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V15Z" fill={color} opacity=".82" />
      <path d="M2 15h54" stroke="#fff" strokeOpacity=".35" />
    </svg>
  );
}

function Hero() {
  const files = [
    ['taskflow_01', '/projects/taskflow'],
    ['bevsupply_02', '/projects/bevsupply'],
    ['mobile_03', '/mobile'],
    ['paysure_04', '/projects/paysure'],
  ];
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Portfolio · {profile.location.split(' · ')[0]}</p>
          <h1 className="title-stack">
            <span className="script">Riham Awol</span>
            <span className="display xl">Full-Stack</span>
          </h1>
          <p className="role-line">Software Developer · Web &amp; Mobile Applications</p>
          <p className="stack-line">{profile.subtitle}</p>
          <p className="lead">{profile.hero}</p>
          <div className="hero-ctas">
            <Link className="btn blue cta-main" to="/work">View my work <Icon name="arrow" size={16} /></Link>
            <Link className="btn outline" to="/web">Web apps</Link>
            <Link className="btn outline" to="/mobile">Mobile apps</Link>
            <a className="btn outline" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
            <Link className="btn outline" to="/contact">Contact me <Icon name="mail" size={16} /></Link>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Send an email"><Icon name="mail" /></a>
          </div>
        </div>
        <div className="portrait">
          {files.map(([label, to], i) => (
            <Link key={label} to={to} className={`file f${i + 1}`} aria-label={`Open ${label.split('_')[0]}`}>
              <Folder color={FOLDER_COLORS[i]} />
              <span>{label}</span>
            </Link>
          ))}
          <div className="arch">
            <img src={profile.photo} alt="Portrait of Riham Awol" width="600" height="600" fetchpriority="high" />
          </div>
          <span className="cursor" aria-hidden="true"><Icon name="cursor" size={30} fill="#fff" strokeWidth="1.6" /></span>
          <span className="name-tag">Riham Awol</span>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section alt">
      <div className="wrap intro-grid">
        <Reveal className="window" aria-label="Summary of my stack, written as code">
          <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
          <pre className="code"><code>
              <span className="c">{'// what I bring to a product team\n'}</span>
              <span className="k">const</span>{' developer = {\n'}
              {'  frontend: ['}<span className="s">'React'</span>{', '}<span className="s">'Next.js'</span>{'],\n'}
              {'  backend:  ['}<span className="s">'Node.js'</span>{', '}<span className="s">'Express'</span>{'],\n'}
              {'  data:     ['}<span className="s">'PostgreSQL'</span>{', '}<span className="s">'MySQL'</span>{'],\n'}
              {'  orm:      '}<span className="s">'Prisma'</span>{',\n'}
              {'  mobile:   ['}<span className="s">'Flutter'</span>{', '}<span className="s">'PWA'</span>{'],\n'}
              {'  ships:    '}<span className="k">true</span>{',\n};'}
            </code></pre>
        </Reveal>
        <Reveal className="intro-copy">
          <h2 className="title-stack"><span className="script">Hi, I’m Riham!</span></h2>
          <p><strong>A Full-Stack Software Developer who builds complete products,</strong> from intuitive user interfaces to secure backend systems and database architecture.</p>
          <p>I build <strong>SaaS platforms, e-commerce, AI-powered tools and mobile apps</strong>: multi-tenant data models, role-based access, payment and API integrations, and responsive interfaces, tested and deployed.</p>
          <div className="logo-strip" aria-label="Main technologies">
            <span>Next.js</span><span>React</span><span>Node.js</span><span>PostgreSQL</span><span>Prisma</span><span>Flutter</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const BUILD = [
  { title: 'SaaS platforms', img: './img/taskflow/finance.webp', to: '/projects/taskflow', text: 'Multi-tenant apps with roles, billing data, audit trails and reporting.' },
  { title: 'E-commerce', img: './img/bevsupply/bulk-tier.webp', to: '/projects/bevsupply', text: 'Catalogues, carts with bulk pricing, Stripe checkout and order tracking.' },
  { title: 'AI applications', img: './img/brandai/landing.webp', to: '/projects/brandai', text: 'AI workflows with structured output, provider fallbacks and versioning.' },
  { title: 'Mobile apps', img: './img/responsive/mawaddah.webp', to: '/mobile', text: 'Mobile-first web apps, installable PWAs and Android packaging.' },
  { title: 'Backend & APIs', img: './img/paysure/dashboard.webp', to: '/projects/paysure', text: 'Validated REST APIs, background jobs, file pipelines and database safeguards.' },
  { title: 'Discovery & data apps', img: './img/cinevault/details.webp', to: '/projects/cinevault', text: 'Third-party API integration with caching, normalisation and resilience.' },
];

function WhatIBuild() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="center">
          <TitleStack script="Everything" center>I build</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>Each tile links to a real project with a written case study.</p>
        </Reveal>
        <div className="build-grid">
          {BUILD.map((b) => (
            <Reveal key={b.title}>
              <Link className="build-card" to={b.to}>
                <div className="thumb"><img src={b.img} alt="" loading="lazy" width="1400" height="875" /></div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Feature({ p, index, flip }) {
  const shots = p.gallery.slice(0, 3);
  return (
    <Reveal className={`feature ${flip ? 'flip' : ''}`}>
      <div>
        <span className="pill">Case study {String(index).padStart(2, '0')}</span>
        {p.client && <span className="pill paid" style={{ marginLeft: 8 }}>Paid client project{p.clientName !== p.name ? ` · ${p.clientName}` : ""}</span>}
        <h2 className="title-stack"><span className="script">{p.script}</span><span className="display lg">{p.display}</span></h2>
        <p className="proj-name">{p.name}</p>
        <p className="proj-cat">{p.category}</p>
        <h4>The challenge</h4>
        <p>{p.challenge}</p>
        <h4>The approach</h4>
        <p>{p.approach}</p>
        <Steps steps={p.steps} />
        <ResultBar results={p.results} />
        <div className="btn-row" style={{ marginTop: 22 }}>
          <Link className="btn" to={`/projects/${p.slug}`}>Read case study <Icon name="arrow" size={15} /></Link>
          {p.liveUrl && <ExternalLink href={p.liveUrl} className="btn outline">Live demo</ExternalLink>}
          {p.repoUrl && <ExternalLink href={p.repoUrl} className="btn outline" icon="github">Code</ExternalLink>}
        </div>
      </div>
      {p.showcase ? (
        <div className="feature-media"><Showcase src={p.showcase} alt={`${p.name} on desktop and phone`} /></div>
      ) : (
        <div className="feature-media mosaic">
          {shots.map((s) => <Browser key={s.src} src={s.src} alt={`${p.name}: ${s.caption}`} url={p.liveUrl} />)}
        </div>
      )}
    </Reveal>
  );
}

function Snapshot() {
  const [ref, inView] = useInView();
  const all = projects;
  const techs = ['Next.js', 'React', 'Prisma', 'PostgreSQL', 'MySQL', 'MongoDB', 'Express', 'Playwright', 'Docker'];
  const usage = techs.map((t) => ({
    t,
    n: all.filter((p) => Object.values(p.stack).flat().some((s) => s.toLowerCase().includes(t.toLowerCase()))).length,
  })).sort((a, b) => b.n - a.n);
  const maxU = Math.max(...usage.map((u) => u.n));
  const tests = [
    { v: 170, l: 'TaskFlow E2E checks' },
    { v: 165, l: 'TaskFlow unit + integration' },
    { v: 145, l: 'PaySure integration' },
    { v: 61, l: 'Yora Playwright (written)' },
    { v: 24, l: 'PaySure receipts E2E' },
  ];
  const types = [
    { l: 'SaaS platforms', n: 4, c: '#111318' },
    { l: 'Commerce & marketplaces', n: 3, c: '#4263EB' },
    { l: 'Consumer web apps', n: 3, c: '#A78BFA' },
    { l: 'Business systems', n: 2, c: '#858B98' },
    { l: 'Websites', n: 1, c: '#dcd8cf' },
  ];
  const total = types.reduce((s, x) => s + x.n, 0);
  let acc = 0;
  const C = 2 * Math.PI * 40;
  return (
    <section className="section alt" ref={ref}>
      <div className="wrap">
        <Reveal className="center">
          <TitleStack script="By the numbers" center>Engineering snapshot</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>Counts taken from the repositories (stack files, Prisma schemas and documented test reports). No invented metrics.</p>
        </Reveal>
        <div className="dash">
          <div className="panel">
            <div className="panel-head">Projects by type</div>
            <div className="panel-body donut-wrap">
              <svg width="140" height="140" viewBox="0 0 100 100" role="img" aria-label={`${total} projects: ${types.map((t) => `${t.n} ${t.l}`).join(', ')}`}>
                {types.map((t) => {
                  const len = (t.n / total) * C;
                  const el = <circle key={t.l} cx="50" cy="50" r="40" fill="none" stroke={t.c} strokeWidth="18" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} transform="rotate(-90 50 50)" />;
                  acc += len;
                  return el;
                })}
                <text x="50" y="49" textAnchor="middle" fontFamily="Anton" fontSize="20">{total}</text>
                <text x="50" y="61" textAnchor="middle" fontSize="7" fill="#5a606c">PROJECTS</text>
              </svg>
              <ul className="legend">
                {types.map((t) => <li key={t.l}><i style={{ background: t.c }} />{t.l} ({t.n})</li>)}
              </ul>
            </div>
          </div>
          <div className="panel wide">
            <div className="panel-head">Technology across featured projects</div>
            <div className="panel-body">
              {usage.map((u, i) => (
                <div className="hbar" key={u.t}>
                  <span>{u.t}</span>
                  <div className="track"><div className={`fill ${i % 2 ? 'blue' : ''}`} style={{ transform: `scaleX(${inView ? u.n / maxU : 0})` }} /></div>
                  <b>{u.n}</b>
                </div>
              ))}
              <p className="panel-note">Number of the {all.length} featured projects that use each technology.</p>
            </div>
          </div>
          <div className="panel half">
            <div className="panel-head">Automated tests documented</div>
            <div className="panel-body">
              <div className="vbars">
                {tests.map((t) => (
                  <div className="vbar" key={t.l}>
                    <b>{t.v}</b>
                    <div className="col" style={{ height: `${(t.v / 170) * 100}%`, transform: `scaleY(${inView ? 1 : 0})` }} />
                    <small>{t.l}</small>
                  </div>
                ))}
              </div>
              <p className="panel-note">From each repository’s README or phase test report.</p>
            </div>
          </div>
          <div className="panel half">
            <div className="panel-head">Database models designed</div>
            <div className="panel-body stat-grid">
              <div><span className="stat-big">66</span><small>Yora Beauty: bookings, ledger, messaging, ads</small></div>
              <div><span className="stat-big">63</span><small>TaskFlow: projects, finance, audit</small></div>
              <div><span className="stat-big">59</span><small>Brand AI: workspaces, studios, versions</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  const tools = ['Next.js', 'React', 'Node', 'Express', 'Postgres', 'MySQL', 'Prisma', 'Flutter', 'Docker', 'Actions', 'Vercel', 'Playwright'];
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="toolkit">
          <div>
            <span className="pill" style={{ marginBottom: 18 }}>Background</span>
            <div className="cred-list" style={{ marginTop: 18 }}>
              <div className="cred"><span className="ico">BSc</span><div><b>Computer Science</b><small>HiLCoE School of CS & Technology · 2026</small></div></div>
              <div className="cred"><span className="ico">FE</span><div><b>Frontend Developer</b><small>Tofi Technologies · 2024 – 2025</small></div></div>
              <div className="cred"><span className="ico">SE</span><div><b>Software Engineering Intern</b><small>WeTech PLC · 2026</small></div></div>
              <div className="cred"><span className="ico">QA</span><div><b>Testing background</b><small>Automated tests in every project I ship</small></div></div>
            </div>
          </div>
          <div className="center">
            <TitleStack script="Developer" size="lg" center>Toolkit</TitleStack>
          </div>
          <div className="cert">
            <span className="seal" aria-hidden="true">BSc</span>
            <span className="pill">Education</span>
            <p className="script">Riham Awol</p>
            <p style={{ margin: 0, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase' }}>BSc Computer Science</p>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: 14 }}>HiLCoE School of Computer Science & Technology<br />Graduated March 2026 · Addis Ababa</p>
          </div>
        </Reveal>
        <p className="h-sub center" style={{ marginTop: 56 }}>My development toolkit:</p>
        <div className="tool-row">
          {tools.map((t) => <div className="tool" key={t}><span aria-hidden="true">{t.slice(0, 2)}</span>{t}</div>)}
        </div>
        <p className="center" style={{ marginTop: 28 }}><Link className="link-arrow" to="/skills">See all technical skills →</Link></p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section dark">
      <div className="wrap">
        <Reveal>
          <TitleStack script="How I work" size="lg">Development process</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>The same ten steps behind every project on this site, from the first conversation to maintenance.</p>
        </Reveal>
        <ol className="process" style={{ listStyle: 'none', padding: 0 }}>
          {process.map((s) => (
            <li className="proc" key={s.n}><span className="n">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AllWork() {
  const opts = [['all', 'All'], ['client', 'Paid client work'], ['fullstack', 'Full-stack'], ['mobile', 'Mobile'], ['saas', 'SaaS'], ['ai', 'AI']];
  const [f, setF] = useState('all');
  const list = useMemo(() => projects.filter((p) => f === 'all' || p.tags.includes(f)), [f]);
  return (
    <section className="section alt">
      <div className="wrap center">
        <TitleStack script="Everything" center>Projects</TitleStack>
        <p className="lead" style={{ marginTop: 18 }}>Independent products and paid client work together, each shown at desktop and phone sizes from real screenshots.</p>
        <div className="filterbar" role="group" aria-label="Filter projects">
          {opts.map(([id, l]) => <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)}>{l}</button>)}
        </div>
        <div className="gallery" style={{ textAlign: 'left' }} key={f}>
          {list.map((p) => (
            <figure key={p.slug}>
              <Link to={`/projects/${p.slug}`} className="shot" aria-label={`${p.name} case study`}><img src={p.showcase || p.cover} alt="" loading="lazy" /></Link>
              <p className={`client ${p.logo ? 'with-logo' : ''}`}>
                {p.logo && <img className="proj-logo sm" src={p.logo} alt={`${p.clientName || p.name} logo`} width="26" height="26" loading="lazy" />}
                <span>{p.name}{p.client && <span className="paid-dot">Paid</span>}</span>
              </p>
              <p className="client-sub">{p.category}</p>
              <div className="links">
                <Link to={`/projects/${p.slug}`}>Case study →</Link>
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live ↗</a>}
                {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(null, 'Riham Awol, Full-Stack Software Developer building web applications, mobile apps and backend systems with React, Next.js, Node.js, PostgreSQL and Flutter.');
  const featured = ['taskflow', '5c-mentorship', 'paysure', 'afur'].map((s) => projects.find((p) => p.slug === s));
  return (
    <>
      <Hero />
      <Intro />
      <WhatIBuild />
      <section className="section" style={{ paddingTop: 24 }} aria-labelledby="featured-title">
        <div className="wrap">
          <div className="center" style={{ marginBottom: 12 }}>
            <TitleStack script="Featured" center id="featured-title">Case studies</TitleStack>
          </div>
          {featured.map((p, i) => <Feature key={p.slug} p={p} index={i + 1} flip={i % 2 === 1} />)}
          <div className="center"><Link className="btn" to="/work">See all {projects.length} projects <Icon name="arrow" size={16} /></Link></div>
        </div>
      </section>
      <Snapshot />
      <Toolkit />
      <Process />
      <AllWork />
      <section className="section cta">
        <div className="wrap">
          <TitleStack script="Let’s build" center>Something real</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>Open to remote full-stack, frontend, backend and mobile roles, and to freelance or contract projects.</p>
          <div className="btn-row">
            <Link className="btn blue" to="/contact">Start a conversation <Icon name="arrow" size={16} /></Link>
            <a className="btn outline" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
          </div>
        </div>
      </section>
    </>
  );
}
