import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { ProjectCard, Tags, TitleStack, usePageMeta, ExternalLink } from '../components/ui.jsx';
import { FILTERS, projects, mobileProjects } from '../data/projects.js';

/* Mobile-only projects get a compact card that links to the mobile page */
function MobileCard({ m }) {
  return (
    <article className="card">
      <Link to="/mobile" className="card-media" tabIndex={-1} aria-hidden="true">
        <img src={m.artwork[0].src} alt="" loading="lazy" />
      </Link>
      <div className="card-body">
        <div className="kicker">{m.category}</div>
        <h3><Link to="/mobile">{m.name}</Link></h3>
        <span className="status dev">{m.kind} · in development</span>
        <p>{m.summary}</p>
        <Tags items={['Flutter', 'Dart', 'Riverpod', 'Express', 'Prisma', 'MySQL']} />
        <div className="card-foot">
          <Link className="btn sm" to="/mobile">Mobile case study <Icon name="arrow" size={15} /></Link>
          <ExternalLink href={m.repoUrl} className="btn sm outline" icon="github">GitHub</ExternalLink>
        </div>
      </div>
    </article>
  );
}

export function ProjectGrid({ base = projects, showMobile = true, filters = FILTERS }) {
  const [params, setParams] = useSearchParams();
  const f = params.get('filter') || 'all';
  const tech = params.get('tech');
  const items = [...base.map((p) => ({ type: 'web', p, tags: p.tags, tech: Object.values(p.stack).flat() }))];
  if (showMobile) mobileProjects.forEach((m) => items.push({ type: 'mobile', p: m, tags: ['mobile'], tech: Object.values(m.stack).flat() }));
  const visible = useMemo(() => items.filter((i) =>
    (f === 'all' || i.tags.includes(f)) && (!tech || i.tech.some((t) => t.toLowerCase().includes(tech.toLowerCase())))
  ), [f, tech, base, showMobile]);
  const counts = Object.fromEntries(filters.map((x) => [x.id, x.id === 'all' ? items.length : items.filter((i) => i.tags.includes(x.id)).length]));
  const shownFilters = filters.filter((x) => counts[x.id] > 0);
  const techChips = ['Next.js', 'React', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'Prisma', 'Flutter', 'Playwright'];
  const set = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n, { replace: true }); };
  return (
    <>
      <div className="filterbar" role="group" aria-label="Filter projects by category">
        {shownFilters.map((x) => (
          <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => set('filter', x.id === 'all' ? null : x.id)}>
            {x.label}<span className="count">{counts[x.id]}</span>
          </button>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <p className="kicker" style={{ marginBottom: 8 }}>Filter by technology</p>
        <Tags items={techChips} active={tech} onSelect={(t) => set('tech', t)} />
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
      {visible.length ? (
        <div className="cards" key={f + tech}>
          {visible.map((i) => (i.type === 'web' ? <ProjectCard key={i.p.slug} p={i.p} /> : <MobileCard key={i.p.slug} m={i.p} />))}
        </div>
      ) : (
        <div className="empty" style={{ marginTop: 40 }}>No projects match this combination. <button className="tag" type="button" onClick={() => setParams({}, { replace: true })}>Clear filters</button></div>
      )}
    </>
  );
}

export default function Work() {
  usePageMeta('All projects', 'Full-stack, SaaS, AI, e-commerce and mobile projects by Riham Awol, each with a technical case study.');
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link to="/">Home</Link> / Work</p>
          <TitleStack script="Selected" as="h1" size="xl">Work</TitleStack>
          <p className="lead">Applications I designed, built, tested and deployed myself. Each card shows the real stack and links to a case study, the live app and the source code.</p>
        </div>
      </header>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap"><ProjectGrid /></div>
      </section>
    </>
  );
}
