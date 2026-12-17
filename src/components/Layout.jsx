import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';
import { LightboxProvider } from './ui.jsx';
import { profile } from '../data/profile.js';

const NAV = [
  ['/', 'Home'],
  ['/about', 'About me'],
  ['/experience', 'Experience'],
  ['/skills', 'Skills'],
];
const PROJECT_LINKS = [
  ['/projects', 'All projects'],
  ['/web', 'Web apps'],
  ['/mobile', 'Mobile apps'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [drop, setDrop] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); setDrop(false); }, [pathname]);
  const inProjects = ['/projects', '/web', '/mobile'].some((p) => pathname === p || pathname.startsWith('/projects/'));
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open && !drop) return;
    const k = (e) => { if (e.key === 'Escape') { setOpen(false); setDrop(false); } };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open, drop]);
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap">
        <Link to="/" className="brand" aria-label="Riham Awol, home">
          <span className="brand-mark" aria-hidden="true">RA</span>
          <span>Riham Awol</span>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
        <nav id="site-nav" className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
          ))}
          <div className={`nav-drop ${drop ? 'is-open' : ''}`} onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button type="button" className={`drop-btn ${inProjects ? 'active' : ''}`} aria-expanded={drop} aria-controls="projects-menu" onClick={() => setDrop((d) => !d)}>
              Projects <span className="caret" aria-hidden="true">▾</span>
            </button>
            <div className="drop-menu" id="projects-menu">
              {PROJECT_LINKS.map(([to, label]) => (
                <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
              ))}
            </div>
          </div>
          <a className="nav-cv" href={profile.cv} download title="Download my CV (PDF)">CV <Icon name="download" size={14} /></a>
        <NavLink to="/contact" className="btn sm">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="display">Riham Awol</div>
            <p>{profile.title} · {profile.subtitle}</p>
            <p>{profile.location}</p>
            <div className="socials dark">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
            </div>
          </div>
          <div>
            <h3>Work</h3>
            <ul>
              <li><Link to="/projects">All projects</Link></li>
              <li><Link to="/web">Web applications</Link></li>
              <li><Link to="/mobile">Mobile applications</Link></li>
              <li><Link to="/projects/taskflow">TaskFlow case study</Link></li>
            </ul>
          </div>
          <div>
            <h3>About</h3>
            <ul>
              <li><Link to="/skills">Technical skills</Link></li>
              <li><Link to="/experience">Experience</Link></li>
              <li><Link to="/about">About & process</Link></li>
              <li><a href={profile.cv} download>Download CV</a></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><Link to="/contact">Project enquiry form</Link></li>
              <li><a href={profile.qaPortfolio} target="_blank" rel="noopener noreferrer">QA portfolio ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Riham Awol. Built with React and Vite, hosted on GitHub Pages.</span>
          <span>Screenshots are captures of the real applications.</span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <LightboxProvider>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
