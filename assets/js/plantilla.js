/* =====================================================================
   Comportamientos de la plantilla ENDE CORANI (independientes de GSAP).
   Datos que publica index.php desde las opciones de Joomla:
     window.SITE_INST  -> logotipos institucionales de la cabecera
     window.ENDE_VIDEO -> ID del video corporativo de YouTube (portada)
   ===================================================================== */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- 1. Cabecera institucional: orden jerárquico de logotipos ---------- */
  const inst = Array.isArray(window.SITE_INST) ? window.SITE_INST.filter(l => l && l.src) : [];
  const marca = $("#hdr .brand");
  if (inst.length && marca) {
    const logos = inst.map(l => {
      const img = `<img src="${esc(l.src)}" alt="${esc(l.alt || "")}" height="44" loading="eager">`;
      return l.href ? `<a href="${esc(l.href)}" target="_blank" rel="noopener" title="${esc(l.alt || "")}">${img}</a>` : `<span>${img}</span>`;
    }).join("");
    marca.insertAdjacentHTML("afterend", `<div class="logos-inst" aria-label="Instituciones">${logos}</div>`);
  }

  /* ---------- 2. Cabecera dinámica: se oculta al bajar y reaparece al subir ---------- */
  const hdr = $("#hdr");
  if (hdr) {
    let ultimo = scrollY, pendiente = false;
    const actualizar = () => {
      const y = scrollY, abierto = $(".mega.open") || $(".drawer.open");
      hdr.classList.toggle("compacta", y > 120);
      // Solo cambia con desplazamiento real: bajar oculta, subir (o estar arriba) muestra
      // (umbral de 24 px al subir: ignora pequeños reajustes de la página mientras carga)
      if (y < 420 || y < ultimo - 24 || abierto) hdr.classList.remove("oculta");
      else if (y > ultimo + 6) hdr.classList.add("oculta");
      if (y > ultimo || ultimo - y > 24) ultimo = y;
      pendiente = false;
    };
    addEventListener("scroll", () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } }, { passive: true });
    hdr.addEventListener("focusin", () => hdr.classList.remove("oculta"));   // accesible con teclado
  }

  /* ---------- 3. Video corporativo: se reproduce dentro del sitio ---------- */
  const id = window.ENDE_VIDEO;
  const tarjeta = $("a.video");
  if (id && tarjeta) {
    const dlg = document.createElement("dialog");
    dlg.className = "video-modal";
    dlg.setAttribute("aria-label", "Video corporativo");
    dlg.innerHTML = `<button type="button" class="video-cerrar" aria-label="Cerrar video">×</button><div class="video-marco"></div>`;
    document.body.append(dlg);
    const marco = $(".video-marco", dlg);
    const cerrar = () => { dlg.close(); };
    dlg.addEventListener("close", () => { marco.innerHTML = ""; });          // detiene el video
    $(".video-cerrar", dlg).addEventListener("click", cerrar);
    dlg.addEventListener("click", e => { if (e.target === dlg) cerrar(); });
    tarjeta.addEventListener("click", e => {
      e.preventDefault();
      // youtube-nocookie: no deja cookies de seguimiento hasta reproducir
      marco.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Video corporativo ENDE CORANI" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      dlg.showModal();
    });
  }

  /* ---------- 4. Compartir: copiar enlace ---------- */
  $$("[data-copiar-enlace]").forEach(b => b.addEventListener("click", () => {
    const estado = b.parentElement.querySelector(".compartir-estado");
    const ok = () => { if (estado) estado.textContent = "Enlace copiado"; };
    const no = () => { if (estado) estado.textContent = "Copia el enlace desde la barra del navegador"; };
    navigator.clipboard ? navigator.clipboard.writeText(location.href).then(ok, no) : no();
  }));
})();
