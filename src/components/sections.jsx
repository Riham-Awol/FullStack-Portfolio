import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { OrgBadge, Reveal, Tags, TitleStack } from './ui.jsx';
import { projects, clientProjects } from '../data/projects.js';
import { profile, experience, education, skills } from '../data/profile.js';

/* Sections shared by the home page and the dedicated pages */

const liveCount = projects.filter((p) => p.liveUrl).length;

const WHAT_I_DO = [
  ['layers', 'Full-stack web applications'],
  ['phone', 'Mobile apps: Flutter, Android TWA & PWAs'],
  ['code', 'REST APIs & backend systems'],
  ['db', 'Database design: PostgreSQL, MySQL, MongoDB'],
  ['shield', 'Authentication & role-based access'],
  ['check', 'Testing & deployment'],
];

export function AboutSection({ more = true }) {
  const stats = [
    [projects.length, 'Projects built'],
    [clientProjects.length, 'Paid client projects'],
    [liveCount, 'Live applications'],
  ];
  return (
    <section className="section bento-sec" id="about" aria-labelledby="about-title">
      <div className="wrap bento">
        <Reveal className="bcard who-card">
          <div className="who-copy">
            <h2 className="display md" id="about-title">Who am I</h2>
            {profile.intro.slice(0, 2).map((p) => <p key={p}>{p}</p>)}
            <p className="hand">Clean code. Real products. <span aria-hidden="true">♡</span></p>
          </div>
          <figure className="polaroid">
            <img src={profile.photo} alt="Portrait of Riham Awol" width="600" height="600" loading="lazy" />
          </figure>
          <div className="stat-row">
            {stats.map(([n, l]) => <div className="stat-box" key={l}><b>{n}</b><small>{l}</small></div>)}
          </div>
          <div className="btn-row">
            <a className="btn" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
            {more && <Link className="btn outline" to="/about">More about me <Icon name="arrow" size={15} /></Link>}
          </div>
        </Reveal>
        <Reveal className="bcard qual-card">
          <h2 className="display md">What I do</h2>
          <ul className="qual-list">
            {WHAT_I_DO.map(([ic, t]) => <li key={t}><span className="qi"><Icon name={ic} size={18} /></span>{t}</li>)}
          </ul>
          <p className="kicker" style={{ margin: '22px 0 10px' }}>Paid client work</p>
          <div className="logo-strip" aria-label="Paid client projects">
            {clientProjects.map((p) => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="logo-chip">
                {p.logo && <img src={p.logo} alt="" width="26" height="26" loading="lazy" />}
                <span>{p.clientName || p.name}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section className="section alt" id="education" aria-labelledby="education-title">
      <div className="wrap">
        <TitleStack script="Where I studied" id="education-title">Education</TitleStack>
        <div className="edu-grid">
          {education.map((e) => (
            <Reveal className="edu-card" key={e.school}>
              <span className="when">{e.period}</span>
              <h3>{e.degree}</h3>
              <p className="co">{e.school}</p>
              {e.place && <p className="muted" style={{ margin: 0 }}>{e.place}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <TitleStack script="Where I worked" id="experience-title">Experience</TitleStack>
        <div className="timeline">
          {experience.map((j) => (
            <Reveal className="job" key={j.company}>
              <div className="job-side">
                <OrgBadge name={j.company} logo={j.logo} />
                <div className="when">{j.period}</div>
                <div className="kicker" style={{ marginTop: 6 }}>{j.type}</div>
              </div>
              <div>
                <h3>{j.role}</h3>
                <p className="co" style={{ margin: '0 0 12px' }}>{j.company}{j.project ? ` · ${j.project}` : ''}</p>
                <ul>{j.points.slice(0, 3).map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </Reveal>
          ))}
          <Reveal className="job soft">
            <div><div className="when">Freelance</div><div className="kicker" style={{ marginTop: 6 }}>Paid client work</div></div>
            <div>
              <h3>Web & mobile products for clients</h3>
              <ul className="client-list">
                {clientProjects.map((p) => (
                  <li key={p.slug}>
                    <img className="client-logo" src={p.logo} alt={`${p.clientName} logo`} width="44" height="44" loading="lazy" />
                    <span><Link to={`/projects/${p.slug}`}><b>{p.name}</b></Link>{p.clientName !== p.name && ` (${p.clientName})`}<small>{p.category}</small></span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <p style={{ marginTop: 22 }}><Link className="link-arrow" to="/experience">Full experience, including QA work →</Link></p>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="section dark" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <TitleStack script="What I use" id="skills-title">Skills</TitleStack>
        <div className="dash" style={{ marginTop: 28 }}>
          {skills.used.map((g) => (
            <Reveal className="panel half" key={g.group}>
              <div className="panel-head">{g.group}</div>
              <div className="panel-body"><Tags items={g.items} /></div>
            </Reveal>
          ))}
        </div>
        <p style={{ marginTop: 22 }}><Link className="link-arrow" to="/skills">All skills, including what I am learning →</Link></p>
      </div>
    </section>
  );
}

const TILE_FILTERS = [['all', 'All'], ['client', 'Paid client work'], ['web', 'Web'], ['mobile', 'Mobile'], ['fullstack', 'Full-stack'], ['saas', 'SaaS'], ['ai', 'AI']];

/* Project tiles: tablet-size screenshot, name, category, Details button */
export function ProjectTiles({ limit }) {
  const [f, setF] = useState('all');
  const list = useMemo(() => projects.filter((p) => f === 'all' || p.tags.includes(f)), [f]);
  const shown = limit ? list.slice(0, limit) : list;
  const opts = TILE_FILTERS.filter(([id]) => id === 'all' || projects.some((p) => p.tags.includes(id)));
  return (
    <>
      <div className="filterbar" role="group" aria-label="Filter projects">
        {opts.map(([id, l]) => (
          <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)}>
            {l}<span className="count">{id === 'all' ? projects.length : projects.filter((p) => p.tags.includes(id)).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
      <div className="tiles" key={f}>
        {shown.map((p) => (
          <article className="tile" key={p.slug}>
            <Link to={`/projects/${p.slug}`} className="tile-shot" tabIndex={-1} aria-hidden="true">
              <img src={p.tablet || p.cover} alt="" loading="lazy" width="900" height="1200" />
            </Link>
            <div className="tile-band">{p.client ? `Client · ${p.clientName || p.name}` : p.category}</div>
            <div className="tile-body">
              <h3 className={p.logo ? 'with-logo' : ''}>
                {p.logo && <img className="proj-logo sm" src={p.logo} alt={`${p.clientName || p.name} logo`} width="26" height="26" loading="lazy" />}
                <span>{p.name}</span>
                {p.client && <span className="paid-dot">Paid</span>}
              </h3>
              <p className="tile-cat">{p.summary || p.tagline || ''}</p>
              <div className="tile-actions">
                <Link className="btn sm" to={`/projects/${p.slug}`}>Details <Icon name="arrow" size={14} /></Link>
                {p.liveUrl && <a className="btn sm outline" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live <Icon name="external" size={13} /></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {limit && list.length > limit && (
        <div className="center" style={{ marginTop: 32 }}>
          <Link className="btn" to="/projects">View all {projects.length} projects <Icon name="arrow" size={16} /></Link>
        </div>
      )}
    </>
  );
}

export function ProjectsSection() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="center">
          <TitleStack script="What I built" center id="projects-title">Projects</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>Independent products and paid client work. Select Details to open a project.</p>
        </div>
        <ProjectTiles limit={8} />
      </div>
    </section>
  );
}
