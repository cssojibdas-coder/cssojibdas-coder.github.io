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
