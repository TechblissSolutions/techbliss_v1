// Behavior for the custom-designed paid-ads landing pages (assets/css/ads-landing.css).
// Two effects: (1) a light parallax drift on the floating hero icons as the user
// scrolls, (2) a scroll-reveal fade-in for any element marked .ad-reveal.
// Both respect prefers-reduced-motion.
(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    var icons = document.querySelectorAll(".adhero-icon");
    if (icons.length) {
      var onScroll = function () {
        var y = window.scrollY;
        icons.forEach(function (el, i) {
          var speed = 0.06 + (i % 4) * 0.03;
          el.style.transform = "translateY(" + y * speed * -1 + "px)";
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  var revealEls = document.querySelectorAll(".ad-reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
