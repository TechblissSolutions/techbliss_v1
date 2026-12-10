// Generic renderer for the enterprise landing-page series (Google Workspace Reseller,
// Digital Marketing Agency, AI Automation Agency, etc). Each page ships a single
// empty container (<div id="landing-content"></div>) plus a per-page JSON data file;
// this script builds the full body markup from that JSON using TechBliss's existing
// theme classes (service_box, checklist, testi-grid, accordion-area, th-table, th-btn)
// so every landing page stays visually consistent with the rest of the site.
//
// NOTE: unlike p-s-m.js, page <head> metadata (title/description/canonical/schema)
// is NOT touched here — that stays static per page for SEO/AEO/GEO crawlers.

function lrIcon(name) {
  return `<i class="${name}"></i>`;
}

// Product contact strip — Digisoft's actual pattern: right after the hero,
// not above the header. Only rendered on Google Workspace / Microsoft 365
// pages (see lrGetStripProduct near the fetch call at the bottom of this
// file); layout.js handles the same strip on the handful of pages that don't
// use this renderer (comparison/education/hub pages).
function lrProductStrip(product) {
  if (!product) return "";
  return `
    <div class="th-contact-strip">
      <div class="container th-container4 th-contact-strip_row">
        <span class="th-contact-strip_product">${product}</span>
        <span class="th-contact-strip_contact">
          <a href="tel:+919716813099"><i class="fas fa-phone"></i> +91 9716813099</a>
          <a href="mailto:ansh@techbliss.in"><i class="fas fa-envelope"></i> ansh@techbliss.in</a>
        </span>
      </div>
    </div>`;
}

function lrHero(hero) {
  const badges = (hero.trustBadges || [])
    .map((b) => `<span class="landing-trust-badge">${lrIcon(b.icon)} ${b.text}</span>`)
    .join("");
  // Each stat becomes its own floating 3D card at a different depth/position —
  // see lrInitHero3D() below for the pointer-driven tilt behind this.
  const depths = [60, 30, 45, 15];
  const cards = (hero.stats || [])
    .map(
      (s, i) => `
      <div class="landing-3d-card" style="--depth:${depths[i % depths.length]}px">
        <div class="landing-3d-num">${s.value}</div>
        <div class="landing-3d-label">${s.label}</div>
      </div>`
    )
    .join("");

  return `
    <div class="breadcumb-wrapper landing-hero" data-bg-src="${hero.bgImage || "/assets/img/gallery/service_bg_18.jpg"}">
      <div class="container th-container4">
        <div class="row align-items-center gy-5">
          <div class="col-xl-7">
            <div class="breadcumb-content text-start">
              <span class="landing-hero-eyebrow">${lrIcon(hero.badgeIcon || "fas fa-star")} ${hero.eyebrow}</span>
              <h1 class="hero-title mt-3">${hero.titleHtml}</h1>
              <p class="mb-30">${hero.subheading}</p>
              <div class="landing-trust-wrap mb-30">${badges}</div>
              <div class="btn-group flex-wrap">
                <a href="${hero.primaryCta.href}" class="th-btn style-radius text-capitalize showPopupBtn" data-key="${hero.primaryCta.text}">${lrIcon(hero.primaryCta.icon)} ${hero.primaryCta.text}</a>
                <a href="${hero.secondaryCta.href}" class="th-btn style-radius style2 text-capitalize">${lrIcon(hero.secondaryCta.icon)} ${hero.secondaryCta.text}</a>
              </div>
            </div>
          </div>
          <div class="col-xl-5">
            <div class="landing-3d-stage">
              <div class="landing-3d-ring"></div>
              <div class="landing-3d-cluster">${cards}</div>
            </div>
          </div>
        </div>
        <span class="landing-scroll-cue">${lrIcon("fas fa-chevron-down")}</span>
      </div>
    </div>`;
}

// Pointer-driven CSS 3D tilt for the hero's floating stat cards. Runs once after
// the hero markup is in the DOM; falls back to a pure idle float animation
// (defined in landing.css) on touch devices where there's no pointer to track.
function lrInitHero3D() {
  const stage = document.querySelector(".landing-3d-stage");
  const cluster = document.querySelector(".landing-3d-cluster");
  if (!stage || !cluster || window.matchMedia("(hover: none)").matches) return;

  stage.addEventListener("mousemove", function (e) {
    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cluster.style.transform = `rotateY(${px * 18}deg) rotateX(${-py * 18}deg)`;
  });
  stage.addEventListener("mouseleave", function () {
    cluster.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

// City coverage per product+type — only Google Workspace reseller pages exist
// for all 268 cities; renewal and every Microsoft 365 series only have these
// 7 built. Listing more than this per page would link to pages that 404.
const LR_ALL_RESELLER_CITY_SLUGS = ["adilabad","agartala","agra","ahmedabad","ahmednagar","aizawl","akola","alappuzha","aligarh","allahabad","alwar","amaravati","ambala","ambattur","ambernath","amravati","amritsar","amroha","anand","anantapur","arrah","asansol","aurangabad","avadi","baddi","baharampur","bahraich","bally","bangalore","baranagar","barasat","bardhaman","bareilly","bathinda","begusarai","belgaum","bellary","berhampur","bhagalpur","bharatpur","bhatpara","bhavnagar","bhilai","bhilwara","bhind","bhiwandi","bhiwani","bhopal","bhubaneswar","bhusawal","bidar","bidhan-nagar","bihar-sharif","bijapur","bikaner","bilaspur","bokaro","bulandshahr","burhanpur","chandigarh","chandrapur","chapra","chennai","chinsurah","chittoor","coimbatore","cuttack","danapur","darbhanga","davanagere","dehradun","delhi","deoghar","dewas","dhanbad","dhule","dindigul","durg","east-delhi","eluru","english-bazar","erode","etawah","faridabad","farrukhabad","fatehpur","firozabad","gadwal","gandhidham","gandhinagar","gaya","ghaziabad","gopalpur","gorakhpur","greater-noida","guna","guntur","gurgaon","guwahati","gwalior","hajipur","haldia","hapur","haridwar","hospet","howrah","hubli-dharwad","hugli","hyderabad","ichalkaranji","imphal","indore","jabalpur","jaipur","jalgaon","jalna","jalpaiguri","jammu","jamnagar","jamshedpur","jaunpur","jhansi","jodhpur","junagadh","kadapa","kakinada","kalyan-dombivali","kamarhati","kanchipuram","kannur","kanpur","karaikudi","karimnagar","karnal","katihar","khammam","khandwa","kharagpur","khora","kochi","kolhapur","kolkata","kollam","korba","kota","kottayam","kozhikode","kulti","kurnool","latur","loni","lucknow","ludhiana","madhyamgram","madurai","mahesana","maheshtala","malegaon","manesar","mangalore","mango","mau","meerut","miryalaguda","mirzapur","morena","morvi","mumbai","munger","murwara","muzaffarnagar","muzaffarpur","mysore","nadiad","nagarcoil","nagpur","naihati","nanded","nandyal","nashik","navi-mumbai","nellore","nepanagar","nizamabad","noida","north-dumdum","ongole","orai","ozhukarai","pali","pallavaram","panchkula","panihati","panipat","panvel","parbhani","patiala","patna","pimpri-chinchwad","puducherry","pune","purnia","rae-bareli","raichur","raiganj","raipur","rajahmundry","rajkot","rajpur-sonarpur","ramagundam","rampur","ranchi","ratlam","rewa","rohtak","roorkee","rourkela","sagar","saharanpur","salem","sambalpur","sambhal","sangli","sangli-miraj-kupwad","satara","satna","secunderabad","serampore","shahjahanpur","shimla","shivamogga","shivpuri","sikar","siliguri","singrauli","sirsa","sivakasi","solapur","sonipat","sri-ganganagar","srinagar","sriperumbudur","surat","surendranagar-dudhrej","suryapet","thanjavur","thiruvananthapuram","thrissur","tiruchirappalli","tirunelveli","tirupati","tiruppur","tiruvottiyur","tumkur","udaipur","ujjain","ulhasnagar","uluberia","unnao","vadodara","varanasi","vasai-virar","vellore","vijayanagaram","vijayawada","visakhapatnam","warangal","yamunanagar"];
const LR_SEVEN_CITY_SLUGS = ["noida","gurgaon","ghaziabad","east-delhi","delhi","mumbai","bangalore"];
const LR_HYPHEN_KEEP = new Set(["hubli-dharwad", "kalyan-dombivali", "pimpri-chinchwad", "sangli-miraj-kupwad", "vasai-virar"]);

function lrCitySlugToName(slug) {
  if (LR_HYPHEN_KEEP.has(slug)) {
    return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("-");
  }
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

// Builds the "product-prefix-type-" pattern (e.g. "google-workspace-reseller-")
// used by every city page filename, and figures out which of the two city
// slug lists applies, from the fetched JSON's manifest file path.
function lrGetCityLinkConfig(manifestFile) {
  const m = manifestFile.match(/(google-workspace|microsoft-365)-(reseller|renewal)-([a-z-]+)\.json$/);
  if (!m) return null;
  const [, product, type, currentSlug] = m;
  const slugs = product === "google-workspace" && type === "reseller" ? LR_ALL_RESELLER_CITY_SLUGS : LR_SEVEN_CITY_SLUGS;
  return {
    prefix: `${product}-${type}-`,
    currentSlug,
    slugs: slugs.filter((s) => s !== currentSlug),
  };
}

function lrPricing(block) {
  if (!block) return "";
  const cards = (block.plans || [])
    .map(
      (p) => `
      <div class="col-lg-3 col-md-6">
        <div class="landing-price-card${p.featured ? " is-featured" : ""}">
          ${p.featured ? `<span class="landing-price-badge">${p.featuredLabel || "Most Popular"}</span>` : ""}
          <h4 class="box-title">${p.name}</h4>
          <div class="landing-price-value">${p.price}<span>${p.period ? "/" + p.period : ""}</span></div>
          <p class="landing-price-desc">${p.desc || ""}</p>
          <ul class="landing-price-features">
            ${p.features.map((f) => `<li><i class="fas fa-check"></i> ${f}</li>`).join("")}
          </ul>
          <a href="${p.cta ? p.cta.href : "#contact"}" class="th-btn style-radius w-100 justify-content-center text-capitalize showPopupBtn" data-key="${p.name}">${p.cta ? p.cta.text : "Get Started"}</a>
        </div>
      </div>`
    )
    .join("");

  return `
    <section class="overflow-hidden space bg-smoke">
      <div class="container th-container4">
        <div class="row justify-content-center mb-40">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">${block.eyebrow}</span>
            <h2 class="sec-title">${block.title}</h2>
            ${block.text ? `<p class="mt-3">${block.text}</p>` : ""}
          </div>
        </div>
        <div class="row gy-4 justify-content-center">${cards}</div>
      </div>
    </section>`;
}

function lrTools(block) {
  if (!block) return "";
  const items = (block.items || [])
    .map((t) => `<span class="landing-tool-badge">${lrIcon(t.icon)} ${t.text}</span>`)
    .join("");

  return `
    <section class="overflow-hidden space-top space-extra-bottom">
      <div class="container th-container4">
        <div class="row justify-content-center mb-30">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">${block.eyebrow}</span>
            <h2 class="sec-title">${block.title}</h2>
          </div>
        </div>
        <div class="text-center landing-tool-wrap">${items}</div>
      </div>
    </section>`;
}

function lrAchievements(block) {
  if (!block) return "";
  const cards = (block.items || [])
    .map(
      (s) => `
      <div class="col-lg-3 col-6">
        <div class="landing-achieve-box">
          <div class="landing-achieve-num">${s.value}</div>
          <div class="landing-achieve-label">${s.label}</div>
        </div>
      </div>`
    )
    .join("");

  return `
    <section class="overflow-hidden space-extra">
      <div class="container th-container4">
        ${block.title ? `<div class="row justify-content-center mb-40"><div class="col-xl-7 text-center"><span class="sub-title text-capitalize fs-20">${block.eyebrow || ""}</span><h2 class="sec-title">${block.title}</h2></div></div>` : ""}
        <div class="row gy-4">${cards}</div>
      </div>
    </section>`;
}

function lrIntro(intro) {
  const cards = (intro.cards || [])
    .map(
      (c) => `
      <div class="col-lg-6">
        <div class="landing-intro-card">
          <div class="landing-intro-icon">${lrIcon(c.icon)}</div>
          <h4 class="box-title">${c.title}</h4>
          <p>${c.text}</p>
        </div>
      </div>`
    )
    .join("");

  return `
    <section class="overflow-hidden space">
      <div class="container th-container4">
        <div class="row justify-content-center mb-40">
          <div class="col-xl-8 text-center">
            <span class="sub-title text-capitalize fs-20">${intro.eyebrow}</span>
            <h2 class="sec-title">${intro.title}</h2>
            <p class="mt-3">${intro.text}</p>
          </div>
        </div>
        <div class="row gy-4">${cards}</div>
      </div>
    </section>`;
}

function lrServices(block) {
  const cards = (block.items || [])
    .map(
      (s, i) => `
      <div class="col-xl-4 col-lg-6">
        <div class="service_box landing-service-card">
          <span class="landing-service-num">${String(i + 1).padStart(2, "0")}</span>
          <div class="box-img landing-service-icon">${lrIcon(s.icon)}</div>
          <div class="service_box_content">
            <h3 class="box-title">${s.title}</h3>
            <p class="service_box_text">${s.text}</p>
          </div>
        </div>
      </div>`
    )
    .join("");

  return `
    <section class="th-radius2 m-4 mt-0 space" data-bg-src="/assets/img/gallery/service_bg_18.jpg">
      <div class="container th-container4">
        <div class="row justify-content-center mb-40">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">${block.eyebrow}</span>
            <h2 class="sec-title">${block.title}</h2>
          </div>
        </div>
        <div class="row gy-4">${cards}</div>
      </div>
    </section>`;
}

function lrWhyChoose(block) {
  const half = Math.ceil((block.items || []).length / 2);
  const colHtml = (items) =>
    items
      .map(
        (w) => `
        <div class="checklist style12 landing-why-item">
          <div class="landing-why-icon">${lrIcon(w.icon)}</div>
          <div>
            <h6 class="mb-1">${w.title}</h6>
            <p class="mb-0">${w.text}</p>
          </div>
        </div>`
      )
      .join("");

  return `
    <section class="overflow-hidden space bg-smoke">
      <div class="container th-container4">
        <div class="row align-items-center gy-5">
          <div class="col-lg-5">
            <span class="sub-title text-capitalize fs-20">${block.eyebrow}</span>
            <h2 class="sec-title mb-25">${block.title}</h2>
            <p class="mb-30">${block.text}</p>
            <a href="${block.cta.href}" class="th-btn style-radius text-capitalize showPopupBtn" data-key="${block.cta.text}">${block.cta.text}</a>
          </div>
          <div class="col-lg-7">
            <div class="row">
              <div class="col-md-6">${colHtml(block.items.slice(0, half))}</div>
              <div class="col-md-6">${colHtml(block.items.slice(half))}</div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function lrProcess(block) {
  const steps = (block.steps || [])
    .map(
      (s, i) => `
      <div class="col-lg-3 col-md-6">
        <div class="landing-process-step">
          <div class="landing-process-num">${String(i + 1).padStart(2, "0")}</div>
          <h5 class="box-title">${s.title}</h5>
          <p>${s.text}</p>
        </div>
      </div>`
    )
    .join("");

  return `
    <section class="overflow-hidden space">
      <div class="container th-container4">
        <div class="row justify-content-center mb-40">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">${block.eyebrow}</span>
            <h2 class="sec-title">${block.title}</h2>
          </div>
        </div>
        <div class="row gy-4 justify-content-center">${steps}</div>
      </div>
    </section>`;
}

function lrIndustries(block) {
  const tags = (block.items || [])
    .map((t) => `<span class="landing-industry-tag">${lrIcon(t.icon)} ${t.text}</span>`)
    .join("");

  return `
    <section class="overflow-hidden space bg-smoke">
      <div class="container th-container4">
        <div class="row justify-content-center mb-40">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">${block.eyebrow}</span>
            <h2 class="sec-title">${block.title}</h2>
          </div>
        </div>
        <div class="text-center landing-industry-wrap">${tags}</div>
      </div>
    </section>`;
}

function lrComparison(block) {
  if (!block) return "";
  const headers = block.headers.map((h) => `<th>${h}</th>`).join("");
  const rows = block.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("");

  return `
    <section class="overflow-hidden space">
      <div class="container th-container4">
        <div class="row justify-content-center mb-40">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">${block.eyebrow}</span>
            <h2 class="sec-title">${block.title}</h2>
          </div>
        </div>
        <div class="table-responsive">
          <table class="table th-table">
            <thead><tr>${headers}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </section>`;
}

function lrTestimonials(block) {
  const cards = (block.items || [])
    .map(
      (t) => `
      <div class="col-lg-4 col-md-6">
        <div class="testi-grid landing-testi-card">
          <div class="testi-grid_content">
            <p class="testi-grid_text">&ldquo;${t.quote}&rdquo;</p>
            <h3 class="box-title">${t.name}</h3>
            <p class="testi-grid_desig">${t.role}</p>
          </div>
        </div>
      </div>`
    )
    .join("");

  return `
    <section class="bg-title space" data-bg-src="/assets/img/bg/testi_bg_3.jpg">
      <div class="container th-container4">
        <div class="title-area text-center">
          <span class="sub-title text-white">${block.eyebrow}</span>
          <h2 class="sec-title text-white">${block.title}</h2>
        </div>
        <div class="row gy-4">${cards}</div>
      </div>
    </section>`;
}

function lrFaqs(block) {
  const items = (block.items || [])
    .map(
      (faq, i) => `
      <div class="accordion-card style2${i === 0 ? " active" : ""}">
        <div class="accordion-header" id="lr-collapse-item-${i + 1}">
          <button class="accordion-button${i === 0 ? "" : " collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#lr-collapse-${i + 1}" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="lr-collapse-${i + 1}">
            ${faq.question}
          </button>
        </div>
        <div id="lr-collapse-${i + 1}" class="accordion-collapse collapse${i === 0 ? " show" : ""}" aria-labelledby="lr-collapse-item-${i + 1}" data-bs-parent="#lrFaqAccordion">
          <div class="accordion-body">
            <p class="faq-text">${faq.answer}</p>
          </div>
        </div>
      </div>`
    )
    .join("");

  return `
    <section class="overflow-hidden space">
      <div class="container th-container4">
        <div class="row justify-content-center mb-40">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">FAQs</span>
            <h2 class="sec-title">${block.title}</h2>
          </div>
        </div>
        <div class="row justify-content-center">
          <div class="col-lg-9">
            <div class="accordion-area style2 accordion" id="lrFaqAccordion">${items}</div>
          </div>
        </div>
      </div>
    </section>`;
}

function lrCta(block) {
  return `
    <section class="overflow-hidden space">
      <div class="container th-container4">
        <div class="landing-cta-section text-center">
          <h2 class="sec-title text-white">${block.title}</h2>
          <p class="text-white">${block.text}</p>
          <div class="btn-group justify-content-center flex-wrap">
            <a href="${block.primaryCta.href}" class="th-btn style-radius style2 text-capitalize showPopupBtn" data-key="${block.primaryCta.text}">${lrIcon(block.primaryCta.icon)} ${block.primaryCta.text}</a>
            <a href="${block.secondaryCta.href}" class="th-btn th-btn-outline style-radius text-capitalize">${lrIcon(block.secondaryCta.icon)} ${block.secondaryCta.text}</a>
          </div>
        </div>
      </div>
    </section>`;
}

// Digisoft-style: compact scrollable pipe-separated list, but every item is
// a real clickable link (unlike the old plain-text "Our India Network").
// cityLinkConfig (from lrGetCityLinkConfig) supplies the actual city pages
// that exist for this product+type, so nothing here 404s.
function lrRelated(block, cityLinkConfig) {
  // null on paid-ads landing pages on purpose — cross-linking to other pages
  // gives the visitor an exit ramp away from the single conversion path.
  if (!block) return "";
  // The curated JSON list already includes a handful of individual city
  // links (Noida, Gurgaon, ...) — drop those here since the generated
  // cityLinks below covers every applicable city already, so they don't
  // end up listed twice.
  const cityHrefPattern = cityLinkConfig ? new RegExp(`${cityLinkConfig.prefix}[a-z-]+\\.html$`) : null;
  const hubLinks = (block.items || [])
    .filter((l) => !cityHrefPattern || !cityHrefPattern.test(l.href))
    .map((l) => `<a href="${l.href}" class="landing-related-item">${lrIcon(l.icon)} ${l.text}</a>`)
    .join("");

  const cityLinks = cityLinkConfig
    ? cityLinkConfig.slugs
        .map((slug) => `<a href="${cityLinkConfig.prefix}${slug}.html" class="landing-related-item"><i class="fas fa-location-dot"></i> ${lrCitySlugToName(slug)}</a>`)
        .join("")
    : "";

  return `
    <section class="overflow-hidden space bg-smoke">
      <div class="container th-container4">
        <div class="row justify-content-center mb-30">
          <div class="col-xl-7 text-center">
            <span class="sub-title text-capitalize fs-20">Related Services</span>
            <h2 class="sec-title">${block.title}</h2>
          </div>
        </div>
        <div class="landing-related-scroll">
          <div class="landing-related-wrap">${hubLinks}${cityLinks}</div>
        </div>
      </div>
    </section>`;
}

function renderLandingPage(data, cityLinkConfig, stripProduct) {
  return [
    lrHero(data.hero),
    lrProductStrip(stripProduct),
    lrIntro(data.intro),
    lrServices(data.services),
    lrPricing(data.pricing),
    lrWhyChoose(data.whyChoose),
    lrIndustries(data.industries),
    lrProcess(data.process),
    lrAchievements(data.achievements),
    lrTools(data.tools),
    lrComparison(data.comparisonTable),
    lrTestimonials(data.testimonials),
    lrFaqs(data.faqs),
    lrCta(data.cta),
    lrRelated(data.related, cityLinkConfig),
  ].join("\n");
}

// Same product detection layout.js uses for its own (non-landing-render)
// pages — kept in sync so the strip is consistent site-wide either way.
function lrGetStripProduct(manifestFile) {
  const f = manifestFile.toLowerCase();
  if (f.indexOf("google-workspace") !== -1) return "Google Workspace (Formerly G Suite)";
  if (f.indexOf("microsoft-365") !== -1 || f.indexOf("m365") !== -1) return "Microsoft 365";
  return null;
}

fetch("/assets/data/landing-manifest.json")
  .then((res) => res.json())
  .then((manifest) => {
    const match = manifest.find((entry) => document.getElementById(entry.containerId));
    if (!match) return;

    const cityLinkConfig = lrGetCityLinkConfig(match.file);
    const stripProduct = lrGetStripProduct(match.file);

    fetch("/" + match.file)
      .then((res) => res.json())
      .then((data) => {
        const container = document.getElementById(match.containerId);
        if (container) {
          container.innerHTML = renderLandingPage(data, cityLinkConfig, stripProduct);
          lrInitHero3D();
        }
      })
      .catch((err) => console.error("landing-render.js: failed to load", match.file, err));
  })
  .catch((err) => console.error("landing-render.js: failed to load landing-manifest.json", err));
