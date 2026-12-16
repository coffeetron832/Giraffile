/* app.js - Lógica de interfaz de index.html (vistas y cableado de eventos).
   Estaba en dos bloques <script> dentro del HTML; se movió aquí para que la política de
   seguridad (CSP) pueda prohibir los scripts en línea. */

/* ---------- Selector de idioma (lista desplegable propia) ---------- */

function iniciarMenuIdioma() {
    const menu = document.getElementById('langMenu');
    const boton = document.getElementById('langBtn');
    const lista = document.getElementById('langList');
    if (!menu || !boton || !lista) return;

    const opciones = () => Array.from(lista.querySelectorAll('[role="option"]'));
    const estaAbierto = () => menu.classList.contains('is-open');

    const abrir = (enfocar) => {
        menu.classList.add('is-open');
        boton.setAttribute('aria-expanded', 'true');
        if (enfocar) {
            const actual = lista.querySelector('[aria-selected="true"]') || opciones()[0];
            if (actual) actual.focus();
        }
    };
    const cerrar = (devolverFoco) => {
        menu.classList.remove('is-open');
        boton.setAttribute('aria-expanded', 'false');
        if (devolverFoco) boton.focus();
    };
    const elegir = (opcion) => {
        if (opcion && typeof changeLanguage === 'function') changeLanguage(opcion.dataset.lang);
        cerrar(true);
    };

    boton.addEventListener('click', () => (estaAbierto() ? cerrar(false) : abrir(false)));
    boton.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            abrir(true);
        }
    });

    lista.addEventListener('click', (e) => {
        const opcion = e.target.closest('[role="option"]');
        if (opcion) elegir(opcion);
    });
    lista.addEventListener('keydown', (e) => {
        const items = opciones();
        const i = items.indexOf(document.activeElement);
        let destino = null;
        if (e.key === 'ArrowDown') destino = items[(i + 1) % items.length];
        else if (e.key === 'ArrowUp') destino = items[(i - 1 + items.length) % items.length];
        else if (e.key === 'Home') destino = items[0];
        else if (e.key === 'End') destino = items[items.length - 1];
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(items[i]); return; }
        else if (e.key === 'Escape') { e.preventDefault(); cerrar(true); return; }
        else if (e.key === 'Tab') { cerrar(false); return; }
        if (destino) { e.preventDefault(); destino.focus(); }
    });

    // Clic fuera de la lista: se cierra
    document.addEventListener('click', (e) => {
        if (estaAbierto() && !menu.contains(e.target)) cerrar(false);
    });
    // Escape con el foco en el botón
    boton.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && estaAbierto()) { e.preventDefault(); cerrar(false); }
    });
}

/* ---------- Vistas (funciones globales: también las pueden llamar los demás .js) ---------- */

// Sección elegida en el menú: se mantiene marcada hasta que la persona haga scroll por su cuenta
// (si la página es corta, la sección elegida puede no llegar nunca a la parte alta)
let seccionForzada = null;

function ocultarHome() {
    seccionForzada = null;
    const brandHero = document.getElementById('brandHeroContainer');
    const navBtns = document.getElementById('heroNavButtons');
    const formatIcons = document.getElementById('heroFormatIcons');
    const secciones = document.getElementById('homeSections');
    const verMas = document.getElementById('heroMore');

    if (verMas) verMas.style.display = 'none';
    if (brandHero) brandHero.style.display = 'none';
    if (navBtns) navBtns.style.display = 'none';
    if (formatIcons) formatIcons.style.display = 'none';
    // Quien envía o recibe un archivo no necesita ver las secciones informativas
    if (secciones) secciones.classList.add('hidden-view');
    marcarSeccionActiva(null);
}

function mostrarCarga() {
    ocultarHome();
    const vBanner = document.getElementById('viewBanner');
    const vUpload = document.getElementById('viewUpload');

    vBanner.classList.add('hidden-view');
    vUpload.classList.remove('hidden-view', 'fade-in-down');
    vUpload.classList.add('fade-in-up');

    if (typeof irAlPaso === 'function') irAlPaso(1);
    actualizarBotonAtras();
}

function mostrarBanner() {
    ocultarHome();
    const vBanner = document.getElementById('viewBanner');
    const vUpload = document.getElementById('viewUpload');

    vUpload.classList.add('hidden-view');
    vBanner.classList.remove('hidden-view', 'fade-in-up');
    vBanner.classList.add('fade-in-down');

    const infoBox = document.getElementById('infoBoxContainer');
    if (infoBox) infoBox.classList.add('active');
    actualizarBotonAtras();
}

function volverInicio() {
    seccionForzada = null;
    const brandHero = document.getElementById('brandHeroContainer');
    const navBtns = document.getElementById('heroNavButtons');
    const formatIcons = document.getElementById('heroFormatIcons');
    const vBanner = document.getElementById('viewBanner');
    const vUpload = document.getElementById('viewUpload');
    const secciones = document.getElementById('homeSections');
    const verMas = document.getElementById('heroMore');

    if (verMas) verMas.style.display = '';
    if (brandHero) brandHero.style.display = 'block';
    if (formatIcons) formatIcons.style.display = 'flex';
    if (navBtns) navBtns.style.display = 'flex';
    if (secciones) secciones.classList.remove('hidden-view');

    if (vBanner) vBanner.classList.add('hidden-view');
    if (vUpload) vUpload.classList.add('hidden-view');
    actualizarBotonAtras();
}

// Al mostrar el archivo recibido (o el enlace abierto): oculta el panel de carga y la portada
// y ofrece "enviar otro". Antes lo hacía un MutationObserver vigilando #preview.
function mostrarVistaPreview() {
    const uploadSection = document.getElementById('upload-section');
    const sendAnotherContainer = document.getElementById('sendAnotherContainer');
    const vUpload = document.getElementById('viewUpload');

    if (uploadSection) uploadSection.classList.add('hidden-view');
    if (sendAnotherContainer) sendAnotherContainer.style.display = 'block';
    ocultarHome();
    if (vUpload) vUpload.classList.remove('hidden-view');
    actualizarBotonAtras();
}

function resetearParaNuevoEnvio() {
    if (typeof reiniciarEstadoEnvio === 'function') reiniciarEstadoEnvio();

    const uploadSection = document.getElementById('upload-section');
    const previewSection = document.getElementById('preview');
    const sendAnotherContainer = document.getElementById('sendAnotherContainer');
    const fileInput = document.getElementById('fileInput');
    const output = document.getElementById('output');
    const fileContent = document.getElementById('fileContent');
    const fileMeta = document.getElementById('fileMeta');
    const btnDescarga = document.getElementById('btnDescargaDirecta');
    const limiteContainer = document.getElementById('limiteContainer');

    if (previewSection) previewSection.style.display = 'none';
    if (sendAnotherContainer) sendAnotherContainer.style.display = 'none';
    if (btnDescarga) btnDescarga.style.display = 'none';
    if (uploadSection) uploadSection.classList.remove('hidden-view');

    if (fileInput) fileInput.value = '';
    if (output) output.innerHTML = '';
    if (fileContent) fileContent.innerHTML = '';
    if (fileMeta) fileMeta.innerHTML = '';
    if (limiteContainer) limiteContainer.style.display = 'none';

    mostrarCarga();
}

/* ---------- Botón "volver" del encabezado ---------- */

// En la vista de beneficios y en el paso 1 (antes de generar el enlace) el logo del encabezado
// se convierte en una flecha izquierda que lleva al inicio; en el resto de pantallas es el logo.
function actualizarBotonAtras() {
    const header = document.getElementById('siteHeader');
    const enlace = document.getElementById('topLogoLink');
    if (!header || !enlace) return;

    const vBanner = document.getElementById('viewBanner');
    const vUpload = document.getElementById('viewUpload');
    const panel = document.getElementById('upload-section');
    const paso1 = document.getElementById('step1');

    const enBeneficios = !!vBanner && !vBanner.classList.contains('hidden-view');
    const enPaso1 = !!vUpload && !vUpload.classList.contains('hidden-view') &&
        !!panel && !panel.classList.contains('hidden-view') &&
        !!paso1 && paso1.style.display !== 'none';
    const activo = enBeneficios || enPaso1;

    header.classList.toggle('is-back', activo);
    if (activo) {
        const t = (typeof i18n !== 'undefined' && typeof currentLang !== 'undefined' && i18n[currentLang]) || {};
        const texto = t.backHome || 'Volver al inicio';
        enlace.setAttribute('aria-label', texto);
        enlace.setAttribute('data-tooltip', texto);
    } else {
        enlace.removeAttribute('aria-label');
        enlace.removeAttribute('data-tooltip');
    }
}

/* ---------- Encabezado: menú de secciones ---------- */

function cerrarMenu() {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('navToggle');
    if (header) header.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function alternarMenu() {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('navToggle');
    if (!header || !toggle) return;
    const abierto = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
}

// Lleva hasta una sección de la portada. Si se estaba enviando o recibiendo un archivo,
// primero se vuelve al inicio (las secciones están ocultas mientras tanto).
function irASeccion(id) {
    cerrarMenu();
    const secciones = document.getElementById('homeSections');
    if (secciones && secciones.classList.contains('hidden-view')) volverInicio();

    const destino = document.getElementById(id);
    if (!destino) return;
    seccionForzada = id;
    marcarSeccionActiva(id);
    const sinAnimacion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Se espera un fotograma para que el navegador calcule la posición tras mostrar las secciones
    requestAnimationFrame(() => {
        destino.scrollIntoView({ behavior: sinAnimacion ? 'auto' : 'smooth', block: 'start' });
    });
}

// Resalta en el menú la sección que se está viendo (aria-current)
function marcarSeccionActiva(id) {
    document.querySelectorAll('#siteNav a[data-arg]').forEach((a) => {
        if (id && a.dataset.arg === id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
    });
}

/* ---------- Cableado de eventos (sin handlers inline) ---------- */
(function () {
    'use strict';

    const $ = (id) => document.getElementById(id);

    // Las funciones de los demás .js se resuelven al momento del clic,
    // así da igual el orden de carga y funcionan aunque estén declaradas con const/let.
    const actions = {
        irAlPaso: (el) => { if (typeof irAlPaso === 'function') irAlPaso(Number(el.dataset.arg)); },
        generarLink: () => { if (typeof generarLink === 'function') generarLink(); },
        cerrarDisclaimer: () => { if (typeof cerrarDisclaimer === 'function') cerrarDisclaimer(); },
        abrirDisclaimer: () => { if (typeof abrirDisclaimer === 'function') abrirDisclaimer(); },
        mostrarBanner: () => mostrarBanner(),
        mostrarCarga: () => mostrarCarga(),
        volverInicio: () => { cerrarMenu(); volverInicio(); window.scrollTo(0, 0); },
        resetearParaNuevoEnvio: () => resetearParaNuevoEnvio(),
        irASeccion: (el) => irASeccion(el.dataset.arg),
        alternarMenu: () => alternarMenu()
    };

    document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-action]');
        if (el) {
            const run = actions[el.dataset.action];
            if (run) {
                if (el.tagName === 'A') e.preventDefault();
                run(el);
            }
            return;
        }
        // Clic fuera del menú abierto: se cierra
        const header = $('siteHeader');
        if (header && header.classList.contains('nav-open') && !e.target.closest('#siteHeader')) cerrarMenu();
    });

    document.addEventListener('DOMContentLoaded', () => {
        const fileInput = $('fileInput');
        const dropZone = $('dropZone');
        const modal = $('modalDisclaimer');

        iniciarMenuIdioma();

        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                if (typeof manejarSeleccionArchivo === 'function') manejarSeleccionArchivo(e.currentTarget);
            });
        }

        // Zona de arrastre accesible: clic, Enter y Espacio abren el selector de archivos
        if (dropZone && fileInput) {
            dropZone.addEventListener('click', (e) => {
                if (e.target === fileInput) return;
                fileInput.click();
            });
            dropZone.addEventListener('keydown', (e) => {
                if ((e.key === 'Enter' || e.key === ' ') && e.target === dropZone) {
                    e.preventDefault();
                    fileInput.click();
                }
            });
        }

        // Escape: cierra el modal de aviso legal y, si no, el menú de secciones
        const modalAbierto = () => modal && window.getComputedStyle(modal).display !== 'none';
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            if (modalAbierto()) actions.cerrarDisclaimer();
            else cerrarMenu();
        });
        // Modal: cerrar también haciendo clic en el fondo
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) actions.cerrarDisclaimer();
            });
        }

        // Al pasar a una pantalla ancha, el menú desplegable se reinicia
        window.addEventListener('resize', () => {
            if (window.innerWidth > 860) cerrarMenu();
        });

        // Resalta en el menú la sección que se está leyendo (solo mientras se ve la portada):
        // la última cuyo borde superior ya pasó el 35 % de la pantalla; al llegar al final
        // de la página, la última sección.
        const secciones = Array.from(document.querySelectorAll('.home-section'));
        let pendiente = false;
        const actualizarSeccionActiva = () => {
            pendiente = false;
            if (seccionForzada) return;
            const contenedor = $('homeSections');
            if (!contenedor || contenedor.classList.contains('hidden-view')) { marcarSeccionActiva(null); return; }
            let actual = null;
            secciones.forEach((sec) => {
                if (sec.getBoundingClientRect().top <= window.innerHeight * 0.35) actual = sec.id;
            });
            const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            if (alFinal && secciones.length && actual) actual = secciones[secciones.length - 1].id;
            marcarSeccionActiva(actual);
        };
        // Si la persona desplaza la página ella misma, vuelve el cálculo automático
        ['wheel', 'touchstart', 'keydown'].forEach((ev) => {
            window.addEventListener(ev, () => { seccionForzada = null; }, { passive: true });
        });
        window.addEventListener('scroll', () => {
            if (!pendiente) { pendiente = true; requestAnimationFrame(actualizarSeccionActiva); }
        }, { passive: true });
        window.addEventListener('resize', actualizarSeccionActiva);

        // Si una librería externa no cargó, avisar en lugar de fallar en silencio
        const faltan = [];
        if (typeof Peer === 'undefined') faltan.push('PeerJS');
        if (typeof JSZip === 'undefined') faltan.push('JSZip');
        if (typeof QRCode === 'undefined') faltan.push('QRCode');
        const errorMsg = $('errorMsg');
        if (faltan.length && errorMsg) {
            const tr = (typeof i18n !== 'undefined' && typeof currentLang !== 'undefined' && i18n[currentLang]) || {};
            errorMsg.textContent = (tr.errLibs || 'No se pudieron cargar componentes necesarios. Revisa tu conexión y recarga la página.') +
                ' (' + faltan.join(', ') + ')';
        }

        // El estado del paso 1 (botón "Siguiente" y clase has-files) lo gestiona
        // manejarSeleccionArchivo() en ui.js.
    });
})();