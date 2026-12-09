(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  }
  function safeStorageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* Storage may be unavailable in private browsing. */ }
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    const toggle = $("#themeToggle");
    if (toggle) {
      const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
    }
  }

  function initTheme() {
    const preferred = window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
    setTheme(safeStorageGet("zk-theme") || preferred);
    $("#themeToggle")?.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
      safeStorageSet("zk-theme", next);
    });
  }

  function initMobileNav() {
    const toggle = $("#menuToggle");
    const nav = $("#primaryNav");
    if (!toggle || !nav) return;
    const close = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("open", open);
    });
    $$('a[href^="#"]', nav).forEach((link) => link.addEventListener("click", close));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
    });
  }

  function initReveal() {
    const elements = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        current.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    elements.forEach((element) => observer.observe(element));
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function initScrollTools() {
    const progress = $("#scrollProgress");
    const backToTop = $("#backToTop");
    let ticking = false;
    const update = () => {
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      const amount = maximum > 0 ? (window.scrollY / maximum) * 100 : 0;
      if (progress) progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
      backToTop?.classList.toggle("visible", window.scrollY > 550);
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    update();
    backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function initFilters() {
    const cards = $$(".course-card");
    const search = $("#courseSearch");
    const filters = $$(".filter-button");
    const count = $("#resultsCount");
    const empty = $("#noResults");
    const reset = $("#resetCourses");
    let activeFilter = "all";

    const update = () => {
      const query = (search?.value || "").trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const searchable = `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();
        const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
        const matchesQuery = !query || searchable.includes(query);
        const show = matchesFilter && matchesQuery;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = `Showing ${visible} ${visible === 1 ? "course" : "courses"}`;
      if (empty) empty.hidden = visible !== 0;
    };

    filters.forEach((button) => button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      update();
    }));
    search?.addEventListener("input", update);
    reset?.addEventListener("click", () => {
      activeFilter = "all";
      if (search) search.value = "";
      filters.forEach((item) => {
        const active = item.dataset.filter === "all";
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      update();
      search?.focus();
    });
    document.addEventListener("keydown", (event) => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if (event.key === "/" && !typing) {
        event.preventDefault();
        search?.focus();
      }
    });
    update();
  }

  function initCopyLinks() {
    $$("[data-copy-link]").forEach((button) => button.addEventListener("click", async () => {
      const id = button.dataset.copyLink;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      const url = new URL(window.location.href);
      url.hash = id;
      try {
        await navigator.clipboard.writeText(url.href);
        showToast("Course link copied to clipboard.");
      } catch {
        window.location.hash = id;
        showToast("Course section selected. Copy the address from your browser.");
      }
    }));
  }

  function initYear() {
    const year = $("#currentYear");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initMobileNav();
  initReveal();
  initScrollTools();
  initFilters();
  initCopyLinks();
  initYear();
})();
