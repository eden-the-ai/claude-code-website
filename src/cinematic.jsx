// Cinematic, scroll-driven homepage for Eden AI Studio.
//
// Design system (scoped to `.cine` so the rest of the light "soft glass" site
// is untouched): near-black base (#0A0A0B), graphite panels (#141416), a single
// blue-violet glow accent. Motion is slow and weighted (power2/power3), never
// bouncy. Every non-negotiable is honoured:
//   - prefers-reduced-motion disables all scroll animation; content stays fully
//     readable in real DOM text (good for SEO + screen readers).
//   - "Skip intro" appears ~1s in for repeat visitors.
//   - A sticky "Book a Free AI Audit" CTA persists after the hero.
//   - Sample numbers in the mock dashboard are labelled "sample data".
//
// Layering: Lenis owns smooth scroll (global), GSAP + ScrollTrigger own the
// scroll narrative (sections 2, 3, 5), Framer Motion handles small UI hovers
// (section 4 cards). The drag slider (section 6) is hand-rolled pointer logic.

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, CircleDot, Globe2, Inbox, LayoutDashboard, MailCheck, MoveHorizontal, Sparkles, WandSparkles, Workflow } from 'lucide-react';
import { services as dataServices, problems, packages, dashboardMetrics } from './data';
import { CTA_LABEL, ctaHref, ctaExternal } from './site';

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------------------------
// Smooth scroll (global). Kept here so the Lenis <-> ScrollTrigger sync lives
// next to the animations that depend on it. main.jsx calls useSmoothScroll()
// once at the app root and scrollTo() on route changes.
// ---------------------------------------------------------------------------
let lenis = null;
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrollTo(target, opts = {}) {
  if (lenis) lenis.scrollTo(target, opts);
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: opts.immediate ? 'auto' : 'smooth' });
  else if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth' });
}

export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced()) return; // native scroll for reduced motion
    lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenis = null; };
  }, []);
}

// A CTA button that respects the "one label everywhere" + booking-link rules.
function Cta({ label = CTA_LABEL, variant = 'primary', className = '', icon = true }) {
  const external = ctaExternal;
  return (
    <a href={ctaHref} className={`cine-btn ${variant} ${className}`} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {external && icon ? <Calendar size={17} /> : null}{label}{!external && icon ? <ArrowRight size={17} /> : null}
    </a>
  );
}

function Eyebrow({ children }) {
  return <span className="cine-eyebrow"><Sparkles size={13} />{children}</span>;
}

// ---------------------------------------------------------------------------
// 1. Hero — animates in on load only (no scroll trigger).
// ---------------------------------------------------------------------------
function Hero() {
  const reduce = useReducedMotion();
  const anim = reduce
    ? {}
    : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } };
  return (
    <section className="cine-hero" id="top">
      <div className="cine-hero-bg" aria-hidden="true">
        <div className="cine-orb a" />
        <div className="cine-orb b" />
        <div className="cine-grid-lines" />
      </div>
      <div className="cine-hero-inner">
        <motion.div className="cine-hero-copy" {...anim}>
          <Eyebrow>AI Websites • Automation • Systems</Eyebrow>
          <h1>Your business, rebuilt as an AI&nbsp;system.</h1>
          <p>Eden AI Studio designs premium websites and automation systems that turn manual businesses into modern ones.</p>
          <div className="cine-hero-actions">
            <Cta />
            <button
              className="cine-btn ghost"
              onClick={() => scrollTo(document.getElementById('story'), { offset: -20 })}
            >
              See the Transformation<ArrowRight size={17} />
            </button>
          </div>
          <p className="cine-hero-micro">Built for service businesses, founders, and growing teams.</p>
        </motion.div>
        <motion.div
          className="cine-dashboard"
          {...(reduce ? {} : { initial: { opacity: 0, y: 40, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] } })}
          aria-hidden="true"
        >
          <div className="cine-dash-top">
            <div><small>EDEN CONTROL LAYER</small><strong>Business system live</strong></div>
            <span className="cine-sample">sample data</span>
          </div>
          <div className="cine-dash-grid">
            {dashboardMetrics.map(([value, label]) => (
              <div className="cine-dash-tile" key={label}><small>{label}</small><b>{value}</b></div>
            ))}
          </div>
          <div className="cine-dash-flow">
            {['Lead', 'AI qualifies', 'CRM', 'Follow-up', 'Booked'].map((n, i) => (
              <React.Fragment key={n}>
                <span className="cine-dash-node">{n}</span>
                {i < 4 && <i className="cine-dash-link" />}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Skip intro — appears ~1s in for repeat visitors, jumps past the hero.
// ---------------------------------------------------------------------------
function SkipIntro() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = typeof localStorage !== 'undefined' && localStorage.getItem('eden_visited');
    try { localStorage.setItem('eden_visited', '1'); } catch (e) { /* private mode */ }
    if (!seen) return; // first-time visitors watch the intro
    const t = setTimeout(() => setShow(true), 1000);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <button
      className="cine-skip"
      onClick={() => { setShow(false); scrollTo(document.getElementById('story'), { offset: -10 }); }}
    >
      Skip intro ↓
    </button>
  );
}

// ---------------------------------------------------------------------------
// Sticky CTA — appears after the hero, persists through the scroll.
// ---------------------------------------------------------------------------
function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.scrollY + window.innerHeight > document.body.scrollHeight - 440;
      setShow(window.scrollY > window.innerHeight * 0.85 && !nearBottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`cine-sticky ${show ? 'show' : ''}`} aria-hidden={!show}>
      <Cta />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. The Old Way — problem cards that slowly desaturate / dim / blur as they
//    scroll past ("decay"). Scrubbed ScrollTrigger per card.
// ---------------------------------------------------------------------------
function OldWay() {
  const root = useRef(null);
  const reduce = useReducedMotion();
  useLayoutEffect(() => {
    if (reduce || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.cine-decay-card').forEach((card) => {
        gsap.fromTo(
          card,
          { autoAlpha: 1, filter: 'grayscale(0) blur(0px)' },
          {
            autoAlpha: 0.32,
            filter: 'grayscale(0.95) blur(2.5px)',
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'center 60%', end: 'top 12%', scrub: true },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, [reduce]);
  return (
    <section className="cine-section cine-oldway" id="story" ref={root}>
      <div className="cine-head">
        <Eyebrow>The old way</Eyebrow>
        <h2>Most businesses are still run by hand.</h2>
        <p>Enquiries slip through inboxes, follow-up is slow, and the website quietly loses trust. It works — until it doesn't.</p>
      </div>
      <div className="cine-decay-grid">
        {problems.map(([title, text]) => (
          <article className="cine-decay-card glass-card" key={title}>
            <CircleDot size={18} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. The Transformation — pinned, single scrubbed timeline. The dimmed cards
//    reassemble into glowing dashboard modules.
// ---------------------------------------------------------------------------
const tfModules = [
  { icon: Globe2, title: 'AI Website', text: 'A premium site that earns trust and turns visitors into enquiries.' },
  { icon: Inbox, title: 'Lead Capture', text: 'Every enquiry captured, organised, and routed — nothing lost in inboxes.' },
  { icon: MailCheck, title: 'Follow-Up', text: "Fast, consistent follow-up so good prospects don't go cold." },
  { icon: WandSparkles, title: 'Content Engine', text: 'Turn what you already know into a steady stream of approved content.' },
  { icon: LayoutDashboard, title: 'Dashboard', text: 'One clear view of leads, tasks, and what your system is doing.' },
];

function Transformation() {
  const root = useRef(null);
  const reduce = useReducedMotion();
  useLayoutEffect(() => {
    if (reduce || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const mods = gsap.utils.toArray('.cine-module');
      const end = window.innerWidth < 820 ? 1600 : 2400;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: `+=${end}`, pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.from('.cine-tf-head', { autoAlpha: 0, y: 40, ease: 'power2.out', duration: 0.6 }, 0);
      mods.forEach((m, i) => {
        tl.from(
          m,
          { x: (i % 2 ? 1 : -1) * (140 + i * 24), y: 70, scale: 0.9, autoAlpha: 0.15, filter: 'grayscale(1) blur(6px)', ease: 'power3.inOut', duration: 1 },
          0.5 + i * 0.55
        ).to(m, { boxShadow: '0 0 46px rgba(124,109,255,0.45)', borderColor: 'rgba(124,109,255,0.5)', ease: 'power2.out', duration: 0.5 }, '>-0.25');
      });
      tl.from('.cine-tf-caption', { autoAlpha: 0, y: 20, duration: 0.5 }, '>-0.3');
    }, root);
    return () => ctx.revert();
  }, [reduce]);
  return (
    <section className="cine-section cine-transform" ref={root} id="transformation">
      <div className="cine-tf-head cine-head center">
        <Eyebrow>The transformation</Eyebrow>
        <h2>The same business, rebuilt as one system.</h2>
      </div>
      <div className="cine-tf-grid">
        {tfModules.map((m) => {
          const Icon = m.icon;
          return (
            <article className="cine-module glass-card" key={m.title}>
              <div className="cine-module-icon"><Icon size={20} /></div>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          );
        })}
      </div>
      <p className="cine-tf-caption">AI Website → Lead Capture → Follow-Up → Content Engine → Dashboard.</p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. Services — Framer Motion tilt + glow on hover; tap toggles on touch.
// ---------------------------------------------------------------------------
const serviceIcons = { websites: Globe2, 'lead-systems': Inbox, 'ai-automation': Workflow, 'ai-content-clips': WandSparkles };

function ServiceCard({ service }) {
  const [active, setActive] = useState(false);
  const reduce = useReducedMotion();
  const Icon = serviceIcons[service.slug] || Sparkles;
  return (
    <motion.article
      className={`cine-service glass-card ${active ? 'active' : ''}`}
      onHoverStart={() => setActive(true)}
      onHoverEnd={() => setActive(false)}
      onTap={() => setActive((v) => !v)}
      whileHover={reduce ? {} : { rotateX: 3, rotateY: -3, y: -6 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
    >
      <div className="cine-service-icon"><Icon size={22} /></div>
      <span className="cine-service-eyebrow">{service.eyebrow}</span>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
    </motion.article>
  );
}

function ServicesSection() {
  return (
    <section className="cine-section" id="services">
      <div className="cine-head">
        <Eyebrow>What we build</Eyebrow>
        <h2>Four systems that do the manual work for you.</h2>
        <p>Start with one. They're designed to connect — website, lead flow, automation, and content as one operating layer.</p>
      </div>
      <div className="cine-service-grid">
        {dataServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. Live Automation Simulation — flow lights up left-to-right, once, on enter.
// ---------------------------------------------------------------------------
const simNodes = ['Form submitted', 'AI qualifies', 'CRM updates', 'Follow-up sent', 'Booking created'];

function AutomationSim() {
  const root = useRef(null);
  const reduce = useReducedMotion();
  useLayoutEffect(() => {
    if (reduce || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray('.cine-sim-node');
      const bars = gsap.utils.toArray('.cine-sim-link i');
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } });
      nodes.forEach((node, i) => {
        tl.to(node, { backgroundColor: 'rgba(124,109,255,0.14)', borderColor: 'rgba(124,109,255,0.55)', boxShadow: '0 0 28px rgba(124,109,255,0.35)', color: '#ffffff', duration: 0.4, ease: 'power2.out' });
        if (bars[i]) tl.to(bars[i], { scaleX: 1, duration: 0.35, ease: 'none' }, '>-0.1');
      });
    }, root);
    return () => ctx.revert();
  }, [reduce]);
  return (
    <section className="cine-section cine-sim" ref={root}>
      <div className="cine-head center">
        <Eyebrow>Live automation</Eyebrow>
        <h2>One enquiry, handled end to end.</h2>
        <p>Watch a lead move through the system — no manual chase, no dropped follow-up.</p>
      </div>
      <div className="cine-sim-flow">
        {simNodes.map((n, i) => (
          <React.Fragment key={n}>
            <div className={`cine-sim-node ${reduce ? 'lit' : ''}`}>{n}</div>
            {i < simNodes.length - 1 && <span className={`cine-sim-link ${reduce ? 'lit' : ''}`}><i /></span>}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 6. Before / After — drag-to-reveal slider (pointer + keyboard accessible).
// ---------------------------------------------------------------------------
const beforeList = ['Manual follow-ups', 'Leads lost in inboxes', 'Slow, dated website', 'No clear pipeline', 'Repeated admin every week'];
const afterList = ['Automated follow-up', 'Every lead captured & routed', 'Premium AI-ready website', 'One clear dashboard', 'Repeat work runs itself'];

function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const wrap = useRef(null);
  const dragging = useRef(false);

  const move = (clientX) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  };
  useEffect(() => {
    const up = () => { dragging.current = false; };
    const mv = (e) => { if (dragging.current) move(e.touches ? e.touches[0].clientX : e.clientX); };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointermove', mv);
    return () => { window.removeEventListener('pointerup', up); window.removeEventListener('pointermove', mv); };
  }, []);

  return (
    <section className="cine-section cine-ba">
      <div className="cine-head center">
        <Eyebrow>Before / after</Eyebrow>
        <h2>Drag to see the difference.</h2>
      </div>
      <div className="cine-ba-wrap" ref={wrap} onPointerDown={(e) => { dragging.current = true; move(e.clientX); }}>
        <div className="cine-ba-panel before">
          <span className="cine-ba-tag">Before Eden</span>
          <ul>{beforeList.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="cine-ba-panel after" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <span className="cine-ba-tag glow">After Eden</span>
          <ul>{afterList.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div
          className="cine-ba-divider"
          style={{ left: `${pos}%` }}
          role="slider"
          tabIndex={0}
          aria-label="Reveal before or after"
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 4)); if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 4)); }}
        >
          <span className="cine-ba-handle"><MoveHorizontal size={16} /></span>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 7. Pricing — the least stylized section. Real packages from data.js.
// ---------------------------------------------------------------------------
function Pricing() {
  return (
    <section className="cine-section cine-pricing" id="pricing">
      <div className="cine-head center">
        <Eyebrow>Pricing</Eyebrow>
        <h2>Start with the system your business needs.</h2>
        <p>Prices are starting points and vary with scope, integrations, and content.</p>
      </div>
      <div className="cine-price-grid">
        {packages.map((p) => (
          <article className={`cine-price glass-card ${p.featured ? 'featured' : ''}`} key={p.name}>
            {p.featured && <span className="cine-price-badge">Best for growth</span>}
            <span className="cine-price-name">{p.name}</span>
            <div className="cine-price-amount">{p.price}</div>
            <p className="cine-price-desc">{p.description}</p>
            <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="cine-price-bestfor"><b>Best for:</b> {p.bestFor}</p>
            <Cta variant={p.featured ? 'primary' : 'secondary'} />
          </article>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 8. Final CTA.
// ---------------------------------------------------------------------------
function FinalCta() {
  return (
    <section className="cine-section cine-final">
      <div className="cine-final-card glass-card">
        <h2>Your business shouldn't feel manual anymore.</h2>
        <p>Book a free AI audit and we'll map the fastest practical path — website, lead system, automation, or the full stack.</p>
        <Cta />
      </div>
    </section>
  );
}

export function CinematicHome() {
  return (
    <div className="cine">
      <SkipIntro />
      <StickyCta />
      <Hero />
      <OldWay />
      <Transformation />
      <ServicesSection />
      <AutomationSim />
      <BeforeAfter />
      <Pricing />
      <FinalCta />
    </div>
  );
}
