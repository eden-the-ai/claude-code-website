// Shared UI: header, footer, SEO metadata, and small primitives used by every
// page. Dark cinematic design system (see styles.css). Copy is drawn from the
// real site content in data.js + config.
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Calendar, Mail, Menu, Sparkles, X } from 'lucide-react';
import { CTA_LABEL, ctaHref, ctaExternal, EMAIL, BASE_URL } from './site';

export const brand = {
  name: 'Eden AI Studio',
  email: EMAIL,
  baseUrl: BASE_URL,
  description:
    'Eden AI Studio designs premium AI-powered websites, lead systems, and practical automation that turn manual small businesses into modern ones.',
};

export const NAV = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/work', 'Work'],
  ['/pricing', 'Pricing'],
  ['/resources', 'Resources'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export const META = {
  '/': ['Eden AI Studio — AI Websites, Lead Systems & Automation', brand.description],
  '/services': ['Services | Eden AI Studio', 'Premium websites, lead capture & follow-up systems, practical AI automation, and AI content systems for small businesses.'],
  '/work': ['Work & Process | Eden AI Studio', 'How Eden works — audit, direction, build, launch, improve — plus clearly-labelled demo and concept systems.'],
  '/pricing': ['Pricing | Eden AI Studio', 'Simple starting packages: Website Launch, Website + Lead System, and the AI Growth System. Prices are starting points.'],
  '/resources': ['Resources | Eden AI Studio', 'Plain-English guides on AI websites, lead systems, and practical automation for small businesses.'],
  '/about': ['About | Eden AI Studio', 'Practical AI, not hype. Eden helps small businesses modernise with websites, lead systems, and approval-gated automation.'],
  '/contact': ['Contact | Book a Free AI Audit', 'Tell Eden what you want to build — website, lead system, automation, or content engine — and book a free AI audit.'],
};

// ---- primitives ----
export function Eyebrow({ children }) {
  return <span className="eyebrow"><Sparkles size={13} />{children}</span>;
}

export function Cta({ label = CTA_LABEL, variant = 'primary', className = '' }) {
  return (
    <a href={ctaHref} className={`cine-btn ${variant} ${className}`} {...(ctaExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {ctaExternal ? <Calendar size={17} /> : null}{label}{ctaExternal ? null : <ArrowRight size={17} />}
    </a>
  );
}

export function LinkButton({ href, children, variant = 'secondary' }) {
  const ext = /^https?:\/\//.test(href);
  return <a href={href} className={`cine-btn ${variant}`} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}<ArrowRight size={17} /></a>;
}

export function Reveal({ children, className = '', delay = 0, y = 22 }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, text, center }) {
  return (
    <Reveal className={`head ${center ? 'center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, text, cta = true }) {
  return (
    <header className="page-hero">
      <div className="glow" aria-hidden="true" />
      <div className="wrap">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{text}</p>
          {cta && (
            <div className="btn-row">
              <Cta />
              <LinkButton href="/services">Explore services</LinkButton>
            </div>
          )}
        </Reveal>
      </div>
    </header>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

// ---- header ----
export function Header({ path }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="/" className="logo"><span className="logo-orb">E</span><span>Eden AI Studio</span></a>
      <nav className="desktop-nav">
        {NAV.slice(1).map(([href, label]) => (
          <a key={href} href={href} className={path === href ? 'active' : ''}>{label}</a>
        ))}
      </nav>
      <Cta />
      <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <Cta />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

// ---- footer ----
const FOOTER_COLS = [
  ['Explore', [['Services', '/services'], ['Work', '/work'], ['Pricing', '/pricing'], ['About', '/about']]],
  ['Resources', [['Guides', '/resources'], ['Contact', '/contact']]],
  ['Get started', [[CTA_LABEL, ctaHref]]],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="brand">
            <a href="/" className="logo"><span className="logo-orb">E</span><span>Eden AI Studio</span></a>
            <p>{brand.description}</p>
            <Cta />
          </div>
          {FOOTER_COLS.map(([title, links]) => (
            <div className="col" key={title}>
              <h4>{title}</h4>
              {links.map(([label, href]) => {
                const ext = /^https?:\/\//.test(href);
                return <a key={label} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>;
              })}
            </div>
          ))}
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Eden AI Studio. Practical AI for small businesses.</span>
          <a href={`mailto:${brand.email}`}><Mail size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />{brand.email}</a>
        </div>
      </div>
    </footer>
  );
}

// ---- SEO metadata + JSON-LD ----
export function Metadata({ path }) {
  useEffect(() => {
    const [title, description] = META[path] || META['/'];
    document.title = title;
    const setMeta = (attr, key, val) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.setAttribute('content', val);
    };
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('name', 'theme-color', '#0A0A0B');

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = brand.baseUrl + (path === '/' ? '' : path);

    let ld = document.getElementById('ld-json');
    if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-json'; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Organization', name: brand.name, url: brand.baseUrl, email: brand.email, description: brand.description, areaServed: ['United Kingdom', 'United Arab Emirates', 'Remote'] },
        { '@type': 'WebSite', name: brand.name, url: brand.baseUrl },
        { '@type': 'WebPage', name: title, description, url: brand.baseUrl + (path === '/' ? '' : path) },
      ],
    });
  }, [path]);
  return null;
}
