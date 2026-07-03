# Eden AI Studio Website Rebuild Plan

Date: 2026-06-22
Source inputs:
- Uploaded PDF: `award-winning-websites-aiwithcasti.pdf`
- Existing Eden AI Studio site: `/Users/ES2/.hermes/hermes_hq/eden-ai-studio-site`
- Eden positioning/memory: premium AI creative + digital transformation studio, practical AI websites, visuals, content systems, lightweight workflows, Dubai/UAE professionalism.

## 1. Objective

Build a futuristic, premium, high-performance Eden AI Studio website that represents what Eden can do for clients: cinematic visuals, scroll storytelling, tasteful 3D-like motion, strong conversion paths, and honest business positioning.

The website should feel like an end product, not a demo, while staying lightweight enough to open smoothly on normal laptops and phones.

## 2. Truth and no-lies rules

The site must not claim anything we cannot support.

Allowed:
- Eden AI Studio builds AI-assisted websites, visuals, content systems, lightweight workflow systems, and brand transformations.
- Work is AI-assisted, human-directed, approval-gated, and scoped.
- Concept demos can be shown if clearly labelled as concept demonstrations.
- Contact can use Eden email: `eden.aiassistant@gmail.com`.

Not allowed unless Eshwar later provides proof:
- Fake client logos.
- Fake testimonials.
- Fake revenue numbers.
- Fake awards.
- Fake case-study outcomes.
- Claims like “guaranteed results,” “Awwwards-winning,” “best in Dubai,” or “fully autonomous business transformation.”
- Any legal/compliance certainty.

## 3. PDF ideas to use

From the PDF, we should use the best ideas but adapt them safely:

### Use
- Cinematic intro loader, but keep it optional/short and skip for reduced-motion users.
- Scroll storytelling with pinned-feeling sections.
- GSAP/ScrollTrigger-style logic if added, but only if it stays performant.
- Lenis-style smoothness only if it does not harm accessibility or mobile scroll.
- 3D scenes as lightweight coded visual illusions first: CSS/SVG/canvas, not heavy GLB models.
- Image-sequence concept as a design pattern, but avoid shipping 60–150 real frames unless needed.
- Consistent color/motion direction: one coherent system of easing, timings, palette, and interaction behavior.
- Performance rules: transform/opacity animations, mobile fallback, reduced motion, real-device mindset.

### Avoid for this version
- Heavy Three.js scene requiring large model files.
- Spline embeds that add external dependency/loading risk.
- Huge video backgrounds.
- Image sequence with many large frames.
- Too many simultaneous scroll triggers.

## 4. Recommended technical stack

Existing project uses:
- Vite
- React
- Framer Motion
- Lucide icons
- Custom CSS

Recommended rebuild stack:
- Keep Vite + React.
- Keep custom CSS variables/design system.
- Use Framer Motion sparingly for safe microinteractions.
- Add GSAP + ScrollTrigger + Lenis only if a specific page effect truly needs it; otherwise simulate the feel with lighter CSS/intersection patterns.
- Avoid backend for first version.
- Use `mailto:` and WhatsApp links for contact until a real form endpoint is approved.

## 5. Performance contract

The site must be impressive without becoming slow.

Rules:
- No mandatory heavy 3D model on initial page load.
- Hero visual should be CSS/SVG/canvas-based and degrade gracefully.
- Use transform and opacity, not top/left/width animations.
- Respect `prefers-reduced-motion`.
- Mobile nav and mobile layout must be first-class.
- Contact CTAs must work without JavaScript-heavy dependencies.
- Lighthouse/mobile performance should be checked after build.
- All routes must return 200 locally.
- Console must be free of JS errors.

## 6. Site map

### `/` Home
Purpose: immediately show Eden’s premium capability and convert visitors into an audit/contact.

Sections:
1. Cinematic hero
   - Headline: premium, sharp, not generic.
   - Animated Eden cockpit / orbit / transformation visual.
   - CTAs: “Request Studio Audit”, “WhatsApp Eden”.
2. Award-site inspired visual strip
   - Shows the actual capabilities: scroll storytelling, 3D-style hero, AI visuals, conversion systems.
3. What Eden builds
   - Premium websites
   - AI visuals / product scenes
   - Brand transformations
   - Content systems
   - Lightweight workflow automations
4. Interactive transformation lab
   - Before/after slider.
   - Industry selector.
   - Concept-only labels where needed.
5. Process / safety system
   - Diagnose → Direct → Generate → Curate → Build → QA → Launch.
6. Packages
   - Presence Sprint
   - Visual Upgrade Pack
   - Premium Brand Refresh
   - Workflow Setup Sprint
7. FAQ / credibility
   - clear answers, no fluff.
8. Final CTA
   - email + WhatsApp + contact form.

### `/services`
Purpose: explain service pillars clearly for humans and AI search systems.

Sections:
- Overview.
- Service cards.
- Service comparison matrix.
- Recommendation selector.
- CTA.

### Individual service pages
Already present and should be preserved/improved:
- `/ai-business-consulting`
- `/ai-automation-workflows`
- `/ai-websites-landing-pages`
- `/ai-content-systems`
- `/ai-ecommerce-product-visuals`
- `/ai-brand-transformation`

Each should include:
- What it is.
- Who it is for.
- Problems solved.
- Deliverables.
- Boundaries.
- CTA.

### `/work` or `/case-studies`
Purpose: show what Eden can create without fake claims.

Sections:
- “Transformation Lab” concept demos.
- Industry demo cards.
- Clear label: “Concept demonstration — not a client result.”
- Optional future slots for real client case studies.

### `/process`
Purpose: build trust by showing how Eden avoids AI slop.

Sections:
- Project workflow.
- Approval gates.
- Usage rights/commercial caution.
- Performance/mobile QA.
- Human-directed quality control.

### `/studio` or `/about`
Purpose: explain philosophy.

Sections:
- Why Eden exists.
- What Eden believes.
- What Eden refuses to do.
- Human + AI operating model.

### `/insights`
Purpose: AI visibility/authority layer.

Sections:
- Practical guides.
- Checklists.
- Explain AI websites, workflows, content systems.

### `/contact`
Purpose: convert.

Sections:
- Studio audit form.
- Direct email CTA.
- WhatsApp CTA.
- What happens next.

## 7. Contact and integration plan

Known real contact:
- Eden email: `eden.aiassistant@gmail.com`

Unknown required from Eshwar:
- Public phone number for visible call/text CTA.
- WhatsApp number in international format, e.g. `9715XXXXXXXX`.

Safe first implementation:
- Email CTA: `mailto:eden.aiassistant@gmail.com?subject=Eden%20AI%20Studio%20Audit%20Request`
- Contact form: client-side `mailto:` generation with prefilled body. This opens the visitor’s email app and sends to Eden email when they submit/send.
- WhatsApp CTA: use placeholder until Eshwar gives number. The site should visually show the CTA but mark it as needing setup, or hide WhatsApp CTA until configured.

True direct-to-email form options for later:
1. Formspree / Basin / Tally / Typeform endpoint.
2. Vercel serverless function using email API.
3. Google Forms hidden endpoint.
4. Gmail API is possible but should not be exposed directly from frontend.

For public launch, direct form delivery requires an approved backend/form endpoint. Do not fake it.

## 8. Visual direction

Tone:
- Futuristic luxury studio.
- Linear/Vercel precision.
- Apple-style scroll discipline.
- Premium Dubai service polish.
- No cheap neon cyberpunk.

Palette:
- Base: near-black `#06070A`
- Panels: `#0D1017`, `#121722`
- Text: warm ivory `#F5F2EA`
- Muted: `#A7ADBA`
- Accents: champagne `#D7B56D`, Eden green `#82F7B4`, iris `#8B5CF6`, cyan `#5EEAD4`

Visual systems:
- Eden orbital cockpit.
- 3D-looking glass panels.
- Scroll story modules.
- Magnetic CTAs.
- Floating transformation metrics.
- Before/after reveal.
- Industry-specific “upgrade cards.”
- No stock imagery unless supplied later.

## 9. Copy direction

Core message:
> Eden AI Studio builds premium AI websites, visuals, content systems, and lightweight workflows for businesses that should look as good online as they feel in real life.

Strong lines to reuse:
- “Your business should not look cheaper online than it feels in real life.”
- “AI is fast. Taste is the filter.”
- “We do not dump raw AI output on your brand.”
- “Not another AI agency with a prompt subscription.”
- “If your business is better than your website, we should talk.”

Avoid:
- “Revolutionize your business.”
- “Unlock your full potential.”
- “10x guaranteed.”
- “Fully autonomous AI employees.”

## 10. Implementation phases

### Phase 1 — Audit existing project
- Review current React/CSS structure.
- Identify reusable components.
- Confirm routes.
- Preserve good SEO/service structure.

### Phase 2 — Rebuild visual system
- Add stronger design tokens.
- Add premium hero visual.
- Add responsive mobile nav.
- Add motion constants and reduced-motion safety.

### Phase 3 — Add cinematic homepage
- Build hero.
- Build scroll-story sections.
- Build transformation lab.
- Build service showcase.
- Build packages and CTA.

### Phase 4 — Contact wiring
- Add Eden email.
- Add `mailto:` generated form.
- Add WhatsApp CTA only after number is provided, or use clear placeholder state.
- Add phone CTA only after number is provided.

### Phase 5 — Performance and QA
- Run build.
- Start local server.
- Verify `/`, `/services`, `/work`, `/process`, `/studio`, `/contact`, service pages, insights pages.
- Browser inspect homepage and contact page.
- Check console errors.
- Check mobile layout.
- Lighthouse/performance sanity pass if available.

### Phase 6 — Optional deploy
- Only after Eshwar approves.
- Use Vercel carefully and distinguish public alias vs preview.
- Do not claim official launch until contact and domain are approved.

## 11. Acceptance criteria

The final site is acceptable only if:
- It builds successfully.
- It renders locally.
- Main routes work.
- Contact email CTA targets `eden.aiassistant@gmail.com`.
- WhatsApp/phone are either correctly wired to Eshwar’s provided number or clearly not active.
- No fake testimonials/logos/client results.
- Mobile is usable.
- No console errors on checked pages.
- Motion respects reduced-motion settings.
- Site feels premium/futuristic but not laggy.

## 12. Open questions before implementation

Only one thing blocks fully accurate contact integration:

1. What phone/WhatsApp number should be public on the site? Use international format, e.g. `+971 5X XXX XXXX`.

If no number is provided yet, I can still build the full site and wire email properly, while leaving WhatsApp/phone as a clearly marked setup placeholder.
