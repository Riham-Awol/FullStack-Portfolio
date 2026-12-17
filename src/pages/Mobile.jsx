import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Diagram, ExternalLink, Phone, Reveal, Showcase, Tags, TitleStack, usePageMeta } from '../components/ui.jsx';
import { getProject } from '../data/projects.js';
import { skills } from '../data/profile.js';

/* Verified against each repository (Dec 2026). Labels are only shown where there is evidence. */
const FACTS = {
  mawaddah: {
    type: 'Mobile-first responsive web app (not a native app)',
    android: 'In the phone browser', ios: 'In the phone browser',
    status: 'Live', install: null,
    labels: ['Responsive web', 'Live'],
  },
  '5c-mentorship': {
    type: 'Flutter app (Dart) and a React web app on one API',
    android: 'Flutter Android target; Google Play pipeline configured',
    ios: 'Flutter iOS target; TestFlight pipeline configured',
    status: 'Web app live · mobile app built and tested (120 tests); store release not yet listed',
    install: null,
    labels: ['Flutter', 'Android & iOS targets', 'Web live'],
  },
  'yora-beauty': {
    type: 'Android Trusted Web Activity (APK) + installable web app',
    android: 'Signed APK, downloaded from the site’s Get the app page',
    ios: 'Add to Home Screen from Safari (no App Store app)',
    status: 'Live', install: '/app',
    labels: ['Android available', 'PWA', 'Live'],
  },
  'her-solution': {
    type: 'Progressive web app (installable, works offline)',
    android: 'Installs from Chrome', ios: 'Installs from Safari',
    status: 'Live demo (hackathon entry)', install: null,
    labels: ['PWA', 'Offline', 'Live demo'],
  },
};

function AppFacts({ p }) {
  const f = FACTS[p.slug];
  return (
    <div className="app-facts">
      <div className="app-labels">{f.labels.map((l) => <span key={l} className="pill sm-pill">{l}</span>)}{p.client && <span className="pill paid sm-pill">Paid client project</span>}</div>
      <dl>
        <div><dt>Implementation</dt><dd>{f.type}</dd></div>
        <div><dt>Android</dt><dd>{f.android}</dd></div>
        <div><dt>iPhone</dt><dd>{f.ios}</dd></div>
        <div><dt>Status</dt><dd>{f.status}</dd></div>
        <div><dt>Repository</dt><dd>{p.repoUrl ? <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a> : 'Private (client code)'}</dd></div>
      </dl>
    </div>
  );
}

const jump = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

export default function Mobile() {
  usePageMeta('Mobile applications', 'Mobile work by Riham Awol: a Flutter app, an Android app (Trusted Web Activity), installable PWAs and a mobile-first web platform, each labelled by how it is built.');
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
          <p className="lead">A Flutter mobile app, an Android app built and signed in CI, installable progressive web apps and a mobile-first web platform. Each one is labelled for what it actually is, and the table below shows how each runs on Android and iPhone.</p>
          <div className="btn-row" style={{ marginTop: 22 }}>
            <a className="btn sm" href="#flutter" onClick={jump('flutter')}>Flutter · {fc.name}</a>
            <a className="btn sm outline" href="#installable" onClick={jump('installable')}>Android & PWA apps</a>
            <a className="btn sm outline" href="#featured-mobile" onClick={jump('featured-mobile')}>Mobile-first · {mw.name}</a>
            <a className="btn sm outline" href="#responsive" onClick={jump('responsive')}>Responsive web</a>
          </div>
        </div>
      </header>

      <section className="section tight" aria-labelledby="glance-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h-sub" id="glance-title">At a glance</h2>
          <div className="glance-scroll">
            <table className="glance">
              <thead><tr><th scope="col">Application</th><th scope="col">How it is built</th><th scope="col">Android</th><th scope="col">iPhone</th><th scope="col">Status</th></tr></thead>
              <tbody>
                {[fc, yora, her, mw].map((p) => (
                  <tr key={p.slug}>
                    <th scope="row"><Link to={`/projects/${p.slug}`}>{p.name}</Link></th>
                    <td>{FACTS[p.slug].type}</td><td>{FACTS[p.slug].android}</td><td>{FACTS[p.slug].ios}</td><td>{FACTS[p.slug].status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Flutter app */}
      <section className="section alt" id="flutter" style={{ scrollMarginTop: 70 }}>
        <div className="wrap">
          <div className="mobile-hero">
            <Reveal>
              <span className="pill">Flutter app + web</span>
              <h2 className="title-stack" style={{ marginTop: 16 }}><span className="script">{fc.script}</span><span className="display lg">{fc.name}</span></h2>
              <p className="proj-cat kicker" style={{ margin: '10px 0 16px' }}>{fc.category}</p>
              <p>{fc.summary}</p>
              <AppFacts p={fc} />
              <Tags items={fc.stack.Mobile} />
              <div className="btn-row" style={{ marginTop: 18 }}>
                <ExternalLink href={fc.liveUrl} className="btn">Live web app</ExternalLink>
                <Link className="btn outline" to={`/projects/${fc.slug}`}>Case study <Icon name="arrow" size={14} /></Link>
              </div>
            </Reveal>
            <Reveal className="mobile-cover">
              <Phone src={fc.app.screens[1].src} alt={`${fc.name} Flutter app: ${fc.app.screens[1].caption}`} caption={fc.app.screens[1].caption} />
            </Reveal>
          </div>
          <h3 className="h-sub" style={{ marginTop: 48 }}>{fc.app.title}: a mentee’s journey</h3>
          <p className="muted" style={{ marginTop: 0 }}>{fc.app.note}</p>
          <div className="phone-row app-row">
            {fc.app.screens.map((m) => <Phone key={m.src} src={m.src} alt={`${fc.name} Flutter app: ${m.caption}`} caption={m.caption} />)}
          </div>
          <div className="platform-grid" style={{ marginTop: 36 }}>
            <div>
              <h3 className="h-sub">Inside the app</h3>
              <ul className="ticks">
                <li>About 30 screens for mentees, mentors and sponsors, chosen by the signed-in role</li>
                <li>Dio API client with cookie sessions and automatic token refresh against the same Express API as the web app</li>
                <li>Socket.IO chat, Firebase Cloud Messaging push and local notifications</li>
                <li>Paid programs through the platform’s payment flow, deep links and secure storage</li>
                <li>120 widget and API tests against a fake backend that speaks the real cookie protocol</li>
              </ul>
            </div>
            <div>
              <h3 className="h-sub">Release pipeline</h3>
              <p>Codemagic workflows are set up to build an iOS app for TestFlight and an Android app bundle for Google Play. A store listing is not linked here because a public release has not been confirmed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Installable */}
      <section className="section" id="installable" style={{ scrollMarginTop: 70 }}>
        <div className="wrap">
          <TitleStack script="Install on a phone" size="lg">Installable apps</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>Two products that install on phones: an Android app built from a web app, and a progressive web app. Their real screens are shown below.</p>
          <div className="platform-grid" style={{ marginTop: 36 }}>
            <Reveal className="platform">
              <div>
                <span className="pill lav">Android app · TWA</span>
                <h3 style={{ fontSize: 26, margin: '14px 0 8px' }}>{yora.name}</h3>
                <p>A GitHub Actions workflow builds and signs an Android APK as a <b>Trusted Web Activity</b>: the live site in a full-screen app window, published with its asset-links file. iPhone users install it from Safari. Phone notifications are supported.</p>
                <AppFacts p={yora} />
                <Tags items={['Android TWA', 'GitHub Actions', 'PWA', 'React', 'Express', 'PostgreSQL']} />
                <div className="btn-row" style={{ marginTop: 16 }}>
                  <Link className="btn sm" to="/projects/yora-beauty">Case study <Icon name="arrow" size={14} /></Link>
                  <ExternalLink href={`${yora.liveUrl}/app`} className="btn sm outline">Get the Android app</ExternalLink>
                </div>
              </div>
              <Phone src={yora.mobile[0]} alt="Yora Beauty account creation screen on a phone" />
            </Reveal>
            <Reveal className="platform">
              <div>
                <span className="pill lav">Progressive web app</span>
                <h3 style={{ fontSize: 26, margin: '14px 0 8px' }}>{her.name}</h3>
                <p>Installs on the home screen <b>as a calculator</b> and only opens the support app after a secret PIN. A service worker keeps core features working offline, and reports are queued until the phone is back online.</p>
                <AppFacts p={her} />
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

      {/* Featured mobile-first project */}
      <section className="section alt" id="featured-mobile" style={{ scrollMarginTop: 70 }}>
        <div className="wrap">
          <div className="mobile-hero">
            <Reveal>
              <span className="pill">Mobile-first web app</span>
              <h2 className="title-stack" style={{ marginTop: 16 }}><span className="script">Two families</span><span className="display lg">{mw.name}</span></h2>
              <p className="proj-cat kicker" style={{ margin: '10px 0 16px' }}>{mw.category}</p>
              <p>{mw.summary}</p>
              <AppFacts p={mw} />
              <p className="notice">{mw.shotNote}</p>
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
              <li>A Flutter app with Provider state, a Dio API client, Socket.IO chat and push notifications</li>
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
