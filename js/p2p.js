// p2p.js - Motor de transmisión P2P cifrado de extremo a extremo, flujo por chunks y guardado en disco
//
// PROTOCOLO v2
// El enlace lleva un secreto de 256 bits en el fragmento (#...), que ningún servidor recibe.
// De ese secreto se derivan (core.js) el ID del peer (un hash: es lo único que ve el servidor
// de señalización) y una clave AES-256-GCM. Todo lo que identifica al archivo viaja cifrado:
//
//   receptor -> emisor (sin datos, no se cifra):  { request: 'REQUEST_METADATA' | 'DOWNLOAD_FILE_STREAM'
//                                                            | 'FLOW_PAUSE' | 'FLOW_RESUME' }
//   emisor -> receptor:  { meta: true, iv, ct }            AAD "M"            nombre, tipo, tamaño, plazo
//                        { tid, i, iv, c }                 AAD "C|tid|i"      un bloque (i = 0, 1, 2...)
//                        { eof: true, tid, iv, ct }        AAD "E|tid"        nº de bloques y bytes totales
//                        { error: 'EXPIRED' | 'READ' }     sin cifrar (solo señala el fallo)
//
// El índice y el identificador de transferencia (tid) van autenticados: si alguien en el camino
// (por ejemplo, un servidor de señalización malicioso) altera, reordena, repite o recorta
// mensajes, el descifrado falla y la recepción se cancela.

function soportaGuardadoEnDisco() {
    return typeof window.showSaveFilePicker === 'function' && window.isSecureContext;
}

function tamanoLegible(bytes) {
    if (typeof formatearTamano === 'function') return formatearTamano(bytes);
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

// El enlace solo vale hasta t + d. Una transferencia que ya empezó sí se deja terminar.
// (Antes se aceptaban descargas hasta 15 minutos DESPUÉS de la caducidad que se muestra.)
function enlaceVigente(payload) {
    const ahora = Math.floor(Date.now() / 1000);
    return ahora <= (payload.t + payload.d);
}

function idTransferencia() {
    const b = new Uint8Array(8);
    crypto.getRandomValues(b);
    return Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
}

// PeerJS puede entregar los datos binarios como ArrayBuffer o como vista tipada
function aBytes(v) {
    if (v instanceof ArrayBuffer) return new Uint8Array(v);
    if (ArrayBuffer.isView(v)) return new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
    throw new Error('formato binario no válido');
}

function inicializarTransmisionP2P(fileId, payload, clave) {
    if (!clave) {
        console.error('P2P (emisor): falta la clave de cifrado; no se comparte nada');
        return;
    }

    if (peerInstance) peerInstance.destroy();

    peerInstance = new Peer(fileId);
    const peerActual = peerInstance;

    // Si se corta la conexión con el servidor de señalización (equipo suspendido, cambio de red)
    // el enlace deja de funcionar aunque esta página siga abierta. Se reconecta con el mismo ID.
    let intentosReconexion = 0;
    peerActual.on('open', () => { intentosReconexion = 0; });
    peerActual.on('disconnected', () => {
        if (peerActual.destroyed || peerInstance !== peerActual) return;
        if (!enlaceVigente(payload) || intentosReconexion >= 20) return;
        const espera = Math.min(1000 * Math.pow(2, intentosReconexion++), 15000);
        setTimeout(() => {
            if (peerActual.destroyed || peerInstance !== peerActual) return;
            try { peerActual.reconnect(); } catch (e) { console.error('P2P (emisor): reconexión', e); }
        }, espera);
    });
    peerActual.on('error', (err) => {
        console.error('P2P (emisor):', err && err.type ? err.type : err);
    });

    peerActual.on('connection', (conn) => {
        let flujoPausado = false;
        let enviando = false;   // una misma conexión no debe abrir dos envíos a la vez

        conn.on('data', async (data) => {
            if (!data || typeof data !== 'object') return;

            if (data.request === 'FLOW_PAUSE') { flujoPausado = true; return; }
            if (data.request === 'FLOW_RESUME') { flujoPausado = false; return; }

            if (data.request === 'REQUEST_METADATA') {
                // Antes no se respondía nada y quien recibía se quedaba esperando sin saber por qué
                if (!enlaceVigente(payload)) { conn.send({ error: 'EXPIRED' }); return; }

                try {
                    const cifrado = await cifrarJSON(clave, {
                        t: payload.t,
                        d: payload.d,
                        name: payload.name,
                        type: payload.type,
                        size: payload.size
                    }, 'M');
                    conn.send({ meta: true, iv: cifrado.iv, ct: cifrado.ct });
                } catch (err) {
                    console.error('P2P (emisor): metadatos', err);
                    if (conn.open !== false) conn.send({ error: 'READ' });
                }
                return;
            }

            if (data.request === 'DOWNLOAD_FILE_STREAM') {
                if (!enlaceVigente(payload)) {
                    conn.send({ error: 'EXPIRED' });
                    eliminarArchivoDB(payload.id);
                    return;
                }

                if (enviando) return;
                enviando = true;

                const tid = idTransferencia();
                let indice = 0;
                let offset = 0;
                const totalSize = payload.blob.size;

                async function enviarSiguienteFlujo() {
                    if (!conn || conn.open === false) return;

                    if (flujoPausado || conn.bufferSize > 512 * 1024) {
                        setTimeout(enviarSiguienteFlujo, 10);
                        return;
                    }

                    try {
                        while (offset < totalSize && !flujoPausado && conn.bufferSize <= 512 * 1024) {
                            const fragmentoBlob = payload.blob.slice(offset, offset + CHUNK_SIZE);
                            offset += CHUNK_SIZE;

                            const claro = await fragmentoBlob.arrayBuffer();
                            const cifrado = await cifrarBytes(clave, claro, `C|${tid}|${indice}`);
                            if (conn.open === false) return;   // quien recibía se fue mientras tanto

                            conn.send({ tid, i: indice, iv: cifrado.iv, c: cifrado.ct });
                            indice++;
                        }

                        if (offset >= totalSize) {
                            // Cierre autenticado: el receptor comprueba que no falta ni sobra ningún bloque
                            const cierre = await cifrarJSON(clave, {
                                n: indice,
                                size: totalSize,
                                tid,
                                t: payload.t,
                                d: payload.d,
                                name: payload.name,
                                type: payload.type
                            }, `E|${tid}`);
                            enviando = false;
                            if (conn.open !== false) conn.send({ eof: true, tid, iv: cierre.iv, ct: cierre.ct });
                            return;
                        }
                    } catch (err) {
                        // Por ejemplo, el archivo original se movió o se borró mientras se compartía
                        console.error('P2P (emisor): no se pudo leer o cifrar el archivo', err);
                        enviando = false;
                        if (conn.open !== false) conn.send({ error: 'READ' });
                        return;
                    }

                    setTimeout(enviarSiguienteFlujo, 0);
                }

                await enviarSiguienteFlujo();
            }
        });
    });
}

function conectarYDescargarP2P(fileId, contentDiv, metaDiv, previewDiv, clave) {
    const t = i18n[currentLang];

    if (peerInstance) peerInstance.destroy();
    peerInstance = new Peer();

    let conexion = null;
    let arraysDeFragmentos = [];
    let metaDataBackup = null;
    let tiempoInicio = Date.now();
    let bytesRecibidos = 0;
    let modoRecepcion = null;
    let escritorDisco = null;
    let colaEscritura = Promise.resolve();
    let bytesEnCola = 0;
    let flujoPausado = false;
    let eligiendoDestino = false;
    let temporizadorMeta = null;
    let eofRecibido = false;
    let recepcionCompletada = false;
    let timeoutConexion = null;

    // Descifrado en orden: los mensajes se procesan de uno en uno aunque descifrar sea asíncrono
    let colaMensajes = Promise.resolve();
    let tidActual = null;
    let siguienteIndice = 0;

    mostrarProgreso(t.p2pConnecting);

    // Este plazo cubre hasta que se abre el canal con quien envía. Antes se cancelaba al
    // conectar con el servidor de señalización, y si el canal nunca se abría (NAT estricto,
    // sin TURN) la pantalla se quedaba en "Conectando" para siempre.
    timeoutConexion = setTimeout(() => {
        if (!conexion || conexion.open === false) {
            mostrarErrorRecepcion(t.errNoExist);
        }
    }, PEER_CONNECTION_TIMEOUT_MS);

    function mensajeConexionPerdida() {
        return t.errConnLost || t.errNoExist;
    }

    function mensajeDescifrado() {
        return t.errDecrypt || mensajeConexionPerdida();
    }

    // Único punto de salida con error: muestra el mensaje, limpia lo pendiente y cierra todo
    function mostrarErrorRecepcion(mensaje) {
        if (recepcionCompletada) return;
        recepcionCompletada = true;
        clearTimeout(timeoutConexion);
        clearTimeout(temporizadorMeta);
        arraysDeFragmentos = [];
        if (escritorDisco) {
            escritorDisco.abort().catch(() => {});
            escritorDisco = null;
        }
        if (contentDiv) contentDiv.innerHTML = `<p class='error'>${escaparHTML(mensaje)}</p>`;
        if (peerInstance) {
            peerInstance.destroy();
            peerInstance = null;
        }
    }

    // Lo que anuncia quien envía no se da por bueno: se normaliza antes de usarlo
    function normalizarMeta(data) {
        const tamano = Number(data.size);
        const duracion = Number(data.d);
        return {
            t: data.t,
            d: Number.isFinite(duracion) && duracion > 0 ? duracion : 60,
            name: typeof data.name === 'string' && data.name ? data.name : t.defaultFileName,
            type: typeof data.type === 'string' ? data.type : '',
            size: Number.isFinite(tamano) && tamano >= 0 ? tamano : null
        };
    }

    function tamanoDeclarado() {
        return metaDataBackup && metaDataBackup.size !== null ? metaDataBackup.size : null;
    }

    function mostrarProgreso(etiqueta) {
        if (!contentDiv) return;
        contentDiv.innerHTML = `
            <p id="p2pLoader" style="color: var(--text-color); font-weight: bold; margin-bottom: 5px;">${escaparHTML(etiqueta)} (0%)</p>
            <p id="p2pEstimadoCont" style="font-size: 0.85em; color: var(--footer-color); margin-top: 0;">${escaparHTML(t.p2pEstimado)} <span id="p2pTimeRemaining">${escaparHTML(t.p2pCalculando)}</span></p>
        `;
    }

    function mostrarEleccion(mensajeError) {
        if (!contentDiv || modoRecepcion) return;

        const tamanoTexto = metaDataBackup.size !== null ? tamanoLegible(metaDataBackup.size) : '';
        const aviso = mensajeError
            ? `<p class='error' style="margin-bottom: 15px;">${escaparHTML(mensajeError)}</p>`
            : '';

        contentDiv.innerHTML = `
            ${aviso}
            <div style="background: var(--timer-bg); padding: 20px; border-radius: 4px; text-align: center; margin-bottom: 15px;">
                <p style="font-size: 0.95em; color: var(--text-color); margin: 0 0 10px 0;">${escaparHTML(t.chooseTitle)}</p>
                <strong style="word-break: break-all; font-size: 1.1em; display: block; color: var(--text-color);">${escaparHTML(metaDataBackup.name)}</strong>
                <span style="font-size: 0.9em; color: var(--footer-color);">${escaparHTML(tamanoTexto)}</span>
            </div>
            <button id="btnGuardarDisco" class="btn btn-primary" style="width: 100%; margin-bottom: 8px;">${escaparHTML(t.btnSaveToDisk)}</button>
            <p style="font-size: 0.85em; color: var(--footer-color); text-align: left; margin: 0 0 20px 0; line-height: 1.4;">${t.saveToDiskNotice}</p>
            <button id="btnVerNavegador" class="btn" style="width: 100%; margin-bottom: 8px;">${escaparHTML(t.btnViewInBrowser)}</button>
            <p style="font-size: 0.85em; color: var(--footer-color); text-align: left; margin: 0; line-height: 1.4;">${t.viewInBrowserNotice}</p>
        `;

        const btnGuardar = document.getElementById('btnGuardarDisco');
        const btnVer = document.getElementById('btnVerNavegador');

        btnGuardar.addEventListener('click', () => {
            btnGuardar.disabled = true;
            btnVer.disabled = true;
            iniciarRecepcionEnDisco();
        });

        btnVer.addEventListener('click', () => {
            btnGuardar.disabled = true;
            btnVer.disabled = true;
            iniciarRecepcion('memoria');
        });
    }

    function iniciarRecepcion(modo) {
        if (modoRecepcion) return;

        if (!conexion || conexion.open === false) {
            if (contentDiv) contentDiv.innerHTML = `<p class='error'>${escaparHTML(t.errNoExist)}</p>`;
            return;
        }

        modoRecepcion = modo;
        if (temporizadorMeta) {
            clearTimeout(temporizadorMeta);
            temporizadorMeta = null;
        }
        mostrarProgreso(modo === 'disco' ? t.savingToDisk : t.p2pConnecting);
        tiempoInicio = Date.now();
        conexion.send({ request: 'DOWNLOAD_FILE_STREAM' });
    }

    async function iniciarRecepcionEnDisco() {
        if (eligiendoDestino || modoRecepcion) return;
        eligiendoDestino = true;

        let manejadorArchivo;
        try {
            manejadorArchivo = await window.showSaveFilePicker({
                suggestedName: metaDataBackup.name
            });
        } catch (error) {
            eligiendoDestino = false;
            mostrarEleccion(t.errSaveCancelled);
            return;
        }

        try {
            const flujoEscritura = await manejadorArchivo.createWritable();
            escritorDisco = flujoEscritura.getWriter();
        } catch (error) {
            eligiendoDestino = false;
            mostrarEleccion(t.errSaveFailed);
            return;
        }

        iniciarRecepcion('disco');
    }

    function fallarEscrituraEnDisco() {
        mostrarErrorRecepcion(t.errSaveFailed);
    }

    function actualizarProgreso(porcentaje) {
        const loader = document.getElementById("p2pLoader");
        const tiempoEstimadoSpan = document.getElementById("p2pTimeRemaining");
        const etiqueta = modoRecepcion === 'disco' ? t.savingToDisk : t.p2pConnecting;

        if (loader) loader.innerText = `${etiqueta} (${Math.floor(porcentaje)}%)`;
        const declarado = tamanoDeclarado();
        if (!tiempoEstimadoSpan || declarado === null) return;

        const tiempoTranscurridoMs = Date.now() - tiempoInicio;
        const bytesRestantes = declarado - bytesRecibidos;

        if (bytesRestantes <= 0) {
            tiempoEstimadoSpan.innerText = "00:00";
            return;
        }

        if (bytesRecibidos <= 0 || tiempoTranscurridoMs <= 200) return;

        const velocidadBytesPorMs = bytesRecibidos / tiempoTranscurridoMs;
        if (velocidadBytesPorMs <= 0) return;

        const tiempoRestanteSegundos = Math.ceil(bytesRestantes / (velocidadBytesPorMs * 1000));
        const minRestantes = Math.floor(tiempoRestanteSegundos / 60);
        const segRestantes = tiempoRestanteSegundos % 60;
        tiempoEstimadoSpan.innerText = `${minRestantes.toString().padStart(2, '0')}:${segRestantes.toString().padStart(2, '0')}`;
    }

    // "buffer" es el bloque ya descifrado (ArrayBuffer)
    function procesarFragmento(buffer) {
        if (recepcionCompletada) return;

        const fragmento = new Uint8Array(buffer);
        bytesRecibidos += fragmento.byteLength;

        // Tope de lo que se acepta. En memoria nunca más que el límite de la app: sin esto,
        // un emisor podía llenar la RAM de la pestaña (en navegadores sin guardado en disco la
        // recepción empieza sola). En disco, lo que el emisor anunció.
        const declarado = tamanoDeclarado();
        let tope = declarado !== null ? declarado : MAX_SIZE_BYTES;
        if (modoRecepcion !== 'disco') tope = Math.min(tope, MAX_SIZE_BYTES);
        if (bytesRecibidos > tope) {
            mostrarErrorRecepcion(t.errNotAllowed);
            return;
        }

        if (modoRecepcion === 'disco') {
            bytesEnCola += fragmento.byteLength;
            colaEscritura = colaEscritura
                .then(() => escritorDisco.write(fragmento))
                .then(() => {
                    bytesEnCola -= fragmento.byteLength;
                    if (flujoPausado && bytesEnCola <= REANUDAR_FLUJO_BYTES) {
                        flujoPausado = false;
                        if (conexion && conexion.open) conexion.send({ request: 'FLOW_RESUME' });
                    }
                })
                .catch(fallarEscrituraEnDisco);

            if (!flujoPausado && bytesEnCola >= PAUSAR_FLUJO_BYTES) {
                flujoPausado = true;
                if (conexion && conexion.open) conexion.send({ request: 'FLOW_PAUSE' });
            }
        } else {
            arraysDeFragmentos.push(buffer);
        }

        actualizarProgreso(declarado ? Math.min((bytesRecibidos / declarado) * 100, 100) : 0);
    }

    async function finalizarEnDisco(data) {
        actualizarProgreso(100);
        try {
            await colaEscritura;
            if (recepcionCompletada) return;   // un error durante la escritura ya lo gestionó
            await escritorDisco.close();
        } catch (error) {
            fallarEscrituraEnDisco();
            return;
        }
        escritorDisco = null;
        recepcionCompletada = true;
        clearTimeout(timeoutConexion);

        const nombre = (metaDataBackup && metaDataBackup.name) || data.name || t.defaultFileName;
        const tamano = tamanoDeclarado() !== null ? tamanoDeclarado() : bytesRecibidos;

        if (metaDiv) metaDiv.innerHTML = `<strong>${escaparHTML(t.fileLabel)}</strong> ${escaparHTML(nombre)} (${escaparHTML(tamanoLegible(tamano))})`;
        if (contentDiv) {
            contentDiv.innerHTML = `
                <div style="background: var(--timer-bg); padding: 25px; border-radius: 4px; text-align: center;">
                    <p style="font-size: 1.05em; color: var(--text-color); margin: 0 0 10px 0;"><strong>${escaparHTML(t.savedToDiskTitle)}</strong></p>
                    <strong style="word-break: break-all; display: block; color: var(--text-color); margin-bottom: 15px;">${escaparHTML(nombre)}</strong>
                    <p style="font-size: 0.9em; color: var(--footer-color); margin: 0; line-height: 1.4;">${escaparHTML(t.savedToDiskNotice)}</p>
                </div>
            `;
        }

        if (peerInstance) {
            peerInstance.destroy();
            peerInstance = null;
        }
    }

    function finalizarEnMemoria(data) {
        actualizarProgreso(100);

        const tipoMime = (metaDataBackup && metaDataBackup.type) || data.type || "application/octet-stream";
        const blobReconstruido = new Blob(arraysDeFragmentos, { type: tipoMime });
        arraysDeFragmentos = [];
        recepcionCompletada = true;
        clearTimeout(timeoutConexion);

        const tiempoActualReceptor = Math.floor(Date.now() / 1000);
        const duracionOriginal = metaDataBackup ? metaDataBackup.d : normalizarMeta(data).d;
        const tamanoReal = blobReconstruido.size > 0 ? blobReconstruido.size : (tamanoDeclarado() || 0);

        const objetoPayload = {
            id: fileId,
            t: tiempoActualReceptor,
            d: duracionOriginal,
            name: (metaDataBackup && metaDataBackup.name) || data.name || t.defaultFileName,
            type: tipoMime,
            size: tamanoReal,
            blob: blobReconstruido
        };

        let yaMostrado = false;
        const mostrar = function() {
            if (yaMostrado) return;
            yaMostrado = true;
            renderizarVistaArchivo(objetoPayload, contentDiv, metaDiv, previewDiv);
            if (peerInstance) {
                peerInstance.destroy();
                peerInstance = null;
            }
        };

        // Guardar la copia local solo sirve para que sobreviva a una recarga. Si falla (sin cuota,
        // navegación privada...) igualmente se muestra el archivo, que ya está recibido. Antes
        // la pantalla se quedaba en 100% sin mostrar nada y se perdía lo descargado.
        abrirDB(function(db) {
            try {
                const tx = db.transaction([STORE_NAME], "readwrite");
                tx.objectStore(STORE_NAME).put(objetoPayload);
                tx.oncomplete = function() { db.close(); mostrar(); };
                tx.onerror = tx.onabort = function() { db.close(); mostrar(); };
            } catch (err) {
                mostrar();
            }
        }, mostrar);
    }

    // Procesa un mensaje del emisor. Si algo no cuadra (autenticación, orden, totales) lanza una
    // excepción y la recepción se cancela.
    async function manejarMensaje(data) {
        if (recepcionCompletada) return;

        if (data.meta) {
            if (modoRecepcion) return;
            const datos = await descifrarJSON(clave, aBytes(data.iv), aBytes(data.ct), 'M');
            if (recepcionCompletada || modoRecepcion) return;   // pudo cambiar mientras se descifraba
            if (temporizadorMeta) {
                clearTimeout(temporizadorMeta);
                temporizadorMeta = null;
            }
            metaDataBackup = normalizarMeta(datos);
            if (soportaGuardadoEnDisco()) mostrarEleccion();
            else iniciarRecepcion('memoria');
            return;
        }

        if (data.c !== undefined) {
            // Los bloques deben llegar en orden estricto y de una sola transferencia
            if (typeof data.tid !== 'string' || data.tid.length > 32) throw new Error('transferencia no válida');
            if (data.i !== siguienteIndice) throw new Error('bloque fuera de orden');
            if (tidActual === null) tidActual = data.tid;
            else if (tidActual !== data.tid) throw new Error('transferencia distinta');

            const claro = await descifrarBytes(clave, aBytes(data.iv), aBytes(data.c), `C|${data.tid}|${data.i}`);
            if (recepcionCompletada) return;
            siguienteIndice++;
            procesarFragmento(claro);
            return;
        }

        if (data.eof) {
            if (typeof data.tid !== 'string' || data.tid.length > 32) throw new Error('cierre no válido');
            if (tidActual !== null && tidActual !== data.tid) throw new Error('transferencia distinta');

            const cierre = await descifrarJSON(clave, aBytes(data.iv), aBytes(data.ct), `E|${data.tid}`);
            if (recepcionCompletada) return;
            if (cierre.tid !== data.tid) throw new Error('cierre no coincide');

            // Si lo recibido no coincide con lo anunciado, el archivo está incompleto:
            // antes se daba por bueno y se guardaba truncado.
            const declarado = tamanoDeclarado();
            if (cierre.n !== siguienteIndice || cierre.size !== bytesRecibidos ||
                (declarado !== null && declarado !== bytesRecibidos)) {
                mostrarErrorRecepcion(mensajeConexionPerdida());
                return;
            }

            if (!metaDataBackup) metaDataBackup = normalizarMeta(cierre);

            if (modoRecepcion === 'disco') finalizarEnDisco(cierre);
            else finalizarEnMemoria(cierre);
        }
    }

    peerInstance.on('open', () => {
        conexion = peerInstance.connect(fileId, {
            reliable: true,
            ordered: true
        });

        conexion.on('open', () => {
            clearTimeout(timeoutConexion);
            tiempoInicio = Date.now();
            conexion.send({ request: 'REQUEST_METADATA' });

            temporizadorMeta = setTimeout(() => {
                if (!modoRecepcion) iniciarRecepcion('memoria');
            }, ESPERA_METADATA_MS);
        });

        conexion.on('data', (data) => {
            if (recepcionCompletada || !data || typeof data !== 'object') return;

            if (data.error) {
                mostrarErrorRecepcion(data.error === 'EXPIRED' ? t.errExpired : mensajeConexionPerdida());
                return;
            }

            // Se marca al llegar (no al terminar de descifrar): si el canal se cierra justo
            // después del cierre, no es un error.
            if (data.eof) eofRecibido = true;

            colaMensajes = colaMensajes
                .then(() => manejarMensaje(data))
                .catch((err) => {
                    console.error('P2P (receptor):', err && err.message ? err.message : err);
                    mostrarErrorRecepcion(mensajeDescifrado());
                });
        });

        conexion.on('close', () => {
            if (recepcionCompletada || eofRecibido) return;
            // Antes, si el canal se cerraba a mitad de la descarga en memoria, no se avisaba de nada
            mostrarErrorRecepcion(modoRecepcion ? mensajeConexionPerdida() : t.errNoExist);
        });

        conexion.on('error', () => {
            if (recepcionCompletada || eofRecibido) return;
            mostrarErrorRecepcion(mensajeConexionPerdida());
        });
    });

    peerInstance.on('error', (err) => {
        if (recepcionCompletada || eofRecibido) return;
        // peer-unavailable: no hay nadie conectado con ese identificador
        mostrarErrorRecepcion(err && err.type === 'peer-unavailable' ? t.errNoExist : mensajeConexionPerdida());
    });
}