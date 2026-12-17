import { useEffect, useRef, useState, createContext, useContext } from 'react';
import { Link } from 'react-router-dom';
import Icon, { STEP_ICONS } from './Icon.jsx';

/* Reveal on scroll (respects reduced motion through CSS) */
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} {...rest}>{children}</Tag>;
}

export function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

export function TitleStack({ script, children, as: Tag = 'h2', size = 'lg', center = false, id }) {
  return (
    <Tag className={`title-stack ${center ? 'center' : ''}`} id={id}>
      {script && <span className="script">{script}</span>}
      <span className={`display ${size}`}>{children}</span>
    </Tag>
  );
}

export function ExternalLink({ href, children, className = 'btn sm', icon = 'external' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children} <Icon name={icon} size={15} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const hostOf = (url) => { try { return new URL(url).host; } catch { return url; } };

/* Desktop browser mock-up around a real screenshot. Click to enlarge. */
export function Browser({ src, alt, url, caption, zoom = true, eager = false }) {
  const open = useContext(LightboxContext);
  const inner = (
    <>
      <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span className="url">{url ? hostOf(url) : 'local development build'}</span></div>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="1400" height="875" />
    </>
  );
  return (
    <figure>
      {zoom && open ? (
        <button type="button" className="browser zoomable" onClick={() => open({ src, caption: caption || alt })} aria-label={`Enlarge screenshot: ${alt}`}>{inner}</button>
      ) : (
        <div className="browser">{inner}</div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* Desktop + tablet + phone mockup built from real screenshots */
export function Showcase({ src, alt, caption, eager = false }) {
  const open = useContext(LightboxContext);
  const img = <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="1600" height="1200" />;
  return (
    <figure className="showcase">
      {open ? <button type="button" className="zoomable" onClick={() => open({ src, caption: caption || alt })} aria-label={`Enlarge: ${alt}`}>{img}</button> : img}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Phone({ src, alt, caption }) {
  return (
    <figure>
      <div className="phone"><img src={src} alt={alt} loading="lazy" decoding="async" width="540" height="1170" /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Steps({ steps }) {
  return (
    <div className="steps" role="list" aria-label="Approach">
      {steps.map((s) => (
        <div className="step" role="listitem" key={s}><Icon name={STEP_ICONS[s] || 'code'} />{s}</div>
      ))}
    </div>
  );
}

export function ResultBar({ results }) {
  return (
    <div className="result">
      <div className="label">RESULT</div>
      <div className="result-bar">
        {results.map((r) => (
          <div key={r.label}><b>{r.value}</b><small>{r.label}</small></div>
        ))}
      </div>
    </div>
  );
}

export function Tags({ items, active, onSelect }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>
          {onSelect ? (
            <button type="button" className={`tag ${active === t ? 'on' : ''}`} aria-pressed={active === t} onClick={() => onSelect(active === t ? null : t)}>{t}</button>
          ) : (
            <span className="tag">{t}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Diagram({ columns, label }) {
  return (
    <div className="diagram" role="img" aria-label={label}>
      {columns.map((c) => (
        <div className="node" key={c.title}>
          <h4>{c.title}</h4>
          <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export function StatusDot({ status, isPrivate }) {
  const dev = /development|hackathon/i.test(status);
  return <span className={`status ${dev ? 'dev' : ''} ${isPrivate ? 'private' : ''}`}>{status}</span>;
}

/* Project card used by Work and Web pages */
export function ProjectCard({ p }) {
  const allTech = Object.values(p.stack).flat();
  return (
    <article className="card">
      <Link to={`/projects/${p.slug}`} className={`card-media ${p.showcase ? 'is-showcase' : ''}`} tabIndex={-1} aria-hidden="true">
        <img src={p.showcase || p.cover} alt="" loading="lazy" decoding="async" width="1400" height="875" />
      </Link>
      <div className="card-body">
        <div className="kicker">{p.category}</div>
        <h3 className={p.logo ? 'with-logo' : ''}>
          {p.logo && <img className="proj-logo" src={p.logo} alt={`${p.clientName || p.name} logo`} width="36" height="36" loading="lazy" />}
          <Link to={`/projects/${p.slug}`}>{p.name}</Link>
        </h3>
        <StatusDot status={p.status.split(':')[0]} />
        {p.client && <span className="pill paid sm">Paid client project{p.clientName !== p.name ? ` · ${p.clientName}` : ""}</span>}
        <p>{p.summary}</p>
        <Tags items={allTech.slice(0, 6).map((t) => t.replace(/ \(.*\)/, ''))} />
        <div className="card-foot">
          <Link className="btn sm" to={`/projects/${p.slug}`}>Case study <Icon name="arrow" size={15} /></Link>
          {p.liveUrl && <ExternalLink href={p.liveUrl} className="btn sm outline">Live demo</ExternalLink>}
          {p.repoUrl ? (
            <ExternalLink href={p.repoUrl} className="btn sm outline" icon="github">GitHub</ExternalLink>
          ) : (
            <span className="tag" title={p.repoNote}>Private repo</span>
          )}
        </div>
      </div>
    </article>
  );
}

/* Lightbox for screenshots */
export const LightboxContext = createContext(null);
export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  const closeRef = useRef(null);
  useEffect(() => {
    if (!item) return;
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setItem(null); if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus?.(); };
  }, [item]);
  return (
    <LightboxContext.Provider value={setItem}>
      {children}
      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.caption} onClick={() => setItem(null)}>
          <button ref={closeRef} type="button" aria-label="Close">✕</button>
          <div onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.caption} />
            <p>{item.caption}</p>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Riham Awol, Full-Stack Developer` : 'Riham Awol | Full-Stack Software Developer, Web & Mobile';
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}

/* Company badge for experience cards: a real logo when one is supplied, otherwise initials (not an official logo). */
export function OrgBadge({ name, logo, icon }) {
  const initials = name.replace(/\b(PLC|Ltd|Inc)\b/g, '').match(/[A-Z]/g)?.slice(0, 2).join('') || name.slice(0, 2).toUpperCase();
  return (
    <span className="org-badge" aria-hidden="true">
      {logo ? <img src={logo} alt="" width="56" height="56" /> : icon ? icon : initials}
    </span>
  );
}
