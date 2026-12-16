import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Diagram, ExternalLink, Phone, Reveal, Tags, TitleStack, usePageMeta } from '../components/ui.jsx';
import { mobileProjects, getProject } from '../data/projects.js';
import { skills } from '../data/profile.js';

const jump = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

export default function Mobile() {
  usePageMeta('Mobile applications', 'Mobile development by Riham Awol: a Flutter app with a REST backend, an Android app (Trusted Web Activity) and installable PWAs.');
  const le = mobileProjects[0];
  const yora = getProject('yora-beauty');
  const her = getProject('her-solution');
  const responsive = ['taskflow', 'bevsupply', 'cinevault', 'brandai', 'paysure'].map(getProject);
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link to="/">Home</Link> / Mobile applications</p>
          <TitleStack script="On every device" as="h1" size="xl">Mobile Apps</TitleStack>
          <p className="lead">A native Flutter app backed by its own REST API, an Android app shipped through CI, and installable progressive web apps. Each one is labelled for what it actually is.</p>
          <div className="btn-row" style={{ marginTop: 22 }}>
            <a className="btn sm" href="#native" onClick={jump('native')}>Native · Flutter</a>
            <a className="btn sm outline" href="#installable" onClick={jump('installable')}>Installable apps</a>
            <a className="btn sm outline" href="#responsive" onClick={jump('responsive')}>Responsive web</a>
          </div>
        </div>
      </header>

      {/* Native app */}
      <section className="section alt" id="native" style={{ scrollMarginTop: 70 }}>
        <div className="wrap">
          <div className="mobile-hero">
            <Reveal>
              <span className="pill">01 · {le.kind}</span>
              <h2 className="title-stack" style={{ marginTop: 16 }}><span className="script">Storytelling</span><span className="display lg">{le.name}</span></h2>
              <p className="proj-cat kicker" style={{ margin: '10px 0 16px' }}>{le.category}</p>
              <p>{le.summary}</p>
              <p className="notice"><b>Status:</b> {le.status} The images on this page are story illustrations from the app’s seeded content, not screenshots of the app.</p>
              <div className="btn-row" style={{ marginTop: 18 }}>
                <ExternalLink href={le.repoUrl} className="btn" icon="github">Source on GitHub</ExternalLink>
              </div>
            </Reveal>
            <Reveal className="art-row">
              {le.artwork.map((a) => (
                <figure key={a.src}><img src={a.src} alt={a.caption} loading="lazy" width="900" height="562" /><figcaption>{a.caption}</figcaption></figure>
              ))}
            </Reveal>
          </div>

          <h3 className="h-sub" style={{ marginTop: 56 }}>Main screens (implemented in the Flutter code)</h3>
          <div className="screen-map">
            {le.screens.map((g) => (
              <div className="screen-group" key={g.group}><h4>{g.group}</h4><ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            ))}
          </div>

          <h3 className="h-sub" style={{ marginTop: 48 }}>Architecture</h3>
          <Diagram
            label="Little Ethiopia architecture: Flutter app and React admin call the Express REST API, which uses Prisma with MySQL and media storage"
            columns={[
              { title: 'Flutter app', items: ['Riverpod state', 'go_router', 'Dio + refresh interceptor', 'Secure storage'] },
              { title: 'React admin', items: ['Story editor', 'Translation review', 'Staff roles'] },
              { title: 'Express API /api/v1', items: ['Zod validation', 'JWT + rotation', 'Editorial workflow'] },
              { title: 'Data', items: ['MySQL (Prisma, 53 models)', 'Media storage (local / Cloudinary)'] },
            ]}
          />
          <p style={{ marginTop: 16 }}>{le.api}</p>

          <div className="platform-grid" style={{ marginTop: 32 }}>
            <div>
              <h3 className="h-sub">Features</h3>
              <ul className="ticks">{le.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div>
              <h3 className="h-sub">Technologies</h3>
              <div className="stack-table">
                {Object.entries(le.stack).map(([k, v]) => <div key={k}><b>{k}</b><Tags items={v} /></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Installable */}
      <section className="section" id="installable" style={{ scrollMarginTop: 70 }}>
        <div className="wrap">
          <TitleStack script="Install on a phone" size="lg">Installable apps</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>Two web products that install on phones. Their real screens are shown below.</p>
          <div className="platform-grid" style={{ marginTop: 36 }}>
            <Reveal className="platform">
              <div>
                <span className="pill lav">Android app · TWA</span>
                <h3 style={{ fontSize: 26, margin: '14px 0 8px' }}>{yora.name}</h3>
                <p>A GitHub Actions workflow builds and signs an Android APK as a <b>Trusted Web Activity</b>: the live site in a full-screen app window, published with its asset-links file. iPhone users install it from Safari. Phone notifications are supported.</p>
                <Tags items={['Android TWA', 'GitHub Actions', 'PWA', 'React', 'Express', 'PostgreSQL']} />
                <div className="btn-row" style={{ marginTop: 16 }}>
                  <Link className="btn sm" to="/projects/yora-beauty">Case study <Icon name="arrow" size={14} /></Link>
                  <ExternalLink href={yora.liveUrl} className="btn sm outline">Live site</ExternalLink>
                </div>
              </div>
              <Phone src={yora.mobile[0]} alt="Yora Beauty account creation screen on a phone" />
            </Reveal>
            <Reveal className="platform">
              <div>
                <span className="pill lav">Progressive web app</span>
                <h3 style={{ fontSize: 26, margin: '14px 0 8px' }}>{her.name}</h3>
                <p>Installs on the home screen <b>as a calculator</b> and only opens the support app after a secret PIN. A service worker keeps core features working offline, and reports are queued until the phone is back online.</p>
                <Tags items={['PWA', 'Service worker', 'Offline queue', 'Web Speech', 'Node.js', 'Claude API']} />
                <div className="btn-row" style={{ marginTop: 16 }}>
                  <Link className="btn sm" to="/projects/her-solution">Case study <Icon name="arrow" size={14} /></Link>
                  <ExternalLink href={her.liveUrl} className="btn sm outline">Live app</ExternalLink>
                </div>
              </div>
              <div className="phone-row" style={{ flexWrap: 'nowrap', gap: 10 }}>
                <Phone src={her.mobile[0]} alt="Her Solution calculator disguise" />
                <Phone src={her.mobile[1]} alt="Her Solution unlocked home screen" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Responsive */}
      <section className="section alt" id="responsive" style={{ scrollMarginTop: 70 }}>
        <div className="wrap center">
          <TitleStack script="Mobile-first" size="lg" center>Responsive web</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>These are web applications, not native apps. They are shown on a phone to show that every layout is designed for small screens.</p>
          <div className="phone-row" style={{ marginTop: 40 }}>
            {responsive.map((p) => (
              <figure key={p.slug}>
                <Phone src={p.mobile[0]} alt={`${p.name} on a phone`} />
                <figcaption><Link to={`/projects/${p.slug}`} className="link-arrow">{p.name}</Link></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + future */}
      <section className="section">
        <div className="wrap platform-grid">
          <div>
            <TitleStack script="What I use" size="md">Mobile toolkit</TitleStack>
            <div style={{ marginTop: 20 }}><Tags items={skills.working[0].items} /></div>
            <ul className="ticks" style={{ marginTop: 20 }}>
              <li>Feature-based architecture with separate data, domain, application and presentation layers</li>
              <li>Secure token storage and refresh-token rotation against my own REST APIs</li>
              <li>Localization, including Amharic and Afaan Oromoo</li>
              <li>CI that analyzes, tests and builds the Android APK on every push</li>
            </ul>
          </div>
          <div className="empty" style={{ textAlign: 'left' }}>
            <span className="pill ghost">Next on this page</span>
            <h3 style={{ margin: '14px 0 8px' }}>More mobile projects</h3>
            <p style={{ margin: 0 }}>Little Ethiopia’s next phases are activities and games, offline mode, then a Google Play release. Screenshots and a download link will be added here when they are published.</p>
          </div>
        </div>
      </section>
    </>
  );
}
