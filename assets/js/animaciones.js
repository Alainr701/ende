/* =====================================================================
   Animaciones ENDE CORANI — GSAP + ScrollTrigger + SplitText
   Se carga después de site.js (el contenido dinámico ya está dibujado).
   Configuración desde Joomla: Sistema > Estilos de plantillas > ENDE CORANI
   (la plantilla la publica en window.ENDE_ANIM).
   ===================================================================== */
(() => {
  const cfg = Object.assign({ animaciones: true }, window.ENDE_ANIM);
  const html = document.documentElement;
  const intro = document.getElementById("intro");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const g = window.gsap;

  const quitarIntro = () => {
    if (intro) intro.remove();
    html.classList.remove("intro-activa");
  };

  // Sin GSAP, con "reducir movimiento" o desactivado en Joomla: sitio estático.
  if (!g || reduce || !cfg.animaciones) {
    quitarIntro();
    return;
  }

  g.registerPlugin(ScrollTrigger, SplitText);
  html.classList.add("anim-gsap");
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const EASE = "power4.out";

  /* ---------- 1. Intro con el logotipo ---------- */
  function animarIntro(alTerminar) {
    const lema = intro.querySelector(".intro__lema");
    const letrasLema = lema ? SplitText.create(lema, { type: "chars" }).chars : [];
    let terminado = false;

    const tl = g.timeline({ defaults: { ease: "power3.out" } });
    tl.set(intro, { animation: "none" })
      // el ave entra "volando" desde la izquierda
      .from(".intro__ave", { xPercent: -55, yPercent: 30, rotate: -14, scale: 0.55, opacity: 0, duration: 1.15 })
      // las letras se descubren de izquierda a derecha siguiendo el vuelo
      .fromTo(".intro__letras", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power2.inOut" }, "-=0.5")
      .from(".intro__linea", { scaleX: 0, duration: 0.8, ease: "power2.inOut" }, "<0.1")
      .from(letrasLema, { opacity: 0, y: 10, stagger: 0.018, duration: 0.4 }, "-=0.45")
      .to({}, { duration: 0.5 })
      .addLabel("salida")
      .to(".intro__contenido", { y: -40, opacity: 0, duration: 0.45, ease: "power2.in" }, "salida")
      .to(".intro__saltar", { opacity: 0, duration: 0.25 }, "salida")
      .to(".intro__panel", { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "salida+=0.25")
      .to(".intro__cortina", { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "salida+=0.4")
      .add(() => { html.classList.remove("intro-activa"); alTerminar(); }, "salida+=0.75")
      .add(() => { terminado = true; quitarIntro(); ScrollTrigger.refresh(); });

    // Saltar: botón, tecla Escape o clic en cualquier parte
    const saltar = () => { if (!terminado && tl.currentLabel() !== "salida") tl.seek("salida"); };
    intro.querySelector(".intro__saltar")?.addEventListener("click", saltar);
    intro.addEventListener("click", saltar);
    addEventListener("keydown", e => { if (e.key === "Escape") saltar(); });
  }

  /* ---------- 2. Entrada de la cabecera de la página ---------- */
  function entradaPagina() {
    const tl = g.timeline({ defaults: { ease: EASE } });
    const h1 = document.querySelector(".hero h1, .page-head h1, .article h1, .e404 h1");
    if (h1) {
      const s = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "split-linea" });
      tl.from(s.lines, { yPercent: 110, duration: 1.1, stagger: 0.1 });
    }
    const resto = $$(".hero .lead, .hero .searchbox, .page-head .crumbs, .page-head .lead, .page-head p, .page-head .tag, .article .meta, .article .lead");
    if (resto.length) tl.from(resto, { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, h1 ? "-=0.8" : 0);
    const cascada = document.querySelector(".hero .cascade");
    if (cascada) tl.from(cascada, { y: 60, opacity: 0, duration: 1.2 }, "-=0.7");
    return tl;
  }

  /* ---------- 3. Animaciones al hacer scroll ---------- */
  const alVer = (el, inicio = "top 86%") => ({ trigger: el, start: inicio, once: true });

  // Títulos h2: aparecen línea por línea desde una máscara
  $$("main h2").forEach(h2 => {
    if (h2.closest(".hero, .page-head, .video")) return;
    SplitText.create(h2, {
      type: "lines", mask: "lines", linesClass: "split-linea", autoSplit: true,
      onSplit: self => g.from(self.lines, { yPercent: 110, duration: 1, stagger: 0.08, ease: EASE, scrollTrigger: alVer(h2) })
    });
  });

  // Grupos de tarjetas: entran en cascada (una tras otra)
  const grupos = ".plants, .services, .news, .grid-cards, .gallery, .docs, .facts, .spec, .cards, .steps, .results";
  $$(grupos).forEach(grupo => {
    const hijos = [...grupo.children].filter(h => !h.hidden);
    if (!hijos.length || hijos.length > 40) return;
    g.from(hijos, { y: 40, opacity: 0, duration: 0.9, stagger: 0.07, ease: EASE, scrollTrigger: alVer(grupo) });
  });

  // Bloques sueltos (textos, tablas, formularios, destacados)
  const bloques = $$(".reveal, .band .wrap > p, .band .prose > *:not(h2), .feature, .contact, .table-wrap, .tabs, form[data-validate], .band details, .video, .subnav")
    .filter(el => !el.closest(".hero, .page-head") && !el.matches(grupos) && !el.closest(grupos));
  [...new Set(bloques)].forEach(el => {
    if (el.querySelector(grupos)) { g.from(el, { opacity: 0, duration: 0.8, scrollTrigger: alVer(el) }); return; }
    g.from(el, { y: 36, opacity: 0, duration: 1, ease: EASE, scrollTrigger: alVer(el) });
  });

  // Contadores: potencia de las centrales (MW) y cualquier [data-contador]
  $$(".plant .mw, [data-contador]").forEach(el => {
    const nodo = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.textContent));
    if (!nodo) return;
    const final = parseFloat(nodo.textContent.replace(",", "."));
    if (!isFinite(final)) return;
    const obj = { v: 0 };
    nodo.textContent = "0";
    g.to(obj, { v: final, duration: 1.6, ease: "power2.out", scrollTrigger: alVer(el, "top 92%"),
      onUpdate: () => { nodo.textContent = Math.round(obj.v); } });
  });

  // Parallax suave en ilustraciones y fotografías
  $$(".feature .pic svg, .video .bg svg, .article .pic svg, .page-head .ridge").forEach(el => {
    g.fromTo(el, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });
  const cascadaSvg = document.querySelector(".hero .cascade svg");
  if (cascadaSvg) g.to(cascadaSvg, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Botones principales "magnéticos" (solo con mouse)
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$(".btn-primary").forEach(b => {
      const x = g.quickTo(b, "x", { duration: 0.4, ease: "power3" }), y = g.quickTo(b, "y", { duration: 0.4, ease: "power3" });
      b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.2); y((e.clientY - r.top - r.height / 2) * 0.3); });
      b.addEventListener("mouseleave", () => { x(0); y(0); });
    });
  }

  /* ---------- Orden: intro (si corresponde) y luego la entrada ---------- */
  const conIntro = intro && html.classList.contains("intro-activa");
  if (conIntro) {
    const entrada = entradaPagina().pause();
    animarIntro(() => entrada.play());
  } else {
    quitarIntro();
    entradaPagina();
  }
})();
