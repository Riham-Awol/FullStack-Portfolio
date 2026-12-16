import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Diagram, ExternalLink, Phone, Reveal, Showcase, Tags, TitleStack, usePageMeta } from '../components/ui.jsx';
import { getProject } from '../data/projects.js';
import { skills } from '../data/profile.js';

const jump = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

export default function Mobile() {
  usePageMeta('Mobile applications', 'Mobile work by Riham Awol: a mobile-first bilingual matrimonial platform, an Android app (Trusted Web Activity), installable PWAs and responsive web apps.');
  const mw = getProject('mawaddah');
  const fc = getProject('5c-mentorship');
  const yora = getProject('yora-beauty');
  const her = getProject('her-solution');
  const responsive = ['taskflow', 'bevsupply', 'cinevault', 'brandai', 'paysure'].map(getProject);
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link to="/">Home</Link> / Mobile applications</p>
          <TitleStack script="On every device" as="h1" size="xl">Mobile Apps</TitleStack>
          <p className="lead">A mobile-first matrimonial platform, a mentorship platform with a Flutter app for iOS and Android, an Android app shipped through CI, and installable progressive web apps. Each one is labelled for what it actually is.</p>
          <div className="btn-row" style={{ marginTop: 22 }}>
            <a className="btn sm" href="#featured-mobile" onClick={jump('featured-mobile')}>Mobile-first · {mw.name}</a>
            <a className="btn sm outline" href="#flutter" onClick={jump('flutter')}>Flutter · {fc.name}</a>
            <a className="btn sm outline" href="#installable" onClick={jump('installable')}>Installable apps</a>
            <a className="btn sm outline" href="#responsive" onClick={jump('responsive')}>Responsive web</a>
          </div>
        </div>
      </header>

      {/* Featured mobile-first project */}
      <section className="section alt" id="featured-mobile" style={{ scrollMarginTop: 70 }}>
        <div className="wrap">
          <div className="mobile-hero">
            <Reveal>
              <span className="pill">01 · Mobile-first web app</span> <span className="pill paid">Paid client project</span>
              <h2 className="title-stack" style={{ marginTop: 16 }}><span className="script">Two families</span><span className="display lg">{mw.name}</span></h2>
              <p className="proj-cat kicker" style={{ margin: '10px 0 16px' }}>{mw.category}</p>
              <p>{mw.summary}</p>
              <p className="notice">{mw.shotNote} {mw.repoNote}</p>
              <div className="btn-row" style={{ marginTop: 18 }}>
                <ExternalLink href={mw.liveUrl} className="btn">Live site</ExternalLink>
                <Link className="btn outline" to="/projects/mawaddah">Case study <Icon name="arrow" size={14} /></Link>
              </div>
            </Reveal>
            <Reveal className="mobile-cover">
              <Phone src={mw.screens[0].src} alt={`${mw.name} home page on a phone`} caption={mw.screens[0].caption} />
            </Reveal>
          </div>

          <div style={{ marginTop: 48 }}>
            <Showcase src={mw.showcase} alt={`${mw.name} on desktop, tablet and phone`} caption="The same page at desktop, tablet and phone sizes" />
          </div>

          <h3 className="h-sub" style={{ marginTop: 48 }}>Architecture</h3>
          <Diagram label="Mawaddah architecture: the React app calls a site-scoped Express API and a WebSocket server, which store data in PostgreSQL" columns={mw.diagram} />

          <div className="platform-grid" style={{ marginTop: 32 }}>
            <div>
              <h3 className="h-sub">Features</h3>
              <ul className="ticks">{mw.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div>
              <h3 className="h-sub">Technologies</h3>
              <div className="stack-table">
                {Object.entries(mw.stack).map(([k, v]) => <div key={k}><b>{k}</b><Tags items={v} /></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flutter app */}
      <section className="section" id="flutter" style={{ scrollMarginTop: 70 }}>
        <div className="wrap">
          <div className="mobile-hero">
            <Reveal>
              <span className="pill">02 · Web + Flutter app (iOS & Android)</span> <span className="pill paid">Paid client project</span>
              <h2 className="title-stack" style={{ marginTop: 16 }}><span className="script">{fc.script}</span><span className="display lg">{fc.name}</span></h2>
              <p className="proj-cat kicker" style={{ margin: '10px 0 16px' }}>{fc.category}</p>
              <p>{fc.summary}</p>
              <p className="notice">Screens on a phone, from the project’s training guide (demo accounts). iOS and Android builds run on Codemagic. {fc.repoNote}</p>
              <Tags items={fc.stack.Mobile} />
              <div className="btn-row" style={{ marginTop: 18 }}>
                <ExternalLink href={fc.liveUrl} className="btn">Live site</ExternalLink>
                <Link className="btn outline" to={`/projects/${fc.slug}`}>Case study <Icon name="arrow" size={14} /></Link>
              </div>
            </Reveal>
            <Reveal className="phone-row" style={{ flexWrap: 'nowrap', gap: 12 }}>
              {fc.mobile.slice(0, 2).map((m, i) => <Phone key={m} src={m} alt={`${fc.name} on a phone, screen ${i + 1}`} />)}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Installable */}
      <section className="section alt" id="installable" style={{ scrollMarginTop: 70 }}>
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
      <section className="section" id="responsive" style={{ scrollMarginTop: 70 }}>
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
      <section className="section alt">
        <div className="wrap platform-grid">
          <div>
            <TitleStack script="What I use" size="md">Mobile toolkit</TitleStack>
            <div style={{ marginTop: 20 }}><Tags items={skills.working[0].items} /></div>
            <ul className="ticks" style={{ marginTop: 20 }}>
              <li>Mobile-first layouts, checked at phone, tablet and desktop sizes</li>
              <li>Installable PWAs with service workers and offline queues</li>
              <li>English / Amharic interfaces that switch live</li>
              <li>A GitHub Actions workflow that builds and signs an Android APK (Trusted Web Activity)</li>
            </ul>
          </div>
          <div className="empty" style={{ textAlign: 'left' }}>
            <span className="pill ghost">Next on this page</span>
            <h3 style={{ margin: '14px 0 8px' }}>More mobile projects</h3>
            <p style={{ margin: 0 }}>New mobile projects will be added here with real screenshots and download links once they are published.</p>
          </div>
        </div>
      </section>
    </>
  );
}
