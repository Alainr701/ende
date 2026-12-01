{
/* Joomla: rutas que define la plantilla (index.php). Fuera de Joomla se usan las originales. */
const A = window.TPL_ASSETS || "assets/", HOME = window.SITE_HOME || "index.html";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ico = (n, cls = "icon") => `<svg class="${cls}" aria-hidden="true"><use href="${A}img/icons.svg#${n}"/></svg>`;
const fecha = f => new Date(f + "T12:00").toLocaleDateString("es-BO", { day: "numeric", month: "long", year: "numeric" });
const S = window.SITE, page = document.body.dataset.page || "";
document.documentElement.classList.add("js");

/* ---------- Ilustraciones (reemplazar por fotografías reales) ---------- */
let uid = 0;
const P = { sky1: "#dcecf3", sky2: "#f6fafb", far: "#b9d3df", mid: "#6f9fb6", near: "#2f6f8a", green: "#3f8a62", green2: "#2a6b4b", water: "#1c7fae", concrete: "#e9eef0", ink: "#0b4a6f" };
function scene(kind = "river") {
  const g = "g" + (++uid);
  const base = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky1}"/><stop offset="1" stop-color="${P.sky2}"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#${g})"/>
  <circle cx="640" cy="110" r="46" fill="#fff" opacity=".8"/>
  <path d="M0 250 L120 150 L210 220 L330 110 L450 210 L560 140 L680 230 L800 170 V500 H0Z" fill="${P.far}"/>
  <path d="M0 320 L140 230 L260 300 L380 220 L520 310 L640 250 L800 320 V500 H0Z" fill="${P.mid}"/>`;
  const trees = (x, y, n, s = 1) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 26 * s} ${y} l${11 * s} ${-30 * s} l${11 * s} ${30 * s}Z" fill="${i % 2 ? P.green : P.green2}"/>`).join("");
  const parts = {
    dam: `<path d="M0 360 L210 300 L300 330 V500 H0Z" fill="${P.near}"/><path d="M800 350 L560 300 L500 330 V500 H800Z" fill="${P.near}"/>
      <path d="M300 300 H500 V330 H300Z" fill="${P.water}" opacity=".85"/>
      <path d="M290 318 Q400 300 510 318 L520 430 H280Z" fill="${P.concrete}"/><path d="M290 318 Q400 300 510 318 L512 334 Q400 316 288 334Z" fill="#fff"/>
      <path d="M380 330 h40 v100 h-40z" fill="#cfd9dd"/><path d="M386 330 v100 M396 330 v100 M406 330 v100" stroke="${P.water}" stroke-width="3" opacity=".7"/>
      <path d="M0 430 H800 V500 H0Z" fill="${P.water}"/><path d="M0 445 Q200 435 400 448 T800 440" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>${trees(30, 380, 6)}${trees(600, 375, 7)}`,
    powerhouse: `<path d="M0 290 L300 210 L330 240 L360 500 H0Z" fill="${P.near}"/>
      <path d="M210 232 C260 300 300 330 380 372" stroke="#8aa4b1" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M0 410 H800 V500 H0Z" fill="${P.green2}"/><path d="M300 470 Q520 440 800 460 V500 H260Z" fill="${P.water}"/>
      <rect x="360" y="330" width="240" height="100" rx="4" fill="${P.concrete}"/><path d="M350 334 L480 300 L610 334Z" fill="${P.ink}"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${384 + i * 54}" y="356" width="30" height="40" rx="3" fill="#bcd0d9"/>`).join("")}${trees(620, 410, 7)}${trees(20, 410, 5)}`,
    wind: `<path d="M0 380 C180 330 320 340 460 300 S700 290 800 310 V500 H0Z" fill="${P.green}"/><path d="M0 430 C220 400 520 420 800 400 V500 H0Z" fill="${P.green2}"/>
      ${[[180, 340, 1], [360, 305, 1.15], [540, 292, 1], [690, 300, .85]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0 L-1.5 -150 H1.5 L3 0Z" fill="#fff"/><circle cy="-150" r="5" fill="#fff"/><g fill="#fff"><path d="M0 -150 L4 -152 L2 -232 Z"/><path d="M0 -150 L-4 -148 L-70 -110 Z"/><path d="M0 -150 L1 -146 L70 -110 Z"/></g></g>`).join("")}`,
    works: `<path d="M0 300 L260 230 L520 280 L800 240 V500 H0Z" fill="${P.near}"/><path d="M0 420 H800 V500 H0Z" fill="#8a7a62"/>
      <path d="M220 420 L260 330 H560 L600 420Z" fill="#b8a98f"/><path d="M270 330 H550 V380 H270Z" fill="${P.water}" opacity=".9"/>
      <path d="M640 420 V170 M640 180 H470 M500 180 V250" stroke="#e8a33a" stroke-width="8" fill="none"/><rect x="490" y="250" width="20" height="18" fill="#e8a33a"/>
      <rect x="80" y="390" width="70" height="30" rx="4" fill="#e8a33a"/><circle cx="96" cy="424" r="9" fill="#333"/><circle cx="136" cy="424" r="9" fill="#333"/>`,
    people: `<path d="M0 400 H800 V500 H0Z" fill="${P.green2}"/><rect x="460" y="250" width="260" height="150" rx="6" fill="${P.concrete}"/><path d="M450 256 L590 200 L730 256Z" fill="${P.ink}"/>
      ${[0, 1, 2, 3, 4].map(i => { const x = 120 + i * 62, c = ["#0b4a6f", "#1c7fae", "#2a7553", "#c9461f", "#0b4a6f"][i]; return `<circle cx="${x}" cy="${318 - (i % 2) * 8}" r="20" fill="#e8c8a8"/><path d="M${x - 30} 410 Q${x - 30} ${345 - (i % 2) * 8} ${x} ${345 - (i % 2) * 8} Q${x + 30} ${345 - (i % 2) * 8} ${x + 30} 410Z" fill="${c}"/>`; }).join("")}`,
    river: `<path d="M0 380 C200 340 420 360 800 330 V500 H0Z" fill="${P.green}"/><path d="M330 500 C380 440 460 420 520 380 L560 380 C520 430 470 460 470 500Z" fill="${P.water}"/>${trees(40, 400, 8)}${trees(580, 390, 8)}`
  };
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración">${base}${parts[kind] || parts.river}</svg>`;
}
window.scene = scene;

/* Corte de terreno del sistema en cascada (Corani → Santa Isabel → San José 1 → San José 2) */
function cascade() {
  const pts = [[372, 196], [700, 262], [968, 312], [1196, 348]];
  const cas = CENTRALES.filter(c => c.cascada).sort((a, b) => a.cascada - b.cascada);
  const trees = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 22} ${y + (i % 3) * 3} l9 -24 l9 24Z" fill="${i % 2 ? P.green : P.green2}"/>`).join("");
  return `<svg viewBox="0 0 1440 440" role="img" aria-labelledby="cas-t"><title id="cas-t">Esquema del sistema en cascada: el agua del embalse Corani pasa por las centrales Corani, Santa Isabel, San José 1 y San José 2</title>
  <defs><linearGradient id="cas-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef5f7"/><stop offset="1" stop-color="#fff"/></linearGradient>
  <linearGradient id="cas-ground" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f7f95"/><stop offset=".55" stop-color="#3b7c66"/><stop offset="1" stop-color="#2a6b4b"/></linearGradient></defs>
  <path d="M0 150 L90 70 L170 120 L260 40 L360 110 L470 60 L560 140 L700 110 L820 170 L960 150 L1100 210 L1260 200 L1440 240 V440 H0Z" fill="#d3e3ea"/>
  <path d="M0 190 L120 120 L230 165 L330 140 L460 200 L600 190 L760 240 L900 250 L1060 290 L1240 300 L1440 320 V440 H0Z" fill="#a8c6d4"/>
  <path d="M0 176 Q130 160 250 168 L330 182 Q360 190 400 210 L520 236 Q620 252 720 272 L840 290 Q920 306 1000 322 L1120 340 Q1180 352 1240 360 L1440 382 V440 H0Z" fill="url(#cas-ground)"/>
  <path d="M40 170 Q140 150 250 162 L246 176 Q140 166 44 182Z" fill="#1c7fae"/>
  <text x="70" y="146" font-family="Public Sans,sans-serif" font-size="15" font-weight="600" fill="#06304a" class="lbl">Embalse Corani</text>
  <path id="cas-river" d="M248 170 C300 176 340 186 372 196 S600 248 700 262 S900 300 968 312 S1130 340 1196 348 S1360 372 1440 380" fill="none" stroke="#1c7fae" stroke-width="7" stroke-linecap="round"/>
  <path d="M248 170 C300 176 340 186 372 196 S600 248 700 262 S900 300 968 312 S1130 340 1196 348 S1360 372 1440 380" fill="none" stroke="#bfe3f2" stroke-width="3" stroke-linecap="round" class="flow"/>
  ${trees(820, 300, 6)}${trees(1040, 334, 7)}${trees(1270, 368, 8)}${trees(560, 252, 3)}
  ${pts.map(([x, y], i) => { const c = cas[i], lx = Math.min(x - 70, 1290); return `<g class="node"><circle class="halo" cx="${x}" cy="${y}" r="13" fill="#1c7fae"/><circle cx="${x}" cy="${y}" r="13" fill="#0b4a6f" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Public Sans,sans-serif" font-size="13" font-weight="700" fill="#fff">${i + 1}</text>
    <g class="lbl"><path d="M${x} ${y - 16} V${y - 44}" stroke="#0b4a6f" stroke-width="1.5"/><rect x="${lx}" y="${y - 96}" width="140" height="52" rx="10" fill="#fff" stroke="#d5dfdc"/>
    <text x="${lx + 14}" y="${y - 74}" font-family="Archivo,sans-serif" font-size="16" font-weight="700" fill="#0e1d29">${esc(c.n)}</text>
    <text x="${lx + 14}" y="${y - 54}" font-family="Public Sans,sans-serif" font-size="13" fill="#465665">${c.mw} MW</text></g></g>`; }).join("")}
  </svg>`;
}

function mapSvg() {
  const pins = [["Misicuni", 250, 170], ["Corani · Santa Isabel · San José", 600, 130], ["Qollpana", 690, 330]];
  return `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="map-t"><title id="map-t">Esquema de ubicación de las centrales en el departamento de Cochabamba</title>
  <rect width="900" height="520" fill="#eaf1ef"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M-20 ${60 + i * 55} Q220 ${30 + i * 55} 450 ${70 + i * 52} T920 ${50 + i * 56}" fill="none" stroke="#d6e3df" stroke-width="1.2"/>`).join("")}
  <path d="M110 120 C220 60 420 50 560 70 C700 90 800 160 820 260 C840 360 760 450 610 470 C460 490 300 460 200 400 C100 340 40 220 110 120Z" fill="#fff" stroke="#b9cbc6" stroke-width="1.5" stroke-dasharray="5 5"/>
  <path d="M250 170 C330 230 380 250 420 270 M420 270 C500 220 560 160 600 130 M420 270 C520 300 620 320 690 330" stroke="#c9d6d3" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="420" cy="270" r="9" fill="#0e1d29"/><text x="436" y="296" font-family="Public Sans,sans-serif" font-size="16" font-weight="700" fill="#0e1d29">Cochabamba</text><text x="436" y="314" font-family="Public Sans,sans-serif" font-size="13" fill="#465665">Oficina central</text>
  ${pins.map(([n, x, y]) => `<g><path d="M${x} ${y} c-14 -18 -20 -28 -20 -38 a20 20 0 0 1 40 0 c0 10 -6 20 -20 38Z" fill="#0b4a6f"/><circle cx="${x}" cy="${y - 38}" r="7" fill="#fff"/>
  <rect x="${x + 26}" y="${y - 54}" width="${n.length * 8.4 + 24}" height="32" rx="8" fill="#fff" stroke="#d5dfdc"/><text x="${x + 38}" y="${y - 33}" font-family="Public Sans,sans-serif" font-size="14" font-weight="600" fill="#0e1d29">${n}</text></g>`).join("")}
  <text x="24" y="500" font-family="Public Sans,sans-serif" font-size="12" fill="#66737f">Esquema de ubicación, no a escala</text></svg>`;
}
const ridge = `<svg class="ridge" viewBox="0 0 720 260" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><path d="M0 260 L120 150 L200 200 L320 90 L430 170 L540 110 L720 190 V260Z" fill="#e2ebe8"/><path d="M80 260 L230 170 L340 220 L470 140 L600 210 L720 170 V260Z" fill="#d4e2dd"/><path d="M200 260 C330 230 460 240 720 215" stroke="#1c7fae" stroke-width="3" fill="none" opacity=".5"/></svg>`;

/* ---------- Cabecera y pie compartidos (en Joomla: plantilla; en WordPress: header.php / footer.php) ---------- */
const social = (cls = "") => `<div class="social ${cls}">${S.redes.map(([k, n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}"><svg aria-hidden="true"><use href="${A}img/icons.svg#b-${k}"/></svg></a>`).join("")}</div>`;
/* Logotipo oficial (imagen). En Joomla se cambia desde el estilo de la plantilla (SITE_LOGO / SITE_LOGO_BLANCO). */
const LOGO = window.SITE_LOGO || A + "img/marca/logo-color.png", LOGO_BLANCO = window.SITE_LOGO_BLANCO || A + "img/marca/logo-blanco.png";
const brand = (blanco = false) => `<a class="brand" href="${HOME}" aria-label="ENDE CORANI S.A., inicio"><img class="brand-logo" src="${blanco ? LOGO_BLANCO : LOGO}" alt="ENDE CORANI" width="720" height="332"></a>`;
const current = h => (document.body.dataset.nav || page) === h.split(".")[0];

$("#site-header").outerHTML = `<a class="skip" href="#main">Saltar al contenido</a>
<div class="topbar"><div class="wrap"><div class="grp"><a href="tel:+59144235353">${ico("i-phone")}${S.telefono}</a><a href="mailto:${S.correo}">${ico("i-mail")}${S.correo}</a></div>
<div class="grp">${NAV.filter(n => n.top).map(n => `<a href="${n.href}">${n.t}</a>`).join("")}<a href="transparencia.html#formulario">Denuncias</a>${social()}</div></div></div>
<header class="site-header" id="hdr"><div class="wrap hdr">${brand()}
<nav class="nav" aria-label="Principal"><ul>${NAV.map((n, i) => n.top ? "" : n.c
  ? `<li><button aria-expanded="false" aria-controls="mega-${i}" ${current(n.href) ? 'aria-current="page"' : ""}>${n.t}${ico("i-chevron-down")}</button></li>`
  : `<li><a href="${n.href}" ${current(n.href) ? 'aria-current="page"' : ""}>${n.t}</a></li>`).join("")}</ul></nav>
<div class="hdr-actions"><a class="icon-btn" href="buscar.html" aria-label="Buscar en el sitio">${ico("i-search")}</a><a class="btn btn-primary" href="contrataciones.html#convocatorias">Convocatorias</a>
<button class="icon-btn menu-btn" aria-label="Abrir menú" aria-controls="drawer" aria-expanded="false">${ico("i-menu")}</button></div></div>
${NAV.filter(n => n.c).map(n => `<div class="mega" id="mega-${NAV.indexOf(n)}"><div class="wrap"><div class="intro"><h3>${n.t}</h3><p>${n.d}</p><a class="link-arrow" href="${n.href}">Ir a ${n.t}${ico("i-arrow-right")}</a></div>
<div class="cols">${n.c.map(([t, h, d]) => `<a href="${h}"><b>${t}</b><span>${d}</span></a>`).join("")}</div></div></div>`).join("")}
</header>
<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menú"><div class="drawer-top">${brand()}<button class="icon-btn" data-close aria-label="Cerrar menú">${ico("i-x")}</button></div>
<form action="buscar.html" class="sfield" style="margin-bottom:12px" data-search><input name="q" type="search" placeholder="Buscar en el sitio" aria-label="Buscar"><button class="btn btn-primary" aria-label="Buscar">${ico("i-search")}</button></form>
${NAV.map(n => n.c ? `<details><summary>${n.t}${ico("i-chevron-down")}</summary><div><a href="${n.href}">Ver todo</a>${n.c.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</div></details>` : `<a class="solo" href="${n.href}">${n.t}${ico("i-arrow-right")}</a>`).join("")}
<p style="margin-top:24px"><a class="btn btn-primary" href="contrataciones.html#convocatorias">Convocatorias públicas</a></p>${social()}</div>`;

$("#site-footer").outerHTML = `<footer class="footer"><div class="wrap"><div class="f-grid">
<div>${brand(true)}<p style="margin:20px 0;max-width:34ch">Empresa de generación de energía hidroeléctrica y eólica, filial de ENDE Corporación.</p>${social()}</div>
${NAV.slice(0, 4).map(n => `<div><h4>${n.t}</h4><ul>${n.c.slice(0, 5).map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>`).join("")}
</div><div class="f-bottom"><span>© ${new Date().getFullYear()} ${S.nombre} · ${S.ciudad}</span><span><a href="transparencia.html">Transparencia</a> · <a href="tranca-cero.html">Tranca Cero</a> · <a href="contacto.html">Contacto</a></span></div></div></footer>
<button class="totop" aria-label="Volver arriba">${ico("i-arrow-up")}</button>`;

/* Mega-menú: abre al pasar el mouse o con clic/teclado */
const hdr = $("#hdr");
const closeMega = () => { $$(".mega.open").forEach(m => m.classList.remove("open")); $$(".nav button").forEach(b => b.setAttribute("aria-expanded", "false")); };
$$(".nav button").forEach(b => {
  const m = $("#" + b.getAttribute("aria-controls"));
  const open = () => { closeMega(); m.classList.add("open"); b.setAttribute("aria-expanded", "true"); };
  b.addEventListener("click", () => b.getAttribute("aria-expanded") === "true" ? closeMega() : open());
  b.parentElement.addEventListener("mouseenter", () => matchMedia("(hover:hover)").matches && open());
});
hdr.addEventListener("mouseleave", closeMega);
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMega(); toggleDrawer(false); } });
const drawer = $("#drawer"), mb = $(".menu-btn");
const toggleDrawer = on => { drawer.classList.toggle("open", on); mb.setAttribute("aria-expanded", on); document.body.style.overflow = on ? "hidden" : ""; if (on) $("[data-close]", drawer).focus(); };
mb.addEventListener("click", () => toggleDrawer(true));
$("[data-close]", drawer).addEventListener("click", () => { toggleDrawer(false); mb.focus(); });
$$("a", drawer).forEach(a => a.addEventListener("click", () => toggleDrawer(false)));

const totop = $(".totop");
const onScroll = () => { hdr.classList.toggle("scrolled", scrollY > 40); totop.classList.toggle("show", scrollY > 800); };
addEventListener("scroll", onScroll, { passive: true }); onScroll();
totop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* Buscador: guarda la consulta y abre resultados */
const store = { get: k => { try { return sessionStorage.getItem(k) || ""; } catch { return ""; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
$$("form[data-search]").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); store.set("q", f.q.value.trim()); location.href = "buscar.html"; }));

/* ---------- Componentes renderizados desde los datos ---------- */
const tipoTag = t => t === "eolica" ? `<span class="tag eolica">${ico("i-wind")}Eólica</span>` : `<span class="tag hidro">${ico("i-droplets")}Hidroeléctrica</span>`;
const plantRow = c => `<a class="plant" href="central.html#${c.id}" data-tipo="${c.tipo}"><h3>${c.n}</h3><span class="tg">${tipoTag(c.tipo)}</span><span class="loc small muted">${c.ubic}</span><span class="mw">${c.mw}<small>MW</small></span><span class="go">${ico("i-arrow-right")}</span></a>`;
const story = (n, cls = "") => `<a class="story ${cls}" href="noticia.html#${n.id}"><div class="pic">${scene(n.esc)}</div><div><div class="meta"><span class="cat">${n.cat}</span><time datetime="${n.f}">${fecha(n.f)}</time></div><h3>${n.t}</h3>${cls === "big" ? `<p class="muted">${n.r}</p>` : ""}</div></a>`;
const doc = ([, t, y, ft, sz]) => `<li class="doc"><span class="ft ${ft}">${ft.toUpperCase()}</span><div><b>${t}</b><span>Gestión ${y} · ${sz}</span></div><a class="btn btn-ghost" href="#" data-demo>${ico("i-download")}<span>Descargar</span></a></li>`;
const R = {
  cascade: el => el.innerHTML = cascade(),
  map: el => el.innerHTML = mapSvg(),
  ridge: el => el.insertAdjacentHTML("afterbegin", ridge),
  scene: el => el.innerHTML = scene(el.dataset.kind),
  plants: el => el.innerHTML = CENTRALES.filter(c => !el.dataset.only || c.tipo === el.dataset.only).map(plantRow).join(""),
  "news-home": el => el.innerHTML = `${story(NOTICIAS[0], "big")}<div class="side-list">${NOTICIAS.slice(1, 4).map(n => story(n)).join("")}</div>`,
  "news-grid": el => el.innerHTML = NOTICIAS.slice(+el.dataset.skip || 0, +el.dataset.max || 99).map(n => story(n)).join(""),
  docs: el => el.innerHTML = DOCS.filter(d => !el.dataset.cat || el.dataset.cat.split(" ").includes(d[0])).map(doc).join(""),
  filiales: el => { const li = FILIALES.map(f => `<li><a href="https://www.ende.bo" target="_blank" rel="noopener">${f}</a></li>`).join(""); el.innerHTML = `<ul>${li}${li.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ')}</ul>`; },
  chart: el => { const max = Math.max(...CENTRALES.map(c => c.mw)); el.innerHTML = CENTRALES.map(c => `<div class="row"><span>${c.n}</span><div class="track"><i class="${c.tipo === "eolica" ? "eol" : ""}" style="width:${c.mw / max * 100}%"></i></div><b>${c.mw} MW</b></div>`).join(""); },
  rendicion: el => el.innerHTML = RENDICION.map((r, i) => `<details ${i ? "" : "open"}><summary>Rendición Pública de Cuentas ${r}${ico("i-chevron-down")}</summary><div class="inner"><ul class="docs">${doc(["", `Informe de Rendición Pública de Cuentas ${r}`, r.split(" ")[1], "pdf", "2,1 MB"])}${doc(["", `Presentación de la audiencia ${r}`, r.split(" ")[1], "pdf", "4,8 MB"])}</ul></div></details>`).join(""),
  social: el => el.innerHTML = social()
};
$$("[data-r]").forEach(el => R[el.dataset.r](el));
$$("[data-fill]").forEach(el => el.textContent = S[el.dataset.fill]);

/* Filtro de centrales por tipo */
$$("[data-filter-plants]").forEach(bar => bar.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("button", bar).forEach(x => x.setAttribute("aria-pressed", x === b));
  $$(".plant", $(bar.dataset.filterPlants)).forEach(p => p.hidden = b.dataset.v !== "all" && p.dataset.tipo !== b.dataset.v);
}));

/* Pestañas accesibles con flechas; abre la pestaña que coincide con el #ancla */
$$("[role=tablist]").forEach(list => {
  const tabs = $$("[role=tab]", list);
  const show = t => tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
  tabs.forEach((t, i) => { t.addEventListener("click", () => show(t)); t.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; show(n); n.focus(); } }); });
  const fromHash = () => { const t = tabs.find(x => x.dataset.hash === location.hash.slice(1)); if (t) { show(t); list.scrollIntoView({ block: "start" }); } };
  show(tabs[0]); fromHash(); addEventListener("hashchange", fromHash);
});

/* Submenú lateral: resalta la sección visible */
const sub = $(".subnav");
if (sub) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("a", sub).forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
  $$("a", sub).forEach(a => { const t = $(a.hash); if (t) io.observe(t); }); }

/* Repositorio de documentos y tabla de convocatorias con filtros */
$$("[data-doclib]").forEach(box => {
  const list = $(".docs", box), [q, cat, yr] = ["[name=q]", "[name=cat]", "[name=yr]"].map(s => $(s, box)), empty = $(".empty", box);
  const draw = () => { const r = DOCS.filter(d => (!cat.value || d[0] === cat.value) && (!yr.value || d[2] === yr.value) && d[1].toLowerCase().includes(q.value.toLowerCase())); list.innerHTML = r.map(doc).join(""); empty.hidden = r.length > 0; };
  box.addEventListener("input", draw); draw();
});
$$("[data-calls]").forEach(box => {
  const tb = $("tbody", box), [q, st] = [$("[name=q]", box), $("[name=st]", box)], empty = $(".empty", box);
  const draw = () => { const r = CONVOCATORIAS.filter(c => (!st.value || c[5] === st.value) && (c[0] + c[1]).toLowerCase().includes(q.value.toLowerCase()));
    const corta = f => new Date(f + "T12:00").toLocaleDateString("es-BO", { day: "numeric", month: "short", year: "numeric" });
    tb.innerHTML = r.map(([cod, obj, mod, pub, cie, est]) => `<tr><td class="code">${cod}</td><td class="obj"><a href="#" data-demo>${obj}</a></td><td>${mod}</td><td class="num">${corta(pub)}</td><td class="num">${corta(cie)}</td><td><span class="state ${est}">${est[0].toUpperCase() + est.slice(1)}</span></td></tr>`).join("");
    empty.hidden = r.length > 0; };
  box.addEventListener("input", draw); draw();
});
new MutationObserver(() => $$(".stack td:not([data-l])").forEach(c => c.dataset.l = c.closest("table").rows[0].cells[c.cellIndex]?.textContent || "")).observe(document.body, { childList: true, subtree: true });
$$(".stack td").forEach(c => c.dataset.l = c.closest("table").rows[0].cells[c.cellIndex]?.textContent || "");

/* Enlaces de demostración: en el CMS apuntarán al archivo real */
document.addEventListener("click", e => { const a = e.target.closest("[data-demo]"); if (a) { e.preventDefault(); a.textContent = "Disponible al publicar el documento"; } });

/* ---------- Formularios: validación en el navegador (el envío real lo hace el CMS) ---------- */
$$("form[data-validate]").forEach(f => {
  const steps = $$(".step", f), marks = $$(".steps li", f.parentElement);
  let cur = 0;
  const check = scope => { let ok = true; $$("[required]", scope).forEach(i => { const bad = i.type === "checkbox" ? !i.checked : !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value)) || (i.pattern && !new RegExp("^" + i.pattern + "$").test(i.value));
    i.closest(".field")?.classList.toggle("err", bad); i.setAttribute("aria-invalid", bad); if (bad && ok) { i.focus(); ok = false; } }); return ok; };
  const go = (n, init) => { cur = n; steps.forEach((s, i) => s.hidden = i !== n); marks.forEach((m, i) => { m.className = i < n ? "done" : i === n ? "on" : ""; }); if (!init) f.scrollIntoView({ block: "start", behavior: "smooth" }); };
  if (steps.length) go(0, true);
  f.addEventListener("click", e => { if (e.target.closest("[data-next]") && check(steps[cur])) go(cur + 1); if (e.target.closest("[data-prev]")) go(cur - 1); });
  f.addEventListener("input", e => { const fl = e.target.closest(".field.err"); if (fl) { fl.classList.remove("err"); e.target.removeAttribute("aria-invalid"); } });
  f.addEventListener("submit", e => { e.preventDefault();
    if (steps.length && cur < steps.length - 1) { if (check(steps[cur])) go(cur + 1); return; }
    if (!check(f)) return; f.hidden = true; marks.forEach(m => m.className = "done"); const ok = $("#" + f.dataset.validate); ok.classList.add("show"); ok.focus(); });
});
$$(".drop").forEach(d => { const inp = $("input", d), lab = $("span", d);
  inp.addEventListener("change", () => lab.textContent = inp.files.length ? [...inp.files].map(x => x.name).join(", ") : lab.dataset.t);
  d.addEventListener("dragover", e => { e.preventDefault(); d.classList.add("over"); }); d.addEventListener("dragleave", () => d.classList.remove("over"));
  d.addEventListener("drop", e => { e.preventDefault(); d.classList.remove("over"); inp.files = e.dataTransfer.files; inp.dispatchEvent(new Event("change")); }); });

/* ---------- Páginas con plantilla por #ancla ---------- */
if (page === "central") {
  const draw = () => {
    const c = CENTRALES.find(x => x.id === location.hash.slice(1)) || CENTRALES[0];
    document.title = `Central ${c.n} | ENDE CORANI`;
    $("#c-name").textContent = c.n === "Qollpana" ? "Parque Eólico Qollpana" : `Central Hidroeléctrica ${c.n}`;
    $("#c-crumb").textContent = c.n; $("#c-tag").innerHTML = tipoTag(c.tipo); $("#c-txt").textContent = c.txt;
    $("#c-spec").innerHTML = [["Potencia instalada", c.mw + " MW"], ["Tipo", c.tipo === "eolica" ? "Eólica" : "Hidroeléctrica"], ["Ubicación", c.ubic], ["Sistema", c.sistema], ["En operación desde", c.anio]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    const k = c.tipo === "eolica" ? ["wind", "river", "wind", "people", "river"] : ["dam", "powerhouse", "river", "people", "works"];
    $("#c-hero").innerHTML = scene(k[0]);
    $("#c-gal").innerHTML = k.map((s, i) => `<figure>${scene(s)}<figcaption>${["Vista general", "Casa de máquinas", "Entorno", "Personal", "Mantenimiento"][i]}</figcaption></figure>`).join("");
    $("#c-cascade").hidden = !c.cascada;
    if (c.cascada) $("#c-pos").textContent = `${c.n} es el escalón ${c.cascada} de 4 del sistema en cascada: el agua que llega aquí ${c.cascada > 1 ? "ya generó energía en las centrales anteriores" : "viene directamente del embalse"}.`;
    $("#c-others").innerHTML = CENTRALES.filter(x => x !== c).map(plantRow).join("");
    scrollTo(0, 0);
  };
  draw(); addEventListener("hashchange", draw);
}
if (page === "noticia") {
  const draw = () => {
    const n = NOTICIAS.find(x => x.id === location.hash.slice(1)) || NOTICIAS[0];
    document.title = n.t + " | ENDE CORANI";
    $("#n-title").textContent = n.t; $("#n-cat").textContent = n.cat; $("#n-date").textContent = fecha(n.f); $("#n-date").dateTime = n.f;
    $("#n-pic").innerHTML = scene(n.esc); $("#n-lead").textContent = n.r;
    const url = encodeURIComponent(location.href), t = encodeURIComponent(n.t);
    $("#n-share").innerHTML = `<span class="small muted" style="margin-right:6px">Compartir</span>` + [["facebook", `https://www.facebook.com/sharer/sharer.php?u=${url}`], ["x", `https://twitter.com/intent/tweet?url=${url}&text=${t}`], ["linkedin", `https://www.linkedin.com/sharing/share-offsite/?url=${url}`]].map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="Compartir en ${k}"><svg aria-hidden="true"><use href="${A}img/icons.svg#b-${k}"/></svg></a>`).join("") +
      `<a href="https://wa.me/?text=${t}%20${url}" target="_blank" rel="noopener" aria-label="Compartir en WhatsApp">${ico("i-send")}</a><button type="button" data-copy aria-label="Copiar enlace">${ico("i-external-link")}</button><span class="small muted" id="n-copied" role="status"></span>`;
    $("#n-rel").innerHTML = NOTICIAS.filter(x => x !== n).slice(0, 3).map(x => story(x)).join("");
    scrollTo(0, 0);
  };
  draw(); addEventListener("hashchange", draw);
  document.addEventListener("click", e => { if (e.target.closest("[data-copy]")) navigator.clipboard?.writeText(location.href).then(() => $("#n-copied").textContent = "Enlace copiado", () => $("#n-copied").textContent = "Copia el enlace desde la barra del navegador"); });
}
if (page === "buscar") {
  const idx = [
    ...NAV.flatMap(n => [[n.t, n.href, n.d || "", "Página"], ...(n.c || []).map(([t, h, d]) => [t, h, d, "Página"])]),
    ...CENTRALES.map(c => [`Central ${c.n}`, `central.html#${c.id}`, c.txt, "Central"]),
    ...NOTICIAS.map(n => [n.t, `noticia.html#${n.id}`, n.r, "Noticia"]),
    ...DOCS.map(d => [d[1], "gestion.html#documentos", `Documento ${d[3].toUpperCase()} · Gestión ${d[2]}`, "Documento"]),
    ...CONVOCATORIAS.map(c => [`${c[0]} · ${c[1]}`, "contrataciones.html#convocatorias", `${c[2]} · estado: ${c[5]}`, "Convocatoria"])
  ];
  const f = $("#search-form"), out = $("#results"), info = $("#r-info"), empty = $("#r-empty"), types = $("#r-types");
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  let type = "";
  const run = () => {
    const q = f.q.value.trim(), nq = norm(q);
    const hl = s => { if (!q) return esc(s); const i = norm(s).indexOf(nq); return i < 0 ? esc(s) : esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + q.length)) + "</mark>" + esc(s.slice(i + q.length)); };
    const r = q ? idx.filter(([t, , d, k]) => (!type || k === type) && norm(t + " " + d).includes(nq)) : [];
    out.innerHTML = r.map(([t, h, d, k]) => `<li><span class="tag hidro" style="margin-bottom:6px">${k}</span><br><a href="${h}">${hl(t)}</a><p>${hl(d)}</p></li>`).join("");
    info.textContent = q ? `${r.length} resultado${r.length === 1 ? "" : "s"} para «${q}»` : "Escribe una palabra para buscar en páginas, centrales, noticias, documentos y convocatorias.";
    empty.hidden = !q || r.length > 0; store.set("q", q);
  };
  types.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; type = b.dataset.v; $$("button", types).forEach(x => x.setAttribute("aria-pressed", x === b)); run(); });
  f.addEventListener("submit", e => { e.preventDefault(); run(); }); f.q.addEventListener("input", run);
  f.q.value = store.get("q"); run(); f.q.focus();
}

/* Aparición suave: un solo movimiento de entrada por sección */
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
$$(".reveal").forEach(el => rv.observe(el));
}
