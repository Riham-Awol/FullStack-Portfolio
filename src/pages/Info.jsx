import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Reveal, Tags, TitleStack, usePageMeta } from '../components/ui.jsx';
import { projects, clientProjects } from '../data/projects.js';
import { profile, experience, additionalExperience, education, skills, process } from '../data/profile.js';

function Head({ crumb, script, title, lead }) {
  return (
    <header className="page-head">
      <div className="wrap">
        <p className="crumbs"><Link to="/">Home</Link> / {crumb}</p>
        <TitleStack script={script} as="h1" size="xl">{title}</TitleStack>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </header>
  );
}

export function Skills() {
  usePageMeta('Technical skills', 'Technologies Riham Awol uses in completed projects: React, Next.js, Node.js, Express, PostgreSQL, MySQL, Prisma, Flutter and more.');
  const all = projects;
  const usedIn = (t) => all.filter((p) => Object.values(p.stack).flat().some((s) => s.toLowerCase().includes(t.toLowerCase().split(' ')[0]))).map((p) => p.name);
  return (
    <>
      <Head crumb="Skills" script="Technical" title="Skills" lead="Grouped by how I have used each one. There are no percentage bars: every item in the first section appears in a project you can open." />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="pill">Used in completed projects</span>
          <div className="dash" style={{ marginTop: 24 }}>
            {skills.used.map((g) => (
              <Reveal className="panel half" key={g.group}>
                <div className="panel-head">{g.group}</div>
                <div className="panel-body">
                  <ul className="tags">
                    {g.items.map((i) => {
                      const where = usedIn(i);
                      return <li key={i}><span className="tag" title={where.length ? `Used in: ${where.join(', ')}` : undefined}>{i}</span></li>;
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap platform-grid">
          <div>
            <span className="pill lav">Working knowledge</span>
            <p className="muted" style={{ marginTop: 14 }}>Used in projects that are in development or in one project so far.</p>
            {skills.working.map((g) => (
              <div key={g.group} style={{ marginTop: 18 }}>
                <h3 className="h-sub" style={{ fontSize: 16 }}>{g.group}</h3>
                <Tags items={g.items} />
              </div>
            ))}
          </div>
          <div>
            <span className="pill ghost">Currently learning</span>
            <ul className="ticks" style={{ marginTop: 20 }}>{skills.learning.map((l) => <li key={l}>{l}</li>)}</ul>
            <h3 className="h-sub" style={{ marginTop: 36, fontSize: 16 }}>Engineering practices</h3>
            <Tags items={skills.practices} />
          </div>
        </div>
      </section>
      <section className="section cta">
        <div className="wrap">
          <p className="lead">See these skills in context: each case study lists the exact stack and why it was chosen.</p>
          <div className="btn-row"><Link className="btn" to="/projects">Explore projects <Icon name="arrow" size={16} /></Link></div>
        </div>
      </section>
    </>
  );
}

export function Experience() {
  usePageMeta('Experience', 'Professional experience of Riham Awol: Frontend Developer at Tofi Technologies and Software Engineering Intern at WeTech PLC.');
  return (
    <>
      <Head crumb="Experience" script="Professional" title="Experience" lead="Employment is listed separately from my independent projects. QA work appears as additional technical experience, not as development roles." />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="pill">Software development</span>
          <div className="timeline">
            {experience.map((j) => (
              <Reveal className="job" key={j.company}>
                <div>
                  <div className="when">{j.period}</div>
                  <div className="kicker" style={{ marginTop: 6 }}>{j.type}</div>
                </div>
                <div>
                  <h3>{j.role}</h3>
                  <p className="co" style={{ margin: '0 0 12px' }}>{j.company}{j.project ? ` · ${j.project}` : ''}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <Tags items={j.tags} />
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 56 }}><span className="pill paid">Paid client projects</span></div>
          <div className="job soft" style={{ marginTop: 24 }}>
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
          </div>

          <div style={{ marginTop: 56 }}><span className="pill lav">Independent projects</span></div>
          <div className="job soft" style={{ marginTop: 24 }}>
            <div><div className="when">Ongoing</div><div className="kicker" style={{ marginTop: 6 }}>Self-directed</div></div>
            <div>
              <h3>Full-stack & mobile products</h3>
              <p style={{ marginTop: 6 }}>I designed and built {projects.length - clientProjects.length} applications of my own end to end: SaaS platforms, e-commerce, AI tools, a fintech verification system, a marketplace, an ERP and a community website.</p>
              <Link className="link-arrow" to="/projects">View projects →</Link>
            </div>
          </div>

          <div style={{ marginTop: 56 }}><span className="pill ghost">Additional technical experience</span></div>
          <div className="timeline">
            {additionalExperience.map((j) => (
              <div className="job soft" key={j.company}>
                <div><div className="when">{j.period}</div></div>
                <div><h3>{j.role}</h3><p className="co" style={{ margin: '0 0 8px' }}>{j.company}</p><p className="muted" style={{ margin: 0 }}>{j.note}</p></div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}><a className="link-arrow" href={profile.qaPortfolio} target="_blank" rel="noopener noreferrer">QA portfolio ↗</a></p>
        </div>
      </section>
    </>
  );
}

export function About() {
  usePageMeta('About', 'About Riham Awol, a Full-Stack Software Developer with a BSc in Computer Science from HiLCoE.');
  return (
    <>
      <Head crumb="About" script="Hello, I’m" title="Riham Awol" />
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap intro-grid">
          <div className="portrait" style={{ padding: 0 }}>
            <div className="arch"><img src={profile.photo} alt="Portrait of Riham Awol" width="600" height="600" /></div>
          </div>
          <div>
            {profile.intro.map((p) => <p key={p} style={{ fontSize: 17 }}>{p}</p>)}
            <h3 className="h-sub" style={{ marginTop: 28 }}>What I care about</h3>
            <ul className="ticks">
              <li><b>Practical business problems.</b> Payment verification, wholesale ordering, salon bookings and project finances are problems real businesses have.</li>
              <li><b>Correctness where it matters.</b> Money, permissions and personal data are enforced on the server and often in the database too.</li>
              <li><b>Honest software.</b> Dashboards are calculated from real data, sample data is labelled, and unfinished features are marked as unfinished.</li>
              <li><b>Tested and documented.</b> Every serious project has automated tests, written docs and a deployment guide.</li>
            </ul>
            <h3 className="h-sub" style={{ marginTop: 28 }}>Education</h3>
            {education.map((e) => (
              <p key={e.school} style={{ margin: '6px 0' }}><b>{e.degree}</b>, {e.school} <span className="muted">· {e.period}</span></p>
            ))}
            <div className="btn-row" style={{ marginTop: 24 }}>
              <a className="btn" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
              <Link className="btn outline" to="/contact">Get in touch</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap">
          <TitleStack script="My workflow" size="lg">Development process</TitleStack>
          <ol className="process" style={{ listStyle: 'none', padding: 0 }}>
            {process.map((s) => <li className="proc" key={s.n}><span className="n">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>
    </>
  );
}

