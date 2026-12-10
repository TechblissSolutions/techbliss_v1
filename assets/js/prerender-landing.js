/*
  Build-time tool (Node, not shipped to the browser).
  Fixes the "content only exists after JS runs" GEO/SEO gap on the
  landing-render.js template (286 pages: 34 root hub pages + all city pages).

  Reuses the real renderLandingPage()/lrGetCityLinkConfig()/lrGetStripProduct()
  functions from assets/js/landing-render.js (sandboxed with stub document/
  window/fetch so the file's own auto-run fetch() at the bottom doesn't need a
  browser) to pre-render each page's JSON into the same HTML the browser would
  have produced, and writes it straight into the page's empty
  <div id="landing-...."></div> container.

  landing-render.js keeps running client-side exactly as before (it just
  overwrites the same container again on load) — this is purely additive, so
  nothing about the interactive behavior changes. What changes: a crawler or
  AI engine that does NOT execute JavaScript now sees the real page content
  instead of an empty div.

  Usage:  node assets/js/prerender-landing.js
*/
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..", "..");

// ---- sandbox-load landing-render.js so we can call its pure render functions ----
const src = fs.readFileSync(path.join(__dirname, "landing-render.js"), "utf8");
const sandbox = {
  document: { getElementById: () => null, querySelector: () => null },
  window: { matchMedia: () => ({ matches: false }) },
  fetch: () => Promise.reject(new Error("prerender: no network in build step")),
  console: { error: () => {} }, // swallow the expected "failed to load" noop log
};
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const { renderLandingPage, lrGetCityLinkConfig, lrGetStripProduct } = sandbox;

if (typeof renderLandingPage !== "function") {
  console.error("prerender-landing: could not load renderLandingPage from landing-render.js");
  process.exit(1);
}

// ---- find every HTML file that uses this template ----
function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "assets" || entry.name === "node_modules") continue;
      walk(full, out);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      out.push(full);
    }
  }
  return out;
}

const candidates = [];
walk(ROOT, candidates);

let done = 0, skipped = 0, failed = 0;

for (const file of candidates) {
  const html = fs.readFileSync(file, "utf8");
  if (!html.includes("landing-render.js")) continue;

  const containerMatch = html.match(/<div id="(landing-[a-zA-Z0-9-]+)">\s*<\/div>/);
  if (!containerMatch) { skipped++; continue; }

  const containerId = containerMatch[1];
  const slug = containerId.replace(/^landing-/, "");
  const jsonRelPath = `assets/data/landing/${slug}.json`;
  const jsonAbsPath = path.join(ROOT, jsonRelPath);

  if (!fs.existsSync(jsonAbsPath)) { skipped++; continue; }

  try {
    const data = JSON.parse(fs.readFileSync(jsonAbsPath, "utf8"));
    const cityLinkConfig = lrGetCityLinkConfig(jsonRelPath);
    const stripProduct = lrGetStripProduct(jsonRelPath);
    const renderedHtml = renderLandingPage(data, cityLinkConfig, stripProduct);

    const updated = html.replace(
      containerMatch[0],
      `<div id="${containerId}">\n${renderedHtml}\n</div>`
    );
    fs.writeFileSync(file, updated, "utf8");
    done++;
  } catch (err) {
    failed++;
    console.error(`prerender-landing: failed on ${path.relative(ROOT, file)} — ${err.message}`);
  }
}

console.log(`prerender-landing: done=${done} skipped(no container/json)=${skipped} failed=${failed}`);
