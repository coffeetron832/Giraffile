// ui.js - Manejo de la interfaz, pasos del asistente, compresión ZIP y vista previa

/* =========================================================
   Utilidades
   ========================================================= */

// localStorage puede lanzar una excepción (navegación privada, cookies bloqueadas,
// navegadores integrados en apps). Nunca debe impedir que la página arranque.
function leerAlmacenamiento(clave, porDefecto) {
    try {
        const valor = localStorage.getItem(clave);
        return valor === null ? porDefecto : valor;
    } catch (e) {
        return porDefecto;
    }
}

function guardarAlmacenamiento(clave, valor) {
    try {
        localStorage.setItem(clave, valor);
    } catch (e) {
        /* sin almacenamiento disponible: se ignora */
    }
}

function formatearTamano(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    const unidades = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = 0;
    let valor = bytes;
    while (valor >= 1024 && i < unidades.length - 1) {
        valor /= 1024;
        i++;
    }
    const decimales = i === 0 ? 0 : (valor >= 100 ? 0 : (valor >= 10 ? 1 : 2));
    return `${valor.toFixed(decimales)} ${unidades[i]}`;
}

// El cifrado del enlace (secreto, derivación de claves, AES-GCM) está en core.js.

let generandoEnlace = false;      // true solo mientras se prepara el archivo
let temporizadorCopia = null;

function liberarGeneracion() {
    generandoEnlace = false;
    const btn = document.getElementById('btnGenerar');
    if (btn) btn.disabled = false;
}

/* =========================================================
   Arranque
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const dropZone = document.getElementById('dropZone');
    if (dropZone) {
        ['dragover', 'dragleave', 'drop'].forEach(evtName => {
            dropZone.addEventListener(evtName, e => e.preventDefault());
        });
        dropZone.addEventListener('dragover', () => dropZone.classList.add('drop-zone--over'));
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drop-zone--over'));
        dropZone.addEventListener('drop', (e) => {
            dropZone.classList.remove('drop-zone--over');
            if (e.dataTransfer && e.dataTransfer.files.length) manejarSeleccionArchivo(e.dataTransfer);
        });
    }

    // Soltar un archivo fuera de la zona haría que el navegador lo abra en esta pestaña
    // y se perdería lo que ya se había preparado.
    ['dragover', 'drop'].forEach(evtName => {
        window.addEventListener(evtName, (e) => {
            if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
                e.preventDefault();
            }
        });
    });

    // Botones "✕" de la lista de archivos (delegación: no hay handlers inline)
    const lista = document.getElementById('listaArchivos');
    if (lista) {
        lista.addEventListener('click', (e) => {
            const btn = e.target.closest('.file-remove');
            if (!btn) return;
            e.stopPropagation();
            quitarArchivoDeCola(Number(btn.dataset.index));
        });
    }
});

// addEventListener (no window.onload =) para no pisar otro "onload" de los demás scripts
window.addEventListener('load', () => {
    currentLang = leerAlmacenamiento('girafile-lang', 'es');
    if (typeof i18n !== 'undefined' && !i18n[currentLang]) currentLang = 'es';
    document.documentElement.lang = currentLang;

    // Cada paso va por separado: si uno falla, los demás se ejecutan igual
    try {
        if (typeof aplicarTraduccion === 'function') aplicarTraduccion();
    } catch (e) {
        console.error('aplicarTraduccion:', e);
    }
    try {
        ejecutarLimpiezaGarbageCollector();
    } catch (e) {
        console.error('limpieza:', e);
    }
    try {
        verificarLinkCompartido();
    } catch (e) {
        console.error('verificarLinkCompartido:', e);
    }
});

/* =========================================================
   Asistente de pasos
   ========================================================= */

function irAlPaso(paso) {
    pasoActual = paso;

    const s1 = document.getElementById('step1');
    const s2 = document.getElementById('step2');
    const s3 = document.getElementById('step3');

    if (s1) s1.style.display = 'none';
    if (s2) s2.style.display = 'none';
    if (s3) s3.style.display = 'none';

    const pasoActivo = document.getElementById(`step${paso}`);
    if (pasoActivo) pasoActivo.style.display = 'block';

    // Al salir del paso 3 se puede volver a generar un enlace (y el botón vuelve a mostrarse)
    if (paso !== 3) {
        const btnGenerar = document.getElementById('btnGenerar');
        if (btnGenerar) {
            btnGenerar.style.display = '';
            if (!generandoEnlace) btnGenerar.disabled = false;
        }
    }

    for (let i = 1; i <= 3; i++) {
        const ind = document.getElementById(`indicatorStep${i}`);
        if (ind) {
            if (i === paso) {
                ind.style.opacity = '1';
                ind.style.color = 'var(--accent-color, #28a745)';
            } else if (i < paso) {
                ind.style.opacity = '0.8';
                ind.style.color = 'var(--text-color)';
            } else {
                ind.style.opacity = '0.4';
                ind.style.color = 'var(--text-color)';
            }
        }
    }

    // El logo del encabezado pasa a flecha de "volver" solo en el paso 1
    if (typeof actualizarBotonAtras === 'function') actualizarBotonAtras();
}

/* =========================================================
   Selección de archivos
   ========================================================= */

function manejarSeleccionArchivo(inputOrData) {
    const errorMsg = document.getElementById('errorMsg');
    const limiteContainer = document.getElementById('limiteContainer');
    const barreLimite = document.getElementById('barreLimite');
    const lblLimite = document.getElementById('lblLimite');
    const listaArchivos = document.getElementById('listaArchivos');
    const btnNext = document.getElementById('btnNextToStep2');
    const step1 = document.getElementById('step1');
    const t = i18n[currentLang];

    // Vale tanto el <input type=file> como un DataTransfer (arrastrar y soltar)
    const nuevosArchivos = inputOrData && inputOrData.files ? Array.from(inputOrData.files) : [];

    // Se vacía el <input> para poder volver a elegir el mismo archivo después de quitarlo
    // (si no, el navegador no dispara "change" con la misma selección).
    if (typeof HTMLInputElement !== 'undefined' && inputOrData instanceof HTMLInputElement) {
        inputOrData.value = '';
    }

    // Sin duplicados: mismo nombre, tamaño y fecha de modificación
    nuevosArchivos.forEach(f => {
        const yaEsta = coleccionArchivos.some(x =>
            x.name === f.name && x.size === f.size && x.lastModified === f.lastModified);
        if (!yaEsta) coleccionArchivos.push(f);
    });

    const hayArchivos = coleccionArchivos.length > 0;
    // El CSS usa esta clase para poner la lista al lado de la zona de arrastre
    if (step1) step1.classList.toggle('has-files', hayArchivos);

    if (!hayArchivos) {
        if (limiteContainer) limiteContainer.style.display = "none";
        if (btnNext) btnNext.style.display = "none";
        if (errorMsg) errorMsg.innerText = "";
        archivoCargado = null;
        if (typeof aplicarTraduccion === 'function') aplicarTraduccion();
        return;
    }

    const tamanoTotalBytes = coleccionArchivos.reduce((acc, file) => acc + file.size, 0);
    const porcentajeUso = (tamanoTotalBytes / MAX_SIZE_BYTES) * 100;

    if (limiteContainer) limiteContainer.style.display = "block";
    if (barreLimite) barreLimite.value = Math.min(porcentajeUso, 100);
    if (lblLimite) {
        lblLimite.innerHTML = `${escaparHTML(t.spaceLabel || 'Espacio usado:')} <strong>${formatearTamano(tamanoTotalBytes)}</strong> / ${formatearTamano(MAX_SIZE_BYTES)}`;
    }

    if (listaArchivos) {
        listaArchivos.innerHTML = "";
        coleccionArchivos.forEach((file, index) => {
            const li = document.createElement('li');

            const nombre = document.createElement('span');
            nombre.className = 'file-name';
            nombre.textContent = file.name;
            nombre.title = file.name;

            const tamano = document.createElement('span');
            tamano.className = 'file-size';
            tamano.textContent = formatearTamano(file.size);

            const quitar = document.createElement('button');
            quitar.type = 'button';
            quitar.className = 'file-remove';
            quitar.dataset.index = String(index);
            quitar.textContent = '✕';
            quitar.setAttribute('aria-label', `${t.removeFile || 'Quitar'}: ${file.name}`);

            li.append(nombre, tamano, quitar);
            listaArchivos.appendChild(li);
        });
    }

    if (tamanoTotalBytes > MAX_SIZE_BYTES) {
        const input = document.getElementById('fileInput');
        if (input) input.value = "";
        archivoCargado = null;
        if (errorMsg) errorMsg.innerText = t.errNotAllowed;
        if (barreLimite) barreLimite.style.setProperty("accent-color", "red");
        if (btnNext) btnNext.style.display = "none";
    } else {
        if (errorMsg) errorMsg.innerText = "";
        if (barreLimite) barreLimite.style.setProperty("accent-color", "var(--accent-color, #28a745)");

        archivoCargado = {
            name: coleccionArchivos.length === 1 ? coleccionArchivos[0].name : `Giraffile_Package_${Date.now()}.zip`,
            esMultiple: coleccionArchivos.length > 1,
            size: tamanoTotalBytes,
            type: coleccionArchivos.length === 1 ? coleccionArchivos[0].type : "application/zip"
        };
        if (typeof aplicarTraduccion === 'function') aplicarTraduccion();

        if (btnNext) btnNext.style.display = 'block';
    }
}

function quitarArchivoDeCola(index) {
    if (!Number.isInteger(index) || index < 0 || index >= coleccionArchivos.length) return;
    coleccionArchivos.splice(index, 1);
    manejarSeleccionArchivo({ files: [] });
}

// Deja la parte de envío como recién abierta (la llama resetearParaNuevoEnvio de index.html)
function reiniciarEstadoEnvio() {
    coleccionArchivos = [];
    manejarSeleccionArchivo({ files: [] });

    if (typeof intervaloTemporizador !== 'undefined' && intervaloTemporizador) {
        clearInterval(intervaloTemporizador);
        intervaloTemporizador = null;
    }
    if (typeof objetoUrlActivo !== 'undefined' && objetoUrlActivo) {
        URL.revokeObjectURL(objetoUrlActivo);
        objetoUrlActivo = null;
    }
    liberarGeneracion();
}

/* =========================================================
   Generar enlace
   ========================================================= */

async function generarLink() {
    const t = i18n[currentLang];
    if (!archivoCargado || coleccionArchivos.length === 0) {
        if (document.getElementById('errorMsg')) document.getElementById('errorMsg').innerText = t.errNoFile;
        return;
    }

    // El enlace lleva la clave de cifrado: sin WebCrypto (se necesita https) no se puede compartir
    if (!criptoDisponible()) {
        const salida = document.getElementById('output');
        if (salida) {
            salida.innerHTML = `<p class="error">${escaparHTML(t.errCrypto || 'Este navegador no permite el cifrado necesario. Abre Giraffile desde una conexión segura (https).')}</p>`;
        }
        return;
    }

    const btnGenerar = document.getElementById('btnGenerar');
    // Un doble clic creaba dos enlaces y dos conexiones P2P
    if (generandoEnlace || (btnGenerar && btnGenerar.disabled)) return;

    const outputDiv = document.getElementById('output');
    if (!outputDiv) return;

    generandoEnlace = true;
    if (btnGenerar) btnGenerar.disabled = true;

    outputDiv.innerHTML = `
        <div id="localPrepContainer" class="prep-box">
            <p id="localPrepText" class="prep-text">${escaparHTML(t.descifrando)}</p>
            <progress id="localPrepBar" max="100"></progress>
        </div>
    `;

    const prepBar = document.getElementById('localPrepBar');
    const prepText = document.getElementById('localPrepText');

    const duracionSegundos = parseInt(document.getElementById('expiry').value, 10);

    let blobFinalParaGuardar = null;
    let idUnico = null;      // ID del peer: un hash, no el secreto
    let claves = null;
    let hashEnlace = null;   // lo que va tras el # del enlace: contiene el secreto

    try {
        const secreto = generarSecretoEnlace();
        claves = await derivarClavesEnlace(secreto);
        idUnico = claves.peerId;
        hashEnlace = PREFIJO_ENLACE + bytesABase64Url(secreto);

        if (archivoCargado.esMultiple) {
            if (typeof JSZip === 'undefined') throw new Error('JSZip no está disponible');

            const zip = new JSZip();
            const usados = new Set();
            coleccionArchivos.forEach(archivo => {
                let nombre = archivo.name;
                if (usados.has(nombre)) {
                    const punto = nombre.lastIndexOf('.');
                    const base = punto > 0 ? nombre.slice(0, punto) : nombre;
                    const ext = punto > 0 ? nombre.slice(punto) : '';
                    let n = 1;
                    // El bucle evita pisar un archivo que ya se llame "nombre (1).ext"
                    do {
                        nombre = `${base} (${n++})${ext}`;
                    } while (usados.has(nombre));
                }
                usados.add(nombre);
                zip.file(nombre, archivo);
            });

            blobFinalParaGuardar = await zip.generateAsync({ type: "blob" }, (metadata) => {
                const porcentajeCompresion = Math.floor(metadata.percent);
                if (prepBar) prepBar.value = porcentajeCompresion;
                if (prepText) prepText.innerText = `${t.descifrando} (${porcentajeCompresion}%)`;
            });
        } else {
            // Un solo archivo no se procesa: se guarda tal cual. La barra queda indeterminada
            // (antes era un avance inventado que se detenía en 95%).
            if (prepBar) prepBar.removeAttribute('value');
            blobFinalParaGuardar = coleccionArchivos[0];
        }

        archivoCargado.size = blobFinalParaGuardar.size;

        const payload = {
            id: idUnico,
            t: Math.floor(Date.now() / 1000),
            d: duracionSegundos,
            name: archivoCargado.name,
            type: archivoCargado.type,
            size: blobFinalParaGuardar.size,
            blob: blobFinalParaGuardar
        };

        const falloDB = function () {
            outputDiv.innerHTML = `<p class="error">${escaparHTML(t.errLocalDB)}</p>`;
            liberarGeneracion();
        };

        abrirDB(function (db) {
            try {
                const transaction = db.transaction([STORE_NAME], "readwrite");
                transaction.objectStore(STORE_NAME).put(payload);

                transaction.oncomplete = function () {
                    if (prepBar) prepBar.value = 100;
                    if (prepText) prepText.innerText = `${t.descifrando} (100%)`;

                    setTimeout(() => {
                        const origen = window.location.origin === "null" ? "file://" : window.location.origin;
                        const link = origen + window.location.pathname + "#" + hashEnlace;

                        mostrarEnlaceGenerado(outputDiv, link, t);
                        generandoEnlace = false;   // el botón sigue desactivado hasta salir del paso 3

                        inicializarTransmisionP2P(idUnico, payload, claves.clave);

                        const chequeoExpiracionEmisor = setInterval(() => {
                            const ahora = Math.floor(Date.now() / 1000);
                            if (ahora > (payload.t + payload.d + 900)) {
                                clearInterval(chequeoExpiracionEmisor);
                                eliminarArchivoDB(idUnico);
                                if (peerInstance && peerInstance.id === idUnico) {
                                    peerInstance.destroy();
                                    peerInstance = null;
                                }
                            }
                        }, 5000);
                    }, 200);
                };

                // Sin cuota o sin permiso, la transacción se aborta (no siempre dispara "error")
                transaction.onerror = falloDB;
                transaction.onabort = falloDB;
            } catch (err) {
                console.error(err);
                falloDB();
            }
        }, falloDB);   // 2.º argumento: qué hacer si IndexedDB no se puede abrir

    } catch (err) {
        console.error(err);
        outputDiv.innerHTML = `<p class="error">${escaparHTML(t.errCompress || 'Error al comprimir los archivos:')} ${escaparHTML(err.message)}</p>`;
        liberarGeneracion();
    }
}

function mostrarEnlaceGenerado(outputDiv, link, t) {
    outputDiv.innerHTML = '';

    const exito = document.createElement('p');
    exito.className = 'success-msg';
    exito.textContent = t.successLink;

    // Aviso aparte, en tono normal: antes todo iba junto en un párrafo verde en negrita
    const nota = document.createElement('p');
    nota.className = 'note-msg';
    nota.textContent = t.linkWarning || '';

    const area = document.createElement('textarea');
    area.id = 'copyTarget';
    area.readOnly = true;
    area.value = link;
    area.addEventListener('click', () => area.select());

    const btnCopiar = document.createElement('button');
    btnCopiar.type = 'button';
    btnCopiar.className = 'btn btn-primary btn-block';
    btnCopiar.id = 'btnCopiar';
    btnCopiar.textContent = t.btnCopy;
    btnCopiar.addEventListener('click', copiarAlPortapapeles);

    outputDiv.append(exito);
    if (nota.textContent) outputDiv.append(nota);
    outputDiv.append(area, btnCopiar);

    // Ya hay enlace: el botón principal es "Copiar"; generar otro se hace volviendo atrás
    const btnGenerarVisible = document.getElementById('btnGenerar');
    if (btnGenerarVisible) btnGenerarVisible.style.display = 'none';

    if (typeof QRCode !== 'undefined') {
        const qrWrapper = document.createElement('div');
        qrWrapper.id = 'qrWrapper';

        // Siempre negro sobre blanco y con margen: con los colores del tema (claro sobre
        // oscuro) muchos lectores de QR no lo reconocen.
        const qrBox = document.createElement('div');
        qrBox.className = 'qr-box';
        qrWrapper.appendChild(qrBox);

        const qrCaption = document.createElement('p');
        qrCaption.className = 'qr-caption';
        qrCaption.textContent = t.qrLabel;

        outputDiv.appendChild(qrWrapper);
        new QRCode(qrBox, {
            text: link,
            width: 200,
            height: 200,
            colorDark: '#000000',
            colorLight: '#ffffff'
        });

        qrWrapper.appendChild(qrCaption);
    }
}

async function copiarAlPortapapeles() {
    const t = i18n[currentLang];
    const copyText = document.getElementById("copyTarget");
    const btn = document.getElementById("btnCopiar");
    if (!copyText || !btn) return;

    copyText.select();

    let copiado = false;
    try {
        await navigator.clipboard.writeText(copyText.value);
        copiado = true;
    } catch (e) {
        // Sin permiso o sin contexto seguro (por ejemplo file://): método antiguo
        try {
            copiado = document.execCommand('copy');
        } catch (e2) {
            copiado = false;
        }
    }

    // Si no se pudo copiar no se avisa de éxito; el texto queda seleccionado para Ctrl/Cmd+C
    if (!copiado) return;

    btn.textContent = t.btnCopied;
    btn.classList.add('btn-ok');
    clearTimeout(temporizadorCopia);
    temporizadorCopia = setTimeout(() => {
        btn.textContent = t.btnCopy;
        btn.classList.remove('btn-ok');
    }, 2000);
}

/* =========================================================
   Vista del archivo (receptor / enlace abierto)
   ========================================================= */

function activarVistaInferior() {
    if (typeof mostrarCarga === 'function') {
        mostrarCarga();
    } else {
        const vBanner = document.getElementById('viewBanner');
        const vUpload = document.getElementById('viewUpload');
        if (vBanner && vUpload) {
            vBanner.classList.add('hidden-view');
            vUpload.classList.remove('hidden-view', 'fade-in-down');
            vUpload.classList.add('fade-in-up');
        }
    }
}

function verificarLinkCompartido() {
    const hash = window.location.hash.substring(1);
    if (!hash) return;

    const mainWrapper = document.getElementById('main-wrapper');
    const previewDiv = document.getElementById('preview');
    const contentDiv = document.getElementById('fileContent');
    const metaDiv = document.getElementById('fileMeta');
    const t = i18n[currentLang];

    // Enlaces del formato anterior (#file_...): no son compatibles con el cifrado y caducaban en minutos
    if (hash.startsWith('file_')) {
        activarVistaInferior();
        if (previewDiv) previewDiv.style.display = "block";
        if (typeof mostrarVistaPreview === 'function') mostrarVistaPreview();
        if (contentDiv) contentDiv.innerHTML = `<p class='error'>${escaparHTML(t.errExpired)}</p>`;
        return;
    }

    // Un enlace mal formado no se pasa ni a IndexedDB ni al servidor de señalización
    if (!PATRON_ENLACE_V2.test(hash)) return;
    const secreto = base64UrlABytes(hash.slice(PREFIJO_ENLACE.length));
    if (!secreto || secreto.length !== BYTES_SECRETO) return;

    activarVistaInferior();

    if (mainWrapper && previewDiv) {
        mainWrapper.prepend(previewDiv);
    }

    if (previewDiv) previewDiv.style.display = "block";
        if (typeof mostrarVistaPreview === 'function') mostrarVistaPreview();

    setTimeout(() => {
        if (previewDiv) previewDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);

    if (!criptoDisponible()) {
        if (contentDiv) {
            contentDiv.innerHTML = `<p class='error'>${escaparHTML(t.errCrypto || 'Este navegador no permite el cifrado necesario. Abre Giraffile desde una conexión segura (https).')}</p>`;
        }
        return;
    }

    derivarClavesEnlace(secreto).then(function (claves) {
        // La copia local (si existe) y la conexión P2P se identifican por el hash, no por el secreto
        const peerId = claves.peerId;
        const recibirPorP2P = function () {
            conectarYDescargarP2P(peerId, contentDiv, metaDiv, previewDiv, claves.clave);
        };

        abrirDB(function (db) {
            const transaction = db.transaction([STORE_NAME], "readonly");
            const request = transaction.objectStore(STORE_NAME).get(peerId);

            request.onsuccess = function (e) {
                const data = e.target.result;

                if (!data) {
                    recibirPorP2P();
                    return;
                }

                const ahoraInicial = Math.floor(Date.now() / 1000);
                if (ahoraInicial > (data.t + data.d)) {
                    eliminarArchivoDB(peerId);
                    if (contentDiv) contentDiv.innerHTML = `<p class='error'>${escaparHTML(t.errExpired)}</p>`;
                    return;
                }

                renderizarVistaArchivo(data, contentDiv, metaDiv, previewDiv);
            };

            // Si no se puede leer la base local, igualmente se intenta recibir por P2P
            request.onerror = recibirPorP2P;
        }, recibirPorP2P);   // sin IndexedDB no hay copia local: se intenta recibir directamente
    }).catch(function (err) {
        console.error(err);
        if (contentDiv) contentDiv.innerHTML = `<p class='error'>${escaparHTML(t.errDecrypt || t.errNoExist)}</p>`;
    });
}

function renderizarVistaArchivo(data, contentDiv, metaDiv, previewDiv) {
    const t = i18n[currentLang];

    activarVistaInferior();
    if (previewDiv) previewDiv.style.display = "block";
        if (typeof mostrarVistaPreview === 'function') mostrarVistaPreview();

    // En un envío P2P estos datos los decide quien envía: no se asume que sean cadenas
    const nombreArchivo = String(data.name || '');
    const tipoArchivo = String(data.type || '');
    const nombreMin = nombreArchivo.toLowerCase();

    if (metaDiv) {
        metaDiv.style.display = '';   // si un temporizador anterior lo ocultó, se vuelve a mostrar
        metaDiv.innerHTML = `<strong>${escaparHTML(t.fileLabel)}</strong> ${escaparHTML(nombreArchivo)} (${formatearTamano(data.size)})`;
    }

    const timerGroup = document.getElementById('timerGroup');
    const lifeBar = document.getElementById('lifeBar');
    const timeString = document.getElementById('timeString');
    if (timerGroup) timerGroup.style.display = "block";

    if (intervaloTemporizador) clearInterval(intervaloTemporizador);

    const actualizarTemporizador = function () {
        const ahora = Math.floor(Date.now() / 1000);
        const tiempoTranscurrido = ahora - data.t;
        const tiempoRestante = data.d - tiempoTranscurrido;

        if (tiempoRestante <= 0) {
            clearInterval(intervaloTemporizador);
            intervaloTemporizador = null;   // permite saber, justo después, que ya expiró
            eliminarArchivoDB(data.id);
            if (objetoUrlActivo) {
                URL.revokeObjectURL(objetoUrlActivo);
                objetoUrlActivo = null;
            }
            if (timerGroup) timerGroup.style.display = "none";
            if (metaDiv) metaDiv.style.display = "none";
            if (contentDiv) contentDiv.innerHTML = `<p class='error'>${escaparHTML(t.errTimeOut)}</p>`;
            const btnDescarga = document.getElementById('btnDescargaDirecta');
            if (btnDescarga) btnDescarga.style.display = 'none';
            return;
        }

        if (lifeBar) lifeBar.value = (tiempoRestante / data.d) * 100;
        const minutes = Math.floor(tiempoRestante / 60);
        const segundos = tiempoRestante % 60;
        if (timeString) timeString.innerText = `${minutes.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    };

    intervaloTemporizador = setInterval(actualizarTemporizador, 1000);
    actualizarTemporizador();   // sin esperar un segundo para mostrar la cuenta

    // Si el primer cálculo ya detectó que expiró, no se muestra ni se ofrece el archivo
    if (!intervaloTemporizador) return;

    if (objetoUrlActivo) {
        URL.revokeObjectURL(objetoUrlActivo);
    }
    objetoUrlActivo = URL.createObjectURL(data.blob);
    const urlObjeto = objetoUrlActivo;

    if (!contentDiv) return;

    const permiteVistaPrevia = data.size <= MAX_PREVIEW_SIZE_BYTES;

    if (permiteVistaPrevia && tipoArchivo.startsWith("image/")) {
        contentDiv.innerHTML = `<img src="${urlObjeto}" style="max-width:100%; height:auto; border-radius: 4px; display: block; margin-left: auto; margin-right: auto;">`;
    } else if (permiteVistaPrevia && tipoArchivo === "application/pdf") {
        contentDiv.innerHTML = `<embed src="${urlObjeto}" type="application/pdf" width="100%" height="450px" style="border-radius: 4px;">`;
    } else if (permiteVistaPrevia && (tipoArchivo.startsWith("text/") || nombreMin.endsWith(".json") || nombreMin.endsWith(".js") || nombreMin.endsWith(".css"))) {
        const bytesVistaPrevia = 50 * 1024;
        const fragmentoSeguro = data.blob.slice(0, bytesVistaPrevia);
        const lectorTexto = new FileReader();

        lectorTexto.onload = function (evt) {
            let textoFormateado = escaparHTML(evt.target.result);

            if (data.size > bytesVistaPrevia) {
                textoFormateado += `\n\n${t.textTruncated || ''}`;
            }

            contentDiv.innerHTML = `
                <pre style="white-space: pre-wrap; background: var(--timer-bg); padding: 10px; border-radius: 4px; max-height: 300px; overflow-y: auto; font-family: monospace; font-size: 0.9em; text-align:left;">${textoFormateado}</pre>
            `;
        };
        lectorTexto.readAsText(fragmentoSeguro);
    } else {
        contentDiv.innerHTML = `
            <div style="background: var(--timer-bg); padding: 25px; border-radius: 4px; text-align: center;">
                <p style="font-size: 0.95em; color: var(--text-color); margin-bottom: 15px;">${escaparHTML(t.noPreviewNotice)}</p>
                <strong style="word-break: break-all; font-size: 1.1em; display: block; color: var(--text-color);">${escaparHTML(nombreArchivo)}</strong>
            </div>
        `;
    }

    const btnDescarga = document.getElementById('btnDescargaDirecta');
    if (btnDescarga) {
        btnDescarga.href = urlObjeto;
        btnDescarga.download = nombreArchivo;
        btnDescarga.innerText = t.btnDownload;
        btnDescarga.style.display = 'block';
    }
}

/* =========================================================
   Aviso legal
   ========================================================= */

function abrirDisclaimer(event) {
    if (event) event.preventDefault();
    const t = i18n[currentLang];
    const modal = document.getElementById('modalDisclaimer');
    const contenido = document.getElementById('disclaimerContenido');

    if (modal && contenido) {
        contenido.innerHTML = `
            <h2 style="margin-top: 0; color: var(--text-color);">${t.disclaimerTitle}</h2>
            <hr style="border: 0; border-top: 1px solid var(--timer-bg); margin: 15px 0;">
            <div style="color: var(--text-color); font-size: 0.95em; text-align: left; line-height: 1.5;">
                ${t.disclaimerBody}
            </div>
        `;
        modal.style.display = 'flex';
    }
}

function cerrarDisclaimer() {
    const modal = document.getElementById('modalDisclaimer');
    if (modal) modal.style.display = 'none';
}

// El cierre con clic en el fondo y con Escape ya lo cablea index.html