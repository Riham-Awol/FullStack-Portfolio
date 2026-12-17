import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { ExternalLink, TitleStack, usePageMeta } from '../components/ui.jsx';
import { AboutSection, EducationSection, ExperienceSection, SkillsSection, ProjectsSection } from '../components/sections.jsx';
import { profile } from '../data/profile.js';

const FOLDER_COLORS = ['#4263EB', '#A78BFA', '#111318', '#858B98'];
function Folder({ color }) {
  return (
    <svg width="58" height="46" viewBox="0 0 58 46" aria-hidden="true">
      <path d="M2 8a4 4 0 0 1 4-4h14l5 5h27a4 4 0 0 1 4 4v27a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8Z" fill={color} />
      <path d="M2 15h54v25a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V15Z" fill={color} opacity=".82" />
      <path d="M2 15h54" stroke="#fff" strokeOpacity=".35" />
    </svg>
  );
}

function Hero() {
  const files = [
    ['taskflow_01', '/projects/taskflow'],
    ['bevsupply_02', '/projects/bevsupply'],
    ['mobile_03', '/mobile'],
    ['paysure_04', '/projects/paysure'],
  ];
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Portfolio · {profile.location.split(' · ')[0]}</p>
          <h1 className="title-stack">
            <span className="script">Riham Awol</span>
            <span className="display xl">Full-Stack</span>
          </h1>
          <p className="role-line">Software Developer · Web &amp; Mobile Applications</p>
          <p className="stack-line">{profile.subtitle}</p>
          <p className="lead">{profile.hero}</p>
          <div className="hero-ctas">
            <Link className="btn blue cta-main" to="/projects">View my work <Icon name="arrow" size={16} /></Link>
            <Link className="btn outline" to="/web">Web apps</Link>
            <Link className="btn outline" to="/mobile">Mobile apps</Link>
            <a className="btn outline" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
            <Link className="btn outline" to="/contact">Contact me <Icon name="mail" size={16} /></Link>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Send an email"><Icon name="mail" /></a>
          </div>
        </div>
        <div className="portrait">
          {files.map(([label, to], i) => (
            <Link key={label} to={to} className={`file f${i + 1}`} aria-label={`Open ${label.split('_')[0]}`}>
              <Folder color={FOLDER_COLORS[i]} />
              <span>{label}</span>
            </Link>
          ))}
          <div className="arch">
            <img src={profile.photo} alt="Portrait of Riham Awol" width="600" height="600" fetchpriority="high" />
          </div>
          <span className="cursor" aria-hidden="true"><Icon name="cursor" size={30} fill="#fff" strokeWidth="1.6" /></span>
          <span className="name-tag">Riham Awol</span>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(null, 'Riham Awol, Full-Stack Software Developer building web applications, mobile apps and backend systems with React, Next.js, Node.js and PostgreSQL.');
  return (
    <>
      <Hero />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <section className="section cta">
        <div className="wrap">
          <TitleStack script="Let’s build" center>Something real</TitleStack>
          <p className="lead" style={{ marginTop: 18 }}>Open to remote full-stack, frontend, backend and mobile roles, and to freelance or contract projects.</p>
          <div className="btn-row">
            <Link className="btn blue" to="/contact">Start a conversation <Icon name="arrow" size={16} /></Link>
            <a className="btn outline" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
          </div>
        </div>
      </section>
    </>
  );
}
