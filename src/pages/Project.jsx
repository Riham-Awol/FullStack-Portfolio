import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Browser, Showcase, Diagram, ExternalLink, Phone, ResultBar, Steps, Tags, TitleStack, usePageMeta } from '../components/ui.jsx';
import { projects, getProject } from '../data/projects.js';
import NotFound from './NotFound.jsx';

/* Goes back to wherever the visitor came from (home or the projects list); direct visits fall back to /projects. */
function BackButton() {
  const navigate = useNavigate();
  const { key } = useLocation();
  const back = () => (key !== 'default' && window.history.length > 1 ? navigate(-1) : navigate('/projects'));
  return (
    <button type="button" className="back-btn" onClick={back}>
      <span className="back-ic" aria-hidden="true"><Icon name="arrow" size={15} /></span>
      Back to projects
    </button>
  );
}

const SECTIONS = [
  ['overview', 'Overview'], ['problem', 'Problem'], ['solution', 'Solution'], ['users', 'Target users'],
  ['features', 'Main features'], ['role', 'My role'], ['stack', 'Technologies'], ['architecture', 'Architecture'],
  ['security', 'Auth & security'], ['challenges', 'Challenges'], ['decisions', 'Technical decisions'],
  ['screens', 'Screenshots'], ['links', 'Live app & code'], ['lessons', 'Lessons learned'],
];

/* Sidebar that darkens each section's link once the reader reaches its title. */
function Toc({ ids }) {
  const [active, setActive] = useState(-1);
  const key = ids.join(',');
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let i = -1;
      ids.forEach((id, k) => { const el = document.getElementById(`${id}-h`); if (el && el.getBoundingClientRect().top <= 160) i = k; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) i = ids.length - 1;
      setActive(i);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [key]);
  return (
    <nav className="toc" aria-label="Case study sections">
      <ol>
        {ids.map((id, k) => (
          <li key={id}>
            <a href={`#${id}`} className={k < active ? 'seen' : k === active ? 'current' : ''} aria-current={k === active ? 'location' : undefined}
              onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView(); }}>
              {SECTIONS.find(([s]) => s === id)[1]}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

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
  const a = p.architecture || {};
  const has = {
    overview: true, problem: !!p.problem, solution: !!p.solution, users: !!p.users?.length, features: !!p.features?.length,
    role: !!p.role, stack: true, architecture: !!p.diagram, security: !!(a.auth || p.security?.length),
    challenges: !!p.challenges?.length, decisions: !!p.decisions?.length, screens: true, links: true, lessons: !!p.lessons?.length,
  };
  const type = p.client ? `Paid client project${p.clientName !== p.name ? ` · ${p.clientName}` : ''}` : p.typeLabel || 'Independent project';
  let n = 0;
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <BackButton />
          <p className="crumbs"><Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / {p.name}</p>
          <div className="cs-hero">
            <div>
              <div className="cs-badges">
                {p.logo && <img className="proj-logo lg" src={p.logo} alt={`${p.clientName || p.name} logo`} width="56" height="56" />}
                <span className="pill">Case study {String(idx + 1).padStart(2, '0')}</span>
                {p.client && <span className="pill paid">Paid client project</span>}
              </div>
              <h1 className="title-stack" style={{ marginTop: 18 }}><span className="script">{p.script}</span><span className="display lg">{p.name}</span></h1>
              <p className="lead" style={{ marginTop: 18 }}>{p.summary}</p>
              <dl className="cs-meta">
                <div><dt>Category</dt><dd>{p.category}</dd></div>
                <div><dt>Status</dt><dd>{p.status}</dd></div>
                <div><dt>Role</dt><dd>{p.roleLabel || 'Sole developer'}</dd></div>
                <div><dt>Type</dt><dd>{type}</dd></div>
              </dl>
              <div className="btn-row">
                {p.liveUrl && <ExternalLink href={p.liveUrl} className="btn blue">Live application</ExternalLink>}
                {p.repoUrl ? <ExternalLink href={p.repoUrl} className="btn outline" icon="github">GitHub repository</ExternalLink> : <span className="tag">{p.repoNote}</span>}
              </div>
            </div>
            {p.showcase
              ? <Showcase src={p.showcase} alt={`${p.name} on desktop and phone`} caption="Real screenshots at desktop and phone sizes" eager />
              : <Browser src={p.cover} alt={`${p.name}: ${p.gallery[0].caption}`} url={p.liveUrl} eager />}
          </div>
        </div>
      </header>

      <div className="wrap cs-layout" style={{ paddingBottom: 40 }}>
        <Toc ids={SECTIONS.filter(([id]) => has[id]).map(([id]) => id)} />
        <div>
          <S id="overview" n={++n} title="Project overview">
            <p>{p.summary}</p>
            {p.steps && <Steps steps={p.steps} />}
            {p.results && <ResultBar results={p.results} />}
            {p.resultsNote && <p className="muted result-note">{p.resultsNote}</p>}
          </S>
          {has.problem && <S id="problem" n={++n} title="Problem statement"><p>{p.problem}</p>{p.challenge && <><h3>Core challenge</h3><p>{p.challenge}</p></>}</S>}
          {has.solution && <S id="solution" n={++n} title="Solution"><p>{p.solution}</p>{p.approach && <><h3>Approach</h3><p>{p.approach}</p></>}</S>}
          {has.users && <S id="users" n={++n} title="Target users"><div className="users">{p.users.map((u) => <span className="pill ghost" key={u}>{u}</span>)}</div></S>}
          {has.features && <S id="features" n={++n} title="Main features"><ul className="ticks two">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></S>}
          {has.role && <S id="role" n={++n} title="My role"><p>{p.role}</p></S>}
          <S id="stack" n={++n} title="Technologies used">
            <div className="stack-table">
              {Object.entries(p.stack).map(([k, v]) => <div key={k}><b>{k}</b><Tags items={v} /></div>)}
            </div>
          </S>
          {has.architecture && <S id="architecture" n={++n} title="Architecture">
            <Diagram columns={p.diagram} label={`${p.name} architecture: ${p.diagram.map((c) => `${c.title} (${c.items.join(', ')})`).join(' → ')}`} />
            {p.architecture && <div style={{ marginTop: 20 }}>
              <div className="arch-block"><h3>Frontend architecture</h3><p>{a.frontend}</p></div>
              <div className="arch-block"><h3>Backend architecture</h3><p>{a.backend}</p></div>
              <div className="arch-block"><h3>Database design</h3><p>{a.database}</p></div>
              <div className="arch-block"><h3>API development & integration</h3><p>{a.api}</p></div>
            </div>}
          </S>}
          {has.security && <S id="security" n={++n} title="Authentication & security">
            {a.auth && <div className="arch-block"><h3>Authentication & authorization</h3><p>{a.auth}</p></div>}
            {p.security?.length > 0 && <><h3>Security considerations</h3><ul className="ticks">{p.security.map((s) => <li key={s}>{s}</li>)}</ul></>}
          </S>}
          {has.challenges && <S id="challenges" n={++n} title="Challenges encountered"><ul className="ticks">{p.challenges.map((c) => <li key={c}>{c}</li>)}</ul></S>}
          {has.decisions && <S id="decisions" n={++n} title="Technical decisions"><ul className="ticks">{p.decisions.map((c) => <li key={c}>{c}</li>)}</ul></S>}
          <S id="screens" n={++n} title="Screenshots">
            <p className="muted">{p.shotNote || 'Captured from the running application.'} Select one to enlarge it.</p>
            <div className="cs-gallery">
              {p.gallery.map((g) => <Browser key={g.src} src={g.src} alt={`${p.name}: ${g.caption}`} url={p.liveUrl} caption={g.caption} />)}
            </div>
            {p.mobile?.length > 0 && (
              <>
                <h3 style={{ marginTop: 32 }}>{p.mobileLabel || 'On a phone'}</h3>
                <div className="phone-row">{p.mobile.map((m, i) => <Phone key={m} src={m} alt={`${p.name} on a phone, screen ${i + 1}`} />)}</div>
              </>
            )}
            {p.app && (
              <>
                <h3 style={{ marginTop: 32 }}>{p.app.title}</h3>
                <p className="muted">{p.app.note}</p>
                <div className="phone-row">{p.app.screens.map((m) => <Phone key={m.src} src={m.src} alt={`${p.name} app: ${m.caption}`} caption={m.caption} />)}</div>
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
          {has.lessons && <S id="lessons" n={++n} title="Lessons learned"><ul className="ticks">{p.lessons.map((l) => <li key={l}>{l}</li>)}</ul></S>}

          <div className="next-proj">
            <Link to="/projects" className="link-arrow">← All projects</Link>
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
