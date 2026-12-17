import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { usePageMeta } from '../components/ui.jsx';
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
    <div className="home-bento">
      <Hero />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <section className="section bento-sec" aria-labelledby="cta-title">
        <div className="wrap">
          <div className="bcard dark-card cta-card">
            <div>
              <h2 className="display lg" id="cta-title">Let’s work together</h2>
              <p className="hand light">Let’s build something real <span aria-hidden="true">♡</span></p>
              <ul className="check-list">
                <li>Full-stack web applications and SaaS platforms</li>
                <li>Flutter apps, Android apps and installable PWAs</li>
                <li>REST APIs, databases and admin dashboards</li>
                <li>Remote full-time, contract and freelance work</li>
              </ul>
              <div className="btn-row" style={{ marginTop: 26 }}>
                <Link className="btn blue" to="/contact">Start a conversation <Icon name="arrow" size={16} /></Link>
                <a className="btn outline" href={profile.cv} download>Download CV <Icon name="download" size={16} /></a>
              </div>
            </div>
            <figure className="cta-phone" aria-hidden="true">
              <div className="phone"><img src="./img/5c/app-explore.webp" alt="" width="585" height="1266" loading="lazy" /></div>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
