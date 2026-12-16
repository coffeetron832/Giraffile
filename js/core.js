// core.js - Constantes, utilidades e IndexedDB

// 1.5 GiB exactos: antes eran 1500 MiB, que ui.js mostraba como "1.46 GB" junto a un texto que dice "Máx 1.5GB"
const MAX_SIZE_BYTES = 1.5 * 1024 * 1024 * 1024; // 1.5 GB
const MAX_PREVIEW_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const DB_NAME = "GirafileDB";
const DB_VERSION = 1;
const STORE_NAME = "archivos";

const CHUNK_SIZE = 256 * 1024;
const ESPERA_METADATA_MS = 4000;
const PEER_CONNECTION_TIMEOUT_MS = 30000;
const PAUSAR_FLUJO_BYTES = 8 * 1024 * 1024;
const REANUDAR_FLUJO_BYTES = 2 * 1024 * 1024;

// Estado global compartido
let intervaloTemporizador = null;
let archivoCargado = null;
let peerInstance = null;
let objetoUrlActivo = null;
let coleccionArchivos = [];
let pasoActual = 1;

function escaparHTML(cadena) {
    // Antes "if (!cadena)" también descartaba el número 0
    if (cadena === null || cadena === undefined) return '';
    return cadena.toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// alFallar (opcional) se llama si IndexedDB no se puede abrir: navegación privada en
// algunos navegadores, almacenamiento bloqueado, navegadores integrados en apps, etc.
// Antes el callback simplemente no se llamaba nunca y la pantalla quedaba sin respuesta.
function abrirDB(callback, alFallar) {
    let yaFallo = false;
    const fallar = function(err) {
        if (yaFallo) return;
        yaFallo = true;
        console.error('IndexedDB no disponible:', err);
        if (typeof alFallar === 'function') alFallar(err);
    };

    let request;
    try {
        request = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (err) {
        fallar(err);
        return;
    }

    request.onupgradeneeded = function(e) {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
    };
    request.onsuccess = function(e) {
        const db = e.target.result;
        // Si otra pestaña necesita actualizar la base, esta conexión no la bloquea
        db.onversionchange = function() { db.close(); };
        callback(db);
    };
    request.onerror = function(e) {
        fallar(request.error || e);
    };
}

function eliminarArchivoDB(id) {
    abrirDB(function(db) {
        const transaction = db.transaction([STORE_NAME], "readwrite");
        transaction.objectStore(STORE_NAME).delete(id);
        // Cada llamada abría una conexión que nunca se cerraba
        transaction.oncomplete = transaction.onerror = transaction.onabort = function() { db.close(); };
    });
}

function ejecutarLimpiezaGarbageCollector() {
    abrirDB(function(db) {
        const ahora = Math.floor(Date.now() / 1000);
        const transaction = db.transaction([STORE_NAME], "readwrite");
        const store = transaction.objectStore(STORE_NAME);

        store.openCursor().onsuccess = function(event) {
            const cursor = event.target.result;
            if (cursor) {
                const registro = cursor.value;
                if (ahora > (registro.t + registro.d)) {
                    cursor.delete();
                }
                cursor.continue();
            }
        };

        transaction.oncomplete = transaction.onerror = transaction.onabort = function() { db.close(); };
    });
}

/* =========================================================
   Cifrado de extremo a extremo (enlace v2)

   El enlace lleva un secreto aleatorio de 256 bits en el fragmento (#g2_...), que el navegador
   no envía a ningún servidor. De él se derivan, con HKDF-SHA-256 y etiquetas distintas:
     - peerId: un hash (128 bits) que se usa como ID en el servidor de señalización. No permite
       volver al secreto ni descifrar nada.
     - clave:  una clave AES-256-GCM que cifra metadatos y bloques de archivo.
   ========================================================= */

const PREFIJO_ENLACE = 'g2_';
const BYTES_SECRETO = 32;
const BYTES_IV = 12;
const PATRON_ENLACE_V2 = /^g2_[A-Za-z0-9_-]{43}$/;   // 32 bytes en base64url, sin relleno

const CODIFICADOR = new TextEncoder();
const DECODIFICADOR = new TextDecoder();
const SAL_HKDF = CODIFICADOR.encode('giraffile/v2');

// WebCrypto solo existe en contextos seguros (https, localhost)
function criptoDisponible() {
    return typeof crypto !== 'undefined' && !!crypto.subtle && typeof crypto.getRandomValues === 'function';
}

function generarSecretoEnlace() {
    const secreto = new Uint8Array(BYTES_SECRETO);
    crypto.getRandomValues(secreto);
    return secreto;
}

function bytesABase64Url(bytes) {
    const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let binario = '';
    for (let i = 0; i < u8.length; i++) binario += String.fromCharCode(u8[i]);
    return btoa(binario).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlABytes(texto) {
    try {
        const b64 = String(texto).replace(/-/g, '+').replace(/_/g, '/');
        const binario = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
        const u8 = new Uint8Array(binario.length);
        for (let i = 0; i < binario.length; i++) u8[i] = binario.charCodeAt(i);
        return u8;
    } catch (e) {
        return null;
    }
}

function bytesAHex(buffer) {
    return Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, '0')).join('');
}

async function derivarClavesEnlace(secreto) {
    const base = await crypto.subtle.importKey('raw', secreto, 'HKDF', false, ['deriveBits', 'deriveKey']);

    const bitsId = await crypto.subtle.deriveBits(
        { name: 'HKDF', hash: 'SHA-256', salt: SAL_HKDF, info: CODIFICADOR.encode('peer-id') },
        base, 128);

    const clave = await crypto.subtle.deriveKey(
        { name: 'HKDF', hash: 'SHA-256', salt: SAL_HKDF, info: CODIFICADOR.encode('aes-gcm-256') },
        base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);

    // PeerJS exige IDs alfanuméricos que empiecen y terminen con letra o número
    return { peerId: 'gf' + bytesAHex(bitsId), clave };
}

// "aad" son datos autenticados (no cifrados) que atan cada mensaje a su lugar: si alguien cambia
// el orden o mezcla mensajes, el descifrado falla. Cada mensaje usa un IV aleatorio propio.
async function cifrarBytes(clave, datos, aad) {
    const iv = crypto.getRandomValues(new Uint8Array(BYTES_IV));
    const ct = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv, additionalData: CODIFICADOR.encode(aad) }, clave, datos);
    return { iv: iv.buffer, ct };
}

async function descifrarBytes(clave, iv, ct, aad) {
    return crypto.subtle.decrypt(
        { name: 'AES-GCM', iv, additionalData: CODIFICADOR.encode(aad) }, clave, ct);
}

async function cifrarJSON(clave, objeto, aad) {
    return cifrarBytes(clave, CODIFICADOR.encode(JSON.stringify(objeto)), aad);
}

async function descifrarJSON(clave, iv, ct, aad) {
    return JSON.parse(DECODIFICADOR.decode(await descifrarBytes(clave, iv, ct, aad)));
}