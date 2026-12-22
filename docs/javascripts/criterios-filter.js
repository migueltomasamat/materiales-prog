(function () {
  const RA_INFO = {
    RA1: { titulo: "Reconoce la estructura de un programa informático, identificando y relacionando los elementos propios del lenguaje de programación utilizado.", unidad: "UD1 · Estructura de un programa, tipos y operadores", peso: "8 %", href: "resultados-aprendizaje/ra1/" },
    RA2: { titulo: "Escribe y prueba programas sencillos, reconociendo y aplicando los fundamentos de la programación orientada a objetos.", unidad: "UD2 · Fundamentos de POO y uso de objetos", peso: "10 %", href: "resultados-aprendizaje/ra2/" },
    RA3: { titulo: "Escribe y depura código, analizando y utilizando las estructuras de control del lenguaje.", unidad: "UD3 · Estructuras de control y excepciones", peso: "12 %", href: "resultados-aprendizaje/ra3/" },
    RA4: { titulo: "Desarrolla programas organizados en clases analizando y aplicando los principios de la programación orientada a objetos.", unidad: "UD4 · Desarrollo de clases, encapsulación e interfaces", peso: "14 %", href: "resultados-aprendizaje/ra4/" },
    RA5: { titulo: "Realiza operaciones de entrada y salida de información, utilizando procedimientos específicos del lenguaje y librerías de clases.", unidad: "UD5 · Entrada/salida, ficheros NIO.2 e interfaces gráficas", peso: "10 %", href: "resultados-aprendizaje/ra5/" },
    RA6: { titulo: "Escribe programas que manipulen información, seleccionando y utilizando tipos avanzados de datos.", unidad: "UD6 · Arrays, colecciones, genéricos, regex y XML", peso: "12 %", href: "resultados-aprendizaje/ra6/" },
    RA7: { titulo: "Desarrolla programas, aplicando características avanzadas de los lenguajes orientados a objetos y del entorno de programación.", unidad: "UD7 · Herencia, polimorfismo y clases selladas", peso: "12 %", href: "resultados-aprendizaje/ra7/" },
    RA8: { titulo: "Utiliza bases de datos orientadas a objetos, analizando sus características y aplicando técnicas para mantener la persistencia de la información.", unidad: "UD8 · Persistencia en bases de datos orientadas a objetos", peso: "10 %", href: "resultados-aprendizaje/ra8/" },
    RA9: { titulo: "Gestiona información almacenada en bases de datos relacionales manteniendo la integridad y la consistencia de los datos.", unidad: "UD9 · Bases de datos relacionales con JDBC", peso: "12 %", href: "resultados-aprendizaje/ra9/" },
  };

  function formatPct(value) {
    return value.toFixed(2).replace(".", ",") + " %";
  }

  function initWidget(widget) {
    if (widget.dataset.ceBound === "1") return;
    widget.dataset.ceBound = "1";

    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalEl = widget.querySelector("[data-ce-foot-global]");

    let activeRa = "ALL";

    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visible = 0;
      let raSum = 0;
      let globalSum = 0;

      rows.forEach((row) => {
        const rowRa = row.dataset.ra;
        const text = row.textContent.toLowerCase();
        const matchRa = activeRa === "ALL" || rowRa === activeRa;
        const matchText = !query || text.includes(query);
        const show = matchRa && matchText;
        row.hidden = !show;
        if (show) {
          visible += 1;
          raSum += parseFloat(row.dataset.pesoRa || "0");
          globalSum += parseFloat(row.dataset.pesoGlobal || "0");
        }
      });

      if (emptyRow) emptyRow.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
      const showRaSum = activeRa !== "ALL";
      const raText = showRaSum ? formatPct(raSum) : "—";
      const globalText = formatPct(globalSum);
      if (raSumEl) raSumEl.textContent = raText;
      if (globalSumEl) globalSumEl.textContent = globalText;
      if (footRaEl) footRaEl.textContent = raText;
      if (footGlobalEl) footGlobalEl.textContent = globalText;

      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          banner.hidden = false;
          banner.innerHTML =
            `<strong>${activeRa} (${info.peso})</strong> — ${info.unidad}: ${info.titulo} ` +
            `<a href="${info.href}">Ver ficha y rúbrica &rarr;</a>`;
        } else {
          banner.hidden = true;
          banner.innerHTML = "";
        }
      }
    }

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeRa = pill.dataset.ra || "ALL";
        pills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", active ? "true" : "false");
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }
    applyFilter();
  }

  function boot() {
    document.querySelectorAll("[data-ce-filter-widget]").forEach(initWidget);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
