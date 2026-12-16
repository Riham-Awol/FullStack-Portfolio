import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { ProjectCard, Tags, TitleStack, usePageMeta, ExternalLink } from '../components/ui.jsx';
import { FILTERS, projects } from '../data/projects.js';

export function ProjectGrid({ base = projects, filters = FILTERS }) {
  const [params, setParams] = useSearchParams();
  const f = params.get('filter') || 'all';
  const tech = params.get('tech');
  const items = [...base.map((p) => ({ type: 'web', p, tags: p.tags, tech: Object.values(p.stack).flat() }))];
  const visible = useMemo(() => items.filter((i) =>
    (f === 'all' || i.tags.includes(f)) && (!tech || i.tech.some((t) => t.toLowerCase().includes(tech.toLowerCase())))
  ), [f, tech, base]);
  const counts = Object.fromEntries(filters.map((x) => [x.id, x.id === 'all' ? items.length : items.filter((i) => i.tags.includes(x.id)).length]));
  const shownFilters = filters.filter((x) => counts[x.id] > 0);
  const techChips = ['Next.js', 'React', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'MongoDB', 'Prisma', 'Flutter', 'Odoo', 'Playwright'];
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
          {visible.map((i) => <ProjectCard key={i.p.slug} p={i.p} />)}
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
          <p className="lead">Independent products and paid client work, side by side. Each card shows the real stack and links to a case study, the live app and, where it is public, the source code.</p>
        </div>
      </header>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap"><ProjectGrid /></div>
      </section>
    </>
  );
}
