const cfg = window.PORTFOLIO_CONFIG || {};
const $ = (s) => document.querySelector(s);
if (cfg.email) { $("#email-link").href = "mailto:" + cfg.email; $("#email-text").textContent = cfg.email; }
if (cfg.linkedin) $("#linkedin-link").href = cfg.linkedin;
if (cfg.whatsapp) $("#whatsapp-link").href = "https://wa.me/" + cfg.whatsapp.replace(/\D/g, "");
if (cfg.telegram) $("#telegram-link").href = "https://t.me/" + cfg.telegram.replace(/^@/, "");
if (cfg.photo) document.querySelector(".photo-frame img").src = cfg.photo;
$("#year").textContent = new Date().getFullYear();

const menu = $(".menu-toggle"), nav = $(".nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));

const lines = [
  "I build tools that turn complex work into clear workflows.",
  "Python • Java • APIs • Web & app automation.",
  "SEO • Ads campaigns • CPA marketing • digital growth.",
  "Automate responsibly. Build securely. Grow sustainably."
];
const target = $("#typed-bio");
let line = 0, char = 0, deleting = false;
function typeLoop() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = lines[0];
    return;
  }
  const current = lines[line];
  target.textContent = current.slice(0, char);
  if (!deleting && char < current.length) {
    char++;
    setTimeout(typeLoop, 48);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1500);
  } else if (char > 0) {
    char--;
    setTimeout(typeLoop, 22);
  } else {
    deleting = false;
    line = (line + 1) % lines.length;
    setTimeout(typeLoop, 320);
  }
}
typeLoop();

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll(".skill-panel,.service-card,.work-card,.section-heading,.about-text,.timeline-item").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
