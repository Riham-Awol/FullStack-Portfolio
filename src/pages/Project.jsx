import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Browser, Showcase, Diagram, ExternalLink, Phone, ResultBar, Steps, Tags, TitleStack, usePageMeta } from '../components/ui.jsx';
import { projects, getProject } from '../data/projects.js';
import NotFound from './NotFound.jsx';

const SECTIONS = [
  ['overview', 'Overview'], ['problem', 'Problem'], ['solution', 'Solution'], ['users', 'Target users'],
  ['features', 'Main features'], ['role', 'My role'], ['stack', 'Technologies'], ['architecture', 'Architecture'],
  ['security', 'Auth & security'], ['challenges', 'Challenges'], ['decisions', 'Technical decisions'],
  ['screens', 'Screenshots'], ['links', 'Live app & code'], ['lessons', 'Lessons learned'],
];

function S({ id, n, title, children }) {
  return (
    <section className="cs-section" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}><span className="num">{String(n).padStart(2, '0')}</span>{title}</h2>
      {children}
    </section>
  );
}

export default function Project() {
  const { slug } = useParams();
  const p = getProject(slug);
  usePageMeta(p ? `${p.name} case study` : 'Not found', p?.summary);
  if (!p) return <NotFound />;
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const a = p.architecture;
  let n = 0;
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link to="/">Home</Link> / <Link to="/work">Work</Link> / {p.name}</p>
          <div className="cs-hero">
            <div>
              <span className="pill">Case study {String(idx + 1).padStart(2, '0')}</span>
              <h1 className="title-stack" style={{ marginTop: 18 }}><span className="script">{p.script}</span><span className="display lg">{p.name}</span></h1>
              <p className="lead" style={{ marginTop: 18 }}>{p.summary}</p>
              <dl className="cs-meta">
                <div><dt>Category</dt><dd>{p.category}</dd></div>
                <div><dt>Status</dt><dd>{p.status}</dd></div>
                <div><dt>Role</dt><dd>Sole developer</dd></div>
                <div><dt>Type</dt><dd>Independent project</dd></div>
              </dl>
              <div className="btn-row">
                {p.liveUrl && <ExternalLink href={p.liveUrl} className="btn blue">Live application</ExternalLink>}
                {p.repoUrl ? <ExternalLink href={p.repoUrl} className="btn outline" icon="github">GitHub repository</ExternalLink> : <span className="tag">{p.repoNote}</span>}
              </div>
            </div>
            {p.showcase
              ? <Showcase src={p.showcase} alt={`${p.name} on desktop, tablet and phone`} caption="Real screenshots at desktop, tablet and phone sizes" eager />
              : <Browser src={p.cover} alt={`${p.name}: ${p.gallery[0].caption}`} url={p.liveUrl} eager />}
          </div>
        </div>
      </header>

      <div className="wrap cs-layout" style={{ paddingBottom: 40 }}>
        <nav className="toc" aria-label="Case study sections">
          <ol>{SECTIONS.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView(); }}>{l}</a></li>)}</ol>
        </nav>
        <div>
          <S id="overview" n={++n} title="Project overview">
            <p>{p.summary}</p>
            <Steps steps={p.steps} />
            <ResultBar results={p.results} />
          </S>
          <S id="problem" n={++n} title="Problem statement"><p>{p.problem}</p><h3>Core challenge</h3><p>{p.challenge}</p></S>
          <S id="solution" n={++n} title="Solution"><p>{p.solution}</p><h3>Approach</h3><p>{p.approach}</p></S>
          <S id="users" n={++n} title="Target users"><div className="users">{p.users.map((u) => <span className="pill ghost" key={u}>{u}</span>)}</div></S>
          <S id="features" n={++n} title="Main features"><ul className="ticks two">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></S>
          <S id="role" n={++n} title="My role"><p>{p.role}</p></S>
          <S id="stack" n={++n} title="Technologies used">
            <div className="stack-table">
              {Object.entries(p.stack).map(([k, v]) => <div key={k}><b>{k}</b><Tags items={v} /></div>)}
            </div>
          </S>
          <S id="architecture" n={++n} title="Architecture">
            <Diagram columns={p.diagram} label={`${p.name} architecture: ${p.diagram.map((c) => `${c.title} (${c.items.join(', ')})`).join(' → ')}`} />
            <div style={{ marginTop: 20 }}>
              <div className="arch-block"><h3>Frontend architecture</h3><p>{a.frontend}</p></div>
              <div className="arch-block"><h3>Backend architecture</h3><p>{a.backend}</p></div>
              <div className="arch-block"><h3>Database design</h3><p>{a.database}</p></div>
              <div className="arch-block"><h3>API development & integration</h3><p>{a.api}</p></div>
            </div>
          </S>
          <S id="security" n={++n} title="Authentication & security">
            <div className="arch-block"><h3>Authentication & authorization</h3><p>{a.auth}</p></div>
            <h3>Security considerations</h3>
            <ul className="ticks">{p.security.map((s) => <li key={s}>{s}</li>)}</ul>
          </S>
          <S id="challenges" n={++n} title="Challenges encountered"><ul className="ticks">{p.challenges.map((c) => <li key={c}>{c}</li>)}</ul></S>
          <S id="decisions" n={++n} title="Technical decisions"><ul className="ticks">{p.decisions.map((c) => <li key={c}>{c}</li>)}</ul></S>
          <S id="screens" n={++n} title="Screenshots">
            <p className="muted">Captured from the running application. Select one to enlarge it.</p>
            <div className="cs-gallery">
              {p.gallery.map((g) => <Browser key={g.src} src={g.src} alt={`${p.name}: ${g.caption}`} url={p.liveUrl} caption={g.caption} />)}
            </div>
            {p.mobile?.length > 0 && (
              <>
                <h3 style={{ marginTop: 32 }}>On a phone</h3>
                <div className="phone-row">{p.mobile.map((m, i) => <Phone key={m} src={m} alt={`${p.name} on a phone, screen ${i + 1}`} />)}</div>
              </>
            )}
          </S>
          <S id="links" n={++n} title="Live application & repository">
            <div className="cs-links">
              {p.liveUrl ? <ExternalLink href={p.liveUrl} className="btn blue">Open {p.name}</ExternalLink> : <span className="tag">Not publicly hosted yet: {p.status}</span>}
              {p.repoUrl ? <ExternalLink href={p.repoUrl} className="btn outline" icon="github">Source on GitHub</ExternalLink> : <span className="tag">{p.repoNote}</span>}
            </div>
            {p.liveUrl && /onrender/.test(p.liveUrl) && <p className="muted" style={{ marginTop: 12 }}>Hosted on a free plan: the first request after a quiet period can take up to a minute.</p>}
          </S>
          <S id="lessons" n={++n} title="Lessons learned"><ul className="ticks">{p.lessons.map((l) => <li key={l}>{l}</li>)}</ul></S>

          <div className="next-proj">
            <Link to="/work" className="link-arrow">← All projects</Link>
            <Link to={`/projects/${next.slug}`} aria-label={`Next case study: ${next.name}`}>
              <span className="kicker">Next case study</span>
              <span className="display md" style={{ display: 'block' }}>{next.name} <Icon name="arrow" size={28} /></span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
