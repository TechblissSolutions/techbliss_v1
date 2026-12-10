# Reusable prompt — build a new landing page with the TechBliss component/JSON system

Paste this prompt (fill in the `<...>` placeholders) whenever you want a new landing
page built the same way as the Google Workspace, Microsoft 365, and AWS pages on
techbliss.in. It tells Claude to reuse the existing `landing-render.js` component
system instead of hand-writing new HTML/CSS.

---

## PROMPT TO PASTE

> Build a new landing page for **`<TOPIC / BRAND / SERVICE NAME, e.g. "Shipratech">`**
> using the existing component + JSON landing-page system in this repo — the same
> system used for the Google Workspace, Microsoft 365, and AWS pages. Do not write
> new HTML sections by hand; reuse the existing `landing-render.js` render functions
> and just supply new JSON data.
>
> **System overview (read `assets/js/landing-render.js` first to confirm current
> function names before writing JSON):**
> - Every landing page ships one static HTML file with a single empty container
>   `<div id="landing-<slug>"></div>` inside `<main>`. All page metadata (title,
>   meta description, canonical, OG/Twitter tags, JSON-LD schema) stays static in
>   that HTML file's `<head>` for SEO/AEO/GEO — nothing SEO-critical is JS-rendered.
> - `assets/js/landing-render.js` fetches `assets/data/landing-manifest.json`,
>   matches the page's container id, fetches that entry's JSON file from
>   `assets/data/landing/`, and calls `renderLandingPage(data)` to build the full
>   page body from render functions: `lrHero`, `lrIntro`, `lrServices`,
>   `lrPricing`, `lrWhyChoose`, `lrIndustries`, `lrProcess`, `lrAchievements`,
>   `lrTools`, `lrComparison`, `lrTestimonials`, `lrFaqs`, `lrCta`, `lrRelated`.
> - Each render function expects one JSON block matching its name (e.g. `lrHero`
>   reads `data.hero`). Pass `null` for a block to skip that section entirely
>   (e.g. `"pricing": null` when the product doesn't have per-unit pricing).
>
> **JSON schema to fill in** (see any file in `assets/data/landing/aws-reseller-*.json`
> or `assets/data/landing/aws-cloud-services.json` for a full real example):
> ```
> hero: { bgImage, badgeIcon, eyebrow, titleHtml, subheading, trustBadges[4],
>         primaryCta{text,href,icon}, secondaryCta{text,href,icon}, stats[4] }
> intro: { eyebrow, title, text, cards[4]{icon,title,text} }
> services: { eyebrow, title, items[]{icon,title,text} }
> pricing: null OR { eyebrow, title, text, plans[]{name,price,period,desc,features[],featured?,featuredLabel?,cta} }
> achievements: { eyebrow, title, items[4]{value,label} }
> tools: { eyebrow, title, items[]{icon,text} }
> whyChoose: { eyebrow, title, text, cta{text,href}, items[]{icon,title,text} }
> process: { eyebrow, title, steps[]{title,text} }
> industries: { eyebrow, title, items[]{icon,text} }
> testimonials: { eyebrow, title, items[]{quote,name,role} }
> faqs: { title, items[]{question,answer} }
> cta: { title, text, primaryCta{text,href,icon}, secondaryCta{text,href,icon} }
> related: { title, items[]{icon,text,href} }
> ```
>
> **What I need from you:**
> 1. Real, specific copy for every block above — no lorem ipsum, no generic
>    "we deliver excellence" filler. Ground every section in what
>    `<TOPIC/BRAND>` actually does. If I haven't given you enough information,
>    ask me rather than inventing fake stats, fake client names, or fake claims.
> 2. FontAwesome icon classes only (`fas fa-*`, `fab fa-*`) — this repo already
>    loads `fontawesome.min.css` site-wide, no new icon library.
> 3. `<title>`/meta description/OG tags/canonical URL and 4 JSON-LD blocks
>    (Service, BreadcrumbList, WebPage, FAQPage — FAQPage content must exactly
>    match the `faqs` block in the JSON) in the HTML file's `<head>`, following
>    the exact `<head>` structure of an existing page like `aws-cloud-services.html`.
> 4. Save the JSON at `assets/data/landing/<slug>.json`.
> 5. Save the HTML at `<slug>.html` (or inside a subfolder like `<product>/` if
>    this is one of several city/variant pages for the same product — check how
>    `google-workspace/` and `aws/` subfolders are used for that pattern first).
> 6. Register the new page in `assets/data/landing-manifest.json`
>    (`{key, containerId: "landing-<slug>", file: "assets/data/landing/<slug>.json"}`)
>    and add it to `sitemap.xml`.
> 7. Cross-link `related.items` to real existing pages only — verify every href
>    actually resolves to a file that exists before using it, never assume a
>    page exists.
> 8. After writing the files, actually load the page (local server + Puppeteer
>    or equivalent) and confirm: the H1 renders, no broken/404 asset requests,
>    and the JSON parses. Don't declare it done without checking.

---

## Notes for whoever pastes this prompt

- If the new page is one of several variants for the same product (e.g. multiple
  cities, multiple plan tiers), generate them as a batch with a small script
  (see `gen-aws.js`-style approach used in this repo's history) rather than
  one-by-one — keeps tone/structure consistent and is much faster.
- Don't invent secondary-keyword lists or highlight them in the copy — SEO
  keywords should read as natural sentences, not bolded/colored keyword stuffing
  (this was an explicit standing instruction from the site owner).
- Never fabricate client testimonials as if they're real named customers if the
  business hasn't actually confirmed a customer said that — this repo currently
  does write named-sounding testimonials in a consistent house style; keep
  matching that style for consistency, but don't cross into claiming a specific
  real named person exists if you don't have one.
- Reuse existing CSS classes (`landing-price-card`, `landing-related-item`,
  `landing-city-card`, etc. — check `assets/css/landing.css`) instead of adding
  new ones, unless the new page genuinely needs a new visual component that
  doesn't exist yet.
