// Inner pages, authored fresh on the shared dark cinematic system. All copy is
// pulled from the real site content in data.js (services, packages, problems,
// processSteps, faqCategories, articles, auditOptions).
import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Bot, Check, ChevronDown, FileText, Globe2, Inbox, LayoutDashboard, Mail, MessageSquare, ShieldCheck, WandSparkles, Workflow } from 'lucide-react';
import { services, packages, problems, processSteps, faqCategories, articles, auditOptions } from './data';
import { CTA_LABEL, ctaHref, ctaExternal, EMAIL, AUDIT_SUBJECT } from './site';
import { Cta, Eyebrow, LinkButton, PageHero, Reveal, SectionHead, brand } from './ui';

const SERVICE_ICONS = { websites: Globe2, 'lead-systems': Inbox, 'ai-automation': Workflow, 'ai-content-clips': WandSparkles };

function FinalCTA() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="glass-card cine-final-card">
          <h2>Your business shouldn't feel manual anymore.</h2>
          <p>Book a free AI audit and we'll map the fastest practical path — website, lead system, automation, or the full stack.</p>
          <Cta />
        </Reveal>
      </div>
    </section>
  );
}

// Injects a bit of extra JSON-LD (e.g. FAQPage) for the page it renders on.
function JsonLd({ id, data }) {
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
    return () => { el.remove(); };
  }, [id, data]);
  return null;
}

// ---------------------------------------------------------------- Services
function AuditSelector() {
  const [i, setI] = useState(0);
  const opt = auditOptions[i];
  return (
    <section className="section tight">
      <div className="wrap">
        <SectionHead eyebrow="Where to start" title="Not sure which system you need?" text="Pick the line that sounds most like your business and we'll point you at the right first step — no pressure." />
        <div className="audit">
          <div className="audit-options">
            {auditOptions.map((o, idx) => (
              <button key={o.label} className={`audit-opt ${idx === i ? 'active' : ''}`} onClick={() => setI(idx)}>{o.label}</button>
            ))}
          </div>
          <Reveal className="glass-card audit-result">
            <span className="tag">Recommended</span>
            <h3>{opt.result}</h3>
            <p>{opt.detail}</p>
            <div className="btn-row" style={{ marginTop: 20 }}><Cta /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Four systems that do the manual work for you." text="Websites, lead capture, automation, and content — designed as one connected operating layer, not disconnected deliverables. Start with one and grow into the rest." />
      <section className="section">
        <div className="wrap">
          <div className="svc-list">
            {services.map((s, idx) => {
              const Icon = SERVICE_ICONS[s.slug] || Globe2;
              return (
                <Reveal key={s.slug} delay={idx * 0.04}>
                  <article className="glass-card svc-item">
                    <div>
                      <div className="svc-icon"><Icon size={24} /></div>
                      <span className="svc-eyebrow">{s.eyebrow}</span>
                      <h3>{s.title}</h3>
                      <p className="answer">{s.answer}</p>
                    </div>
                    <div className="svc-side">
                      <h4>What Eden builds</h4>
                      <ul className="svc-deliverables">
                        {s.deliverables.map((d) => <li key={d}><Check size={15} />{d}</li>)}
                      </ul>
                      <div className="svc-faqs">
                        {s.faqs.map(([q, a]) => (
                          <details key={q}><summary>{q}<ChevronDown size={16} /></summary><p>{a}</p></details>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <AuditSelector />
      <FinalCTA />
    </>
  );
}

// ---------------------------------------------------------------- Pricing
function FAQ({ categories }) {
  return (
    <div className="wrap">
      {categories.map((group) => (
        <div key={group.category} style={{ marginBottom: 26 }}>
          <h4 style={{ color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '.08em', fontSize: 13, marginBottom: 12 }}>{group.category}</h4>
          <div className="faq-list">
            {group.items.map(([q, a]) => (
              <details key={q}><summary>{q}<ChevronDown size={18} /></summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PricingPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqCategories.flatMap((g) => g.items).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <>
      <JsonLd id="ld-faq" data={faqLd} />
      <PageHero eyebrow="Pricing" title="Simple packages. Custom systems." text="Start with a website, add the lead system behind it, then automate once the flow is clear. Prices are starting points and vary with scope, integrations, and content." cta={false} />
      <section className="section tight">
        <div className="wrap">
          <div className="price-grid">
            {packages.map((p) => (
              <Reveal key={p.name}>
                <article className={`glass-card price ${p.featured ? 'featured' : ''}`}>
                  {p.featured && <span className="price-badge">Best for growth</span>}
                  <span className="price-name">{p.name}</span>
                  <div className="price-amount">{p.price}</div>
                  <p className="price-desc">{p.description}</p>
                  <ul>{p.features.map((f) => <li key={f}><Check size={15} />{f}</li>)}</ul>
                  <p className="price-bestfor"><b style={{ color: 'var(--text)' }}>Best for:</b> {p.bestFor}</p>
                  <Cta variant={p.featured ? 'primary' : 'secondary'} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <SectionHead eyebrow="FAQ" title="Clear answers before you book." center />
        <FAQ categories={faqCategories} />
      </section>
      <FinalCTA />
    </>
  );
}

// ---------------------------------------------------------------- Work
const DEMOS = [
  ['Demo build', 'Local business website system', 'A premium compact website with conversion-focused copy, contact form, and lead notification.', 'Website → form → lead alert → dashboard'],
  ['Sample system', 'AI lead follow-up automation', 'Captures enquiries, qualifies them, and sends approval-gated follow-up so fewer leads go cold.', 'Form → AI qualify → CRM → follow-up'],
  ['Concept project', 'AI content & clip engine', 'Turns one idea or long-form asset into multiple approved short-form posts, clips, and captions.', 'Idea → script → visuals → captions'],
  ['Demo build', 'Internal knowledge assistant', 'An approval-gated assistant grounded in business documents for fast, sourced internal answers.', 'Docs → search → sourced answer'],
];

export function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work & process" title="How Eden turns manual work into systems." text="A practical delivery process and a set of clearly-labelled demo systems. No fake testimonials, no invented client results — just honest examples of what Eden builds." />
      <section className="section tight">
        <div className="wrap">
          <SectionHead eyebrow="Process" title="Audit. Direction. Build. Launch. Improve." />
          <div className="process">
            {processSteps.map(([title, text], idx) => (
              <Reveal key={title} delay={idx * 0.05}>
                <div className="process-step">
                  <span className="n">{String(idx + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap">
          <SectionHead eyebrow="Demo systems" title="Examples, labelled honestly." text="These are demo builds, sample systems, and concept projects — the type of systems Eden can build, shown without pretending they are real client case studies." />
          <div className="demo-grid">
            {DEMOS.map(([label, title, desc, flow]) => (
              <Reveal key={title}>
                <article className="glass-card demo-card">
                  <span className="tag">{label}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <div className="flow">{flow}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

// ---------------------------------------------------------------- Resources
export function ResourcesPage() {
  const cats = [...new Set(articles.map((a) => a.category))];
  return (
    <>
      <PageHero eyebrow="Resources" title="Plain-English guides for AI-native businesses." text="Practical answers about AI websites, lead systems, and automation — written to be useful, not to pad word counts." cta={false} />
      <section className="section tight">
        <div className="wrap">
          <div className="chips" style={{ marginBottom: 30 }}>{cats.map((c) => <span key={c}>{c}</span>)}</div>
          <div className="article-grid">
            {articles.map((a) => (
              <Reveal key={a.slug}>
                <article className="glass-card article-card">
                  <span className="tag">{a.category}</span>
                  <h3>{a.title}</h3>
                  <p className="answer">{a.answer}</p>
                  <details>
                    <summary>Read the full guide</summary>
                    <div className="article-body">
                      {a.sections.map(([h, t]) => (
                        <React.Fragment key={h}><h4>{h}</h4><p>{t}</p></React.Fragment>
                      ))}
                    </div>
                  </details>
                  <div className="read">{a.readTime}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

// ---------------------------------------------------------------- About
const PHILOSOPHY = ['Simple over complicated', 'Systems over random tools', 'Outcomes over hype', 'Automation where it matters', 'Human control where it counts', 'Premium design, always'];
const DIFFERENT = ['Website + automation thinking', 'AI-native implementation', 'Fast, practical execution', 'Clean, premium design', 'Business-first strategy', 'Approval-gated by default', 'Ongoing improvement after launch'];

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Built for businesses that want practical AI, not hype." text="Eden AI Studio helps small businesses use AI in ways that are clear, useful, and directly connected to growth, operations, and customer experience." />
      <section className="section tight">
        <div className="wrap">
          <div className="value-grid">
            <Reveal><div className="glass-card value-card"><h3>Mission</h3><p style={{ marginTop: 10 }}>Help small businesses modernise using AI-powered websites, lead systems, and approval-gated automation — moving from manual, disconnected operations to intelligent systems that support real growth.</p></div></Reveal>
            <Reveal delay={0.05}><div className="glass-card value-card"><h3>Philosophy</h3><ul className="value-list" style={{ marginTop: 10 }}>{PHILOSOPHY.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul></div></Reveal>
            <Reveal delay={0.1}><div className="glass-card value-card"><h3>What makes Eden different</h3><ul className="value-list" style={{ marginTop: 10 }}>{DIFFERENT.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul></div></Reveal>
          </div>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap">
          <Reveal className="glass-card founder">
            <Eyebrow>Founder note</Eyebrow>
            <blockquote>“Eden AI Studio was created to help businesses move from manual, disconnected operations to intelligent digital systems that actually support growth.”</blockquote>
          </Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

// ---------------------------------------------------------------- Contact
function ContactForm() {
  const [sent, setSent] = useState(false);
  const [type, setType] = useState('Website');
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k) => (f.get(k) || '').toString().trim();
    const body = [
      `Name: ${g('name')}`, `Email: ${g('email')}`, `Phone: ${g('phone')}`, `Company: ${g('company')}`,
      `Website: ${g('website')}`, `Project type: ${g('type')}`, `Budget: ${g('budget')}`, `Timeline: ${g('timeline')}`,
      `Wants a review of current site/workflow: ${f.get('audit') ? 'Yes' : 'No'}`, '', 'Message:', g('message'),
    ].join('\n');
    const subject = `${AUDIT_SUBJECT}${g('name') ? ' — ' + g('name') : ''}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  if (sent) {
    return (
      <motion.div className="glass-card success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
        <ShieldCheck size={44} />
        <h2 style={{ marginTop: 14 }}>Your email app should now be open with your request ready to send.</h2>
        <p style={{ marginTop: 10 }}>If nothing opened, email us directly at <a href={`mailto:${EMAIL}`} style={{ color: 'var(--accent-2)' }}>{EMAIL}</a> and we'll take it from there.</p>
      </motion.div>
    );
  }
  return (
    <form className="glass-card contact-form" onSubmit={submit}>
      <h2>Project request</h2>
      <p className="note">Tell Eden what you want to build. Submitting opens a pre-filled email addressed to us.</p>
      <div className="form-grid">
        <label>Name<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Phone<input name="phone" /></label>
        <label>Company<input name="company" /></label>
        <label>Website URL<input name="website" placeholder="https://" /></label>
        <label>Project type<select name="type" value={type} onChange={(e) => setType(e.target.value)}>{['Website', 'Lead System', 'AI Automation', 'AI Content', 'Business System', 'Consulting', 'Not sure yet'].map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>Budget range<select name="budget">{['Under £1,000', '£1,000 – £2,500', '£2,500 – £5,000', '£5,000 – £10,000', '£10,000+'].map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>Timeline<select name="timeline">{['ASAP', 'This month', '1–3 months', 'Just exploring'].map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="full">Message<textarea name="message" rows="5" /></label>
        <label className="check full"><input name="audit" type="checkbox" /> I want Eden to review my current website or workflow.</label>
      </div>
      <button className="cine-btn primary submit" type="submit">Submit project request <ArrowRight size={17} /></button>
    </form>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you want to build." text="Website, lead system, AI automation, or content engine — Eden will map the fastest practical path forward and book you a free AI audit." cta={false} />
      <section className="section tight">
        <div className="wrap">
          <div className="contact-grid">
            <ContactForm />
            <Reveal className="glass-card contact-side">
              <h3>Prefer direct routes?</h3>
              <div className="row"><Bot size={18} /><a href={ctaHref} {...(ctaExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{CTA_LABEL}</a></div>
              <div className="row"><Mail size={18} /><a href={`mailto:${brand.email}`}>{brand.email}</a></div>
              <div className="row"><MessageSquare size={18} /><span>WhatsApp option — coming soon.</span></div>
              <p className="note" style={{ marginTop: 14 }}>No account or login needed — the form opens your email app with every detail pre-filled and addressed to Eden.</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageHero eyebrow="404" title="This page isn't here yet." text="The link may be old or mistyped. Head back to the homepage or book a free AI audit and we'll point you in the right direction." />
      <FinalCTA />
    </>
  );
}
