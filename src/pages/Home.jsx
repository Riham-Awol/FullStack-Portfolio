import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { ExternalLink, TitleStack, usePageMeta } from '../components/ui.jsx';
import { AboutSection, EducationSection, ExperienceSection, SkillsSection, ProjectsSection } from '../components/sections.jsx';
import { profile } from '../data/profile.js';

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-v">
        <div className="hero-top">
          <p className="eyebrow">Portfolio · {profile.location.split(' · ')[0]}</p>
        </div>
        <div className="hero-stage">
          <h1 className="hero-title">
            <span className="script">Riham Awol</span>
            <span className="display">Full-Stack</span>
          </h1>
          <div className="hero-photo">
            <div className="arch"><img src={profile.photo} alt="Portrait of Riham Awol" width="600" height="600" fetchpriority="high" /></div>
            <span className="name-tag">Software developer</span>
          </div>
        </div>
        <div className="hero-foot">
          <div>
            <p className="role-line">Software Developer · Web &amp; Mobile Applications</p>
            <p className="lead">{profile.hero}</p>
          </div>
          <div className="hero-side">
            <div className="hero-ctas">
              <Link className="btn blue" to="/projects">View my work <Icon name="arrow" size={16} /></Link>
              <a className="btn outline" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
              <Link className="btn outline" to="/contact">Contact me <Icon name="mail" size={16} /></Link>
            </div>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icon name="github" /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Icon name="linkedin" /></a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email"><Icon name="mail" /></a>
            </div>
          </div>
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
          <TitleStack script="Let’s work" center>Together</TitleStack>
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
