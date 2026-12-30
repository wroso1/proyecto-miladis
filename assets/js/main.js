/* Tu Lado Inmobiliario · comportamiento del sitio
   Sin dependencias. Buscador, listado, detalle, favoritos y formularios. */
(function () {
  "use strict";

  const CFG = window.TULADO || {};
  const DATA = window.TULADO_DATA || { propiedades: [], zonas: [], rangosPrecio: { venta: [], arriendo: [] } };
  const PROPS = Array.isArray(DATA.propiedades) ? DATA.propiedades : [];
  const ZONAS = Array.isArray(DATA.zonas) ? DATA.zonas : [];
  const FAV_KEY = "tulado:favoritos";
  const LEADS_KEY = "tulado:solicitudes";
  const POR_PAGINA = 9;
  const nf = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

  const ICONS = {
    bed: '<path d="M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 16h18M6 10V7h5v3M6 19v-3M18 19v-3"/>',
    bath: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2ZM7 12V6.5A2.5 2.5 0 0 1 9.5 4h.5M5 19l-1 2M19 19l1 2"/>',
    area: '<path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/>',
    car: '<path d="M4 17v-4l2-5h12l2 5v4M4 17h16M6 17v2M18 17v2M7 13h10M4 13v0"/>',
    heart: '<path d="M12 20.2s-7-4.5-7-9.7A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7 3.5c0 5.2-7 9.7-7 9.7Z"/>',
    pin: '<path d="M12 21s6.5-5.5 6.5-10.3a6.5 6.5 0 1 0-13 0C5.5 15.5 12 21 12 21Z"/><circle cx="12" cy="10.6" r="2.2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 7"/>',
    phone: '<path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-4-2-2 2a13 13 0 0 1-7-7l2-2-2-4Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    chat: '<path d="M21 11.5a8 8 0 0 1-11.7 7.1L4 20.5l1.9-5A8 8 0 1 1 21 11.5Z"/>',
    shield: '<path d="M12 3 20 6v6c0 4.8-3.4 7.7-8 9-4.6-1.3-8-4.2-8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    camera: '<path d="M4 8h3l1.4-2h7.2L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-left": '<path d="m14.5 6-6 6 6 6"/>',
    "chevron-right": '<path d="m9.5 6 6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1Z"/>',
    building: '<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M2 21h20M8 8h3M8 12h3M8 16h3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                         */
  /* ------------------------------------------------------------------ */

  function icon(nombre, tamano) {
    const s = tamano || 20;
    return (
      '<svg class="icon" viewBox="0 0 24 24" width="' + s + '" height="' + s +
      '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[nombre] || "") + "</svg>"
    );
  }

  function esc(valor) {
    return String(valor == null ? "" : valor).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function money(valor) {
    return "$" + nf.format(Number(valor) || 0);
  }

  function digits(valor) {
    return String(valor == null ? "" : valor).replace(/\D/g, "");
  }

  function normalizar(texto) {
    return String(texto == null ? "" : texto)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function debounce(fn, ms) {
    let t;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(null, args); }, ms);
    };
  }

  function getProp(id) {
    return PROPS.find(function (p) { return p.id === id; });
  }

  function getZona(slug) {
    return ZONAS.find(function (z) { return z.slug === slug; });
  }

  /* ------------------------------------------------------------------ */
  /* Favoritos (localStorage)                                           */
  /* ------------------------------------------------------------------ */

  function leerFavoritos() {
    try {
      const raw = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
      if (!Array.isArray(raw)) return [];
      return raw.filter(function (id) { return PROPS.some(function (p) { return p.id === id; }); });
    } catch (e) {
      return [];
    }
  }

  function escribirFavoritos(lista) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(lista)); } catch (e) { /* modo privado */ }
  }

  function toggleFavorito(id) {
    if (!getProp(id)) return;
    const lista = leerFavoritos();
    const i = lista.indexOf(id);
    if (i >= 0) lista.splice(i, 1);
    else lista.push(id);
    escribirFavoritos(lista);
    sincronizarFavoritos();
    document.dispatchEvent(new CustomEvent("tulado:favoritos"));
  }

  function sincronizarFavoritos() {
    const favs = leerFavoritos();
    document.querySelectorAll("[data-fav]").forEach(function (btn) {
      const on = favs.indexOf(btn.dataset.fav) >= 0;
      const titulo = btn.dataset.title || btn.dataset.fav || "";
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", (on ? "Quitar de guardados: " : "Guardar: ") + titulo);
      btn.title = on ? "Quitar de guardados" : "Guardar en favoritos";
    });
    document.querySelectorAll("[data-fav-count]").forEach(function (el) {
      el.textContent = String(favs.length);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Cabecera, navegación y configuración                               */
  /* ------------------------------------------------------------------ */

  function initHeader() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const panel = document.getElementById("mobile-nav");
    let lastY = window.scrollY || 0;

    function mostrarCabecera() {
      if (header) header.classList.remove("is-hidden");
    }

    if (header) {
      let ticking = false;

      const update = function () {
        const y = window.scrollY || 0;
        const diff = y - lastY;
        header.classList.toggle("is-scrolled", y > 8);

        if (document.body.classList.contains("menu-open") || header.contains(document.activeElement)) {
          mostrarCabecera();
          lastY = y;
        } else {
          const limite = (header.offsetHeight || 76) + 16;
          if (y <= limite) {
            mostrarCabecera();
            lastY = y;
          } else if (Math.abs(diff) >= 6) {
            if (diff > 0) header.classList.add("is-hidden");
            else mostrarCabecera();
            lastY = y;
          }
        }
        ticking = false;
      };

      const onScroll = function () {
        if (ticking) return;
        ticking = true;
        const frame = window.requestAnimationFrame || function (cb) { return window.setTimeout(cb, 16); };
        frame(update);
      };

      header.classList.toggle("is-scrolled", window.scrollY > 8);
      window.addEventListener("scroll", onScroll, { passive: true });
      header.addEventListener("focusin", mostrarCabecera);
    }

    if (!toggle || !panel) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      panel.hidden = !open;
      document.body.classList.toggle("menu-open", open);
      if (open) {
        mostrarCabecera();
        lastY = window.scrollY || 0;
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    panel.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 980 && toggle.getAttribute("aria-expanded") === "true") setOpen(false);
    });
  }

  function marcarNavegacion(activoForzado) {
    const archivo = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const params = new URLSearchParams(location.search);
    let activo = activoForzado || "";
    if (!activo) {
      if (archivo === "index.html" || archivo === "") activo = "inicio";
      else if (archivo === "propiedades.html") activo = params.get("operacion") === "arriendo" ? "arrendar" : "comprar";
      else if (archivo === "vender.html") activo = "vender";
      else if (archivo === "guias.html") activo = "zonas";
    }
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      const on = a.dataset.nav === activo;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function configurarContacto(scope) {
    const raiz = scope || document;
    raiz.querySelectorAll('[data-contact="telefono"]').forEach(function (el) {
      const tel = CFG.telefono || "";
      if (!tel) { el.hidden = true; return; }
      if (el.tagName === "A") el.href = "tel:" + tel.replace(/[^\d+]/g, "");
      el.textContent = tel;
      el.hidden = false;
    });
    raiz.querySelectorAll('[data-contact="correo"]').forEach(function (el) {
      const correo = CFG.correo || "";
      if (!correo) { el.hidden = true; return; }
      if (el.tagName === "A") el.href = "mailto:" + correo;
      el.textContent = correo;
      el.hidden = false;
    });
    const w = digits(CFG.whatsapp);
    raiz.querySelectorAll('[data-contact="whatsapp"]').forEach(function (el) {
      if (!w) { el.hidden = true; return; }
      const msg = el.dataset.waMessage || "Hola, quiero información sobre sus inmuebles.";
      el.href = "https://wa.me/" + w + "?text=" + encodeURIComponent(msg);
      el.target = "_blank";
      el.rel = "noopener";
      el.hidden = false;
    });
  }

  function configurarAviso() {
    if (CFG.avisoDemo === false) {
      document.querySelectorAll("[data-demo]").forEach(function (el) { el.hidden = true; });
    }
    document.querySelectorAll("[data-anio]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------ */
  /* Formularios                                                        */
  /* ------------------------------------------------------------------ */

  const ETIQUETAS_CAMPO = {
    nombre: "Nombre",
    telefono: "Teléfono",
    correo: "Correo",
    tipo: "Tipo de inmueble",
    zona: "Zona o municipio",
    operacion: "Operación",
    precio: "Precio esperado",
    mensaje: "Mensaje"
  };

  function mostrarEstado(el, tipo, mensaje) {
    if (!el) return;
    el.hidden = false;
    el.className = "form-status form-status--" + tipo;
    el.textContent = mensaje;
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    try {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
    } catch (e) { /* navegador antiguo */ }
  }

  function manejarEnvio(form) {
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const datos = {};
    new FormData(form).forEach(function (valor, clave) { datos[clave] = valor; });

    if (datos.website) {
      form.reset();
      return;
    }
    delete datos.website;

    const tipoForm = form.dataset.tipo || "general";
    const inmueble = form.dataset.inmueble || "";
    const registro = Object.assign({ fecha: new Date().toISOString(), formulario: tipoForm, inmueble: inmueble }, datos);
    try {
      const previos = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
      if (Array.isArray(previos)) {
        previos.push(registro);
        localStorage.setItem(LEADS_KEY, JSON.stringify(previos));
      }
    } catch (e) { /* almacenamiento no disponible */ }

    const status = form.querySelector("[data-form-status]");
    const w = digits(CFG.whatsapp);

    if (w) {
      const lineas = ["Hola, equipo de Tu Lado Inmobiliario."];
      if (tipoForm === "inmueble" && inmueble) lineas.push("Me interesa el inmueble " + inmueble + ".");
      if (tipoForm === "vender") lineas.push("Quiero solicitar la valoración de mi inmueble.");
      Object.keys(datos).forEach(function (clave) {
        if (clave === "autorizacion" || !datos[clave]) return;
        lineas.push((ETIQUETAS_CAMPO[clave] || clave) + ": " + datos[clave]);
      });
      const url = "https://wa.me/" + w + "?text=" + encodeURIComponent(lineas.join("\n"));
      window.open(url, "_blank", "noopener");
      mostrarEstado(status, "ok", "Abrimos WhatsApp en una pestaña nueva con tu mensaje listo para enviar. Si no se abrió, revisa el bloqueo de ventanas emergentes de tu navegador.");
    } else {
      mostrarEstado(status, "demo", "Tu solicitud quedó registrada en este navegador en modo demostración. Para recibir mensajes reales, agrega tu número de WhatsApp en assets/js/config.js.");
    }

    form.reset();
    form.dispatchEvent(new CustomEvent("tulado:enviado"));
  }

  /* ------------------------------------------------------------------ */
  /* Visor de galería                                                   */
  /* ------------------------------------------------------------------ */

  let lightbox = null;

  function initLightbox() {
    const dialog = document.getElementById("lightbox");
    if (!dialog || typeof dialog.showModal !== "function") return;
    const img = dialog.querySelector("[data-lightbox-img]");
    const contador = dialog.querySelector("[data-lightbox-count]");
    const btnCerrar = dialog.querySelector("[data-lightbox-close]");
    const btnAntes = dialog.querySelector("[data-lightbox-prev]");
    const btnDespues = dialog.querySelector("[data-lightbox-next]");
    if (!img || !contador || !btnCerrar || !btnAntes || !btnDespues) return;

    let estado = { imagenes: [], indice: 0, titulo: "" };
    let ultimoFoco = null;

    function pintar() {
      const total = estado.imagenes.length;
      if (!total) return;
      img.src = estado.imagenes[estado.indice];
      img.alt = estado.titulo + ", foto " + (estado.indice + 1) + " de " + total;
      contador.textContent = (estado.indice + 1) + " de " + total;
    }

    function mover(delta) {
      if (!estado.imagenes.length) return;
      estado.indice = (estado.indice + delta + estado.imagenes.length) % estado.imagenes.length;
      pintar();
    }

    btnAntes.addEventListener("click", function () { mover(-1); });
    btnDespues.addEventListener("click", function () { mover(1); });
    btnCerrar.addEventListener("click", function () { dialog.close(); });

    dialog.addEventListener("click", function (ev) {
      if (ev.target === dialog) dialog.close();
    });

    dialog.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") { ev.preventDefault(); mover(-1); }
      else if (ev.key === "ArrowRight") { ev.preventDefault(); mover(1); }
    });

    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("dialog-open");
      if (ultimoFoco && typeof ultimoFoco.focus === "function") ultimoFoco.focus();
    });

    lightbox = {
      abrir: function (imagenes, indice, titulo) {
        estado.imagenes = imagenes || [];
        estado.indice = Math.max(0, Math.min(indice || 0, estado.imagenes.length - 1));
        estado.titulo = titulo || "";
        if (!estado.imagenes.length) return;
        ultimoFoco = document.activeElement;
        pintar();
        if (!dialog.open) dialog.showModal();
        document.documentElement.classList.add("dialog-open");
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* Tarjetas                                                           */
  /* ------------------------------------------------------------------ */

  function propertyCard(p) {
    const fav = leerFavoritos().indexOf(p.id) >= 0;
    const operacion = p.operacion === "venta" ? "venta" : "arriendo";
    const etiqueta = operacion === "venta" ? "En venta" : "En arriendo";
    const unidad = operacion === "arriendo" ? '<span class="property-price__unit">/mes</span>' : "";
    const parqueadero = p.parqueaderos > 0
      ? '<li title="Parqueaderos">' + icon("car", 17) + '<span class="visually-hidden">Parqueaderos: </span>' + esc(p.parqueaderos) + "</li>"
      : "";
    return (
      '<article class="property-card" data-id="' + esc(p.id) + '">' +
        '<div class="property-media">' +
          '<a class="property-media__link" href="propiedad.html?id=' + encodeURIComponent(p.id) + '" aria-label="Ver ' + esc(p.titulo) + '">' +
            '<img src="' + esc(p.portada) + '" alt="' + esc(p.titulo) + '" width="1400" height="1050" loading="lazy">' +
          "</a>" +
          '<span class="property-badge property-badge--' + operacion + '">' + etiqueta + "</span>" +
          '<button class="fav-btn' + (fav ? " is-active" : "") + '" type="button" data-fav="' + esc(p.id) + '" data-title="' + esc(p.titulo) + '" aria-pressed="' + (fav ? "true" : "false") + '" aria-label="' + (fav ? "Quitar de guardados: " : "Guardar: ") + esc(p.titulo) + '">' + icon("heart", 20) + "</button>" +
        "</div>" +
        '<div class="property-body">' +
          '<p class="property-loc">' + icon("pin", 15) + esc(p.zona) + ", " + esc(p.ciudad) + "</p>" +
          '<h3 class="property-title"><a href="propiedad.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.titulo) + "</a></h3>" +
          '<p class="property-price">' + money(p.precio) + unidad + "</p>" +
          '<ul class="property-meta" aria-label="Características principales">' +
            '<li title="Habitaciones">' + icon("bed", 17) + '<span class="visually-hidden">Habitaciones: </span>' + esc(p.habitaciones) + "</li>" +
            '<li title="Baños">' + icon("bath", 17) + '<span class="visually-hidden">Baños: </span>' + esc(p.banos) + "</li>" +
            '<li title="Área">' + icon("area", 17) + '<span class="visually-hidden">Área: </span>' + esc(p.area) + " m²</li>" +
            parqueadero +
          "</ul>" +
        "</div>" +
      "</article>"
    );
  }

  function zoneCard(z) {
    const total = PROPS.filter(function (p) { return p.zonaSlug === z.slug; }).length;
    return (
      '<a class="zone-card" href="propiedades.html?zona=' + encodeURIComponent(z.slug) + '" aria-label="Ver inmuebles en ' + esc(z.nombre) + '">' +
        '<img src="' + esc(z.imagen) + '" alt="" width="1400" height="1050" loading="lazy">' +
        '<span class="zone-card__content">' +
          '<span class="zone-card__name">' + esc(z.nombre) + "</span>" +
          '<span class="zone-card__count">' + total + " " + (total === 1 ? "inmueble" : "inmuebles") + " en " + esc(z.ciudad) + "</span>" +
        "</span>" +
      "</a>"
    );
  }

  /* ------------------------------------------------------------------ */
  /* Portada                                                            */
  /* ------------------------------------------------------------------ */

  function initHome() {
    const radios = document.querySelectorAll('#hero-search input[name="operacion"]');
    const count = document.querySelector("[data-search-count]");
    const selectPrecio = document.getElementById("s-precio");

    function precioDeOperacion() {
      const activo = document.querySelector('#hero-search input[name="operacion"]:checked');
      const op = activo ? activo.value : "venta";
      const rangos = (DATA.rangosPrecio && DATA.rangosPrecio[op]) || [];
      if (selectPrecio) {
        const anterior = selectPrecio.value;
        selectPrecio.innerHTML = '<option value="">Sin límite</option>' + rangos.map(function (r) {
          return '<option value="' + r.maximo + '">' + esc(r.etiqueta) + "</option>";
        }).join("");
        selectPrecio.value = rangos.some(function (r) { return String(r.maximo) === anterior; }) ? anterior : "";
      }
      if (count) {
        const total = PROPS.filter(function (p) { return p.operacion === op; }).length;
        count.textContent = total + " " + (total === 1 ? "inmueble en " : "inmuebles en ") + (op === "venta" ? "venta" : "arriendo");
      }
    }

    radios.forEach(function (r) { r.addEventListener("change", precioDeOperacion); });
    precioDeOperacion();

    const form = document.getElementById("hero-search");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const params = new URLSearchParams();
        new FormData(form).forEach(function (valor, clave) {
          const limpio = String(valor).trim();
          if (limpio !== "") params.set(clave, limpio);
        });
        if (!params.get("operacion")) params.set("operacion", "venta");
        location.href = "propiedades.html?" + params.toString();
      });
    }

    const grid = document.getElementById("featured-grid");
    if (grid) {
      const destacados = PROPS.filter(function (p) { return p.destacado; }).slice(0, 6);
      grid.innerHTML = destacados.map(function (p) { return propertyCard(p); }).join("");
    }

    const zonesGrid = document.getElementById("zones-grid");
    if (zonesGrid) {
      zonesGrid.innerHTML = ZONAS.filter(function (z) { return z.principal; }).map(zoneCard).join("");
    }

    const zonesMore = document.getElementById("zones-more");
    if (zonesMore) {
      const extra = ZONAS.filter(function (z) { return !z.principal; });
      if (extra.length) {
        zonesMore.hidden = false;
        zonesMore.innerHTML = "<span>También hay inmuebles en</span>" + extra.map(function (z) {
          return '<a class="zone-chip" href="propiedades.html?zona=' + encodeURIComponent(z.slug) + '">' + esc(z.nombre) + "</a>";
        }).join("");
      }
    }

    sincronizarFavoritos();
  }

  /* ------------------------------------------------------------------ */
  /* Catálogo de inmuebles                                              */
  /* ------------------------------------------------------------------ */

  function initListados() {
    const form = document.getElementById("filters-form");
    if (!form) return;
    const results = document.getElementById("results-grid");
    const countEl = document.getElementById("results-count");
    const chipsEl = document.getElementById("active-filters");
    const loadWrap = document.getElementById("load-more-wrap");
    const loadBtn = document.getElementById("load-more");
    const loadNote = document.getElementById("load-more-note");
    const savedBtn = document.getElementById("saved-toggle");
    const clearBtn = document.getElementById("clear-filters");
    const sortSel = document.getElementById("f-sort");
    if (!results) return;

    const ctrls = {
      zona: form.querySelector("#f-zona"),
      tipo: form.querySelector("#f-tipo"),
      habitaciones: form.querySelector("#f-habitaciones"),
      precio: form.querySelector("#f-precio"),
      q: form.querySelector("#f-q")
    };
    const radios = form.querySelectorAll('input[name="operacion"]');

    const state = {
      operacion: "venta",
      zona: "",
      tipo: "",
      habitaciones: "",
      precio: "",
      q: "",
      orden: "relevancia",
      guardados: false,
      pagina: 1
    };

    (function leerURL() {
      const params = new URLSearchParams(location.search);
      state.operacion = params.get("operacion") === "arriendo" ? "arriendo" : "venta";
      const zonaParam = params.get("zona");
      if (getZona(zonaParam)) state.zona = zonaParam;
      const tipoParam = params.get("tipo");
      if (["Apartamento", "Apartaestudio", "Casa"].indexOf(tipoParam) >= 0) state.tipo = tipoParam;
      const habParam = params.get("habitaciones");
      if (["1", "2", "3", "4"].indexOf(habParam) >= 0) state.habitaciones = habParam;
      const precioParam = Number(params.get("precio"));
      if (precioParam > 0) state.precio = String(precioParam);
      const qParam = params.get("q");
      if (qParam) state.q = qParam.slice(0, 80);
      const ordenParam = params.get("orden");
      if (["relevancia", "precio-asc", "precio-desc", "area-desc"].indexOf(ordenParam) >= 0) state.orden = ordenParam;
    })();

    function pintarPrecio() {
      if (!ctrls.precio) return;
      const rangos = (DATA.rangosPrecio && DATA.rangosPrecio[state.operacion]) || [];
      ctrls.precio.innerHTML = '<option value="">Sin límite</option>' + rangos.map(function (r) {
        return '<option value="' + r.maximo + '">' + esc(r.etiqueta) + "</option>";
      }).join("");
      const valido = rangos.some(function (r) { return String(r.maximo) === state.precio; });
      if (!valido) state.precio = "";
      ctrls.precio.value = state.precio;
    }

    function sincronizarControles() {
      radios.forEach(function (r) { r.checked = r.value === state.operacion; });
      if (ctrls.zona) ctrls.zona.value = state.zona;
      if (ctrls.tipo) ctrls.tipo.value = state.tipo;
      if (ctrls.habitaciones) ctrls.habitaciones.value = state.habitaciones;
      if (ctrls.q) ctrls.q.value = state.q;
      if (sortSel) sortSel.value = state.orden;
      if (savedBtn) savedBtn.setAttribute("aria-pressed", state.guardados ? "true" : "false");
      pintarPrecio();
    }

    function coincide(p, favs) {
      if (p.operacion !== state.operacion) return false;
      if (state.zona && p.zonaSlug !== state.zona) return false;
      if (state.tipo && p.tipo !== state.tipo) return false;
      if (state.habitaciones && Number(p.habitaciones) < Number(state.habitaciones)) return false;
      if (state.precio && Number(p.precio) > Number(state.precio)) return false;
      if (state.guardados && favs.indexOf(p.id) < 0) return false;
      if (state.q) {
        const q = normalizar(state.q);
        if (q) {
          const texto = normalizar([p.titulo, p.id, p.tipo, p.zona, p.ciudad, p.descripcion].join(" "));
          if (texto.indexOf(q) < 0) return false;
        }
      }
      return true;
    }

    function ordenar(lista) {
      const copia = lista.slice();
      if (state.orden === "precio-asc") copia.sort(function (a, b) { return a.precio - b.precio; });
      else if (state.orden === "precio-desc") copia.sort(function (a, b) { return b.precio - a.precio; });
      else if (state.orden === "area-desc") copia.sort(function (a, b) { return b.area - a.area; });
      else {
        copia.sort(function (a, b) {
          return (Number(b.destacado) - Number(a.destacado)) || (a.id > b.id ? 1 : a.id < b.id ? -1 : 0);
        });
      }
      return copia;
    }

    function chipsHTML() {
      const chips = [];
      const zona = getZona(state.zona);
      if (zona) chips.push({ clave: "zona", texto: zona.nombre });
      if (state.tipo) chips.push({ clave: "tipo", texto: state.tipo });
      if (state.habitaciones) chips.push({ clave: "habitaciones", texto: state.habitaciones + " o más habitaciones" });
      if (state.precio) {
        const rango = ((DATA.rangosPrecio && DATA.rangosPrecio[state.operacion]) || []).find(function (r) {
          return String(r.maximo) === String(state.precio);
        });
        if (rango) chips.push({ clave: "precio", texto: rango.etiqueta });
      }
      if (state.q) chips.push({ clave: "q", texto: "“" + state.q + "”" });
      if (state.guardados) chips.push({ clave: "guardados", texto: "Solo guardados" });
      return chips.map(function (c) {
        return (
          '<button class="filter-chip" type="button" data-clear="' + c.clave + '" aria-label="Quitar filtro: ' + esc(c.texto) + '">' +
            esc(c.texto) + '<span class="filter-chip__x" aria-hidden="true">×</span>' +
          "</button>"
        );
      }).join("");
    }

    function estadoVacioHTML(favs) {
      const soloFavoritos = state.guardados && favs.length === 0;
      const titulo = soloFavoritos ? "Aún no tienes inmuebles guardados." : "No encontramos inmuebles con esos filtros.";
      const texto = soloFavoritos
        ? "Toca el corazón de cualquier inmueble para tenerlo a mano aquí."
        : "Prueba con otra zona, amplía el precio máximo o limpia los filtros para ver toda la selección.";
      return (
        '<div class="empty-state">' +
          '<span class="empty-state__icon">' + icon("building", 26) + "</span>" +
          '<p class="empty-state__title">' + titulo + "</p>" +
          '<p class="empty-state__text">' + texto + "</p>" +
          '<button class="btn btn--primary" type="button" data-clear-all>' + (soloFavoritos ? "Ver todos los inmuebles" : "Limpiar filtros") + "</button>" +
        "</div>"
      );
    }

    function actualizarURL() {
      const params = new URLSearchParams();
      params.set("operacion", state.operacion);
      if (state.zona) params.set("zona", state.zona);
      if (state.tipo) params.set("tipo", state.tipo);
      if (state.habitaciones) params.set("habitaciones", state.habitaciones);
      if (state.precio) params.set("precio", state.precio);
      if (state.q) params.set("q", state.q);
      if (state.orden !== "relevancia") params.set("orden", state.orden);
      try {
        history.replaceState(null, "", location.pathname + "?" + params.toString());
      } catch (e) { /* file:// o navegador sin permisos */ }
    }

    function render() {
      const favs = leerFavoritos();
      const filtrados = ordenar(PROPS.filter(function (p) { return coincide(p, favs); }));
      const total = filtrados.length;
      const visibles = filtrados.slice(0, state.pagina * POR_PAGINA);

      if (countEl) {
        countEl.innerHTML = total === 0
          ? "0 inmuebles"
          : "<strong>" + total + "</strong> " + (total === 1 ? "inmueble" : "inmuebles") + " en " + (state.operacion === "venta" ? "venta" : "arriendo");
      }

      if (chipsEl) chipsEl.innerHTML = chipsHTML();

      if (savedBtn) {
        savedBtn.setAttribute("aria-pressed", state.guardados ? "true" : "false");
        const contador = savedBtn.querySelector("[data-fav-count]");
        if (contador) contador.textContent = String(favs.length);
      }

      if (total === 0) {
        results.innerHTML = estadoVacioHTML(favs);
        if (loadWrap) loadWrap.hidden = true;
      } else {
        results.innerHTML = visibles.map(function (p) { return propertyCard(p); }).join("");
        if (loadWrap) {
          const quedan = total - visibles.length;
          loadWrap.hidden = quedan <= 0;
          if (loadBtn) loadBtn.textContent = "Cargar más inmuebles (" + quedan + ")";
          if (loadNote) loadNote.textContent = "Mostrando " + visibles.length + " de " + total + " inmuebles";
        }
      }
      sincronizarFavoritos();
    }

    function sync() {
      render();
      actualizarURL();
    }

    function limpiar(clave) {
      if (clave === "todo") {
        state.zona = "";
        state.tipo = "";
        state.habitaciones = "";
        state.precio = "";
        state.q = "";
        state.orden = "relevancia";
        state.guardados = false;
      } else if (clave === "guardados") {
        state.guardados = false;
      } else if (clave === "precio") {
        state.precio = "";
      } else if (clave === "q") {
        state.q = "";
      } else if (clave === "zona" || clave === "tipo" || clave === "habitaciones") {
        state[clave] = "";
      }
      state.pagina = 1;
      sincronizarControles();
      sync();
    }

    radios.forEach(function (r) {
      r.addEventListener("change", function () {
        if (!r.checked) return;
        state.operacion = r.value;
        state.precio = "";
        state.pagina = 1;
        pintarPrecio();
        marcarNavegacion(state.operacion === "arriendo" ? "arrendar" : "comprar");
        sync();
      });
    });

    if (ctrls.zona) ctrls.zona.addEventListener("change", function () { state.zona = ctrls.zona.value; state.pagina = 1; sync(); });
    if (ctrls.tipo) ctrls.tipo.addEventListener("change", function () { state.tipo = ctrls.tipo.value; state.pagina = 1; sync(); });
    if (ctrls.habitaciones) ctrls.habitaciones.addEventListener("change", function () { state.habitaciones = ctrls.habitaciones.value; state.pagina = 1; sync(); });
    if (ctrls.precio) ctrls.precio.addEventListener("change", function () { state.precio = ctrls.precio.value; state.pagina = 1; sync(); });

    if (ctrls.q) {
      const buscar = debounce(function () {
        state.q = ctrls.q.value.trim();
        state.pagina = 1;
        sync();
      }, 250);
      ctrls.q.addEventListener("input", buscar);
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (ctrls.q) state.q = ctrls.q.value.trim();
      state.pagina = 1;
      sync();
    });

    if (sortSel) {
      sortSel.addEventListener("change", function () {
        state.orden = sortSel.value;
        state.pagina = 1;
        sync();
      });
    }

    if (savedBtn) {
      savedBtn.addEventListener("click", function () {
        state.guardados = !state.guardados;
        state.pagina = 1;
        sync();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () { limpiar("todo"); });
    }

    if (chipsEl) {
      chipsEl.addEventListener("click", function (ev) {
        const btn = ev.target.closest("[data-clear]");
        if (btn) limpiar(btn.dataset.clear);
      });
    }

    results.addEventListener("click", function (ev) {
      const btn = ev.target.closest("[data-clear-all]");
      if (btn) limpiar("todo");
    });

    if (loadBtn) {
      loadBtn.addEventListener("click", function () {
        state.pagina += 1;
        render();
      });
    }

    document.addEventListener("tulado:favoritos", function () {
      render();
    });

    sincronizarControles();
    sync();
  }

  /* ------------------------------------------------------------------ */
  /* Detalle de inmueble                                                */
  /* ------------------------------------------------------------------ */

  function initDetalle() {
    const root = document.getElementById("property-root");
    if (!root) return;
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const p = getProp(id);

    if (!p) {
      document.title = "Inmueble no encontrado | Tu Lado Inmobiliario";
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", "El inmueble que buscabas no está disponible. Explora otras propiedades en venta y arriendo en Medellín y Antioquia.");
      root.innerHTML =
        '<section class="empty-state empty-state--page">' +
          '<span class="empty-state__icon">' + icon("home", 26) + "</span>" +
          '<h1 class="empty-state__title">No encontramos ese inmueble.</h1>' +
          '<p class="empty-state__text">Es posible que ya no esté disponible o que el enlace esté incompleto. Explora el resto de la selección.</p>' +
          '<a class="btn btn--primary" href="propiedades.html">Ver todos los inmuebles</a>' +
        "</section>";
      return;
    }

    const galeria = Array.isArray(p.galeria) && p.galeria.length ? p.galeria : [p.portada];
    const operacion = p.operacion === "venta" ? "venta" : "arriendo";
    const operacionEtiqueta = operacion === "venta" ? "En venta" : "En arriendo";
    const precioEtiqueta = operacion === "venta" ? "Precio de venta" : "Precio de arriendo";
    const unidad = operacion === "arriendo" ? "<span>/mes</span>" : "";

    const specs = [
      { icono: "bed", valor: p.habitaciones, etiqueta: p.habitaciones === 1 ? "Habitación" : "Habitaciones" },
      { icono: "bath", valor: p.banos, etiqueta: p.banos === 1 ? "Baño" : "Baños" },
      { icono: "area", valor: nf.format(p.area) + " m²", etiqueta: "Área" }
    ];
    if (p.parqueaderos > 0) specs.push({ icono: "car", valor: p.parqueaderos, etiqueta: p.parqueaderos === 1 ? "Parqueadero" : "Parqueaderos" });

    const specsHTML = specs.map(function (s) {
      return (
        '<li class="spec">' +
          '<span class="spec__icon">' + icon(s.icono, 20) + "</span>" +
          "<span><span class=\"spec__value\">" + esc(s.valor) + '</span><span class="spec__label">' + esc(s.etiqueta) + "</span></span>" +
        "</li>"
      );
    }).join("");

    const thumbsHTML = galeria.map(function (img, i) {
      return (
        '<button class="gallery__thumb" type="button" data-gallery-index="' + i + '" aria-label="Abrir foto ' + (i + 1) + " de " + galeria.length + '">' +
          '<img src="' + esc(img) + '" alt="" width="1400" height="1050" loading="lazy">' +
        "</button>"
      );
    }).join("");

    const filasFicha = [
      ["Código", p.id],
      ["Tipo de inmueble", p.tipo],
      ["Estrato", p.estrato],
      ["Año de construcción", p.anio]
    ];
    if (p.administracion > 0) filasFicha.push(["Administración", money(p.administracion) + "/mes"]);
    const fichaHTML = filasFicha.map(function (fila) {
      return '<div class="ficha__row"><dt>' + esc(fila[0]) + "</dt><dd>" + esc(fila[1]) + "</dd></div>";
    }).join("");

    const featuresHTML = (p.caracteristicas || []).map(function (c) {
      return "<li>" + icon("check", 18) + "<span>" + esc(c) + "</span></li>";
    }).join("");

    const bbox = [
      (p.lng - 0.0065).toFixed(5),
      (p.lat - 0.0042).toFixed(5),
      (p.lng + 0.0065).toFixed(5),
      (p.lat + 0.0042).toFixed(5)
    ].join("%2C");
    const mapaSrc = "https://www.openstreetmap.org/export/embed.html?bbox=" + bbox + "&amp;layer=mapnik&amp;marker=" + p.lat.toFixed(5) + "%2C" + p.lng.toFixed(5);
    const mapaLink = "https://www.openstreetmap.org/?mlat=" + p.lat.toFixed(5) + "&amp;mlon=" + p.lng.toFixed(5) + "#map=16/" + p.lat.toFixed(5) + "/" + p.lng.toFixed(5);

    const similares = [];
    PROPS.forEach(function (x) {
      if (x.id !== p.id && x.operacion === p.operacion && x.zonaSlug === p.zonaSlug) similares.push(x);
    });
    if (similares.length < 3) {
      PROPS.forEach(function (x) {
        if (similares.length < 3 && x.id !== p.id && x.operacion === p.operacion && similares.indexOf(x) < 0) similares.push(x);
      });
    }
    const similaresHTML = similares.slice(0, 3).map(function (x) { return propertyCard(x); }).join("");

    const mensajeBase = "Hola, me interesa el inmueble " + p.id + ": " + p.titulo + " en " + p.zona + ", " + p.ciudad + ". ¿Podemos agendar una visita?";

    document.title = p.titulo + " en " + p.zona + " | Tu Lado Inmobiliario";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", p.titulo + " en " + p.zona + ", " + p.ciudad + ". " + (operacion === "venta" ? "Venta" : "Arriendo") + " de " + p.tipo.toLowerCase() + ": " + p.habitaciones + " habitaciones, " + p.banos + " baños, " + p.area + " m². " + money(p.precio) + (operacion === "arriendo" ? " al mes." : "."));
    }

    root.innerHTML =
      '<nav class="breadcrumbs" aria-label="Ruta de navegación">' +
        "<ol>" +
          '<li><a href="index.html">Inicio</a></li>' +
          '<li><a href="propiedades.html?operacion=' + operacion + '">' + (operacion === "venta" ? "Comprar" : "Arrendar") + "</a></li>" +
          '<li><a href="propiedades.html?operacion=' + operacion + '&amp;zona=' + encodeURIComponent(p.zonaSlug) + '">' + esc(p.zona) + "</a></li>" +
          '<li aria-current="page">' + esc(p.titulo) + "</li>" +
        "</ol>" +
      "</nav>" +
      '<header class="property-head">' +
        '<div class="property-head__main">' +
          '<span class="property-badge property-badge--static property-badge--' + operacion + '">' + operacionEtiqueta + "</span>" +
          "<h1>" + esc(p.titulo) + "</h1>" +
          '<p class="property-head__loc">' + icon("pin", 18) + esc(p.zona) + ", " + esc(p.ciudad) + "</p>" +
        "</div>" +
        '<div class="property-head__price">' +
          '<span class="property-head__price-label">' + precioEtiqueta + "</span>" +
          "<strong>" + money(p.precio) + unidad + "</strong>" +
          (p.administracion > 0 ? '<span class="property-head__admin">Administración: ' + money(p.administracion) + "/mes</span>" : "") +
        "</div>" +
      "</header>" +
      '<section class="gallery" aria-label="Galería de fotos">' +
        '<div class="gallery__stage">' +
          '<img src="' + esc(galeria[0]) + '" alt="Foto principal: ' + esc(p.titulo) + '" width="1400" height="1050" fetchpriority="high">' +
          '<button class="gallery__open" type="button" data-gallery-index="0">' + icon("camera", 18) + " Ver todas las fotos (" + galeria.length + ")</button>" +
        "</div>" +
        '<div class="gallery__thumbs" aria-label="Miniaturas de la galería">' + thumbsHTML + "</div>" +
      "</section>" +
      '<div class="property-layout">' +
        '<article class="property-main">' +
          '<ul class="property-specs" aria-label="Resumen del inmueble">' + specsHTML + "</ul>" +
          '<section class="property-section" aria-labelledby="titulo-descripcion">' +
            '<h2 id="titulo-descripcion">Sobre este inmueble</h2>' +
            "<p>" + esc(p.descripcion) + "</p>" +
            '<dl class="ficha">' + fichaHTML + "</dl>" +
          "</section>" +
          '<section class="property-section" aria-labelledby="titulo-caracteristicas">' +
            '<h2 id="titulo-caracteristicas">Características</h2>' +
            '<ul class="features">' + featuresHTML + "</ul>" +
          "</section>" +
          '<section class="property-section" aria-labelledby="titulo-ubicacion">' +
            '<h2 id="titulo-ubicacion">Ubicación</h2>' +
            '<p class="map-note">Ubicación aproximada de la zona. La dirección exacta se comparte al agendar la visita.</p>' +
            '<iframe class="map-frame" src="' + mapaSrc + '" title="Mapa de ubicación aproximada de ' + esc(p.titulo) + '" loading="lazy"></iframe>' +
            '<p class="map-note"><a class="text-link" href="' + mapaLink + '" target="_blank" rel="noopener">Abrir en OpenStreetMap</a></p>' +
          "</section>" +
        "</article>" +
        '<aside class="contact-card" aria-labelledby="contacto-titulo">' +
          '<h2 id="contacto-titulo">¿Te interesa este inmueble?</h2>' +
          '<p class="contact-card__text">Déjanos tus datos y te contactamos para resolver dudas o agendar una visita.</p>' +
          '<form class="js-lead-form" data-tipo="inmueble" data-inmueble="' + esc(p.id) + '" novalidate>' +
            '<div class="form-grid">' +
              '<div class="field"><label for="c-nombre">Nombre</label><input id="c-nombre" name="nombre" type="text" autocomplete="name" required placeholder="Tu nombre"></div>' +
              '<div class="field"><label for="c-telefono">Teléfono</label><input id="c-telefono" name="telefono" type="tel" autocomplete="tel" inputmode="tel" required placeholder="Ej. 300 123 4567"></div>' +
              '<div class="field field--full"><label for="c-mensaje">Mensaje</label><textarea id="c-mensaje" name="mensaje" rows="3">' + esc(mensajeBase) + "</textarea></div>" +
            "</div>" +
            '<div class="honeypot" aria-hidden="true"><label>No completar<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
            '<button class="btn btn--primary btn--block" type="submit">Enviar solicitud</button>' +
            '<p class="form-status" data-form-status role="status" aria-live="polite" tabindex="-1" hidden></p>' +
            '<p class="form-note">Al enviar aceptas que te contactemos por este medio. Usaremos tus datos solo para responder a tu solicitud.</p>' +
            '<a class="btn btn--outline btn--block" data-contact="whatsapp" data-wa-message="' + esc(mensajeBase) + '" hidden>Escribir por WhatsApp</a>' +
          "</form>" +
          '<p class="contact-card__call">¿Prefieres llamar? <a data-contact="telefono" href="tel:+576040000000">' + esc(CFG.telefono || "+57 604 000 0000") + "</a></p>" +
        "</aside>" +
      "</div>" +
      (similares.length
        ? '<section class="similar" aria-labelledby="similares-titulo">' +
            '<div class="section-head">' +
              '<div class="section-head__text">' +
                '<h2 id="similares-titulo">También te puede interesar</h2>' +
                "<p>Otras opciones disponibles para " + (operacion === "venta" ? "comprar" : "arrendar") + ".</p>" +
              "</div>" +
              '<a class="text-link" href="propiedades.html?operacion=' + operacion + '&amp;zona=' + encodeURIComponent(p.zonaSlug) + '">Ver más en ' + esc(p.zona) + "</a>" +
            "</div>" +
            '<div class="results-grid">' + similaresHTML + "</div>" +
          "</section>"
        : "") +
      '<div class="centered-actions"><a class="btn btn--outline" href="propiedades.html?operacion=' + operacion + '">Ver todos los inmuebles en ' + (operacion === "venta" ? "venta" : "arriendo") + "</a></div>";

    root.querySelectorAll("[data-gallery-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (lightbox) lightbox.abrir(galeria, Number(btn.dataset.galleryIndex) || 0, p.titulo);
      });
    });

    configurarContacto(root);
    sincronizarFavoritos();
    marcarNavegacion(operacion === "arriendo" ? "arrendar" : "comprar");
  }

  /* ------------------------------------------------------------------ */
  /* Arranque                                                           */
  /* ------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initLightbox();
    configurarContacto(document);
    configurarAviso();
    marcarNavegacion();

    document.addEventListener("click", function (ev) {
      const btn = ev.target.closest("[data-fav]");
      if (!btn) return;
      ev.preventDefault();
      toggleFavorito(btn.dataset.fav);
    });

    document.addEventListener("submit", function (ev) {
      const form = ev.target.closest(".js-lead-form");
      if (!form) return;
      ev.preventDefault();
      manejarEnvio(form);
    });

    const pagina = document.body.dataset.page || "";
    if (pagina === "inicio") initHome();
    else if (pagina === "propiedades") initListados();
    else if (pagina === "propiedad") initDetalle();

    sincronizarFavoritos();
  });
})();
