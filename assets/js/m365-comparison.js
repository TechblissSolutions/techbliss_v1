/* Microsoft 365 Comparison Matrix — vanilla JS, no jQuery/deps. */
(function () {
  "use strict";

  var root = document.querySelector(".m365");
  if (!root) return;

  var state = {
    query: "",
    activeFilter: "all",
    compareIds: [],
    hideIdentical: false
  };

  var MAX_COMPARE = 4;

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(null, args); }, wait);
    };
  }

  /* ---------- Floating jump-to-comparison trigger ---------- */
  /* Always visible so it works regardless of scroll timing; only hides while the
     matrix section is already on screen, since jumping there would be pointless. */
  var jumpBtn = document.querySelector("[data-m365-jump-to-matrix]");
  var matrixSectionEl = document.getElementById("m365-matrix-section");
  if (jumpBtn && matrixSectionEl) {
    if ("IntersectionObserver" in window) {
      var matrixIO = new IntersectionObserver(function (entries) {
        jumpBtn.classList.toggle("is-hidden-in-view", entries[0].isIntersecting);
      }, { threshold: 0.15 });
      matrixIO.observe(matrixSectionEl);
    }

    jumpBtn.addEventListener("click", function () {
      matrixSectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- Sticky toolbar shadow ---------- */
  var toolbar = root.querySelector(".m365-toolbar");
  if (toolbar) {
    var sentinel = document.createElement("div");
    sentinel.style.position = "absolute";
    sentinel.style.top = "0";
    sentinel.style.height = "1px";
    toolbar.parentNode.insertBefore(sentinel, toolbar);
    var io = new IntersectionObserver(function (entries) {
      toolbar.classList.toggle("is-stuck", !entries[0].isIntersecting);
    }, { threshold: 0 });
    io.observe(sentinel);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealTargets = root.querySelectorAll(".m365-reveal, .m365-card");
  if ("IntersectionObserver" in window) {
    var revealIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Search ---------- */
  var searchInput = root.querySelector("[data-m365-search]");
  var searchWrap = root.querySelector(".m365-search");
  var searchClear = root.querySelector("[data-m365-search-clear]");

  function applySearch(value) {
    state.query = value.trim().toLowerCase();
    searchWrap.classList.toggle("has-value", state.query.length > 0);
    filterCards();
  }

  if (searchInput) {
    searchInput.addEventListener("input", debounce(function (e) {
      applySearch(e.target.value);
    }, 200));
  }

  if (searchClear) {
    searchClear.addEventListener("click", function () {
      searchInput.value = "";
      applySearch("");
      searchInput.focus();
    });
  }

  /* ---------- Filter chips ---------- */
  var chips = root.querySelectorAll("[data-m365-filter]");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      state.activeFilter = chip.getAttribute("data-m365-filter");
      filterCards();
    });
  });

  /* ---------- Card filtering ---------- */
  var cards = root.querySelectorAll("[data-m365-card]");
  var emptyState = root.querySelector("[data-m365-empty]");

  function filterCards() {
    var visibleCount = 0;
    cards.forEach(function (card) {
      var name = (card.getAttribute("data-name") || "").toLowerCase();
      var desc = (card.getAttribute("data-desc") || "").toLowerCase();
      var segments = (card.getAttribute("data-segments") || "").split(",");

      var matchesQuery = !state.query || name.indexOf(state.query) > -1 || desc.indexOf(state.query) > -1;
      var matchesFilter = state.activeFilter === "all" || segments.indexOf(state.activeFilter) > -1;
      var visible = matchesQuery && matchesFilter;

      card.classList.toggle("is-filtered-out", !visible);
      if (visible) visibleCount++;
    });

    if (emptyState) emptyState.classList.toggle("is-visible", visibleCount === 0);
  }

  /* ---------- Compare mode ---------- */
  var compareBar = root.querySelector("[data-m365-compare-bar]");
  var compareList = root.querySelector("[data-m365-compare-list]");
  var compareCount = root.querySelector("[data-m365-compare-count]");
  var compareCta = root.querySelector("[data-m365-compare-cta]");
  var compareButtons = root.querySelectorAll("[data-m365-compare-toggle]");

  function renderCompareBar() {
    if (!compareBar) return;
    compareBar.classList.toggle("is-open", state.compareIds.length > 0);
    if (compareCount) compareCount.textContent = state.compareIds.length;
    if (compareList) {
      compareList.innerHTML = state.compareIds.map(function (id) {
        var card = root.querySelector('[data-m365-card][data-id="' + id + '"]');
        var name = card ? card.getAttribute("data-name") : id;
        return '<span class="m365-compare-chip">' + name +
          '<button type="button" class="m365-compare-remove" data-remove="' + id + '" aria-label="Remove ' + name + ' from comparison">&times;</button></span>';
      }).join("");
    }
  }

  function toggleCompare(id, btn) {
    var idx = state.compareIds.indexOf(id);
    if (idx > -1) {
      state.compareIds.splice(idx, 1);
      if (btn) { btn.classList.remove("is-active"); btn.textContent = "Compare"; }
    } else {
      if (state.compareIds.length >= MAX_COMPARE) {
        state.compareIds.shift();
      }
      state.compareIds.push(id);
      if (btn) { btn.classList.add("is-active"); btn.textContent = "Added"; }
    }
    syncCompareButtons();
    renderCompareBar();
    applyColumnHighlight();
  }

  function syncCompareButtons() {
    compareButtons.forEach(function (btn) {
      var id = btn.getAttribute("data-m365-compare-toggle");
      var active = state.compareIds.indexOf(id) > -1;
      btn.classList.toggle("is-active", active);
      btn.textContent = active ? "Added" : "Compare";
    });
  }

  compareButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      toggleCompare(btn.getAttribute("data-m365-compare-toggle"), btn);
    });
  });

  if (compareList) {
    compareList.addEventListener("click", function (e) {
      var removeBtn = e.target.closest("[data-remove]");
      if (!removeBtn) return;
      var id = removeBtn.getAttribute("data-remove");
      toggleCompare(id, root.querySelector('[data-m365-compare-toggle="' + id + '"]'));
    });
  }

  if (compareCta) {
    compareCta.addEventListener("click", function () {
      var matrixSection = document.getElementById("m365-matrix-section");
      if (matrixSection) matrixSection.scrollIntoView({ behavior: "smooth", block: "start" });
      applyColumnHighlight(true);
    });
  }

  /* ---------- Matrix column highlight ---------- */
  var matrixTable = root.querySelector("[data-m365-matrix-table]");

  function applyColumnHighlight(onlySelected) {
    if (!matrixTable) return;
    var allCells = matrixTable.querySelectorAll("[data-col]");
    allCells.forEach(function (cell) {
      var col = cell.getAttribute("data-col");
      var isActive = onlySelected
        ? state.compareIds.indexOf(col) > -1
        : state.compareIds.length > 0 && state.compareIds.indexOf(col) > -1;
      cell.classList.toggle("is-col-active", isActive);
    });
  }

  matrixTable && matrixTable.addEventListener("mouseover", function (e) {
    var cell = e.target.closest("[data-col]");
    if (!cell || state.compareIds.length) return;
    var col = cell.getAttribute("data-col");
    matrixTable.querySelectorAll('[data-col="' + col + '"]').forEach(function (c) {
      c.classList.add("is-col-active");
    });
  });

  matrixTable && matrixTable.addEventListener("mouseout", function (e) {
    var cell = e.target.closest("[data-col]");
    if (!cell || state.compareIds.length) return;
    var col = cell.getAttribute("data-col");
    matrixTable.querySelectorAll('[data-col="' + col + '"]').forEach(function (c) {
      c.classList.remove("is-col-active");
    });
  });

  /* ---------- Hide identical rows ---------- */
  var hideIdenticalToggle = root.querySelector("[data-m365-hide-identical]");
  if (hideIdenticalToggle) {
    hideIdenticalToggle.addEventListener("change", function () {
      state.hideIdentical = hideIdenticalToggle.checked;
      root.querySelectorAll(".is-identical-row").forEach(function (row) {
        row.classList.toggle("hide-identical", state.hideIdentical);
      });
    });
  }

  /* ---------- Expand / collapse feature groups ---------- */
  var groupRows = root.querySelectorAll("[data-m365-group-row]");

  function setGroupOpen(row, isOpen) {
    row.classList.toggle("is-open", isOpen);
    var toggle = row.querySelector(".m365-group__toggle");
    if (toggle) toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    var groupId = row.getAttribute("data-group");
    if (matrixTable && groupId !== null) {
      matrixTable.querySelectorAll('.m365-feature-row[data-group="' + groupId + '"]').forEach(function (featureRow) {
        featureRow.classList.toggle("is-group-open", isOpen);
      });
    }
  }

  groupRows.forEach(function (row) {
    var toggle = row.querySelector(".m365-group__toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      setGroupOpen(row, !row.classList.contains("is-open"));
    });
  });

  var expandAllBtn = root.querySelector("[data-m365-expand-all]");
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", function () {
      var shouldOpen = expandAllBtn.getAttribute("data-state") !== "open";
      groupRows.forEach(function (row) { setGroupOpen(row, shouldOpen); });
      expandAllBtn.setAttribute("data-state", shouldOpen ? "open" : "closed");
      expandAllBtn.textContent = shouldOpen ? "Collapse all" : "Expand all";
    });
  }

  /* Open first group by default */
  if (groupRows.length) {
    setGroupOpen(groupRows[0], true);
  }

  /* ---------- Matrix column visibility (checkboxes) ---------- */
  var colToggles = root.querySelectorAll("[data-m365-col-toggle]");
  var emptyColsMsg = root.querySelector("[data-m365-empty-cols]");
  var STORAGE_KEY = "m365-comparison-selection";

  function applyColumnVisibility() {
    if (!matrixTable) return;
    var visibleCols = [];
    colToggles.forEach(function (cb) {
      var col = cb.getAttribute("data-m365-col-toggle");
      if (cb.checked) visibleCols.push(col);
      matrixTable.querySelectorAll('[data-col="' + col + '"]').forEach(function (cell) {
        cell.style.display = cb.checked ? "" : "none";
      });
    });
    if (emptyColsMsg) emptyColsMsg.classList.toggle("is-visible", visibleCols.length === 0);
    if (matrixTable) matrixTable.closest(".m365-matrix").style.display = visibleCols.length === 0 ? "none" : "";
    return visibleCols;
  }

  colToggles.forEach(function (cb) {
    cb.addEventListener("change", applyColumnVisibility);
  });

  var selectAllBtn = root.querySelector("[data-m365-select-all]");
  if (selectAllBtn) {
    selectAllBtn.addEventListener("click", function () {
      colToggles.forEach(function (cb) { cb.checked = true; });
      applyColumnVisibility();
    });
  }

  var selectNoneBtn = root.querySelector("[data-m365-select-none]");
  if (selectNoneBtn) {
    selectNoneBtn.addEventListener("click", function () {
      colToggles.forEach(function (cb) { cb.checked = false; });
      applyColumnVisibility();
    });
  }

  var saveSelectionBtn = root.querySelector("[data-m365-save-selection]");
  if (saveSelectionBtn) {
    saveSelectionBtn.addEventListener("click", function () {
      var selected = applyColumnVisibility();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
        var original = saveSelectionBtn.textContent;
        saveSelectionBtn.textContent = "Saved!";
        setTimeout(function () { saveSelectionBtn.textContent = original; }, 1500);
      } catch (err) { /* localStorage unavailable — ignore silently */ }
    });
  }

  (function restoreSavedSelection() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!Array.isArray(saved)) return;
      colToggles.forEach(function (cb) {
        cb.checked = saved.indexOf(cb.getAttribute("data-m365-col-toggle")) > -1;
      });
      applyColumnVisibility();
    } catch (err) { /* ignore */ }
  })();

  /* ---------- Download matrix as CSV ---------- */
  var downloadBtn = root.querySelector("[data-m365-download]");
  if (downloadBtn && matrixTable) {
    downloadBtn.addEventListener("click", function () {
      var rows = matrixTable.querySelectorAll("tr:not(.m365-group__row)");
      var csvLines = [];
      rows.forEach(function (row) {
        if (row.offsetParent === null && row.closest("thead") === null) return;
        var cells = row.querySelectorAll("th, td");
        var line = [];
        cells.forEach(function (cell) {
          if (cell.style.display === "none") return;
          line.push('"' + cell.textContent.trim().replace(/\s+/g, " ").replace(/"/g, '""') + '"');
        });
        if (line.length) csvLines.push(line.join(","));
      });
      var blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "microsoft-365-comparison.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* ---------- Export (print) current view ---------- */
  var exportBtn = root.querySelector("[data-m365-export]");
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      window.print();
    });
  }

  /* ---------- Feature search (scoped to matrix rows) ---------- */
  var featureSearch = root.querySelector("[data-m365-feature-search]");
  if (featureSearch && matrixTable) {
    featureSearch.addEventListener("input", debounce(function (e) {
      var term = e.target.value.trim().toLowerCase();
      var currentGroup = null;
      matrixTable.querySelectorAll("tbody tr").forEach(function (row) {
        if (row.classList.contains("m365-group__row")) {
          currentGroup = row;
          return;
        }
        var label = row.querySelector(".m365-row-head__title");
        var text = label ? label.textContent.trim().toLowerCase() : "";
        var matches = !term || text.indexOf(term) > -1;
        row.classList.toggle("m365-search-hidden", !matches);
        if (matches && term && currentGroup) {
          currentGroup.classList.add("is-open");
          var t = currentGroup.querySelector(".m365-group__toggle");
          if (t) t.setAttribute("aria-expanded", "true");
        }
      });
    }, 200));
  }

  /* ---------- Mobile product selector ---------- */
  var mobileSelect = root.querySelector("[data-m365-mobile-select]");
  if (mobileSelect) {
    mobileSelect.addEventListener("change", function () {
      var value = mobileSelect.value;
      root.querySelectorAll("[data-m365-mobile-card]").forEach(function (card) {
        var match = value === "all" || card.getAttribute("data-id") === value;
        card.style.display = match ? "" : "none";
      });
    });
  }

  filterCards();
  syncCompareButtons();
  renderCompareBar();
  applyColumnVisibility();
})();
