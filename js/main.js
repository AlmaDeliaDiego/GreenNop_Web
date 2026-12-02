/* ==========================================================
   GreenNop · main.js
   Módulos (cada uno es una función pequeña e independiente):
   1. setupProgress   -> barra de progreso de lectura
   2. setupMenu       -> menú móvil
   3. setupActiveLink -> resalta la sección actual en el menú
   4. setupReveal     -> animaciones al entrar en pantalla
   5. animateCounter  -> números que "suben" hasta su valor
   ========================================================== */
"use strict";

/* ---------- 1. PROGRESO ---------- */
function setupProgress() {
  const bar = document.getElementById("progress");
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* ---------- 2. MENÚ MÓVIL ---------- */
function setupMenu() {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  // al elegir una opción, se cierra el menú
  menu.addEventListener("click", e => {
    if (e.target.matches("a")) menu.classList.remove("open");
  });
}

/* ---------- 3. ENLACE ACTIVO ---------- */
function setupActiveLink() {
  const links = document.querySelectorAll(".nav a.link");
  const sections = [...links].map(a => document.querySelector(a.hash));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.hash === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" }); // zona central de la pantalla
  sections.forEach(s => s && observer.observe(s));
}

/* ---------- 4. REVEAL ---------- */
function setupReveal() {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
      obs.unobserve(entry.target); // solo se anima una vez
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

/* ---------- 5. CONTADORES ---------- */
function animateCounter(el) {
  const target = Number(el.dataset.count);
  const duration = 1400;
  const start = performance.now();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function frame(now) {
    const t = reduced ? 1 : Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // suaviza el final
    el.textContent = Math.round(target * eased).toLocaleString("es-MX");
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- ARRANQUE ---------- */
document.addEventListener("DOMContentLoaded", () => {
  setupProgress();
  setupMenu();
  setupActiveLink();
  setupReveal();
});
