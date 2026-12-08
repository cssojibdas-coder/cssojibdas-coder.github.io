const cfg = window.PORTFOLIO_CONFIG || {};
const $ = (s) => document.querySelector(s);
if (cfg.email) { const a=$("#email-link"), t=$("#email-text"); if(a) a.href="mailto:"+cfg.email; if(t) t.textContent=cfg.email; }
if (cfg.linkedin && $("#linkedin-link")) $("#linkedin-link").href=cfg.linkedin;
if (cfg.whatsapp && $("#whatsapp-link")) $("#whatsapp-link").href="https://wa.me/"+cfg.whatsapp.replace(/\D/g,"");
if (cfg.telegram && $("#telegram-link")) $("#telegram-link").href="https://t.me/"+cfg.telegram.replace(/^@/,"");
if (cfg.photo && $(".photo-frame img")) $(".photo-frame img").src=cfg.photo;
const year=$("#year"); if(year) year.textContent=new Date().getFullYear();
const menu=$(".menu-toggle"), nav=$(".nav");
if(menu && nav){ menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));}); nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");})); }


// Lightweight live terminal text: one short phrase at a time.
const typedBio = document.getElementById("typed-bio");
if (typedBio) {
  const phrases = [
    "Building smart digital systems...",
    "Developing Telegram bots & tools...",
    "Connecting APIs and automating workflows...",
    "Building voice panel & SIP trunk solutions...",
    "Turning ideas into working products..."
  ];
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedBio.textContent = phrases[0];
  } else {
    let phraseIndex = 0, charIndex = 0, deleting = false;
    const typeNext = () => {
      const phrase = phrases[phraseIndex];
      typedBio.textContent = phrase.slice(0, charIndex);
      if (!deleting && charIndex < phrase.length) { charIndex++; setTimeout(typeNext, 42); }
      else if (!deleting) { deleting = true; setTimeout(typeNext, 1450); }
      else if (charIndex > 0) { charIndex--; setTimeout(typeNext, 19); }
      else { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typeNext, 300); }
    };
    typeNext();
  }
}
