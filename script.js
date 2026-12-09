/*
  PERSONAL PROFILE SETTINGS
  Edit the values in this object to add your own details.
  Only add information that you want to publish publicly.
*/
const PROFILE = {
  name: "Zahid Farooq Khan",
  organization: "Air University",
  campus: "Bahu Campus",
  role: "Employee",
  // Example: email: "name@example.com"
  email: "",
  // Add public profile links, for example: { label: "LinkedIn", url: "https://linkedin.com/in/your-name" }
  socialLinks: [],
  // Add skills, for example: { name: "Project Management", detail: "Planning, coordination and delivery", icon: "✦" }
  skills: [],
  // Add projects, for example: { title: "Project title", description: "A short summary.", url: "https://example.com", icon: "◇" }
  projects: [],
  // Add further positions here if relevant. Current affiliation is already shown on the page.
  additionalExperience: [],
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function renderSkills() {
  const grid = $("#skillsGrid");
  if (!grid || !PROFILE.skills.length) return;
  grid.innerHTML = PROFILE.skills.map((skill) => `
    <article class="skill-card glass-card reveal">
      <span class="skill-icon" aria-hidden="true">${escapeHTML(skill.icon || "✦")}</span>
      <h3>${escapeHTML(skill.name || "Skill")}</h3>
      <p>${escapeHTML(skill.detail || "")}</p>
    </article>
  `).join("");
}

function renderProjects() {
  const grid = $("#projectsGrid");
  if (!grid || !PROFILE.projects.length) return;
  grid.innerHTML = PROFILE.projects.map((project) => {
    const safeUrl = safeExternalUrl(project.url);
    const link = safeUrl
      ? `<a class="project-link" href="${safeUrl}" target="_blank" rel="noopener noreferrer">View project ↗</a>`
      : "";
    return `
      <article class="project-card reveal">
        <span class="project-icon" aria-hidden="true">${escapeHTML(project.icon || "◇")}</span>
        <h3>${escapeHTML(project.title || "Project")}</h3>
        <p>${escapeHTML(project.description || "")}</p>
        ${link}
      </article>
    `;
  }).join("");
}

function renderContact() {
  const container = $("#contactActions");
  if (!container) return;
  const links = [];
  if (PROFILE.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(PROFILE.email)) {
    links.push(`<a class="contact-link" href="mailto:${encodeURIComponent(PROFILE.email)}"><span aria-hidden="true">✉</span> Email me</a>`);
  }
  for (const item of PROFILE.socialLinks) {
    const url = safeExternalUrl(item.url);
    if (url && item.label) {
      links.push(`<a class="contact-link" href="${url}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> ${escapeHTML(item.label)}</a>`);
    }
  }
  container.innerHTML = links.length
    ? links.join("")
    : '<p class="contact-placeholder">Your email address and social links can be added in <code>script.js</code>.</p>';
}

function safeExternalUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? escapeAttribute(url.href) : "";
  } catch {
    return "";
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function escapeAttribute(value) {
  return String(value).replace(/[&"<>]/g, (character) => ({
    "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;"
  })[character]);
}

function initTheme() {
  const root = document.documentElement;
  const toggle = $("#themeToggle");
  const stored = localStorage.getItem("zk-theme");
  const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
  const initial = stored || (prefersLight ? "light" : "dark");
  root.dataset.theme = initial;
  updateThemeButton(initial);

  toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("zk-theme", next);
    updateThemeButton(next);
  });
}

function updateThemeButton(theme) {
  const toggle = $("#themeToggle");
  if (!toggle) return;
  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  toggle.setAttribute("aria-label", label);
  toggle.setAttribute("title", label);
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
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !isOpen);
  });

  $$("a", nav).forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
  });
}

function initScrollEffects() {
  const progress = $("#scrollProgress");
  const backToTop = $("#backToTop");
  let ticking = false;

  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
    backToTop?.classList.toggle("visible", window.scrollY > 600);
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();

  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function initRevealAnimations() {
  const elements = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  elements.forEach((element) => observer.observe(element));
}

function initActiveNavigation() {
  const sections = $$("main section[id]");
  const links = $$(".nav-link");
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
      });
    });
  }, { rootMargin: "-32% 0px -58% 0px", threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function initShare() {
  const button = $("#shareButton");
  button?.addEventListener("click", async () => {
    const shareData = { title: document.title, text: "Personal profile of Zahid Farooq Khan", url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Profile link copied to clipboard.");
      } else {
        showToast("Copy the page address from your browser to share this profile.");
      }
    } catch (error) {
      if (error?.name !== "AbortError") showToast("Sharing is not available in this browser.");
    }
  });
}

function initYear() {
  const year = $("#currentYear");
  if (year) year.textContent = new Date().getFullYear();
}

renderSkills();
renderProjects();
renderContact();
initTheme();
initMobileNav();
initScrollEffects();
initRevealAnimations();
initActiveNavigation();
initShare();
initYear();
