# Reusable prompt — build Shipratech's landing pages on the TechBliss component/JSON system

Paste this prompt into the Shipratech project, with your existing Shipratech
landing page attached/pasted alongside it as reference content. It tells Claude
to replicate TechBliss's component + JSON landing-page system (used across
techbliss.in for Google Workspace, Microsoft 365, and AWS) inside the
Shipratech codebase, adapted to Shipratech's branding and terminology.

---

## PROMPT TO PASTE

> I want you to build out Google Workspace and Microsoft 365 landing pages for
> Shipratech using the exact same **component + JSON data system** that
> techbliss.in uses for its Google Workspace and Microsoft 365 pages — not
> hand-written one-off HTML per page.
>
> I'm attaching Shipratech's existing landing page below/as a file. Use it as
> the source of truth for Shipratech's actual voice, contact details, and any
> real business facts (phone, email, service area, existing claims) — don't
> invent facts that contradict it. Where it doesn't cover something the new
> system needs, ask me rather than guessing.
>
> **The system to replicate, at a high level:**
> - One shared JS renderer (`landing-render.js` on TechBliss) that builds a
>   full landing page body from a JSON data file. The renderer exposes one
>   function per page section — hero, intro, services, pricing, achievements,
>   tools, whyChoose, process, industries, testimonials, faqs, cta, related —
>   each reading its own top-level key from the JSON.
> - Every actual page is a thin, mostly-static HTML shell: real `<title>`,
>   meta description, canonical URL, OG/Twitter tags, and JSON-LD schema
>   (Service, BreadcrumbList, WebPage, FAQPage) live directly in that page's
>   `<head>` — none of that is JS-rendered, so search engines and AI crawlers
>   see it even without executing JavaScript. The `<body>` is just
>   `<div id="landing-<slug>"></div>` inside `<main>`; the renderer fills it
>   in at runtime by fetching a matching JSON file.
> - A manifest file (`landing-manifest.json` on TechBliss) maps each page's
>   container id to its JSON data file, so the same renderer script works
>   unmodified across every page — new pages are added by creating a JSON file
>   + thin HTML shell + one manifest entry, never by editing the renderer.
> - Build the whole product line this way: the main product hub page, a plan
>   comparison page, a pricing page, and per-city landing pages (reseller-style
>   and renewal-style, one JSON + one HTML file per city) — matching the full
>   breadth of what techbliss.in/google-workspace* and techbliss.in/microsoft-365*
>   currently have. Ask me which cities Shipratech actually needs before
>   generating all of them.
>
> **Naming difference from TechBliss — this is the one thing to change:**
> Shipratech should say **"Google Workspace Partner"** and **"Microsoft 365
> Partner"** everywhere TechBliss's version says "Reseller" — in page titles,
> H1s, meta descriptions, breadcrumbs, badge text, and body copy. Don't leave
> "Reseller" anywhere in the Shipratech version; the underlying page structure,
> JSON schema, and section order stay identical, only that one term changes.
>
> **JSON schema per page** (ask me to show you a real filled-out example from
> techbliss.in if you need one for reference):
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
> **Secondary keywords:** I'll give you a keyword list per page (primary term +
> secondary variants) the same way I did for TechBliss's AWS pages. Weave every
> secondary keyword into the hero subheading, intro text, or service
> descriptions as **natural, plain-text sentences — never bolded, colored,
> or listed as a visible bullet keyword dump.** Only the single accent word in
> the H1 gets any visual styling, same convention as every other page in
> this system.
>
> **What I need from you:**
> 1. Confirm you've read/understood Shipratech's attached landing page before
>    writing anything new.
> 2. Real, specific copy for every block — grounded in Shipratech's actual
>    business, not generic filler. Ask before inventing stats, client names,
>    or claims not already present in the attached page or given by me.
> 3. FontAwesome icon classes only, assuming Shipratech's site already loads
>    Font Awesome (confirm this — if not, flag it before using `fa-*` classes).
> 4. Cross-linked `related.items` only to pages that actually exist — verify
>    before linking, never assume.
> 5. After writing each page, actually load it and confirm the H1 renders, no
>    broken asset requests, and the JSON parses cleanly. Don't declare
>    something done without checking.
> 6. Ask me before touching Shipratech's shared header/footer/nav, since those
>    are used site-wide — same caution TechBliss's landing-page work follows.

---

## Notes for you before pasting this elsewhere

- Attach or paste Shipratech's current landing page content directly with the
  prompt — the prompt above references it but can't see it unless you include it.
- If Shipratech's codebase doesn't already have a shared renderer file, the
  agent will need to build one first (a port of `landing-render.js`) before any
  JSON-driven pages can work — that's a bigger first step than a single page,
  budget time for it.
- You confirmed: full system (hub + comparison + pricing + per-city reseller
  and renewal pages), and "Partners" terminology for **both** Google Workspace
  and Microsoft 365.
