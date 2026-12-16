import { usePageMeta } from '../components/ui.jsx';
import { profile, experience, education, skills } from '../data/profile.js';
import { projects, clientProjects } from '../data/projects.js';

// Printable CV. `npm run cv` exports this route to public/Riham-Awol-Full-Stack-Developer-CV.pdf
export default function Cv() {
  usePageMeta('CV');
  const site = 'riham-awol.github.io/FullStack-Portfolio';
  const featured = ['taskflow', 'bevsupply', 'paysure', 'brandai', 'yora-beauty', 'cinevault'].map((s) => projects.find((p) => p.slug === s));
  return (
    <div className="cv">
      <header className="cv-head">
        <div>
          <h1>{profile.name}</h1>
          <p className="cv-title">{profile.title} · Web &amp; Mobile Applications</p>
        </div>
        <ul>
          <li>{profile.email}</li>
          <li>github.com/Riham-Awol</li>
          <li>linkedin.com/in/riham-awol</li>
          <li>{site}</li>
          <li>Addis Ababa, Ethiopia · open to remote</li>
        </ul>
      </header>

      <section>
        <h2>Profile</h2>
        <p>{profile.intro[0]} {profile.intro[2]}</p>
      </section>

      <section>
        <h2>Technical skills</h2>
        <dl className="cv-skills">
          {skills.used.map((g) => <div key={g.group}><dt>{g.group}</dt><dd>{g.items.join(', ')}</dd></div>)}
          <div><dt>Mobile</dt><dd>{skills.working[0].items.join(', ')}</dd></div>
        </dl>
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((j) => (
          <div className="cv-item" key={j.company}>
            <div className="cv-row"><b>{j.role}, {j.company}{j.project ? ` (${j.project})` : ''}</b><span>{j.period}</span></div>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
        <div className="cv-item">
          <div className="cv-row"><b>QA Engineer, EthSwitch</b><span>Oct 2026 – present</span></div>
          <ul><li>Quality assurance role (Shared Digital Lending project). Additional technical experience, not a development role.</li></ul>
        </div>
      </section>

      <section>
        <h2>Paid client projects (freelance)</h2>
        {clientProjects.map((p) => (
          <div className="cv-item" key={p.slug}>
            <div className="cv-row"><b>{p.name}{p.clientName !== p.name ? ` (${p.clientName})` : ""}: {p.category}</b><span>{new URL(p.liveUrl).host}</span></div>
            <p>{p.summary} <i>{[...(p.stack.Frontend || []).slice(0, 2), ...(p.stack.Backend || []).slice(0, 2), ...(p.stack.Database || []).slice(0, 1), ...(p.stack.Mobile || []).slice(0, 1)].map((t) => t.replace(/ \(.*\)/, '')).join(' · ')}</i></p>
          </div>
        ))}
      </section>

      <section>
        <h2>Selected independent projects (built end to end)</h2>
        {featured.map((p) => (
          <div className="cv-item" key={p.slug}>
            <div className="cv-row"><b>{p.name}: {p.category}</b><span>{p.liveUrl ? new URL(p.liveUrl).host : p.status.split(':')[0]}</span></div>
            <p>{p.summary} <i>{[...(p.stack.Frontend || []).slice(0, 2), ...(p.stack.Backend || []).slice(0, 2), ...(p.stack.Database || []).slice(0, 2)].map((t) => t.replace(/ \(.*\)/, '')).join(' · ')}</i></p>
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {education.map((e) => <div className="cv-row" key={e.school}><b>{e.degree}, {e.school}</b><span>{e.period}</span></div>)}
      </section>
    </div>
  );
}
