# Eden AI Studio V2 Conversion + SEO/AEO/GEO Multipage Upgrade Plan

> **For Hermes:** Plan only. Do not implement until Eshwar approves. Use this as the execution spec for the next build pass.

**Goal:** Upgrade the current Eden AI Studio V1 landing page into a sharper multipage website with stronger conversion copy, SEO/AEO/GEO content architecture, an engaging blog/resources section, a dedicated FAQ page, and lightweight interactive elements that improve clarity without adding bloat.

**Architecture:** Keep the current Vite + React + custom CSS + Framer Motion stack. Convert the single-page structure into a lightweight multipage SPA using simple client-side routing and shared data/content files. Keep business name, packages, FAQs, blog posts, and service definitions editable in config/data files.

**Tech Stack:** Vite, React, Framer Motion, Lucide React, custom CSS, JSON-LD schema, static content data files. No new dependencies unless a specific need is approved.

---

## 1. Current Context

Current project path:

```text
/Users/ES2/.hermes/hermes_hq/eden-ai-studio-site
```

Current production URL:

```text
https://eden-ai-studio-site.vercel.app
```

Current V1 characteristics:

- Strong soft glass bento visual direction.
- One primary landing page.
- Basic SEO meta and JSON-LD.
- Clear service packages.
- Honest no-fake-proof stance.
- Mailto fallback contact form.
- Dashboard mockup and simple motion.

V2 should improve:

- Conversion psychology and human copywriting.
- AEO/GEO answer blocks and FAQ architecture.
- Multipage structure for service pages, blog/resources, FAQ, and contact.
- Better visitor self-identification: “this is for my business.”
- More interactive, useful sections — not gimmicks.

---

## 2. V2 Strategic Direction

### Core positioning to preserve

> Premium websites and AI automation systems for small businesses that want more leads without hiring a full tech team.

### Sharper V2 homepage promise

Recommended hero direction:

```text
Your website should bring in leads — not make your business look outdated.
```

Supporting copy:

```text
Eden AI Studio builds premium websites, lead systems, and practical AI automations for UK small businesses that need more enquiries, faster follow-up, and a modern online presence — without hiring a full tech team.
```

Why this is stronger:

- Immediately names the pain: outdated website / weak lead flow.
- Says what the visitor gets: leads, follow-up, modern presence.
- Keeps AI positioned as practical business leverage, not hype.

### Conversion angle

The website should make a cold SME visitor think:

1. “My current website might actually be costing me enquiries.”
2. “This is not just a designer; this person understands lead flow and automation.”
3. “The £699/year starting point feels low-risk.”
4. “I can book an audit without committing to a big project.”
5. “If the website works, I can upgrade into automation later.”

---

## 3. Proposed Site Map

### `/` — Homepage

Purpose: conversion-focused overview.

Sections:

1. Hero with sharper pain/benefit copy.
2. “What we fix first” interactive diagnostic cards.
3. Problem → system solution section.
4. Services bento overview.
5. Packages/pricing preview.
6. Demo dashboard / lead flow visual.
7. Process: Audit → Build → Launch → Improve.
8. “Who this is for” UK SME segment cards.
9. FAQ preview.
10. Final CTA + audit form.

### `/services` — Services Overview

Purpose: explain all service categories clearly for humans and AI systems.

Sections:

- Websites.
- Lead systems.
- AI automations.
- AI content & clips.
- AI chatbots/agents.
- Workflow consulting.
- Package recommendation CTA.

### `/services/websites`

SEO/AEO target:

- small business website
- lead generation website
- website redesign for small business
- UK small business website

Answer block:

```text
A lead generation website is a business website designed to turn visitors into enquiries through clear messaging, trust signals, contact paths, quote forms, and basic tracking.
```

### `/services/lead-systems`

SEO/AEO target:

- lead capture system
- follow-up automation
- quote request form
- CRM spreadsheet pipeline

Answer block:

```text
A lead system captures enquiries from a website, organizes them into a simple pipeline, and sends follow-up messages so fewer potential customers are missed.
```

### `/services/ai-automation`

SEO/AEO target:

- AI automation for small businesses
- automate small business admin
- AI workflow automation

Answer block:

```text
AI automation for small businesses means using AI and simple software workflows to reduce repetitive admin, speed up replies, organize information, and support staff without replacing human judgement.
```

### `/services/ai-content-clips`

SEO/AEO target:

- AI content for small business
- short-form clips for businesses
- content repurposing system

Answer block:

```text
An AI content system helps a business turn existing knowledge, long-form content, or product material into approved short-form posts, clips, visuals, and content ideas for consistent visibility.
```

### `/pricing`

Purpose: make the offer easy to compare.

Sections:

- 3 main packages.
- “Which package should I start with?” interactive chooser.
- Scope/pricing notes.
- Upgrade path.
- No-guarantee, no-fake-proof disclaimer.

### `/process`

Purpose: reduce risk and build trust.

Sections:

- How the free audit works.
- What happens after booking.
- Project timeline.
- Approval gates.
- Handoff and support boundaries.
- Human strategy + AI-assisted production explanation.

### `/resources` or `/blog`

Purpose: SEO/AEO/GEO authority layer.

Use `/resources` if we want premium and practical; use `/blog` if we want common SEO semantics. Recommendation: `/resources` with “Guides” label.

Initial articles:

1. `/resources/what-is-an-ai-website`
2. `/resources/ai-automation-for-small-businesses`
3. `/resources/what-is-a-lead-generation-website`
4. `/resources/website-redesign-checklist-small-business`
5. `/resources/website-vs-lead-system`
6. `/resources/how-small-businesses-can-use-ai-without-overcomplicating`

Each article should include:

- concise answer block near top,
- human-intent introduction,
- practical examples,
- “when you need it / when you do not,”
- FAQ cluster,
- CTA to free audit.

### `/faq`

Purpose: customer objections + AEO/GEO answer surface.

FAQ categories:

1. Getting started.
2. Website package.
3. Lead systems.
4. AI automation.
5. Pricing and payments.
6. Hosting/domain/email.
7. Timeline and revisions.
8. Trust, AI use, guarantees.
9. UK/UAE/international work.

### `/contact` or `/free-audit`

Purpose: conversion endpoint.

Recommendation: create both paths and point to the same component:

- `/contact`
- `/free-audit`

Sections:

- What the audit includes.
- Form.
- What happens next.
- Privacy/no-sensitive-data note.
- Mailto fallback until backend approved.

---

## 4. Copywriting Upgrade Plan

### Homepage hero rewrite

Current:

```text
AI websites and automation systems for small businesses.
```

Recommended V2:

```text
Your website should bring in leads — not make your business look outdated.
```

Subheadline:

```text
Eden AI Studio builds premium websites, lead systems, and practical AI automations for UK small businesses that need more enquiries, faster follow-up, and a modern online presence — without hiring a full tech team.
```

CTA:

- Primary: `Book a Free AI Website Audit`
- Secondary: `See What We’d Improve`

Trust row:

- `From £699/year`
- `Built for UK small businesses`
- `No bloated agency process`
- `Upgrade into automation later`

### Pain section rewrite

Lead with lived SME pain:

```text
Most small businesses do not lose leads because they are bad at what they do.
They lose leads because the website is unclear, the follow-up is slow, or the business looks less professional online than it is in real life.
```

Cards:

- “People visit, but do not enquire.”
- “Your competitor looks more credible.”
- “Leads disappear into inboxes.”
- “You know AI could help, but not where to start.”

### Package framing rewrite

Website Launch:

```text
A clean, credible website that gives people enough trust to contact you.
```

Website + Lead System:

```text
A website plus the enquiry flow behind it: forms, follow-up, tracking, and a simple pipeline.
```

AI Growth System:

```text
A custom automation layer for businesses ready to save time, respond faster, and systemize repeated work.
```

### Final CTA rewrite

```text
Start with the website. Add the smarter system when it makes sense.
```

Subcopy:

```text
Book a free audit and I’ll show you what I would improve first: your website, lead flow, follow-up, content, or automation opportunities.
```

---

## 5. AEO/GEO/SEO Content Architecture

### Definitions to include across site

Add concise answer blocks for:

- What is an AI website?
- What is a lead generation website?
- What is AI automation for small businesses?
- What is a lead capture system?
- What is a small business website audit?
- How can AI help small businesses?
- Is AI automation expensive?
- Can a small business start with just a website?

### Keyword clusters

Primary cluster:

- AI automation for small businesses
- small business website
- lead generation website
- website redesign
- AI business systems
- UK small businesses

Secondary cluster:

- AI website builder for small business
- AI website audit
- lead capture automation
- website and CRM setup
- AI chatbot for small business
- content repurposing for small business

### Schema plan

Add/expand JSON-LD:

- `Organization`
- `WebSite`
- `Service`
- `FAQPage`
- `Article` for resource pages
- `BreadcrumbList` for inner pages
- Optional `OfferCatalog` for packages

Do **not** add fake reviews, AggregateRating, LocalBusiness address, or testimonials unless Eshwar provides verified data.

### Internal linking plan

Homepage should link to:

- services overview,
- website service page,
- lead systems page,
- AI automation page,
- pricing,
- resources,
- FAQ,
- free audit.

Each blog/resource article should link to:

- relevant service page,
- pricing,
- free audit,
- one or two related articles.

---

## 6. Blog / Resources Plan

### Resource index page layout

Path:

```text
/resources
```

Sections:

- Hero: “Practical AI growth guides for small businesses.”
- Featured guide card.
- Grid of article cards.
- Topic filters: Websites, Lead Systems, AI Automation, Content.
- CTA bento: “Not sure what applies to your business? Book a free audit.”

### Initial article outlines

#### Article 1: What is an AI website?

Target query:

- what is an AI website
- AI website for small business

Answer block:

```text
An AI website is a website built or enhanced with AI-assisted research, copy, structure, visuals, and automation. The goal is not to replace strategy or design judgement, but to launch a clearer, faster, more useful website that can connect to lead capture and business workflows.
```

Sections:

- What makes a website “AI-assisted”?
- What AI should help with.
- What AI should not decide alone.
- Why small businesses should care.
- When to start with a simple website.
- When to add automation.
- FAQ.

#### Article 2: AI automation for small businesses: where to start

Target query:

- AI automation for small businesses
- how can small businesses use AI automation

Answer block:

```text
Small businesses should start AI automation with repetitive, low-risk workflows: enquiry follow-up, quote requests, content drafts, appointment reminders, internal summaries, and simple reporting. The best first automation saves time without removing human approval from important decisions.
```

Sections:

- Best first workflows.
- What not to automate first.
- Examples by business type.
- Cost/risk framing.
- Upgrade path from website to system.
- FAQ.

#### Article 3: What is a lead generation website?

Target query:

- lead generation website
- small business lead generation website

Answer block:

```text
A lead generation website is designed to convert visitors into enquiries. It uses clear positioning, trust signals, service explanations, contact forms, call buttons, quote requests, and follow-up systems so potential customers know what to do next.
```

Sections:

- Difference between brochure and lead-gen site.
- Must-have sections.
- Common mistakes.
- Why follow-up matters.
- How Eden builds this.
- FAQ.

#### Article 4: Website redesign checklist for small businesses

Target query:

- website redesign checklist small business
- outdated website signs

Answer block:

```text
A small business should consider a website redesign when the site looks outdated, performs poorly on mobile, lacks clear calls to action, does not explain services clearly, misses trust signals, or fails to capture enquiries reliably.
```

Sections:

- Visual trust checklist.
- Mobile checklist.
- Lead flow checklist.
- SEO basics checklist.
- Automation opportunities.
- FAQ.

#### Article 5: Website vs lead system

Target query:

- website vs lead system
- website lead capture system

Answer block:

```text
A website presents the business and attracts enquiries. A lead system captures, organizes, and follows up with those enquiries. Most small businesses should start with a clear website, then add a lead system when enquiries need better tracking and response.
```

Sections:

- Website role.
- Lead system role.
- When website alone is enough.
- When to upgrade.
- Example workflow.
- FAQ.

#### Article 6: How small businesses can use AI without overcomplicating

Target query:

- small business AI tools
- practical AI for small businesses

Answer block:

```text
Small businesses should use AI where it reduces repetitive work, improves response speed, supports content creation, or organizes information. AI should be introduced in small, approval-gated workflows instead of replacing whole business processes at once.
```

Sections:

- Good uses.
- Bad first uses.
- Approval gates.
- Examples.
- FAQ.

---

## 7. Dedicated FAQ Page Plan

Path:

```text
/faq
```

### FAQ categories and questions

#### Getting started

- Do I need an existing website?
- What if I only have Facebook or Instagram?
- What happens in the free audit?
- Is the audit really free?
- Do I need to know what automation I want?

#### Website package

- What is included in the £699/year Website Launch package?
- Is £699/year enough for a serious business website?
- Can you redesign my existing website?
- Can you write the website copy?
- Can you help with domain and hosting?
- Can you set up basic SEO?

#### Lead systems

- What is a lead system?
- Can you connect a quote form?
- Can leads go into a spreadsheet or CRM?
- Can follow-up emails be automated?
- Will this replace my current process?

#### AI automation

- What can AI automate for a small business?
- What should not be automated first?
- Do I need expensive software?
- Can you build an AI chatbot?
- Will AI answer customers automatically?

#### AI content and clips

- Can you create social content from long videos?
- Can you make AI visuals for products?
- Do you guarantee viral content?
- Who approves the content before publishing?

#### Pricing and scope

- Why are prices “from” prices?
- Can I start small and upgrade later?
- Do you offer monthly support?
- Are there hidden costs?

#### Trust and guarantees

- Do you guarantee more leads?
- Do you guarantee Google rankings?
- Do you use AI to build everything?
- Will my business data be safe?

#### Geography

- Do you only work with UK businesses?
- Can you work with UAE businesses?
- Can everything be done remotely?

### FAQ design

Use interactive category pills and accordion cards.

Avoid loading all FAQ text into the homepage. Homepage gets only 5–7 strongest questions; `/faq` gets full FAQ cluster.

---

## 8. Interaction / Motion Plan

Keep motion lightweight and useful.

### Add interactive elements

1. **Audit path selector** on homepage:
   - “I need a new website”
   - “My website is outdated”
   - “I miss or lose leads”
   - “I want AI automation”
   - Output: recommended package + CTA.

2. **Package chooser** on `/pricing`:
   - 3–5 questions.
   - Shows recommended starting package.

3. **Dashboard metric counters**:
   - animate from 0 to demo values when visible.
   - Keep values clearly demo/sample, not real results.

4. **FAQ category filters**:
   - interactive but accessible.

5. **Blog topic filters**:
   - Websites / Lead Systems / AI Automation / Content.

6. **Sticky CTA on mobile**:
   - small bottom pill: “Free Audit.”
   - Ensure it does not cover form fields.

### Avoid

- heavy 3D libraries,
- autoplay video backgrounds,
- huge scroll-jacking effects,
- animations that hide content from crawlers,
- anything that makes mobile feel sluggish.

---

## 9. File/Component Plan

### Current files to modify

```text
src/main.jsx
src/components.jsx
src/styles.css
src/config.js
src/data.js
index.html
public/sitemap.xml
public/robots.txt
```

### Recommended new files

```text
src/router.jsx
src/pages/HomePage.jsx
src/pages/ServicesPage.jsx
src/pages/ServiceDetailPage.jsx
src/pages/PricingPage.jsx
src/pages/ProcessPage.jsx
src/pages/ResourcesPage.jsx
src/pages/ArticlePage.jsx
src/pages/FAQPage.jsx
src/pages/ContactPage.jsx
src/content/articles.js
src/content/faqs.js
src/content/services.js
src/content/packages.js
src/lib/seo.js
src/components/Header.jsx
src/components/Footer.jsx
src/components/BentoDashboardMockup.jsx
src/components/AuditPathSelector.jsx
src/components/PackageChooser.jsx
src/components/FAQAccordion.jsx
src/components/ArticleCard.jsx
src/components/ContactForm.jsx
```

### Why split files

V1 is okay in a few files. V2 will become easier to edit if page/content/data are separated.

Keep all content editable in `src/content/*` and `src/config.js`.

---

## 10. Implementation Tasks

### Task 1: Create V2 page/content structure

**Objective:** Split the current single-file implementation into page and content modules without changing behavior yet.

**Files:**

- Create: `src/router.jsx`
- Create: `src/pages/*.jsx`
- Create: `src/content/*.js`
- Modify: `src/main.jsx`
- Modify: `src/components.jsx`

**Steps:**

1. Move current homepage sections into `src/pages/HomePage.jsx`.
2. Move data arrays into `src/content/services.js`, `packages.js`, `faqs.js`, `articles.js`.
3. Add router based on `window.location.pathname` and `history.pushState`.
4. Preserve same homepage output.
5. Run `npm run build`.
6. Verify `/` still renders.

### Task 2: Rewrite homepage conversion copy

**Objective:** Replace V1 copy with stronger human-centered conversion copy.

**Files:**

- Modify: `src/pages/HomePage.jsx`
- Modify: `src/content/packages.js`
- Modify: `src/content/services.js`

**Steps:**

1. Update hero headline/subheadline/CTA row.
2. Rewrite problem section around human pain.
3. Add “what we fix first” section.
4. Improve package descriptions.
5. Add “what happens after you book” mini-section.
6. Run build.
7. Visually inspect hero and package section.

### Task 3: Add audit path selector

**Objective:** Let visitors self-identify and see a recommended next step.

**Files:**

- Create: `src/components/AuditPathSelector.jsx`
- Modify: `src/pages/HomePage.jsx`
- Modify: `src/styles.css`

**Options:**

- New website → Website Launch.
- Outdated website → Website Launch or Website + Lead System.
- Missed leads → Website + Lead System.
- Manual follow-up/admin → AI Growth System.
- Need content visibility → AI Content & Clips.

**Verification:**

- Clicking each option updates recommendation.
- CTA anchors to audit form.
- Works on mobile.

### Task 4: Build multipage route system

**Objective:** Add routes for services, pricing, process, resources, FAQ, and contact/free-audit.

**Files:**

- Modify: `src/router.jsx`
- Create: `src/pages/ServicesPage.jsx`
- Create: `src/pages/ServiceDetailPage.jsx`
- Create: `src/pages/PricingPage.jsx`
- Create: `src/pages/ProcessPage.jsx`
- Create: `src/pages/ResourcesPage.jsx`
- Create: `src/pages/ArticlePage.jsx`
- Create: `src/pages/FAQPage.jsx`
- Create: `src/pages/ContactPage.jsx`

**Routes:**

```text
/
/services
/services/websites
/services/lead-systems
/services/ai-automation
/services/ai-content-clips
/pricing
/process
/resources
/resources/:slug
/faq
/contact
/free-audit
```

**Verification:**

- Each route returns visible page content.
- Header links navigate without full reload.
- Direct URL access works through Vercel SPA fallback if configured.

### Task 5: Add service detail pages with answer blocks

**Objective:** Build SEO/AEO/GEO-friendly service pages.

**Files:**

- Modify: `src/content/services.js`
- Modify: `src/pages/ServiceDetailPage.jsx`

**Each service needs:**

- H1.
- Answer block.
- Who it is for.
- Problems it solves.
- What is included.
- When to start simple.
- When to upgrade.
- FAQ mini-cluster.
- CTA.

**Verification:**

- Each service page has one H1.
- Each page has a concise answer block in first viewport.
- Internal links to pricing/free audit.

### Task 6: Add resources/blog system

**Objective:** Create an engaging resources page and initial article pages.

**Files:**

- Create: `src/content/articles.js`
- Create: `src/pages/ResourcesPage.jsx`
- Create: `src/pages/ArticlePage.jsx`
- Create: `src/components/ArticleCard.jsx`
- Modify: `src/styles.css`

**Initial articles:**

1. What is an AI website?
2. AI automation for small businesses: where to start.
3. What is a lead generation website?
4. Website redesign checklist for small businesses.
5. Website vs lead system.
6. How small businesses can use AI without overcomplicating.

**Verification:**

- Article index renders all articles.
- Topic filters work.
- Each article has answer block, headings, FAQ, related links, CTA.

### Task 7: Add dedicated FAQ page

**Objective:** Build a full FAQ page with category filters and schema support.

**Files:**

- Create: `src/content/faqs.js`
- Create: `src/pages/FAQPage.jsx`
- Create: `src/components/FAQAccordion.jsx`
- Modify: `src/styles.css`

**Verification:**

- Category filter works.
- Accordion is keyboard accessible enough for basic use.
- FAQ page includes customer objections and AEO-friendly answers.

### Task 8: Add SEO metadata and JSON-LD per route

**Objective:** Improve page titles, descriptions, schema, and AI-search clarity.

**Files:**

- Create: `src/lib/seo.js`
- Modify: `src/main.jsx` or router root.
- Modify: `src/content/*.js`
- Modify: `index.html`

**Implementation:**

- Set `document.title` by route.
- Set meta description by route.
- Add canonical link by route.
- Generate JSON-LD:
  - Organization/WebSite on all pages.
  - Service on service pages.
  - FAQPage on FAQ and relevant article pages.
  - Article on article pages.
  - BreadcrumbList on inner pages.

**Verification:**

- Browser console shows no JSON-LD errors.
- Source/head includes route-specific title/description after JS execution.
- No fake review/rating schema.

### Task 9: Update sitemap and robots

**Objective:** Ensure all public routes are discoverable.

**Files:**

- Modify: `public/sitemap.xml`
- Modify: `public/robots.txt`

**Routes to include:**

- `/`
- `/services`
- service detail pages
- `/pricing`
- `/process`
- `/resources`
- article pages
- `/faq`
- `/contact`
- `/free-audit`

**Verification:**

- `curl https://eden-ai-studio-site.vercel.app/sitemap.xml` after deploy includes new routes.
- `robots.txt` points to sitemap.

### Task 10: Mobile and visual polish pass

**Objective:** Preserve premium light glass design while improving interaction.

**Files:**

- Modify: `src/styles.css`
- Modify page/component files as needed.

**Checks:**

- Hero first viewport readable.
- Floating nav does not overlap content.
- Mobile sticky CTA does not cover form fields.
- FAQ/resource filters fit on mobile.
- No over-tall blank sections.
- Cards do not feel overcrowded.
- Motion is subtle and reduced-motion safe.

### Task 11: Build, browser QA, and deploy

**Objective:** Verify and publish V2 only after local checks pass.

**Commands:**

```bash
cd /Users/ES2/.hermes/hermes_hq/eden-ai-studio-site
npm run build
npm run dev -- --port 5173
```

Browser checks:

- `/`
- `/services`
- `/services/websites`
- `/services/lead-systems`
- `/services/ai-automation`
- `/pricing`
- `/resources`
- `/resources/what-is-an-ai-website`
- `/faq`
- `/free-audit`

Deployment command after approval:

```bash
NPM_CONFIG_CACHE=/Users/ES2/.cache/hermes-npm-cache npx vercel --prod --yes --cwd /Users/ES2/.hermes/hermes_hq/eden-ai-studio-site
```

Post-deploy verification:

```bash
curl -I https://eden-ai-studio-site.vercel.app
curl -s https://eden-ai-studio-site.vercel.app | grep "Your website should bring in leads"
```

Also inspect live page in browser and check console errors.

---

## 11. Risks and Tradeoffs

### Risk: SPA SEO limitations

Vite SPA updates metadata client-side, but raw HTML may not contain every route’s unique content for non-JS crawlers.

Mitigation for now:

- Keep all route content accessible via JS.
- Add sitemap.
- Use clean headings and internal links.
- Consider static prerendering later if SEO becomes important.

Future option:

- migrate to Astro/Next/static generation if organic SEO becomes a serious acquisition channel.

### Risk: Too much content too soon

Large pages can feel dense.

Mitigation:

- Keep homepage concise.
- Move details to service/resource/FAQ pages.
- Use answer blocks and accordions.

### Risk: Overclaiming AI/GEO

Do not imply guaranteed AI citations or rankings.

Mitigation:

- Use phrasing like “improves clarity, eligibility, answerability, and structure.”
- Avoid “rank #1,” “guaranteed leads,” or “AI will cite you.”

### Risk: Fake credibility

No real case studies yet.

Mitigation:

- Use “sample system,” “demo dashboard,” and “example workflow” labels.
- No fake logos/testimonials/reviews.

---

## 12. Open Questions for Eshwar

Implementation can proceed with defaults, but these should be finalized before official marketing push:

1. Should the public route be `/blog` or `/resources`? Recommendation: `/resources` for premium feel, with “Guides” as visible label.
2. Should UK be the only public market for now, or should UAE be mentioned lightly as “remote/international available”? Recommendation: UK-first, “remote projects considered.”
3. Should £699/year include hosting/platform cost or be service + guidance only? Needs precise wording before serious sales.
4. Do you want the free audit to be positioned as “AI Website Audit,” “Growth Audit,” or “Website + Lead Flow Audit”? Recommendation: “Free AI Website & Lead Flow Audit.”
5. Do we have a public phone/WhatsApp number yet? If not, keep hidden/pending and use email/mailto.

---

## 13. Acceptance Criteria

V2 is complete when:

- [ ] Homepage copy immediately communicates the outcome and target customer.
- [ ] Visitor can understand the three-step offer ladder in under 30 seconds.
- [ ] `/services`, service detail pages, `/pricing`, `/process`, `/resources`, `/faq`, `/free-audit` exist.
- [ ] Resources/blog has at least 6 useful articles with answer blocks.
- [ ] FAQ page has categorized customer objections and practical answers.
- [ ] SEO metadata and JSON-LD are route-aware and avoid fake proof.
- [ ] Sitemap includes all new public routes.
- [ ] Build passes.
- [ ] Browser console has no JS errors.
- [ ] Desktop and mobile visual inspection passes.
- [ ] Live Vercel URL returns HTTP 200 after deployment.

---

## 14. Recommended Execution Order

1. Restructure into pages/content files.
2. Rewrite homepage copy and conversion flow.
3. Add services/pricing/process/contact pages.
4. Add FAQ page.
5. Add resources/blog content.
6. Add SEO/schema/sitemap.
7. Add interactions and polish.
8. Build + browser QA.
9. Deploy only after approval.
