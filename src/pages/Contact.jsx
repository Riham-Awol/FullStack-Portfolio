import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { TitleStack, usePageMeta } from '../components/ui.jsx';
import { profile } from '../data/profile.js';

/*
  This site is static (GitHub Pages), so it has no server to send email.
  The form validates the enquiry, then lets the visitor send it from their own email:
  Gmail, Outlook, their default mail app (mailto:), or by copying the text.
  Nothing is stored by this site.
*/
const TYPES = ['Full-time role', 'Contract role', 'Web application', 'Mobile application', 'Full-stack / SaaS platform', 'API / backend work', 'Other'];
const BUDGETS = ['', 'Under $1,000', '$1,000 – $3,000', '$3,000 – $7,000', '$7,000+', 'Not sure yet'];

export default function Contact() {
  usePageMeta('Contact & hire', 'Contact Riham Awol about full-stack, frontend, backend or mobile development roles and freelance projects.');
  const [v, setV] = useState({ name: '', email: '', type: TYPES[0], budget: '', message: '' });
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); setReady(false); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };
  const validate = () => {
    const e = {};
    if (!v.name.trim()) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email, for example name@company.com.';
    if (v.message.trim().length < 20) e.message = 'Please describe the project or role in at least 20 characters.';
    return e;
  };
  const subject = `${v.type} enquiry from ${v.name.trim() || 'your portfolio'}`;
  const body = `Hello Riham,\n\n${v.message.trim()}\n\nProject type: ${v.type}${v.budget ? `\nBudget range: ${v.budget}` : ''}\n\n${v.name.trim()}\n${v.email.trim()}`;
  const enc = encodeURIComponent;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(profile.email)}&su=${enc(subject)}&body=${enc(body)}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(profile.email)}&subject=${enc(subject)}&body=${enc(body)}`;
  const mailto = `mailto:${profile.email}?subject=${enc(subject)}&body=${enc(body)}`;

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setReady(true);
    setTimeout(() => document.getElementById('send-panel')?.focus(), 0);
  };
  const copy = async () => {
    const text = `To: ${profile.email}\nSubject: ${subject}\n\n${body}`;
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); window.prompt('Copy this message:', text); }
  };

  const field = (k, label, input) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>{label}</label>
      {input}
      {errors[k] && <span className="err" id={`e-${k}`}>{errors[k]}</span>}
    </div>
  );
  const aria = (k) => ({ id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link to="/">Home</Link> / Contact</p>
          <TitleStack script="Let’s work together" as="h1" size="xl">Hire me</TitleStack>
          <p className="lead">Open to international remote roles (full-stack, frontend, backend, mobile, software engineer) and to freelance or contract projects. I usually reply within one to two working days.</p>
        </div>
      </header>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <div>
            <ul className="contact-list">
              <li><a href={`mailto:${profile.email}`}><Icon name="mail" size={22} /><span><small>Email</small>{profile.email}</span></a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={22} /><span><small>LinkedIn</small>linkedin.com/in/riham-awol</span></a></li>
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={22} /><span><small>GitHub</small>github.com/Riham-Awol</span></a></li>
              <li><a href={profile.cv} download><Icon name="download" size={22} /><span><small>CV</small>Download PDF</span></a></li>
            </ul>
            <p className="muted" style={{ fontSize: 14 }}>{profile.location}</p>
          </div>
          <form className="form" noValidate onSubmit={submit} aria-label="Project enquiry">
            <div className="row">
              {field('name', 'Name *', <input {...aria('name')} value={v.name} onChange={set('name')} autoComplete="name" required />)}
              {field('email', 'Email *', <input {...aria('email')} type="email" value={v.email} onChange={set('email')} autoComplete="email" required />)}
            </div>
            <div className="row">
              {field('type', 'Project type', <select {...aria('type')} value={v.type} onChange={set('type')}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>)}
              {field('budget', 'Budget range (optional)', <select {...aria('budget')} value={v.budget} onChange={set('budget')}>{BUDGETS.map((b) => <option key={b} value={b}>{b || 'Prefer not to say'}</option>)}</select>)}
            </div>
            {field('message', 'Project description *', <textarea {...aria('message')} value={v.message} onChange={set('message')} placeholder="What are you building, what do you need help with, and when?" required />)}
            <button className="btn blue" type="submit">Prepare my message <Icon name="arrow" size={16} /></button>
            <p className="form-note">This site has no server, so your message is sent from your own email account. Nothing is stored here.</p>
            {ready && (
              <div className="send-panel" id="send-panel" tabIndex={-1} role="status">
                <p><b>Your message is ready.</b> Choose how to send it:</p>
                <div className="btn-row">
                  <a className="btn sm" href={gmail} target="_blank" rel="noopener noreferrer">Gmail</a>
                  <a className="btn sm" href={outlook} target="_blank" rel="noopener noreferrer">Outlook</a>
                  <a className="btn sm outline" href={mailto}>Email app</a>
                  <button type="button" className="btn sm outline" onClick={copy}>{copied ? 'Copied ✓' : 'Copy text'}</button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
