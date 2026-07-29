const CONTACT_EMAIL = "hello@crossph.com";

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-nav]");

function closeMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  navigation?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(willOpen));
  navigation?.classList.toggle("is-open", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
});

navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    menuToggle?.focus();
  }
});

function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  document.documentElement.style.setProperty("--scroll-progress", String(Math.min(1, Math.max(0, progress))));
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateScrollState();
window.addEventListener("scroll", updateScrollState, { passive: true });

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) {
    formNote?.replaceChildren("Please complete each field before composing your inquiry.");
    return;
  }

  const formData = new FormData(contactForm);
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const level = String(formData.get("level") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const subject = `Admissions inquiry — ${level} — ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Study level: ${level}`,
    "",
    "What I am working toward:",
    message
  ].join("\n");

  formNote?.replaceChildren("Opening your email application…");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
const marketTabs = document.querySelector("[data-market-tabs]");
const marketTables = document.querySelectorAll("[data-screener-table]");

marketTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tab-target]");
  if (!button) return;

  const target = button.getAttribute("data-tab-target");
  marketTabs.querySelectorAll("[data-tab-target]").forEach((tab) => {
    tab.classList.toggle("is-active", tab === button);
  });
  marketTables.forEach((table) => {
    table.classList.toggle("is-active", table.getAttribute("data-screener-table") === target);
  });
});