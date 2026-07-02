# Eden AI Studio Website

Premium interactive public website for Eden AI Studio.

## Current positioning

Eden AI Studio helps businesses turn AI into practical business assets:

- premium websites and landing pages
- lightweight automation workflows
- AI-assisted content systems
- ecommerce/product visuals
- AI brand transformation
- practical AI business consulting

The site is designed as both a sales asset and an AI visibility layer: clear for humans, crawlable by Google, and understandable by AI answer engines.

## Stack

- Vite
- React
- Lucide React
- Custom CSS design system

## Local development

```bash
NPM_CONFIG_CACHE=/Users/ES2/.cache/hermes-npm-cache npm install
npm run dev -- --port 5177
```

Open: http://127.0.0.1:5177/

## Build

```bash
npm run build
```

## Core pages

- `/` — AI visibility-aware homepage with hero, service pillars, authority engine, FAQ, and CTA
- `/about` — Eden entity page, operating philosophy, and anti-goals
- `/services` — service overview and package selector
- `/ai-business-consulting` — service detail page
- `/ai-automation-workflows` — service detail page
- `/ai-websites-landing-pages` — service detail page
- `/ai-content-systems` — service detail page
- `/ai-ecommerce-product-visuals` — service detail page
- `/ai-brand-transformation` — service detail page
- `/case-studies` — concept/demo proof assets, labelled honestly
- `/insights` — practical AI business guides and checklists
- `/resources` — starter resource/checklist hub
- `/process` — delivery process and safety standards
- `/contact` — demo studio audit intake form
- `/privacy` — placeholder privacy page
- `/terms` — placeholder terms page

Legacy routes still supported:

- `/work` → case studies/work page
- `/studio` → about page

## AI visibility assets

- Strategy/spec: `docs/ai-visibility-strategy.md`
- Sitemap: `public/sitemap.xml`
- Robots: `public/robots.txt`
- Runtime JSON-LD: Organization, WebSite, Service on service routes, FAQPage
- SPA fallback: `vercel.json`

## Launch notes

- Contact form is currently demo-only. Connect to a real email/CRM/booking flow before official launch.
- Privacy and terms pages are placeholders and need proper launch wording.
- Do not add fake testimonials, fake logos, invented performance claims, guaranteed rankings, or guaranteed AI citations.
- Keep automation positioned as lightweight and approval-gated.
