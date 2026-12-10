document.addEventListener("DOMContentLoaded", function () {

  // Used for the auto-open iframe modal (old logic, kept until the GHL
  // image-layout bug is fixed — this is a separate form, "Form 15").
  const AUTO_POPUP_FORM_URL =
    "https://deca.techbliss.in/widget/form/grvMjdQoKHzDsq7jttNo";

  // Used for CTA clicks, opened as a real popup window (see openFormWindow
  // below) so the correct "leftCenter" image layout renders.
  const FORM_URL =
    // "https://deca.techbliss.in/widget/form/Y8ckS774TsDaDEDwOEYc";
    "https://deca.techbliss.in/widget/form/lcvZq2Qpgjkfx6CUAOBK";

  /* =========================
     CREATE POPUP
  ========================== */

  function track(name, params) {
    if (typeof gtag === "function") {
      gtag("event", name, params || {});
    }
  }

  const popupHTML = `
    <div id="iframePopup" class="iframe-popup">

      <div class="iframe-content">

        <button
          type="button"
          class="close-btn"
          id="closePopupBtn"
        >
          ✕
        </button>

        <iframe
          id="popupIframe"
          loading="eager"
          title="ShipraTech Form"
          allow="clipboard-write"
        ></iframe>

        <div id="popupFallback" class="popup-fallback" hidden>
          <h3>Let's Connect</h3>
          <p>Our form is taking longer than usual to load. Reach us directly instead:</p>
          <a href="tel:+919716813099" class="th-btn style-radius text-capitalize w-100 mb-2"><i class="fas fa-phone me-1"></i> Call +91 9716813099</a>
          <a href="https://wa.me/919716813099" target="_blank" rel="noopener" class="th-btn style-radius style2 text-capitalize w-100"><i class="fab fa-whatsapp me-1"></i> Chat on WhatsApp</a>
        </div>

      </div>

    </div>
  `;

  document.body.insertAdjacentHTML(
    "beforeend",
    popupHTML
  );

  /* =========================
     THIRD SECTION: MOBILE CTA-CLICK POPUP
     On mobile, the GHL image-layout bug doesn't apply — mobile is supposed
     to render stacked anyway, so a normal iframe modal (same as the
     auto-open one) is fine here. window.open() is also pointless on mobile
     (browsers ignore width/height and just open a full-screen tab), so
     mobile CTA clicks get their own lightweight iframe modal instead,
     showing the same original form used by the desktop popup window.
  ========================== */

  const mobilePopupHTML = `
    <div id="mobileFormPopup" class="iframe-popup">
      <div class="iframe-content">
        <button type="button" class="close-btn" id="closeMobilePopupBtn">✕</button>
        <iframe id="mobileFormIframe" loading="lazy" title="TechBliss Form" allow="clipboard-write"></iframe>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML(
    "beforeend",
    mobilePopupHTML
  );

  const popup =
    document.getElementById("iframePopup");

  const iframe =
    document.getElementById("popupIframe");

  const fallback =
    document.getElementById("popupFallback");

  const closeBtn =
    document.getElementById("closePopupBtn");

  /* =========================
     PRELOAD IFRAME
  ========================== */

  // Agar iframe adblock/slow network se block ho jaaye to blank popup na dikhe —
  // 4 sec baad call/WhatsApp fallback dikha do
  let iframeLoaded = false;
  let fallbackShown = false;

  iframe.addEventListener("load", function () {
    iframeLoaded = true;
  });

  // Page load hote hi form preload ho jayega
  iframe.src = AUTO_POPUP_FORM_URL;

  setTimeout(function () {
    if (!iframeLoaded && !fallbackShown) {
      fallbackShown = true;
      iframe.style.display = "none";
      fallback.hidden = false;
      track("lead_form_blocked", { form_url: AUTO_POPUP_FORM_URL });
    }
  }, 4000);

  // GHL widget window.postMessage bhejta hai load/submit pe — jo bhi "submit"/"success"
  // jaisa signal mile, usse GA4 conversion event ke taur pe fire kar do
  window.addEventListener("message", function (e) {
    if (typeof e.data !== "object" || e.data === null) return;
    const payload = JSON.stringify(e.data).toLowerCase();
    if (payload.indexOf("submit") !== -1 || payload.indexOf("success") !== -1) {
      track("generate_lead", { method: "popup_form" });
    }
  });

  /* =========================
     SHOW POPUP
  ========================== */

  function showPopup() {

    popup.classList.add("active");

    document.body.style.overflow = "hidden";

    track("popup_shown");
  }

  /* =========================
     HIDE POPUP
  ========================== */

  function hidePopup() {

    popup.classList.remove("active");

    document.body.style.overflow = "";

    // iframe reset mat karo
    // warna dubara reload hoga
  }

  /* =========================
     CTA CLICK -> REAL POPUP WINDOW (not iframe)
     GHL's embed has a bug: forms loaded inside an iframe render with the
     wrong "Desktop Image Layout" (stacked instead of side-by-side) — GHL
     support confirmed this is a bug on their end. A genuine window.open()
     popup is NOT an iframe, so the form renders correctly there.
     window.open() only works from a direct user gesture (a click), so this
     is only used for CTA clicks — the auto-open below still has to use the
     iframe modal, since browsers silently block window.open() from a
     setTimeout with no user gesture behind it.
  ========================== */

  function openFormWindow(url) {
    const w = 956, h = 375;
    const left = Math.max(0, (window.screen.width - w) / 2);
    const top = Math.max(0, (window.screen.height - h) / 2);
    const win = window.open(url, "techblissForm", `width=${w},height=${h},left=${left},top=${top}`);
    if (!win) {
      // popup blocked by the browser — fall back to the iframe modal
      showPopup();
    } else {
      win.focus();
    }
  }

  /* Mobile CTA-click popup (third section) — same iframe-modal pattern as
     the auto-open popup, but shows the original FORM_URL, and only loads
     the iframe the first time it's actually opened (lazy). */
  const mobilePopup = document.getElementById("mobileFormPopup");
  const mobileIframe = document.getElementById("mobileFormIframe");
  const closeMobilePopupBtn = document.getElementById("closeMobilePopupBtn");
  let mobileIframeLoaded = false;

  function isMobileViewport() {
    return window.matchMedia("(max-width: 1024px)").matches;
  }

  function showMobilePopup() {
    if (!mobileIframeLoaded) {
      mobileIframe.src = FORM_URL;
      mobileIframeLoaded = true;
    }
    mobilePopup.classList.add("active");
    document.body.style.overflow = "hidden";
    track("popup_shown", { variant: "mobile" });
  }

  function hideMobilePopup() {
    mobilePopup.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeMobilePopupBtn.addEventListener("click", hideMobilePopup);

  /* =========================
     AUTO OPEN (kept on the old iframe modal until GHL fixes the layout bug)
  ========================== */

  setTimeout(() => {

    if (!sessionStorage.getItem("popupShown")) {

      showPopup();

      sessionStorage.setItem("popupShown", "true");
    }

  }, 5000);

  /* =========================
     BUTTON OPEN -> real popup window
  ========================== */

  document.addEventListener("click", function (e) {

    const trigger = e.target.closest(".showPopupBtn");
    if (trigger) {
      e.preventDefault();
      track("cta_click", { cta_key: trigger.getAttribute("data-key") || "unknown" });
      if (isMobileViewport()) {
        showMobilePopup();
      } else {
        openFormWindow(FORM_URL);
      }
    }

    if (e.target === popup) {
      hidePopup();
    }

    if (e.target === mobilePopup) {
      hideMobilePopup();
    }
  });

  closeBtn.addEventListener("click", hidePopup);

  /* =========================
     CLOSE BUTTON
  ========================== */

  closeBtn.addEventListener("click", hidePopup);

  /* =========================
     ESC SUPPORT
  ========================== */

  document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
      hidePopup();
      hideMobilePopup();
    }
  });

  /* =========================
     STYLES
  ========================== */

  const style = document.createElement("style");

  style.innerHTML = `

    .iframe-popup {

      position: fixed;
      inset: 0;

      background: rgba(0,0,0,0.65);

      display: flex;
      justify-content: center;
      align-items: center;

      padding: 16px;

      z-index: 9999;

      opacity: 0;
      visibility: hidden;
      pointer-events: none;

      transition: 0.3s ease;
    }

    .iframe-popup.active {

      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    .popup-fallback {
      background: #fff;
      border-radius: 24px;
      padding: 32px 24px;
      text-align: center;
    }
    .popup-fallback h3 { margin-bottom: 10px; }
    .popup-fallback p { margin-bottom: 20px; color: #555; }

 .iframe-content {

  width: 100%;
  max-width: 520px;

  position: relative;

  border-radius: 24px;

  overflow: hidden;

  background: transparent;

  animation: popupFade 0.3s ease;

  box-shadow:
    0 10px 40px rgba(0,0,0,0.22);
}

    #popupIframe {

  width: 100%;

  height: 520px;

  border: none;

  display: block;

  border-radius: 24px;

  background: #fff;
}

  /* Mobile popup: full-screen, no boxed card, no internal scroll —
     the iframe fills the whole viewport instead of a fixed-height card. */
  #mobileFormPopup {
    padding: 0;
  }
  #mobileFormPopup .iframe-content {
    max-width: 100%;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    border-radius: 0;
  }
  #mobileFormIframe {
    width: 100%;
    height: 100%;
    border: none;
    display: block;
    background: #fff;
  }
  .close-btn {

  position: absolute;

  top: 14px;
  right: 14px;

  width: 42px;
  height: 42px;

  border: none;
  padding: 0;

  border-radius: 50%;

  background: #ffffff;

  color: #000;

  font-size: 20px;
  font-weight: 700;

  cursor: pointer;

  z-index: 9999;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow:
    0 4px 12px rgba(0,0,0,0.18);

  transition: 0.2s ease;
}

.close-btn:hover {

  transform: scale(1.08);

  background: #f5f5f5;
}

    @media (max-width: 480px) {

      .iframe-content {

        height: 94vh;

        border-radius: 18px;
      }
    }


    @keyframes popupFade {

  from {
    opacity: 0;
    transform: translateY(20px) scale(0.96);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

  `;

  document.head.appendChild(style);

});





/* document.addEventListener("DOMContentLoaded", function () {

  const FORM_URL =
    "https://deca.techbliss.in/widget/form/5NV8cU9C4z5lVZGLTCyo";



  const popupHTML = `
    <div id="iframePopup" class="iframe-popup">

      <div class="iframe-content">

        <button
          type="button"
          class="close-btn"
          id="closePopupBtn"
        >
          ✕
        </button>

        <iframe
          id="popupIframe"
          loading="eager"
          title="ShipraTech Form"
          allow="clipboard-write"
        ></iframe>

      </div>

    </div>
  `;

  document.body.insertAdjacentHTML(
    "beforeend",
    popupHTML
  );

  const popup =
    document.getElementById("iframePopup");

  const iframe =
    document.getElementById("popupIframe");

  const closeBtn =
    document.getElementById("closePopupBtn");


  // Page load hote hi form preload ho jayega
  iframe.src = FORM_URL;


  window.addEventListener("message", function (event) {
    if (event.data && event.data.height && event.data.formId === "cLgFICw4d2MdmQtvwZt8") {
      iframe.style.height = event.data.height + "px";
    }
  });

  

  function showPopup() {

    popup.classList.add("active");

    document.body.style.overflow = "hidden";
  }


  function hidePopup() {

    popup.classList.remove("active");

    document.body.style.overflow = "";

    // iframe reset mat karo
    // warna dubara reload hoga
  }



  setTimeout(() => {

    if (!sessionStorage.getItem("popupShown")) {

      showPopup();

      sessionStorage.setItem("popupShown", "true");
    }

  }, 5000);



  document.addEventListener("click", function (e) {

    if (e.target.closest(".showPopupBtn")) {
      e.preventDefault();
      showPopup();
    }

    if (e.target === popup) {
      hidePopup();
    }
  });

  closeBtn.addEventListener("click", hidePopup);



  closeBtn.addEventListener("click", hidePopup);



  document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
      hidePopup();
    }
  });



  const style = document.createElement("style");

  style.innerHTML = `

    .iframe-popup {

      position: fixed;
      inset: 0;

      background: rgba(0,0,0,0.65);

      display: flex;
      justify-content: center;
      align-items: center;

      padding: 16px;

      z-index: 9999;

      opacity: 0;
      visibility: hidden;
      pointer-events: none;

      transition: 0.3s ease;

      overflow-y: auto;
    }

    .iframe-popup.active {

      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    .iframe-content {

      width: 100%;
      max-width: 520px;
      max-height: 90vh;

      position: relative;

      border-radius: 24px;

      overflow-y: auto;

      background: #fff;

      animation: popupFade 0.3s ease;

      box-shadow:
        0 10px 40px rgba(0,0,0,0.22);
    }

    #popupIframe {

      width: 100%;

      height: 688px;

      border: none;

      display: block;

      border-radius: 24px;

      background: #fff;
    }

    .close-btn {

      position: absolute;

      top: 14px;
      right: 14px;

      width: 42px;
      height: 42px;

      border: none;
      padding: 0;

      border-radius: 50%;

      background: #ffffff;

      color: #000;

      font-size: 20px;
      font-weight: 700;

      cursor: pointer;

      z-index: 9999;

      display: flex;
      align-items: center;
      justify-content: center;

      box-shadow:
        0 4px 12px rgba(0,0,0,0.18);

      transition: 0.2s ease;
    }

    .close-btn:hover {

      transform: scale(1.08);

      background: #f5f5f5;
    }

    @media (max-width: 480px) {

      .iframe-popup {

        align-items: flex-start;
        padding: 0;
      }

      .iframe-content {

        max-width: 100%;
        max-height: 100vh;
        border-radius: 0;
        margin: 0;
      }

      #popupIframe {

        height: 100vh;

        border-radius: 0;
      }

      .close-btn {

        top: 12px;
        right: 12px;
      }
    }

    @keyframes popupFade {

      from {
        opacity: 0;
        transform: translateY(20px) scale(0.96);
      }

      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

  `;

  document.head.appendChild(style);

}); */


/* document.addEventListener("DOMContentLoaded", function () {
  // Create the popup form dynamically
  let popupForm = `
    <div id="popupFormContainer" class="modal fade" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content p-0 rounded shadow-lg overflow-hidden" style="background: linear-gradient(135deg, #4e54c8, #8f94fb); color: #fff;">
          <!-- Inner Wave Header -->
          <div class="inner-wave" style="width: 100%; height: 60px;">
            <svg viewBox="0 24 150 28" preserveAspectRatio="none" style="width:100%; height:100%; display:block;">
              <defs>
                <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 
                  58-18 88-18 58 18 88 18 v44h-352z" />
              </defs>
              <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.15)" style="animation: wavewave 6s cubic-bezier(.55,.5,.45,.5) infinite;"></use>
              <use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.15)" style="animation: wavewave 6s cubic-bezier(.55,.5,.45,.5) infinite;"></use>
            </svg>
          </div>

          <div class="modal-header border-0 justify-content-end">
            <button type="button" class="close btn-close me-3 mt-2" id="closePopupBtn">X</button>
          </div>

          <div class="modal-body">
           <!-- 🟩 Contact Form -->
<div class="container" style="position: relative; z-index: 2; margin-top: -80px;">
  <form id="submit-to-google-sheet" class="needs-validation text-center" novalidate>
   <h2 style="font-size: 28px; font-weight: 600; margin-bottom: 25px; color: #fff;">Let's connect</h2>

    <div class="form-group mb-3">
                <input type="text" class="form-control rounded-pill px-3" name="name" placeholder="Full Name"
                  required pattern="[A-Za-z\\s]+" style="color: #333;">
                <div class="invalid-feedback">Please enter a valid name (letters only).</div>
              </div>

              <div class="form-group mb-3">
                <input type="tel" class="form-control rounded-pill px-3" name="contact_number" placeholder="Mobile Number"
                  required pattern="\\d{10}" style="color: #333;">
                <div class="invalid-feedback">Please enter a valid 10-digit mobile number.</div>
              </div>

              <div class="form-group mb-3">
                <input type="email" class="form-control rounded-pill px-3" name="email" placeholder="Email ID" required
                  style="color: #333;">
                <div class="invalid-feedback">Please enter a valid email address.</div>
              </div>

              <div class="form-group mb-3">
                <textarea class="form-control rounded px-3" name="message" rows="4" placeholder="Your Message..." required
                  style="color: #333;"></textarea>
                <div class="invalid-feedback">Please enter a message.</div>
              </div>

    <div class="form-group text-center">
      <button type="submit" class="btn text-primary bg-white fw-bold rounded-pill py-2 px-5 mt-2">
        Send Message
      </button>
    </div>
  </form>
     <p id="success-message" class="text-success mt-2 text-center font-weight-bold" style="display:none;">Thank you! Your message has been sent.</p>
</div
            
          </div>
        </div>
      </div>
    </div>
  `;

  // Append the form to the body
  document.body.insertAdjacentHTML("beforeend", popupForm);

  // Bootstrap modal fix
  let popupFormContainer = document.getElementById("popupFormContainer");
  if (popupFormContainer) {
    $(popupFormContainer).modal({ show: false });
  }

  function showModal() {
    $("#popupFormContainer").modal("show");
  }

  function hideModal() {
    $("#popupFormContainer").modal("hide");
  }

  if (!localStorage.getItem("popupFormShown")) {
    setTimeout(() => {
      showModal();
      localStorage.setItem("popupFormShown", "true");
    }, 2000);
  }

  let triggerKey = "unknown";
  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("showPopupBtn")) {
      triggerKey = event.target.getAttribute("data-key") || "unknown";
      showModal();
    }
  });

  document.getElementById("closePopupBtn").addEventListener("click", hideModal);

  let form = document.getElementById("submit-to-google-sheet");
  if (form) {
    form.addEventListener("submit", function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
        form.classList.add("was-validated");
        return;
      }

      e.preventDefault();
      let submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;

      let formData = new FormData(form);
      formData.append("trigger_key", triggerKey);

      const scriptURL =
        "https://script.google.com/macros/s/AKfycbxldKv7Abo2fGF1RcHprA2ZcRET7CeB4PElZuB_FNpfEkFwdD9H_9lEaWpgfbOZPIJtXg/exec";
      fetch(scriptURL, { method: "POST", body: formData })
        .then((response) => response.json())
        .then((data) => {
          if (data.result === "success") {
            Swal.fire("Done", "Submitted Successfully.", "success");
            form.reset();
            form.classList.remove("was-validated");
            hideModal();
          } else {
            Swal.fire("Error", "Submission failed. Try again!", "error");
          }
        })
        .catch((error) => {
          Swal.fire(
            "Error",
            "Something went wrong. Please try again!",
            "error"
          );
          console.error("Error:", error);
        })
        .finally(() => {
          submitButton.disabled = false;
        });
    });
  }

  // Add wave animation keyframes
  const styleTag = document.createElement("style");
  styleTag.innerHTML = `
    @keyframes wavewave {
      0% { transform: translateX(-90px); }
      100% { transform: translateX(85px); }
    }
  `;
  document.head.appendChild(styleTag);
}); */