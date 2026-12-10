/*
  Build-time tool (Node, not shipped to the browser).
  Same fix as prerender-landing.js but for the p-s-m.js template (46 pages:
  AWS, Microsoft, Google Workspace, CRM, Chatbot, AI, marketing service pages).

  Reuses generateServiceSection() from assets/js/p-s-m.js against
  assets/data/manifest.json (containerId -> product JSON file) and writes the
  rendered HTML straight into the page's empty container div. p-s-m.js keeps
  running client-side exactly as before.

  Usage:  node assets/js/prerender-psm.js
*/
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..", "..");

const src = fs.readFileSync(path.join(__dirname, "p-s-m.js"), "utf8");
const sandbox = {
  document: { getElementById: () => null },
  fetch: () => Promise.reject(new Error("prerender: no network in build step")),
  console: { error: () => {} },
};
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const { generateServiceSection } = sandbox;

if (typeof generateServiceSection !== "function") {
  console.error("prerender-psm: could not load generateServiceSection from p-s-m.js");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/data/manifest.json"), "utf8"));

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
  if (!html.includes("p-s-m")) continue;

  const entry = manifest.find((m) => html.includes(`id="${m.containerId}"`));
  if (!entry) { skipped++; continue; }

  const emptyRe = new RegExp(`<div id="${entry.containerId}">\\s*</div>`);
  const containerMatch = html.match(emptyRe);
  if (!containerMatch) { skipped++; continue; }

  const jsonAbsPath = path.join(ROOT, entry.file);
  if (!fs.existsSync(jsonAbsPath)) { skipped++; continue; }

  try {
    const product = JSON.parse(fs.readFileSync(jsonAbsPath, "utf8"));
    const renderedHtml = generateServiceSection(product);
    const updated = html.replace(containerMatch[0], `<div id="${entry.containerId}">\n${renderedHtml}\n</div>`);
    fs.writeFileSync(file, updated, "utf8");
    done++;
  } catch (err) {
    failed++;
    console.error(`prerender-psm: failed on ${path.relative(ROOT, file)} — ${err.message}`);
  }
}

console.log(`prerender-psm: done=${done} skipped(no container/json)=${skipped} failed=${failed}`);
