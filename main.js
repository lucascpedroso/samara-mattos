/* =========================================================
   Configuração: edite aqui
   ========================================================= */
const CONFIG = {
  // WhatsApp comercial: apenas dígitos, com 55 + DDD. Ex.: "5519999999999".
  // Enquanto estiver vazio, o botão de WhatsApp fica oculto.
  whatsapp: "5519982688104",
  whatsappMessage: "Olá, Samara! Vi seu portfólio e gostaria de receber uma proposta para a minha marca/loja: ",
};

document.documentElement.classList.add("js");

/* ---------- WhatsApp ---------- */
if (CONFIG.whatsapp) {
  const href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  document.querySelectorAll(".js-whatsapp, .js-whatsapp-link").forEach((a) => {
    a.href = href;
    a.hidden = false;
  });
  const fab = document.querySelector(".fab");
  if (fab) { fab.href = href; fab.target = "_blank"; fab.rel = "noopener"; fab.textContent = "Proposta no WhatsApp"; }
}

/* ---------- Year ---------- */
document.querySelectorAll(".js-year").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Nav: scrolled state + floating CTA ---------- */
const nav = document.querySelector(".nav");
const fab = document.querySelector(".fab");
const hero = document.querySelector(".hero");
const contact = document.querySelector("#contato");
let contactVisible = false;

const onScroll = () => {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 24);
  if (fab) fab.classList.toggle("is-visible", y > hero.offsetHeight * 0.6 && !contactVisible);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (contact && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; onScroll(); }, { threshold: 0.1 }).observe(contact);
}

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
const setMenu = (open) => {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menu.hidden = !open;
};
toggle.addEventListener("click", () => setMenu(menu.hidden));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); } });

/* ---------- Reveal on scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      // stagger siblings slightly
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 6) * 70}ms`;
      el.classList.add("is-in");
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

/* ---------- Count-up stats ---------- */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const counters = document.querySelectorAll("[data-count]");
if (!reduce && "IntersectionObserver" in window) {
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const end = +el.dataset.count;
      const pre = el.dataset.prefix || "";
      const suf = el.dataset.suffix || "";
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = `${pre}${v}${suf}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => cio.observe(el));
}

/* ---------- Voltar ao topo ---------- */
document.querySelectorAll('a[href="#topo"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname);
  })
);

/* ---------- Vídeos: tocam só quando visíveis ---------- */
const videos = document.querySelectorAll(".reel__video");
if (!reduce && "IntersectionObserver" in window) {
  const vio = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else { v.pause(); }
    });
  }, { threshold: 0.35 });
  videos.forEach((v) => vio.observe(v));
}

/* ---------- Galeria: lightbox ---------- */
const lightbox = document.querySelector(".lightbox");
if (lightbox && typeof lightbox.showModal === "function") {
  const lbImg = lightbox.querySelector("img");
  document.querySelectorAll(".gal__item").forEach((btn) =>
    btn.addEventListener("click", () => {
      const src = btn.querySelector("img");
      lbImg.src = btn.dataset.full;
      lbImg.alt = src.alt;
      lightbox.showModal();
    })
  );
  lightbox.querySelector(".lightbox__close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
}
