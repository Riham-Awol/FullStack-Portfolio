import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Browser, ExternalLink, Reveal, Tags, TitleStack, usePageMeta } from '../components/ui.jsx';
import { projects, moreProjects } from '../data/projects.js';
import { ProjectGrid } from './Work.jsx';

export default function Web() {
  usePageMeta('Web applications', 'Web applications by Riham Awol: SaaS platforms, B2B e-commerce, AI tools and discovery apps built with Next.js, React, Node.js and PostgreSQL.');
  const web = projects.filter((p) => p.tags.includes('web'));
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link to="/">Home</Link> / Web applications</p>
          <TitleStack script="Full-stack" as="h1" size="xl">Web Apps</TitleStack>
          <p className="lead">From multi-tenant SaaS to B2B commerce: frontend, API, database, authentication, integrations and deployment, all built by me.</p>
        </div>
      </header>

      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {web.map((p, i) => (
            <Reveal key={p.slug} className={`feature ${i % 2 ? 'flip' : ''}`}>
              <div>
                <span className="pill">{String(i + 1).padStart(2, '0')} · {p.category}</span>
                <h2 className="title-stack"><span className="script">{p.script}</span><span className="display md">{p.name}</span></h2>
                <p style={{ margin: '16px 0' }}>{p.summary}</p>
                <h4>Key features</h4>
                <ul className="ticks" style={{ margin: '10px 0 18px' }}>
                  {p.features.slice(0, 5).map((f) => <li key={f}>{f}</li>)}
                </ul>
                <Tags items={[...(p.stack.Frontend || []).slice(0, 3), ...(p.stack.Backend || []).slice(0, 2), ...(p.stack.Database || []).slice(0, 2)].map((t) => t.replace(/ \(.*\)/, ''))} />
                <div className="btn-row" style={{ marginTop: 20 }}>
                  <Link className="btn" to={`/projects/${p.slug}`}>Case study <Icon name="arrow" size={15} /></Link>
                  {p.liveUrl ? <ExternalLink href={p.liveUrl} className="btn outline">Live demo</ExternalLink> : <span className="tag">Not publicly hosted yet</span>}
                  {p.repoUrl ? <ExternalLink href={p.repoUrl} className="btn outline" icon="github">GitHub</ExternalLink> : <span className="tag">{p.repoNote}</span>}
                </div>
              </div>
              <div className="feature-media">
                <Browser src={p.gallery[p.gallery.length > 1 ? 1 : 0].src} alt={`${p.name}: ${p.gallery[p.gallery.length > 1 ? 1 : 0].caption}`} url={p.liveUrl} caption={p.gallery[p.gallery.length > 1 ? 1 : 0].caption} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <TitleStack script="Browse &" size="md">Filter</TitleStack>
          <ProjectGrid base={web} showMobile={false} />
          <h3 className="h-sub" style={{ marginTop: 64 }}>More web projects</h3>
          <div className="gallery">
            {moreProjects.map((p) => (
              <figure key={p.name}>
                <div className="shot"><img src={p.image} alt={`${p.name} screenshot`} loading="lazy" /></div>
                <p className="client">{p.name}</p>
                <p className="client-sub">{p.summary}</p>
                <div className="links">
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live ↗</a>}
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
