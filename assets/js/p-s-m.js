// Renders the same page-content markup used everywhere on the site.
function generateServiceSection(product) {
  const comparisonTable = product.comparisonTable
    ? `
      <div class="table-responsive mb-30">
        <table class="table th-table">
          <thead>
            <tr>${product.comparisonTable.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${product.comparisonTable.rows
              .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
              .join("")}
          </tbody>
        </table>
      </div>`
    : "";

  const lastUpdated = product.lastUpdated
    ? `<p class="text-muted" style="font-size:13px;"><em>Last updated: ${product.lastUpdated}</em></p>`
    : "";

  return `
    <div class="page-content">
      <h2 class="h3 page-title">${product.name}</h2>
      <p>${product.overview}</p>
      <p class="mb-30">${product.additionalInfo || ''}</p>
      ${comparisonTable}
      ${lastUpdated}

      <div class="row">
        <div class="col-md-6 mb-30">
          <h3 class="h4 mb-20">Key Benefits</h3>
          <div class="checklist style3">
            <ul>
              ${product.keyBenefits
                .map(
                  (benefit) =>
                    `<li><i class="fas fa-octagon-check"></i> ${benefit}</li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
        <div class="col-md-6 mb-30">
          <h3 class="h4 mb-20">Key Features</h3>
          <div class="checklist style3">
            <ul>
              ${product.keyFeatures
                .map(
                  (feature) =>
                    `<li><i class="fas fa-octagon-check"></i> ${feature}</li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </div>

      <h3 class="h4 mb-20">Benefits With Our Product</h3>
      <div class="service-feature-wrap">
        ${product.benefitsWithProduct
          .map(
            (benefit) => `
            <div class="service-feature">
              <div class="service-feature_icon">
                <img src="${benefit.icon}" alt="icon">
              </div>
              <div class="media-body">
                <h4 class="service-feature_title">${benefit.title}</h4>
                <p class="service-feature_text">${benefit.text}</p>
              </div>
            </div>`
          )
          .join("")}
      </div>

      <h3 class="h4 mt-35 mb-4">Questions About Service</h3>
      <div class="accordion-area accordion" id="faqAccordion">
        ${product.faqs
          .map(
            (faq, index) => `
            <div class="accordion-card style2">
              <div class="accordion-header" id="collapse-item-${index + 1}">
                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-${index + 1}" aria-expanded="false" aria-controls="collapse-${index + 1}">
                  ${faq.question}
                </button>
              </div>
              <div id="collapse-${index + 1}" class="accordion-collapse collapse" aria-labelledby="collapse-item-${index + 1}" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                  <p class="faq-text">${faq.answer}</p>
                </div>
              </div>
            </div>`
          )
          .join("")}
      </div>

      <div class="service-cta-box mt-35 p-4 text-center" style="background:#f4f7ff;border-radius:16px;">
        <h3 class="h4 mb-2">${(product.cta && product.cta.title) || `Ready to Get Started With ${product.name}?`}</h3>
        <p class="mb-25">${(product.cta && product.cta.text) || "Get a free assessment from our team — no obligation, just a clear plan."}</p>
        <a href="javascript:void(0)" class="th-btn style-radius text-capitalize showPopupBtn me-2" data-key="${product.name} - Book a Free Assessment">${(product.cta && product.cta.primaryText) || "Book a Free Assessment"}</a>
        <a href="tel:+919716813099" class="th-btn style-radius style2 text-capitalize"><i class="fas fa-phone me-1"></i> Call +91 9716813099</a>
      </div>
    </div>`;
}

// Each page only ever has one of these containers present. Rather than
// shipping all 51 products/services' content on every page (the previous
// approach), we check the manifest for whichever single container exists
// on this page, then fetch only that one entry's JSON.
// NOTE: this requires the page to be served over http(s) — fetch() of a
// local JSON file is blocked by the browser when a page is opened directly
// via a file:// URL. That's fine for the live, hosted site; it will not
// work if someone double-clicks an HTML file to preview it locally.
fetch("assets/data/manifest.json")
  .then((res) => res.json())
  .then((manifest) => {
    const match = manifest.find((entry) => document.getElementById(entry.containerId));
    if (!match) return;

    fetch(match.file)
      .then((res) => res.json())
      .then((product) => {
        const container = document.getElementById(match.containerId);
        if (container) container.innerHTML = generateServiceSection(product);
      })
      .catch((err) => console.error("p-s-m.js: failed to load", match.file, err));
  })
  .catch((err) => console.error("p-s-m.js: failed to load manifest.json", err));
