/* Versión de demostración: deja claro que no es el sitio oficial y que los formularios no envían datos. */
(() => {
  const aviso = document.createElement("div");
  aviso.className = "demo-aviso";
  aviso.setAttribute("role", "note");
  aviso.innerHTML = '<button type="button" aria-label="Cerrar aviso">×</button><b>Maqueta de demostración.</b> ' +
    "No es el sitio oficial de ENDE CORANI S.A.; textos, cifras y documentos son de ejemplo.";
  aviso.querySelector("button").addEventListener("click", () => aviso.remove());
  document.body.append(aviso);

  // Botones "Compartir": usar la dirección pública de la página (se exportó desde localhost)
  const url = encodeURIComponent(location.href.split("#")[0]);
  document.querySelectorAll('.compartir-pagina a[href*="localhost"]').forEach(a => {
    a.href = a.href.replace(/http%3A%2F%2Flocalhost%3A\d+%2F[^&"]*/g, url);
  });

  document.querySelectorAll("form[data-validate]").forEach(f => {
    const n = document.createElement("p");
    n.className = "demo-form-aviso";
    n.textContent = "Formulario de demostración: los datos no se envían ni se guardan. " +
      "Para contactar a ENDE CORANI use sus canales oficiales.";
    f.prepend(n);
  });
})();
