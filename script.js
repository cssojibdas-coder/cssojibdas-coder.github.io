const cfg=window.PORTFOLIO_CONFIG||{};
const $=s=>document.querySelector(s);
if(cfg.email){$("#email-link").href="mailto:"+cfg.email;$("#email-text").textContent=cfg.email}
if(cfg.linkedin)$("#linkedin-link").href=cfg.linkedin;
if(cfg.whatsapp)$("#whatsapp-link").href="https://wa.me/"+cfg.whatsapp.replace(/\D/g,"");
if(cfg.telegram)$("#telegram-text").textContent=cfg.telegram;
if(cfg.photo)$("#profile-image").src=cfg.photo;
$("#year").textContent=new Date().getFullYear();
const menu=$(".menu-btn"),nav=$("header nav");
menu.addEventListener("click",()=>{nav.classList.toggle("open");menu.setAttribute("aria-expanded",nav.classList.contains("open"))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".expert-card,.work-card,.section-head,.about-copy").forEach(el=>{el.classList.add("reveal");io.observe(el)});