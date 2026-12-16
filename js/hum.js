// hum.js - Lógica de traducción e idioma de Giraffile

const supportedLangs = ['es', 'en', 'pt', 'fr', 'sw', 'it', 'de', 'zh', 'ja'];

// localStorage puede lanzar excepción (navegación privada, almacenamiento bloqueado)
function leerIdiomaGuardado() {
    try {
        const guardado = localStorage.getItem('girafile-lang');
        return supportedLangs.includes(guardado) ? guardado : 'es';
    } catch (e) {
        return 'es';
    }
}

let currentLang = leerIdiomaGuardado();

const i18n = {
    es: {
        pageTitle: "Giraffile - Comparte archivos de forma fácil, rápida y segura",
        hook: "Comparte cualquier archivo de forma privada",
        btnBenefits: "Beneficios",
        btnUpload: "Empezar",
        heroMore: "Conoce más",
        backHome: "Volver al inicio",
        useTitle: "¿Por qué usar Giraffile?",
        use1: "<strong>De tu dispositivo al suyo al instante:</strong> La transferencia es directa entre dispositivos: el archivo no pasa por ningún servidor intermedio.",
        use2: "<strong>Cualquier formato:</strong> Envía imágenes, PDFs, archivos comprimidos (ZIP/RAR), audios o videos.",
        use3: "<strong>Cifrado de extremo a extremo:</strong> El archivo viaja cifrado y la clave va dentro del enlace, que no se envía a ningún servidor.",
        prepare: "Prepara tu archivo para enviar",
        dropLabel: "Arrastra cualquier archivo o haz clic abajo (Máx 1.5GB):",
        dropPrompt: "Arrastra un archivo aquí o haz clic para buscar",
        expiryLabel: "Tiempo de Caducidad:",
        opt2: "2 Minutos (Para archivos pequeños)",
        opt5: "5 Minutos",
        opt10: "10 Minutos",
        btnGenerate: "Generar enlace seguro",
        btnSendAnother: "¿Quieres enviar otro archivo?",
        btnCopy: "Copiar Enlace",
        btnCopied: "¡Enlace Copiado!",
        btnDownload: "Descargar Completo",
        textPreviewNotice: "Mostrando una vista previa del archivo de texto. Para ver todo el contenido:",
        noPreviewNotice: "Este formato no admite vista previa en el navegador o supera el tamaño de renderizado directo. Usa el botón de abajo para descargarlo de manera segura:",
        errNoFile: "Por favor, selecciona o arrastra un archivo primero.",
        errNotAllowed: "El archivo excede el tamaño máximo permitido (Máx 1.5GB).",
        successLink: "¡Enlace creado con éxito!",
        linkWarning: "Quien tenga este enlace podrá abrir el archivo: compártelo solo con quien corresponda. Mantén esta pestaña abierta hasta que lo descarguen.",
        dropAddMore: "Añadir más archivos",
        previewTitle: "Echa un vistazo a tu archivo",
        timeRemaining: "Tiempo restante de visualización:",
        fileLabel: "Archivo:",
        errNoExist: "El archivo no existe, ya fue eliminado o no se pudo establecer la conexión. Comprueba que quien lo envió siga con la pestaña abierta.",
        errExpired: "¡Este enlace ha caducado y el contenido fue destruido permanentemente!",
        errTimeOut: "¡El tiempo se ha agotado! El archivo ha sido completamente borrado de la memoria de forma segura.",
        errConnLost: "Se perdió la conexión durante la descarga. Pide que te vuelvan a enviar el enlace.",
        errDecrypt: "No se pudo verificar el archivo: el enlace está incompleto o los datos fueron alterados.",
        errCrypto: "Este navegador no permite el cifrado necesario. Abre Giraffile desde una conexión segura (https).",
        errCompress: "No se pudieron comprimir los archivos.",
        errLibs: "No se pudieron cargar componentes necesarios. Revisa tu conexión y recarga la página.",
        removeFile: "Quitar archivo",
        p2pConnecting: "Cargando archivo...",
        p2pEstimado: "Tiempo estimado restante:",
        p2pCalculando: "calculando...",
        descifrando: "Preparando archivo...",
        qrLabel: "Escanea para recibir el archivo",
        disclaimerTitle: "Descargo de Responsabilidad (Disclaimer)",
        disclaimerBody: `
        <p><strong>Giraffile</strong> funciona como un canal de transporte privado P2P (Peer-to-Peer) directo entre dispositivos. Los archivos no se suben, analizan ni almacenan en ningún servidor externo y viajan cifrados de extremo a extremo.</p>
        <p><strong>Privacidad de la conexión:</strong> para establecer el contacto se usan servidores públicos de señalización y STUN, que pueden ver direcciones IP, pero no el contenido ni el nombre del archivo.</p>
        <p><strong>Aviso sobre malware:</strong> Al ser una transferencia directa y cifrada, la plataforma no escanea ni verifica la seguridad del contenido. <strong>Giraffile no se hace responsable</strong> por software malicioso, virus o archivos infectados transmitidos a través de los enlaces. Es responsabilidad exclusiva del receptor verificar la procedencia del archivo y contar con un antivirus activo antes de realizar la descarga.</p>
        `,
        spaceLabel: "Espacio:",
        errLocalDB: "Error local al procesar el almacenamiento.",
        textTruncated: "[... Archivo truncado por rendimiento para evitar colgar el navegador ...]",
        defaultFileName: "archivo_descargado",
        chooseTitle: "¿Cómo quieres recibir este archivo?",
        btnSaveToDisk: "Guardar en disco",
        btnViewInBrowser: "Ver en el navegador",
        saveToDiskNotice: "Se escribe directamente en tu equipo mientras se recibe, sin llenar la memoria del navegador. <strong>No caduca:</strong> el archivo queda guardado y eres tú quien decide cuándo borrarlo.",
        viewInBrowserNotice: "Se carga en la memoria del navegador, con vista previa y temporizador. <strong>Se destruye al caducar.</strong> Recomendado para archivos pequeños.",
        savingToDisk: "Guardando en tu disco...",
        savedToDiskTitle: "Archivo guardado en tu equipo",
        savedToDiskNotice: "Este archivo ya no depende de Giraffile ni caduca: vive en tu equipo. Bórralo tú cuando no lo necesites.",
        errSaveCancelled: "Guardado cancelado. Elige cómo quieres recibir el archivo.",
        errSaveFailed: "No se pudo escribir el archivo en el disco. Vuelve a intentarlo o recíbelo en el navegador.",

        step1Title: "Paso 1: Selecciona tu archivo",
        step1Desc: "Elige el archivo que deseas compartir de forma directa y segura.",
        step2Title: "Paso 2: Tiempo de vida",
        step2Desc: "Define cuánto tiempo estará disponible el enlace antes de destruirse por completo.",
        step3Title: "Paso 3: Generar enlace",
        step3Desc: "Crea tu enlace seguro P2P listo para compartir de inmediato.",
        btnNextStep: "Siguiente paso",
        btnBack: "‹ Atrás",
        btnNext: "Siguiente ›",
        indStep1: "1. Archivo",
        indStep2: "2. Tiempo",
        indStep3: "3. Enlace",

        // Sección de Privacidad de la portada (index.html: atributos data-i18n)
        privTitle: "Privacidad, sin letra pequeña",
        privLead: "Qué protege Giraffile y qué conviene saber antes de usarlo.",
        privOkTitle: "Lo que protege",
        privOk1: "Cifrado de extremo a extremo (AES-256-GCM): solo quien tiene el enlace puede leer el archivo.",
        privOk2: "El archivo no se sube a ningún servidor: va directo de un navegador a otro.",
        privOk3: "La clave va en el enlace, después del «#», y el navegador no la envía a ningún servidor.",
        privOk4: "Si alguien altera, reordena o recorta los datos por el camino, la descarga se cancela.",
        privOk5: "El enlace caduca solo: a los 2, 5 o 10 minutos, según elijas.",
        privWarnTitle: "Lo que debes saber",
        privWarn1: "Quien tenga el enlace puede abrir el archivo: compártelo solo con quien corresponda.",
        privWarn2: "Para conectar los dos dispositivos se usan servidores públicos (señalización y STUN). Ven direcciones IP, pero no el contenido ni el nombre del archivo.",
        privWarn3: "Sin servidor intermedio de reenvío, algunas redes restrictivas (empresas, ciertos routers) pueden impedir la conexión.",
        privWarn4: "Tu pestaña debe seguir abierta mientras se descarga: si la cierras, el enlace deja de funcionar.",
        privWarn5: "Giraffile no analiza los archivos: comprueba quién te los envía y usa un antivirus.",

        // Pie de página
        footTagline: "La jirafa que envía tus archivos de forma segura",
        footColProject: "Proyecto",
        footGitHub: "Código en GitHub",
        footReleases: "Novedades de cada versión",
        footColSupport: "Soporte",
        footIssues: "Reportar un problema",
        footIdeas: "Proponer una mejora",
        footPhoto: "Foto de Wolfgang Hasselmann (Unsplash)"
    },
    en: {
        pageTitle: "Giraffile - Share files easily, quickly and securely",
        hook: "Share any file privately",
        btnBenefits: "Benefits",
        btnUpload: "Start",
        heroMore: "Learn more",
        backHome: "Back to home",
        useTitle: "Why use Giraffile?",
        use1: "<strong>From your device to theirs in an instant:</strong> The transfer is direct between devices: the file never goes through an intermediate server.",
        use2: "<strong>Any format welcome:</strong> Send images, PDFs, compressed archives (ZIP/RAR), audio, or videos.",
        use3: "<strong>End-to-end encryption:</strong> The file travels encrypted and the key lives inside the link, which is never sent to any server.",
        prepare: "Prepare your file to send",
        dropLabel: "Drag any file or click below (Max 1.5GB):",
        dropPrompt: "Drag a file here or click to browse",
        expiryLabel: "Expiration Time:",
        opt2: "2 Minutes (For small files)",
        opt5: "5 Minutes",
        opt10: "10 Minutes",
        btnGenerate: "Generate secure link",
        btnSendAnother: "Do you want to send another file?",
        btnCopy: "Copy Link",
        btnCopied: "Link Copied!",
        btnDownload: "Download Full File",
        textPreviewNotice: "Showing a preview of the text file. To see the full content:",
        noPreviewNotice: "Preview is not supported for this file type or size in the browser. Use the button below to download securely:",
        errNoFile: "Please select or drag a file first.",
        errNotAllowed: "The file exceeds the maximum size allowed (Max 1.5GB).",
        successLink: "Link created successfully!",
        linkWarning: "Anyone with this link can open the file: share it only with the right person. Keep this tab open until they have downloaded it.",
        dropAddMore: "Add more files",
        previewTitle: "Take a look at your file",
        timeRemaining: "Remaining viewing time:",
        fileLabel: "File:",
        errNoExist: "The file does not exist, was already deleted, or the connection could not be established. Check that the sender still has their tab open.",
        errExpired: "This link has expired and the content was permanently destroyed!",
        errTimeOut: "Time's up! The file has been completely and securely erased from memory.",
        errConnLost: "The connection was lost during the download. Ask for a new link.",
        errDecrypt: "The file could not be verified: the link is incomplete or the data was tampered with.",
        errCrypto: "This browser doesn't support the encryption required. Open Giraffile over a secure connection (https).",
        errCompress: "The files could not be compressed.",
        errLibs: "Required components could not be loaded. Check your connection and reload the page.",
        removeFile: "Remove file",
        p2pConnecting: "Loading file...",
        p2pEstimado: "Estimated time remaining:",
        p2pCalculando: "calculating...",
        descifrando: "Preparing file...",
        qrLabel: "Scan to receive the file",
        disclaimerTitle: "Legal Disclaimer",
        disclaimerBody: `
        <p><strong>Giraffile</strong> operates as a private, content-agnostic P2P (Peer-to-Peer) transport channel directly between devices. Files are never uploaded, scanned, or stored on external servers, and they travel end-to-end encrypted.</p>
        <p><strong>Connection privacy:</strong> public signaling and STUN servers are used to make contact. They can see IP addresses, but not the content or the name of the file.</p>
        <p><strong>Malware Notice:</strong> Since transfers are direct and encrypted, the platform does not scan or verify file security. <strong>Giraffile is not responsible</strong> for any malware, viruses, or infected files transmitted through shared links. It is the sole responsibility of the recipient to verify the sender's trustworthiness and run appropriate antivirus software before downloading.</p>
        `,
        spaceLabel: "Space:",
        errLocalDB: "Local error processing storage.",
        textTruncated: "[... File truncated for performance to prevent browser lag ...]",
        defaultFileName: "downloaded_file",
        chooseTitle: "How do you want to receive this file?",
        btnSaveToDisk: "Save to disk",
        btnViewInBrowser: "View in browser",
        saveToDiskNotice: "Written straight to your device as it arrives, without filling up browser memory. <strong>It does not expire:</strong> the file stays on your device and you decide when to delete it.",
        viewInBrowserNotice: "Loaded into browser memory, with preview and countdown. <strong>Destroyed when it expires.</strong> Recommended for small files.",
        savingToDisk: "Saving to your disk...",
        savedToDiskTitle: "File saved to your device",
        savedToDiskNotice: "This file no longer depends on Giraffile and does not expire: it lives on your device. Delete it yourself when you no longer need it.",
        errSaveCancelled: "Save cancelled. Choose how you want to receive the file.",
        errSaveFailed: "The file could not be written to disk. Try again or receive it in the browser.",

        step1Title: "Step 1: Select your file",
        step1Desc: "Choose the file you want to share directly and securely.",
        step2Title: "Step 2: Lifetime",
        step2Desc: "Define how long the link will be available before being permanently destroyed.",
        step3Title: "Step 3: Generate link",
        step3Desc: "Create your secure P2P link ready to share right away.",
        btnNextStep: "Next step",
        btnBack: "‹ Back",
        btnNext: "Next ›",
        indStep1: "1. File",
        indStep2: "2. Time",
        indStep3: "3. Link",

        // Sección de Privacidad de la portada (index.html: atributos data-i18n)
        privTitle: "Privacy, no fine print",
        privLead: "What Giraffile protects and what you should know before using it.",
        privOkTitle: "What it protects",
        privOk1: "End-to-end encryption (AES-256-GCM): only whoever has the link can read the file.",
        privOk2: "The file is never uploaded to a server: it goes straight from one browser to another.",
        privOk3: "The key is in the link, after the “#”, and the browser never sends it to any server.",
        privOk4: "If someone alters, reorders or cuts the data along the way, the download is cancelled.",
        privOk5: "The link expires on its own: after 2, 5 or 10 minutes, as you choose.",
        privWarnTitle: "What you should know",
        privWarn1: "Anyone with the link can open the file: share it only with the right person.",
        privWarn2: "Public servers (signaling and STUN) are used to connect the two devices. They see IP addresses, but not the content or the name of the file.",
        privWarn3: "Without a relay server, some restrictive networks (companies, certain routers) may prevent the connection.",
        privWarn4: "Your tab must stay open while the file downloads: if you close it, the link stops working.",
        privWarn5: "Giraffile does not scan files: check who is sending them to you and use antivirus software.",

        // Pie de página
        footTagline: "The giraffe that securely sends your files",
        footColProject: "Project",
        footGitHub: "Code on GitHub",
        footReleases: "What's new in each version",
        footColSupport: "Support",
        footIssues: "Report a problem",
        footIdeas: "Suggest an improvement",
        footPhoto: "Photo by Wolfgang Hasselmann (Unsplash)"
    },
    pt: {
        pageTitle: "Giraffile - Compartilhe arquivos de forma fácil, rápida e segura",
        hook: "Compartilhe qualquer arquivo de forma privada",
        btnBenefits: "Benefícios",
        btnUpload: "Começar",
        heroMore: "Saiba mais",
        backHome: "Voltar ao início",
        useTitle: "Por que usar o Giraffile?",
        use1: "<strong>Do seu dispositivo para o dele instantaneamente:</strong> A transferência é direta entre dispositivos: o arquivo não passa por nenhum servidor intermediário.",
        use2: "<strong>Qualquer formato:</strong> Envie imagens, PDFs, arquivos compactados (ZIP/RAR), áudios ou vídeos.",
        use3: "<strong>Criptografia de ponta a ponta:</strong> O arquivo viaja criptografado e a chave fica dentro do link, que não é enviado a nenhum servidor.",
        prepare: "Prepare seu arquivo para enviar",
        dropLabel: "Arraste qualquer arquivo ou clique abaixo (Máx 1.5GB):",
        dropPrompt: "Arraste um arquivo aqui ou clique para procurar",
        expiryLabel: "Tempo de Expiração:",
        opt2: "2 Minutos (Para arquivos pequenos)",
        opt5: "5 Minutos",
        opt10: "10 Minutos",
        btnGenerate: "Gerar link seguro",
        btnSendAnother: "Deseja enviar outro arquivo?",
        btnCopy: "Copiar Link",
        btnCopied: "Link Copiado!",
        btnDownload: "Baixar Completo",
        textPreviewNotice: "Exibindo uma prévia do arquivo de texto. Para ver todo o conteúdo:",
        noPreviewNotice: "Este formato não suporta pré-visualização no navegador ou excede o tamanho direto. Use o botão abaixo para baixar com segurança:",
        errNoFile: "Por favor, selecione ou arraste um arquivo primeiro.",
        errNotAllowed: "O arquivo excede o tamanho máximo permitido (Máx 1.5GB).",
        successLink: "Link criado com sucesso!",
        linkWarning: "Quem tiver este link poderá abrir o arquivo: compartilhe apenas com a pessoa certa. Mantenha esta aba aberta até que o baixem.",
        dropAddMore: "Adicionar mais arquivos",
        previewTitle: "Dê uma olhada no seu arquivo",
        timeRemaining: "Tempo restante de visualização:",
        fileLabel: "Arquivo:",
        errNoExist: "O arquivo não existe, já foi excluído ou não foi possível estabelecer a conexão. Verifique se quem enviou continua com a aba aberta.",
        errExpired: "Este link expirou e o conteúdo foi destruído permanentemente!",
        errTimeOut: "O tempo acabou! O arquivo foi completamente apagado da memória com segurança.",
        errConnLost: "A conexão foi perdida durante o download. Peça um novo link.",
        errDecrypt: "Não foi possível verificar o arquivo: o link está incompleto ou os dados foram alterados.",
        errCrypto: "Este navegador não permite a criptografia necessária. Abra o Giraffile em uma conexão segura (https).",
        errCompress: "Não foi possível compactar os arquivos.",
        errLibs: "Não foi possível carregar componentes necessários. Verifique sua conexão e recarregue a página.",
        removeFile: "Remover arquivo",
        p2pConnecting: "Carregando arquivo...",
        p2pEstimado: "Tempo estimado restante:",
        p2pCalculando: "calculando...",
        descifrando: "Preparando arquivo...",
        qrLabel: "Escaneie para receber o arquivo",
        disclaimerTitle: "Isenção de Responsabilidade",
        disclaimerBody: `
        <p>O <strong>Giraffile</strong> funciona como um canal de transporte privado P2P (Peer-to-Peer) direto entre dispositivos. Os arquivos nunca são enviados, analisados ou armazenados em servidores externos e viajam criptografados de ponta a ponta.</p>
        <p><strong>Privacidade da conexão:</strong> para estabelecer o contato são usados servidores públicos de sinalização e STUN, que podem ver endereços IP, mas não o conteúdo nem o nome do arquivo.</p>
        <p><strong>Aviso sobre malware:</strong> Por ser uma transferência direta e criptografada, a plataforma não verifica a segurança do conteúdo. O <strong>Giraffile não se responsabiliza</strong> por software malicioso, vírus ou arquivos infectados transmitidos pelos links. É responsabilidade exclusiva do destinatário verificar a procedência do arquivo e ter um antivírus ativo antes de baixar.</p>
        `,
        spaceLabel: "Espaço:",
        errLocalDB: "Erro local ao processar o armazenamento.",
        textTruncated: "[... Arquivo truncado por desempenho para evitar travamento do navegador ...]",
        defaultFileName: "arquivo_baixado",
        chooseTitle: "Como você quer receber este arquivo?",
        btnSaveToDisk: "Salvar no disco",
        btnViewInBrowser: "Ver no navegador",
        saveToDiskNotice: "Gravado diretamente no seu dispositivo enquanto é recebido, sem encher a memória do navegador. <strong>Não expira:</strong> o arquivo fica salvo e você decide quando deletar.",
        viewInBrowserNotice: "Carregado na memória do navegador, com pré-visualização e temporizador. <strong>Destruído ao expirar.</strong> Recomendado para arquivos pequenos.",
        savingToDisk: "Salvando no seu disco...",
        savedToDiskTitle: "Arquivo salvo no seu dispositivo",
        savedToDiskNotice: "Este arquivo não depende mais do Giraffile e não expira: está no seu dispositivo. Exclua-o quando não precisar mais.",
        errSaveCancelled: "Salvamento cancelado. Escolha como deseja receber o arquivo.",
        errSaveFailed: "Não foi possível gravar o arquivo no disco. Tente novamente ou receba no navegador.",

        step1Title: "Passo 1: Selecione seu arquivo",
        step1Desc: "Escolha o arquivo que deseja compartilhar de forma direta e segura.",
        step2Title: "Passo 2: Tempo de vida",
        step2Desc: "Defina por quanto tempo o link estará disponível antes de ser destruído.",
        step3Title: "Passo 3: Gerar link",
        step3Desc: "Crie seu link P2P seguro pronto para compartilhar imediatamente.",
        btnNextStep: "Próximo passo",
        btnBack: "‹ Voltar",
        btnNext: "Próximo ›",
        indStep1: "1. Arquivo",
        indStep2: "2. Tempo",
        indStep3: "3. Link",

        // Sección de Privacidad de la portada (index.html: atributos data-i18n)
        privTitle: "Privacidade, sem letras miúdas",
        privLead: "O que o Giraffile protege e o que convém saber antes de usá-lo.",
        privOkTitle: "O que protege",
        privOk1: "Criptografia de ponta a ponta (AES-256-GCM): só quem tem o link pode ler o arquivo.",
        privOk2: "O arquivo não é enviado a nenhum servidor: vai direto de um navegador para outro.",
        privOk3: "A chave vai no link, depois do «#», e o navegador não a envia a nenhum servidor.",
        privOk4: "Se alguém alterar, reordenar ou cortar os dados no caminho, o download é cancelado.",
        privOk5: "O link expira sozinho: em 2, 5 ou 10 minutos, conforme você escolher.",
        privWarnTitle: "O que você deve saber",
        privWarn1: "Quem tiver o link pode abrir o arquivo: compartilhe apenas com quem corresponde.",
        privWarn2: "Para conectar os dois dispositivos são usados servidores públicos (sinalização e STUN). Eles veem endereços IP, mas não o conteúdo nem o nome do arquivo.",
        privWarn3: "Sem um servidor intermediário de reenvio, algumas redes restritivas (empresas, certos roteadores) podem impedir a conexão.",
        privWarn4: "Sua aba deve continuar aberta durante o download: se você a fechar, o link deixa de funcionar.",
        privWarn5: "O Giraffile não analisa os arquivos: verifique quem os envia e use um antivírus.",

        // Pie de página
        footTagline: "A girafa que envia seus arquivos com segurança",
        footColProject: "Projeto",
        footGitHub: "Código no GitHub",
        footReleases: "Novidades de cada versão",
        footColSupport: "Suporte",
        footIssues: "Reportar um problema",
        footIdeas: "Sugerir uma melhoria",
        footPhoto: "Foto de Wolfgang Hasselmann (Unsplash)"
    },
    fr: {
        pageTitle: "Giraffile - Partagez des fichiers facilement, rapidement et en toute sécurité",
        hook: "Partagez n'importe quel fichier en toute confidentialité",
        btnBenefits: "Avantages",
        btnUpload: "Commencer",
        heroMore: "En savoir plus",
        backHome: "Retour à l'accueil",
        useTitle: "Pourquoi utiliser Giraffile ?",
        use1: "<strong>De votre appareil au sien en un instant :</strong> Le transfert est direct entre appareils : le fichier ne passe par aucun serveur intermédiaire.",
        use2: "<strong>Tous formats acceptés :</strong> Envoyez des images, des PDF, des archives (ZIP/RAR), de l'audio ou des vidéos.",
        use3: "<strong>Chiffrement de bout en bout :</strong> Le fichier voyage chiffré et la clé se trouve dans le lien, qui n'est jamais envoyé à un serveur.",
        prepare: "Préparez votre fichier à envoyer",
        dropLabel: "Glissez un fichier ou cliquez ci-dessous (Max 1.5 Go) :",
        dropPrompt: "Glissez un fichier ici ou cliquez pour parcourir",
        expiryLabel: "Délai d'expiration :",
        opt2: "2 Minutes (Pour petits fichiers)",
        opt5: "5 Minutes",
        opt10: "10 Minutes",
        btnGenerate: "Générer un lien sécurisé",
        btnSendAnother: "Voulez-vous envoyer un autre fichier ?",
        btnCopy: "Copier le lien",
        btnCopied: "Lien copié !",
        btnDownload: "Télécharger tout",
        textPreviewNotice: "Aperçu du fichier texte. Pour voir tout le contenu :",
        noPreviewNotice: "Ce format ne prend pas en charge l'aperçu direct dans le navigateur. Utilisez le bouton ci-dessous pour télécharger en toute sécurité :",
        errNoFile: "Veuillez d'abord sélectionner ou glisser un fichier.",
        errNotAllowed: "Le fichier dépasse la taille maximale autorisée (Max 1.5 Go).",
        successLink: "Lien créé avec succès !",
        linkWarning: "Toute personne ayant ce lien peut ouvrir le fichier : ne le partagez qu'avec la bonne personne. Gardez cet onglet ouvert jusqu'à ce qu'il soit téléchargé.",
        dropAddMore: "Ajouter d'autres fichiers",
        previewTitle: "Jetez un œil à votre fichier",
        timeRemaining: "Temps de lecture restant :",
        fileLabel: "Fichier :",
        errNoExist: "Le fichier n'existe pas, a déjà été supprimé ou la connexion n'a pas pu être établie. Vérifiez que l'expéditeur a toujours son onglet ouvert.",
        errExpired: "Ce lien a expiré et le contenu a été définitivement détruit !",
        errTimeOut: "Temps écoulé ! Le fichier a été complètement effacé de la mémoire en toute sécurité.",
        errConnLost: "La connexion a été perdue pendant le téléchargement. Demandez un nouveau lien.",
        errDecrypt: "Impossible de vérifier le fichier : le lien est incomplet ou les données ont été altérées.",
        errCrypto: "Ce navigateur ne permet pas le chiffrement requis. Ouvrez Giraffile via une connexion sécurisée (https).",
        errCompress: "Impossible de compresser les fichiers.",
        errLibs: "Impossible de charger des composants nécessaires. Vérifiez votre connexion et rechargez la page.",
        removeFile: "Retirer le fichier",
        p2pConnecting: "Chargement du fichier...",
        p2pEstimado: "Temps estimé restant :",
        p2pCalculando: "calcul en cours...",
        descifrando: "Préparation du fichier...",
        qrLabel: "Scannez pour recevoir le fichier",
        disclaimerTitle: "Clause de Non-Responsabilité",
        disclaimerBody: `
        <p><strong>Giraffile</strong> fonctionne comme un canal de transport privé P2P (Peer-to-Peer) direct entre appareils. Les fichiers ne sont jamais téléversés, analysés ou stockés sur des serveurs externes, et voyagent chiffrés de bout en bout.</p>
        <p><strong>Confidentialité de la connexion :</strong> des serveurs publics de signalisation et STUN servent à établir le contact. Ils peuvent voir les adresses IP, mais pas le contenu ni le nom du fichier.</p>
        <p><strong>Avis concernant les logiciels malveillants :</strong> S'agissant d'un transfert direct et chiffré, la plateforme ne vérifie pas la sécurité du contenu. <strong>Giraffile n'est pas responsable</strong> des virus ou fichiers infectés transmis. Il appartient au destinataire de vérifier la provenance du fichier et d'utiliser un antivirus avant de le télécharger.</p>
        `,
        spaceLabel: "Espace :",
        errLocalDB: "Erreur locale lors du traitement du stockage.",
        textTruncated: "[... Fichier tronqué pour des raisons de performance ...]",
        defaultFileName: "fichier_telecharge",
        chooseTitle: "Comment souhaitez-vous recevoir ce fichier ?",
        btnSaveToDisk: "Enregistrer sur le disque",
        btnViewInBrowser: "Voir dans le navigateur",
        saveToDiskNotice: "Écrit directement sur votre appareil pendant la réception, sans remplir la mémoire du navigateur. <strong>N'expire pas :</strong> le fichier reste enregistré et c'est vous qui décidez quand le supprimer.",
        viewInBrowserNotice: "Chargé dans la mémoire du navigateur, avec aperçu et minuteur. <strong>Détruit à l'expiration.</strong> Recommandé pour les petits fichiers.",
        savingToDisk: "Enregistrement sur votre disque...",
        savedToDiskTitle: "Fichier enregistré sur votre appareil",
        savedToDiskNotice: "Ce fichier ne dépend plus de Giraffile et n'expire pas : il est sur votre appareil. Supprimez-le quand vous n'en avez plus besoin.",
        errSaveCancelled: "Enregistrement annulé. Choisissez comment recevoir le fichier.",
        errSaveFailed: "Impossible d'écrire le fichier sur le disque. Réessayez ou recevez-le dans le navigateur.",

        step1Title: "Étape 1 : Sélectionnez votre fichier",
        step1Desc: "Choisissez le fichier que vous souhaitez partager directement et en toute sécurité.",
        step2Title: "Étape 2 : Durée de vie",
        step2Desc: "Définissez combien de temps le lien sera disponible avant d'être détruit.",
        step3Title: "Étape 3 : Générer le lien",
        step3Desc: "Créez votre lien P2P sécurisé prêt à être partagé immédiatement.",
        btnNextStep: "Étape suivante",
        btnBack: "‹ Retour",
        btnNext: "Suivant ›",
        indStep1: "1. Fichier",
        indStep2: "2. Temps",
        indStep3: "3. Lien",

        // Sección de Privacidad de la portada (index.html: atributos data-i18n)
        privTitle: "Confidentialité, sans petits caractères",
        privLead: "Ce que Giraffile protège et ce qu'il faut savoir avant de l'utiliser.",
        privOkTitle: "Ce qui est protégé",
        privOk1: "Chiffrement de bout en bout (AES-256-GCM) : seule la personne qui a le lien peut lire le fichier.",
        privOk2: "Le fichier n'est envoyé à aucun serveur : il va directement d'un navigateur à l'autre.",
        privOk3: "La clé se trouve dans le lien, après le « # », et le navigateur ne l'envoie à aucun serveur.",
        privOk4: "Si quelqu'un modifie, réordonne ou coupe les données en chemin, le téléchargement est annulé.",
        privOk5: "Le lien expire tout seul : au bout de 2, 5 ou 10 minutes, selon votre choix.",
        privWarnTitle: "Ce qu'il faut savoir",
        privWarn1: "Toute personne ayant le lien peut ouvrir le fichier : ne le partagez qu'avec la bonne personne.",
        privWarn2: "Pour connecter les deux appareils, des serveurs publics (signalisation et STUN) sont utilisés. Ils voient les adresses IP, mais pas le contenu ni le nom du fichier.",
        privWarn3: "Sans serveur relais, certains réseaux restrictifs (entreprises, certains routeurs) peuvent empêcher la connexion.",
        privWarn4: "Votre onglet doit rester ouvert pendant le téléchargement : si vous le fermez, le lien cesse de fonctionner.",
        privWarn5: "Giraffile n'analyse pas les fichiers : vérifiez qui vous les envoie et utilisez un antivirus.",

        // Pie de página
        footTagline: "La girafe qui envoie vos fichiers en toute sécurité",
        footColProject: "Projet",
        footGitHub: "Code sur GitHub",
        footReleases: "Nouveautés de chaque version",
        footColSupport: "Assistance",
        footIssues: "Signaler un problème",
        footIdeas: "Proposer une amélioration",
        footPhoto: "Photo de Wolfgang Hasselmann (Unsplash)"
    },
    // Swahili: pedir revisión a un hablante nativo antes de publicar
    sw: {
        pageTitle: "Giraffile - Shiriki faili kwa urahisi, haraka na kwa usalama",
        hook: "Shiriki faili yoyote kwa siri",
        btnBenefits: "Faida",
        btnUpload: "Anza",
        heroMore: "Jifunze zaidi",
        backHome: "Rudi mwanzo",
        useTitle: "Kwa nini utumie Giraffile?",
        use1: "<strong>Kutoka kifaa chako hadi chao mara moja:</strong> Uhamishaji ni wa moja kwa moja kati ya vifaa: faili haipitii seva yoyote ya kati.",
        use2: "<strong>Aina yoyote ya faili:</strong> Tuma picha, PDF, faili zilizobanwa (ZIP/RAR), sauti au video.",
        use3: "<strong>Usimbaji fiche wa mwanzo hadi mwisho:</strong> Faili husafiri ikiwa imesimbwa na ufunguo uko ndani ya kiungo, ambacho hakitumwi kwa seva yoyote.",
        prepare: "Andaa faili yako ya kutuma",
        dropLabel: "Buruta faili yoyote au bofya hapa chini (Upeo 1.5GB):",
        dropPrompt: "Buruta faili hapa au bofya ili kutafuta",
        expiryLabel: "Muda wa kuisha:",
        opt2: "Dakika 2 (Kwa faili ndogo)",
        opt5: "Dakika 5",
        opt10: "Dakika 10",
        btnGenerate: "Tengeneza kiungo salama",
        btnSendAnother: "Je, unataka kutuma faili nyingine?",
        btnCopy: "Nakili Kiungo",
        btnCopied: "Kiungo Kimenakiliwa!",
        btnDownload: "Pakua Kamili",
        textPreviewNotice: "Inaonyesha muhtasari wa faili ya maandishi. Kuona maudhui yote:",
        noPreviewNotice: "Aina hii haihimili muhtasari katika kivinjari. Tumia kitufe kilicho hapa chini kupakua kwa usalama:",
        errNoFile: "Tafadhali chagua au buruta faili kwanza.",
        errNotAllowed: "Faili inazidi ukubwa wa juu unaoruhusiwa (Upeo 1.5GB).",
        successLink: "Kiungo kimetengenezwa kwa mafanikio!",
        linkWarning: "Yeyote mwenye kiungo hiki anaweza kufungua faili: kishiriki na mtu sahihi tu. Weka kichupo hiki wazi hadi wapakue.",
        dropAddMore: "Ongeza faili zaidi",
        previewTitle: "Tazama faili yako",
        timeRemaining: "Muda wa kutazama uliobaki:",
        fileLabel: "Faili:",
        errNoExist: "Faili haipo, imeshafutwa, au muunganisho haukuweza kuanzishwa. Hakikisha mtumaji bado ana kichupo chake wazi.",
        errExpired: "Kiungo hiki kimeisha muda wake na maudhui yameharibiwa kabisa!",
        errTimeOut: "Muda umeisha! Faili imefutwa kabisa na kwa usalama kutoka kwenye kumbukumbu.",
        errConnLost: "Muunganisho ulikatika wakati wa kupakua. Omba kiungo kipya.",
        errDecrypt: "Faili haliwezi kuthibitishwa: kiungo hakijakamilika au data imebadilishwa.",
        errCrypto: "Kivinjari hiki hakiruhusu usimbaji unaohitajika. Fungua Giraffile kupitia muunganisho salama (https).",
        errCompress: "Faili hazikuweza kubanwa.",
        errLibs: "Vipengele vinavyohitajika havikuweza kupakiwa. Angalia muunganisho wako na upakie ukurasa upya.",
        removeFile: "Ondoa faili",
        p2pConnecting: "Inapakia faili...",
        p2pEstimado: "Muda unaokadiriwa kubaki:",
        p2pCalculando: "inakadiriwa...",
        descifrando: "Inaandaa faili...",
        qrLabel: "Piga picha ya QR ili kupokea faili",
        disclaimerTitle: "Kanusho",
        disclaimerBody: `
        <p><strong>Giraffile</strong> inafanya kazi kama njia ya kibinafsi ya P2P (Peer-to-Peer) moja kwa moja kati ya vifaa. Faili hazipakiwi, hazichunguzwi wala hazihifadhiwi kwenye seva yoyote ya nje, na husafiri zikiwa zimesimbwa kutoka mwanzo hadi mwisho.</p>
        <p><strong>Faragha ya muunganisho:</strong> seva za umma za mawasiliano (signaling) na STUN hutumika kuanzisha mawasiliano. Zinaweza kuona anwani za IP, lakini si maudhui wala jina la faili.</p>
        <p><strong>Ilani kuhusu programu hasidi (Malware):</strong> Kwa kuwa uhamishaji ni wa moja kwa moja na umesimbwa kwa njia fiche, mfumo hauchunguzi au kuhakiki usalama wa yaliyomo. <strong>Giraffile haitawajibika</strong> kwa programu hasidi au virusi vinavyotumwa kupitia viungo. Ni wajibu wa mpokeaji kuhakiki chanzo cha faili na kuwa na kingavirusi kabla ya kupakua.</p>
        `,
        spaceLabel: "Nafasi:",
        errLocalDB: "Hitilafu ya ndani wakati wa kuchakata hifadhi.",
        textTruncated: "[... Faili imefupishwa kwa utendaji bora ili kuzuia kivinjari kukwama ...]",
        defaultFileName: "faili_iliyopakuliwa",
        chooseTitle: "Ungependa kupokea vipi faili hii?",
        btnSaveToDisk: "Hifadhi kwenye diski",
        btnViewInBrowser: "Tazama kwenye kivinjari",
        saveToDiskNotice: "Inaandikwa moja kwa moja kwenye kifaa chako inapowasili. <strong>Haiishi muda:</strong> faili inakaa kwenye kifaa chako na wewe unaamua wakati wa kuifuta.",
        viewInBrowserNotice: "Inapakiwa kwenye kumbukumbu ya kivinjari, ikiwa na onyesho la awali na kipima muda. <strong>Inaharibiwa inapoisha muda.</strong> Inapendekezwa kwa faili ndogo.",
        savingToDisk: "Inahifadhi kwenye diski yako...",
        savedToDiskTitle: "Faili imehifadhiwa kwenye kifaa chako",
        savedToDiskNotice: "Faili hii haitegemei tena Giraffile wala haiishi muda: ipo kwenye kifaa chako. Ifute mwenyewe pale utakapokuwa huihitaji tena.",
        errSaveCancelled: "Uhifadhi umeghairiwa. Chagua jinsi unavyotaka kupokea faili.",
        errSaveFailed: "Imeshindwa kuandika faili kwenye diski. Jaribu tena au ipokee kwenye kivinjari.",

        step1Title: "Hatua ya 1: Chagua faili yako",
        step1Desc: "Chagua faili unayotaka kushiriki moja kwa moja na kwa usalama.",
        step2Title: "Hatua ya 2: Muda wa kuishi",
        step2Desc: "Amua muda ambao kiungo kitapatikana kabla ya kuharibiwa kabisa.",
        step3Title: "Hatua ya 3: Tengeneza kiungo",
        step3Desc: "Tengeneza kiungo chako salama cha P2P kilicho tayari kushirikiwa mara moja.",
        btnNextStep: "Hatua inayofuata",
        btnBack: "‹ Nyuma",
        btnNext: "Mbele ›",
        indStep1: "1. Faili",
        indStep2: "2. Muda",
        indStep3: "3. Kiungo",

        // Sección de Privacidad de la portada (index.html: atributos data-i18n)
        privTitle: "Faragha, bila maandishi madogo",
        privLead: "Kile ambacho Giraffile inalinda na kile unachopaswa kujua kabla ya kuitumia.",
        privOkTitle: "Kinacholindwa",
        privOk1: "Usimbaji fiche wa mwanzo hadi mwisho (AES-256-GCM): ni mwenye kiungo pekee anayeweza kusoma faili.",
        privOk2: "Faili halipakiwi kwenye seva yoyote: linakwenda moja kwa moja kutoka kivinjari kimoja hadi kingine.",
        privOk3: "Ufunguo uko ndani ya kiungo, baada ya «#», na kivinjari hakiutumi kwa seva yoyote.",
        privOk4: "Mtu akibadilisha, akipanga upya au akikata data njiani, upakuaji unaghairiwa.",
        privOk5: "Kiungo kinaisha muda chenyewe: baada ya dakika 2, 5 au 10, kulingana na chaguo lako.",
        privWarnTitle: "Unachopaswa kujua",
        privWarn1: "Mwenye kiungo anaweza kufungua faili: kishiriki na mtu sahihi tu.",
        privWarn2: "Seva za umma (za mawasiliano na STUN) hutumika kuunganisha vifaa viwili. Zinaona anwani za IP, lakini si maudhui wala jina la faili.",
        privWarn3: "Bila seva ya kupitisha data, baadhi ya mitandao yenye vizuizi (makampuni, baadhi ya ruta) inaweza kuzuia muunganisho.",
        privWarn4: "Kichupo chako lazima kibaki wazi wakati wa upakuaji: ukikifunga, kiungo kinaacha kufanya kazi.",
        privWarn5: "Giraffile haichunguzi faili: hakikisha unamjua anayekutumia na tumia kingavirusi.",

        // Pie de página
        footTagline: "Twiga anayetuma faili zako kwa usalama",
        footColProject: "Mradi",
        footGitHub: "Msimbo kwenye GitHub",
        footReleases: "Mapya katika kila toleo",
        footColSupport: "Msaada",
        footIssues: "Ripoti tatizo",
        footIdeas: "Pendekeza uboreshaji",
        footPhoto: "Picha na Wolfgang Hasselmann (Unsplash)"
    },
    it: {
        pageTitle: "Giraffile - Condividi file in modo facile, veloce e sicuro",
        hook: "Condividi qualsiasi file in privato",
        btnBenefits: "Vantaggi",
        btnUpload: "Inizia",
        heroMore: "Scopri di più",
        backHome: "Torna alla home",
        useTitle: "Perché usare Giraffile?",
        use1: "<strong>Dal tuo dispositivo al loro, all'istante:</strong> Il trasferimento è diretto tra i dispositivi: il file non passa da nessun server intermedio.",
        use2: "<strong>Qualsiasi formato:</strong> Invia immagini, PDF, archivi compressi (ZIP/RAR), audio o video.",
        use3: "<strong>Crittografia end-to-end:</strong> Il file viaggia cifrato e la chiave è contenuta nel link, che non viene inviato a nessun server.",
        prepare: "Prepara il tuo file da inviare",
        dropLabel: "Trascina un file o clicca qui sotto (Max 1.5GB):",
        dropPrompt: "Trascina un file qui o clicca per cercarlo",
        expiryLabel: "Tempo di scadenza:",
        opt2: "2 minuti (per file piccoli)",
        opt5: "5 minuti",
        opt10: "10 minuti",
        btnGenerate: "Genera link sicuro",
        btnSendAnother: "Vuoi inviare un altro file?",
        btnCopy: "Copia link",
        btnCopied: "Link copiato!",
        btnDownload: "Scarica tutto",
        textPreviewNotice: "Anteprima del file di testo. Per vedere tutto il contenuto:",
        noPreviewNotice: "Questo formato non supporta l'anteprima nel browser oppure supera la dimensione per la visualizzazione diretta. Usa il pulsante qui sotto per scaricarlo in modo sicuro:",
        errNoFile: "Seleziona o trascina prima un file.",
        errNotAllowed: "Il file supera la dimensione massima consentita (Max 1.5GB).",
        successLink: "Link creato con successo!",
        linkWarning: "Chiunque abbia questo link potrà aprire il file: condividilo solo con chi deve riceverlo. Tieni aperta questa scheda finché non lo scaricano.",
        dropAddMore: "Aggiungi altri file",
        previewTitle: "Dai un'occhiata al tuo file",
        timeRemaining: "Tempo di visualizzazione rimanente:",
        fileLabel: "File:",
        errNoExist: "Il file non esiste, è già stato eliminato o non è stato possibile stabilire la connessione. Verifica che chi lo ha inviato abbia ancora la scheda aperta.",
        errExpired: "Questo link è scaduto e il contenuto è stato distrutto in modo permanente!",
        errTimeOut: "Il tempo è scaduto! Il file è stato cancellato completamente e in modo sicuro dalla memoria.",
        errConnLost: "La connessione si è interrotta durante il download. Chiedi di rinviarti il link.",
        errDecrypt: "Impossibile verificare il file: il link è incompleto oppure i dati sono stati alterati.",
        errCrypto: "Questo browser non supporta la crittografia necessaria. Apri Giraffile da una connessione sicura (https).",
        errCompress: "Impossibile comprimere i file.",
        errLibs: "Impossibile caricare alcuni componenti necessari. Controlla la connessione e ricarica la pagina.",
        removeFile: "Rimuovi file",
        p2pConnecting: "Caricamento del file...",
        p2pEstimado: "Tempo stimato rimanente:",
        p2pCalculando: "calcolo in corso...",
        descifrando: "Preparazione del file...",
        qrLabel: "Scansiona per ricevere il file",
        disclaimerTitle: "Esclusione di responsabilità (Disclaimer)",
        disclaimerBody: `
        <p><strong>Giraffile</strong> funziona come un canale di trasporto privato P2P (peer-to-peer) diretto tra i dispositivi. I file non vengono caricati, analizzati né archiviati su alcun server esterno e viaggiano cifrati end-to-end.</p>
        <p><strong>Privacy della connessione:</strong> per stabilire il contatto si usano server pubblici di segnalazione e STUN, che possono vedere gli indirizzi IP, ma non il contenuto né il nome del file.</p>
        <p><strong>Avviso sui malware:</strong> trattandosi di un trasferimento diretto e cifrato, la piattaforma non scansiona né verifica la sicurezza del contenuto. <strong>Giraffile non è responsabile</strong> di software dannoso, virus o file infetti trasmessi tramite i link. È responsabilità esclusiva del destinatario verificare la provenienza del file e avere un antivirus attivo prima di scaricarlo.</p>
        `,
        spaceLabel: "Spazio:",
        errLocalDB: "Errore locale durante l'elaborazione dell'archiviazione.",
        textTruncated: "[... File troncato per motivi di prestazioni, per evitare di bloccare il browser ...]",
        defaultFileName: "file_scaricato",
        chooseTitle: "Come vuoi ricevere questo file?",
        btnSaveToDisk: "Salva su disco",
        btnViewInBrowser: "Visualizza nel browser",
        saveToDiskNotice: "Viene scritto direttamente sul tuo computer durante la ricezione, senza riempire la memoria del browser. <strong>Non scade:</strong> il file resta salvato e sei tu a decidere quando eliminarlo.",
        viewInBrowserNotice: "Viene caricato nella memoria del browser, con anteprima e timer. <strong>Viene distrutto alla scadenza.</strong> Consigliato per file piccoli.",
        savingToDisk: "Salvataggio su disco in corso...",
        savedToDiskTitle: "File salvato sul tuo computer",
        savedToDiskNotice: "Questo file non dipende più da Giraffile e non scade: è sul tuo computer. Eliminalo tu quando non ti serve più.",
        errSaveCancelled: "Salvataggio annullato. Scegli come vuoi ricevere il file.",
        errSaveFailed: "Impossibile scrivere il file sul disco. Riprova oppure ricevilo nel browser.",
        step1Title: "Passo 1: Seleziona il tuo file",
        step1Desc: "Scegli il file che vuoi condividere in modo diretto e sicuro.",
        step2Title: "Passo 2: Tempo di vita",
        step2Desc: "Definisci per quanto tempo il link resterà disponibile prima di essere distrutto del tutto.",
        step3Title: "Passo 3: Genera il link",
        step3Desc: "Crea il tuo link P2P sicuro, pronto da condividere subito.",
        btnNextStep: "Passo successivo",
        btnBack: "‹ Indietro",
        btnNext: "Avanti ›",
        indStep1: "1. File",
        indStep2: "2. Tempo",
        indStep3: "3. Link",
        privTitle: "Privacy, senza scritte in piccolo",
        privLead: "Cosa protegge Giraffile e cosa conviene sapere prima di usarlo.",
        privOkTitle: "Cosa protegge",
        privOk1: "Crittografia end-to-end (AES-256-GCM): solo chi ha il link può leggere il file.",
        privOk2: "Il file non viene caricato su nessun server: va direttamente da un browser all'altro.",
        privOk3: "La chiave è nel link, dopo il «#», e il browser non la invia a nessun server.",
        privOk4: "Se qualcuno altera, riordina o taglia i dati lungo il percorso, il download viene annullato.",
        privOk5: "Il link scade da solo: dopo 2, 5 o 10 minuti, a seconda di cosa scegli.",
        privWarnTitle: "Cosa devi sapere",
        privWarn1: "Chiunque abbia il link può aprire il file: condividilo solo con chi deve riceverlo.",
        privWarn2: "Per collegare i due dispositivi si usano server pubblici (segnalazione e STUN). Vedono gli indirizzi IP, ma non il contenuto né il nome del file.",
        privWarn3: "Senza un server intermedio di inoltro, alcune reti restrittive (aziende, certi router) possono impedire la connessione.",
        privWarn4: "La tua scheda deve restare aperta durante il download: se la chiudi, il link smette di funzionare.",
        privWarn5: "Giraffile non analizza i file: verifica chi te li invia e usa un antivirus.",
        footTagline: "La giraffa che invia i tuoi file in modo sicuro",
        footColProject: "Progetto",
        footGitHub: "Codice su GitHub",
        footReleases: "Novità di ogni versione",
        footColSupport: "Supporto",
        footIssues: "Segnala un problema",
        footIdeas: "Proponi un miglioramento",
        footPhoto: "Foto di Wolfgang Hasselmann (Unsplash)"
    },
    de: {
        pageTitle: "Giraffile - Dateien einfach, schnell und sicher teilen",
        hook: "Teile jede Datei privat",
        btnBenefits: "Vorteile",
        btnUpload: "Starten",
        heroMore: "Mehr erfahren",
        backHome: "Zurück zur Startseite",
        useTitle: "Warum Giraffile nutzen?",
        use1: "<strong>Von deinem Gerät direkt zum anderen:</strong> Die Übertragung läuft direkt zwischen den Geräten: Die Datei läuft über keinen Zwischenserver.",
        use2: "<strong>Jedes Format:</strong> Sende Bilder, PDFs, komprimierte Archive (ZIP/RAR), Audiodateien oder Videos.",
        use3: "<strong>Ende-zu-Ende-Verschlüsselung:</strong> Die Datei wird verschlüsselt übertragen und der Schlüssel steckt im Link, der an keinen Server gesendet wird.",
        prepare: "Bereite deine Datei zum Senden vor",
        dropLabel: "Ziehe eine Datei hierher oder klicke unten (max. 1.5GB):",
        dropPrompt: "Datei hierher ziehen oder zum Suchen klicken",
        expiryLabel: "Ablaufzeit:",
        opt2: "2 Minuten (für kleine Dateien)",
        opt5: "5 Minuten",
        opt10: "10 Minuten",
        btnGenerate: "Sicheren Link erstellen",
        btnSendAnother: "Weitere Datei senden?",
        btnCopy: "Link kopieren",
        btnCopied: "Link kopiert!",
        btnDownload: "Komplett herunterladen",
        textPreviewNotice: "Vorschau der Textdatei. Um den gesamten Inhalt zu sehen:",
        noPreviewNotice: "Dieses Format unterstützt keine Vorschau im Browser oder ist zu groß für die direkte Anzeige. Verwende die Schaltfläche unten, um die Datei sicher herunterzuladen:",
        errNoFile: "Bitte wähle zuerst eine Datei aus oder ziehe sie hierher.",
        errNotAllowed: "Die Datei überschreitet die maximal erlaubte Größe (max. 1.5GB).",
        successLink: "Link erfolgreich erstellt!",
        linkWarning: "Wer diesen Link hat, kann die Datei öffnen: Teile ihn nur mit den richtigen Personen. Lasse diesen Tab geöffnet, bis die Datei heruntergeladen wurde.",
        dropAddMore: "Weitere Dateien hinzufügen",
        previewTitle: "Wirf einen Blick auf deine Datei",
        timeRemaining: "Verbleibende Anzeigezeit:",
        fileLabel: "Datei:",
        errNoExist: "Die Datei existiert nicht, wurde bereits gelöscht oder die Verbindung konnte nicht hergestellt werden. Prüfe, ob der Absender den Tab noch geöffnet hat.",
        errExpired: "Dieser Link ist abgelaufen und der Inhalt wurde endgültig gelöscht!",
        errTimeOut: "Die Zeit ist abgelaufen! Die Datei wurde sicher und vollständig aus dem Speicher gelöscht.",
        errConnLost: "Die Verbindung wurde während des Downloads unterbrochen. Bitte den Absender, dir den Link erneut zu schicken.",
        errDecrypt: "Die Datei konnte nicht überprüft werden: Der Link ist unvollständig oder die Daten wurden verändert.",
        errCrypto: "Dieser Browser unterstützt die erforderliche Verschlüsselung nicht. Öffne Giraffile über eine sichere Verbindung (https).",
        errCompress: "Die Dateien konnten nicht komprimiert werden.",
        errLibs: "Erforderliche Komponenten konnten nicht geladen werden. Prüfe deine Verbindung und lade die Seite neu.",
        removeFile: "Datei entfernen",
        p2pConnecting: "Datei wird geladen...",
        p2pEstimado: "Geschätzte Restzeit:",
        p2pCalculando: "wird berechnet...",
        descifrando: "Datei wird vorbereitet...",
        qrLabel: "Scannen, um die Datei zu empfangen",
        disclaimerTitle: "Haftungsausschluss (Disclaimer)",
        disclaimerBody: `
        <p><strong>Giraffile</strong> funktioniert als privater P2P-Übertragungskanal (Peer-to-Peer) direkt zwischen Geräten. Dateien werden auf keinen externen Server hochgeladen, analysiert oder gespeichert und werden Ende-zu-Ende-verschlüsselt übertragen.</p>
        <p><strong>Privatsphäre der Verbindung:</strong> Für den Verbindungsaufbau werden öffentliche Signalisierungs- und STUN-Server verwendet, die IP-Adressen sehen können, aber weder den Inhalt noch den Namen der Datei.</p>
        <p><strong>Hinweis zu Schadsoftware:</strong> Da es sich um eine direkte, verschlüsselte Übertragung handelt, scannt oder prüft die Plattform den Inhalt nicht auf Sicherheit. <strong>Giraffile übernimmt keine Haftung</strong> für Schadsoftware, Viren oder infizierte Dateien, die über die Links übertragen werden. Es liegt allein in der Verantwortung des Empfängers, die Herkunft der Datei zu prüfen und vor dem Download einen aktiven Virenschutz zu verwenden.</p>
        `,
        spaceLabel: "Speicherplatz:",
        errLocalDB: "Lokaler Fehler bei der Verarbeitung des Speichers.",
        textTruncated: "[... Datei aus Leistungsgründen gekürzt, damit der Browser nicht hängt ...]",
        defaultFileName: "heruntergeladene_datei",
        chooseTitle: "Wie möchtest du diese Datei empfangen?",
        btnSaveToDisk: "Auf Festplatte speichern",
        btnViewInBrowser: "Im Browser ansehen",
        saveToDiskNotice: "Wird beim Empfang direkt auf deinen Computer geschrieben, ohne den Browserspeicher zu füllen. <strong>Läuft nicht ab:</strong> Die Datei bleibt gespeichert und du entscheidest, wann du sie löschst.",
        viewInBrowserNotice: "Wird in den Browserspeicher geladen, mit Vorschau und Timer. <strong>Wird beim Ablauf gelöscht.</strong> Empfohlen für kleine Dateien.",
        savingToDisk: "Wird auf deiner Festplatte gespeichert...",
        savedToDiskTitle: "Datei auf deinem Computer gespeichert",
        savedToDiskNotice: "Diese Datei hängt nicht mehr von Giraffile ab und läuft nicht ab: Sie liegt auf deinem Computer. Lösche sie selbst, wenn du sie nicht mehr brauchst.",
        errSaveCancelled: "Speichern abgebrochen. Wähle, wie du die Datei empfangen möchtest.",
        errSaveFailed: "Die Datei konnte nicht auf die Festplatte geschrieben werden. Versuche es erneut oder empfange sie im Browser.",
        step1Title: "Schritt 1: Datei auswählen",
        step1Desc: "Wähle die Datei aus, die du direkt und sicher teilen möchtest.",
        step2Title: "Schritt 2: Lebensdauer",
        step2Desc: "Lege fest, wie lange der Link verfügbar ist, bevor er vollständig zerstört wird.",
        step3Title: "Schritt 3: Link erstellen",
        step3Desc: "Erstelle deinen sicheren P2P-Link, sofort bereit zum Teilen.",
        btnNextStep: "Nächster Schritt",
        btnBack: "‹ Zurück",
        btnNext: "Weiter ›",
        indStep1: "1. Datei",
        indStep2: "2. Zeit",
        indStep3: "3. Link",
        privTitle: "Datenschutz ohne Kleingedrucktes",
        privLead: "Was Giraffile schützt und was du vor der Nutzung wissen solltest.",
        privOkTitle: "Was geschützt wird",
        privOk1: "Ende-zu-Ende-Verschlüsselung (AES-256-GCM): Nur wer den Link hat, kann die Datei lesen.",
        privOk2: "Die Datei wird auf keinen Server hochgeladen: Sie geht direkt von einem Browser zum anderen.",
        privOk3: "Der Schlüssel steckt im Link, nach dem „#“, und der Browser sendet ihn an keinen Server.",
        privOk4: "Wenn jemand die Daten unterwegs verändert, umsortiert oder kürzt, wird der Download abgebrochen.",
        privOk5: "Der Link läuft von selbst ab: nach 2, 5 oder 10 Minuten, je nach deiner Wahl.",
        privWarnTitle: "Was du wissen solltest",
        privWarn1: "Wer den Link hat, kann die Datei öffnen: Teile ihn nur mit den richtigen Personen.",
        privWarn2: "Um die beiden Geräte zu verbinden, werden öffentliche Server (Signalisierung und STUN) verwendet. Sie sehen IP-Adressen, aber weder den Inhalt noch den Namen der Datei.",
        privWarn3: "Ohne Zwischenserver zur Weiterleitung können manche restriktiven Netzwerke (Firmen, bestimmte Router) die Verbindung verhindern.",
        privWarn4: "Dein Tab muss während des Downloads geöffnet bleiben: Wenn du ihn schließt, funktioniert der Link nicht mehr.",
        privWarn5: "Giraffile analysiert die Dateien nicht: Prüfe, von wem du sie bekommst, und nutze einen Virenschutz.",
        footTagline: "Die Giraffe, die deine Dateien sicher versendet",
        footColProject: "Projekt",
        footGitHub: "Code auf GitHub",
        footReleases: "Neuigkeiten zu jeder Version",
        footColSupport: "Support",
        footIssues: "Problem melden",
        footIdeas: "Verbesserung vorschlagen",
        footPhoto: "Foto von Wolfgang Hasselmann (Unsplash)"
    },
    zh: {
        pageTitle: "Giraffile - 简单、快速、安全地分享文件",
        hook: "私密分享任何文件",
        btnBenefits: "优势",
        btnUpload: "开始",
        heroMore: "了解更多",
        backHome: "返回首页",
        useTitle: "为什么使用 Giraffile？",
        use1: "<strong>从你的设备直达对方设备：</strong>传输在设备之间直接进行，文件不会经过任何中间服务器。",
        use2: "<strong>支持任何格式：</strong>可发送图片、PDF、压缩包（ZIP/RAR）、音频或视频。",
        use3: "<strong>端到端加密：</strong>文件加密传输，密钥包含在链接中，且不会发送到任何服务器。",
        prepare: "准备要发送的文件",
        dropLabel: "拖入任意文件，或点击下方选择（最大 1.5GB）：",
        dropPrompt: "将文件拖到此处，或点击浏览",
        expiryLabel: "过期时间：",
        opt2: "2 分钟（适合小文件）",
        opt5: "5 分钟",
        opt10: "10 分钟",
        btnGenerate: "生成安全链接",
        btnSendAnother: "要再发送一个文件吗？",
        btnCopy: "复制链接",
        btnCopied: "链接已复制！",
        btnDownload: "完整下载",
        textPreviewNotice: "正在显示文本文件的预览。查看全部内容：",
        noPreviewNotice: "此格式不支持在浏览器中预览，或文件过大无法直接渲染。请使用下方按钮安全下载：",
        errNoFile: "请先选择或拖入一个文件。",
        errNotAllowed: "文件超过允许的最大大小（最大 1.5GB）。",
        successLink: "链接创建成功！",
        linkWarning: "任何拿到此链接的人都能打开文件：请只分享给应该收到的人。在对方下载完成前，请保持此标签页打开。",
        dropAddMore: "添加更多文件",
        previewTitle: "预览你的文件",
        timeRemaining: "剩余查看时间：",
        fileLabel: "文件：",
        errNoExist: "文件不存在、已被删除，或无法建立连接。请确认发送者仍保持标签页打开。",
        errExpired: "此链接已过期，内容已被永久销毁！",
        errTimeOut: "时间已到！文件已从内存中安全彻底删除。",
        errConnLost: "下载过程中连接中断。请让对方重新发送链接。",
        errDecrypt: "无法验证文件：链接不完整，或数据已被篡改。",
        errCrypto: "此浏览器不支持所需的加密功能。请通过安全连接（https）打开 Giraffile。",
        errCompress: "无法压缩这些文件。",
        errLibs: "无法加载必要的组件。请检查网络连接并刷新页面。",
        removeFile: "移除文件",
        p2pConnecting: "正在加载文件...",
        p2pEstimado: "预计剩余时间：",
        p2pCalculando: "计算中...",
        descifrando: "正在准备文件...",
        qrLabel: "扫描以接收文件",
        disclaimerTitle: "免责声明（Disclaimer）",
        disclaimerBody: `
        <p><strong>Giraffile</strong> 是设备之间直接进行的私密 P2P（点对点）传输通道。文件不会被上传、分析或存储到任何外部服务器，并且全程端到端加密传输。</p>
        <p><strong>连接隐私：</strong>建立连接时会使用公共的信令服务器和 STUN 服务器，它们可以看到 IP 地址，但看不到文件内容或文件名。</p>
        <p><strong>恶意软件提示：</strong>由于是直接加密传输，平台不会扫描或验证内容的安全性。对于通过链接传输的恶意软件、病毒或被感染的文件，<strong>Giraffile 不承担责任</strong>。接收者有责任在下载前核实文件来源，并开启杀毒软件。</p>
        `,
        spaceLabel: "空间：",
        errLocalDB: "处理本地存储时出错。",
        textTruncated: "[... 为避免浏览器卡死，文件已因性能原因被截断 ...]",
        defaultFileName: "已下载文件",
        chooseTitle: "你想如何接收此文件？",
        btnSaveToDisk: "保存到磁盘",
        btnViewInBrowser: "在浏览器中查看",
        saveToDiskNotice: "接收时直接写入你的电脑，不占用浏览器内存。<strong>不会过期：</strong>文件会保留，由你决定何时删除。",
        viewInBrowserNotice: "加载到浏览器内存中，带预览和计时器。<strong>过期后会被销毁。</strong>推荐用于小文件。",
        savingToDisk: "正在保存到你的磁盘...",
        savedToDiskTitle: "文件已保存到你的电脑",
        savedToDiskNotice: "此文件不再依赖 Giraffile，也不会过期：它就在你的电脑上。不需要时请自行删除。",
        errSaveCancelled: "已取消保存。请选择接收文件的方式。",
        errSaveFailed: "无法将文件写入磁盘。请重试，或改在浏览器中接收。",
        step1Title: "第 1 步：选择文件",
        step1Desc: "选择你想直接、安全分享的文件。",
        step2Title: "第 2 步：有效时间",
        step2Desc: "设定链接在被彻底销毁前可用多长时间。",
        step3Title: "第 3 步：生成链接",
        step3Desc: "创建你的 P2P 安全链接，可立即分享。",
        btnNextStep: "下一步",
        btnBack: "‹ 返回",
        btnNext: "下一步 ›",
        indStep1: "1. 文件",
        indStep2: "2. 时间",
        indStep3: "3. 链接",
        privTitle: "隐私，没有小字条款",
        privLead: "Giraffile 保护什么，以及使用前需要了解什么。",
        privOkTitle: "受到保护的内容",
        privOk1: "端到端加密（AES-256-GCM）：只有拿到链接的人才能读取文件。",
        privOk2: "文件不会上传到任何服务器：直接从一个浏览器传到另一个浏览器。",
        privOk3: "密钥位于链接中“#”之后，浏览器不会将其发送到任何服务器。",
        privOk4: "如果有人在传输途中篡改、重排或截断数据，下载会被取消。",
        privOk5: "链接会自动过期：按你的选择，为 2、5 或 10 分钟。",
        privWarnTitle: "需要了解的事项",
        privWarn1: "拿到链接的人都能打开文件：请只分享给应该收到的人。",
        privWarn2: "连接两台设备会用到公共服务器（信令和 STUN）。它们能看到 IP 地址，但看不到文件内容或文件名。",
        privWarn3: "由于没有中转服务器，某些受限网络（企业网络、部分路由器）可能无法建立连接。",
        privWarn4: "下载期间你的标签页必须保持打开：一旦关闭，链接就会失效。",
        privWarn5: "Giraffile 不会分析文件：请确认发送者身份，并使用杀毒软件。",
        footTagline: "安全传送你文件的长颈鹿",
        footColProject: "项目",
        footGitHub: "GitHub 上的代码",
        footReleases: "各版本更新内容",
        footColSupport: "支持",
        footIssues: "报告问题",
        footIdeas: "提出改进建议",
        footPhoto: "照片：Wolfgang Hasselmann（Unsplash）"
    },
    ja: {
        pageTitle: "Giraffile - ファイルを簡単・高速・安全に共有",
        hook: "どんなファイルもプライベートに共有",
        btnBenefits: "特長",
        btnUpload: "はじめる",
        heroMore: "詳しく見る",
        backHome: "ホームに戻る",
        useTitle: "なぜ Giraffile を使うのか？",
        use1: "<strong>あなたのデバイスから相手のデバイスへ、すぐに：</strong>転送はデバイス間で直接行われ、ファイルは中継サーバーを一切経由しません。",
        use2: "<strong>あらゆる形式に対応：</strong>画像、PDF、圧縮ファイル（ZIP/RAR）、音声、動画を送れます。",
        use3: "<strong>エンドツーエンド暗号化：</strong>ファイルは暗号化されて送られ、鍵はリンクの中にあり、どのサーバーにも送信されません。",
        prepare: "送信するファイルを準備",
        dropLabel: "ファイルをドラッグするか、下をクリックしてください（最大 1.5GB）：",
        dropPrompt: "ここにファイルをドラッグするか、クリックして選択",
        expiryLabel: "有効期限：",
        opt2: "2分（小さいファイル向け）",
        opt5: "5分",
        opt10: "10分",
        btnGenerate: "安全なリンクを作成",
        btnSendAnother: "別のファイルを送りますか？",
        btnCopy: "リンクをコピー",
        btnCopied: "リンクをコピーしました！",
        btnDownload: "すべてダウンロード",
        textPreviewNotice: "テキストファイルのプレビューを表示しています。全体を見るには：",
        noPreviewNotice: "この形式はブラウザでのプレビューに対応していないか、直接表示できるサイズを超えています。下のボタンから安全にダウンロードしてください：",
        errNoFile: "先にファイルを選択するか、ドラッグしてください。",
        errNotAllowed: "ファイルが許可されている最大サイズ（最大 1.5GB）を超えています。",
        successLink: "リンクを作成しました！",
        linkWarning: "このリンクを知っている人は誰でもファイルを開けます。共有する相手を選んでください。ダウンロードが終わるまで、このタブを開いたままにしてください。",
        dropAddMore: "ファイルを追加",
        previewTitle: "ファイルを確認",
        timeRemaining: "閲覧可能な残り時間：",
        fileLabel: "ファイル：",
        errNoExist: "ファイルが存在しない、すでに削除された、または接続できませんでした。送信者がタブを開いたままか確認してください。",
        errExpired: "このリンクは期限切れで、内容は完全に破棄されました！",
        errTimeOut: "時間切れです！ファイルはメモリから安全に完全削除されました。",
        errConnLost: "ダウンロード中に接続が切れました。リンクをもう一度送ってもらってください。",
        errDecrypt: "ファイルを検証できませんでした。リンクが不完全か、データが改ざんされています。",
        errCrypto: "このブラウザは必要な暗号化に対応していません。安全な接続（https）で Giraffile を開いてください。",
        errCompress: "ファイルを圧縮できませんでした。",
        errLibs: "必要なコンポーネントを読み込めませんでした。接続を確認してページを再読み込みしてください。",
        removeFile: "ファイルを削除",
        p2pConnecting: "ファイルを読み込み中...",
        p2pEstimado: "残り時間の目安：",
        p2pCalculando: "計算中...",
        descifrando: "ファイルを準備中...",
        qrLabel: "スキャンしてファイルを受け取る",
        disclaimerTitle: "免責事項（Disclaimer）",
        disclaimerBody: `
        <p><strong>Giraffile</strong> は、デバイス間で直接やり取りするプライベートな P2P（ピアツーピア）転送経路として動作します。ファイルは外部サーバーにアップロード・解析・保存されることはなく、エンドツーエンドで暗号化されて送られます。</p>
        <p><strong>接続のプライバシー：</strong>接続を確立するために公開のシグナリングサーバーと STUN サーバーを使用します。これらは IP アドレスを見ることができますが、ファイルの内容や名前は見えません。</p>
        <p><strong>マルウェアに関する注意：</strong>直接の暗号化転送であるため、プラットフォームは内容のスキャンや安全性の確認を行いません。リンクを通じて送られたマルウェア、ウイルス、感染ファイルについて、<strong>Giraffile は責任を負いません</strong>。ダウンロード前にファイルの出所を確認し、ウイルス対策ソフトを有効にしておく責任は、受信者のみにあります。</p>
        `,
        spaceLabel: "容量：",
        errLocalDB: "ローカルストレージの処理中にエラーが発生しました。",
        textTruncated: "[... ブラウザのフリーズを防ぐため、パフォーマンス上の理由でファイルを途中で切り詰めました ...]",
        defaultFileName: "ダウンロードしたファイル",
        chooseTitle: "このファイルをどのように受け取りますか？",
        btnSaveToDisk: "ディスクに保存",
        btnViewInBrowser: "ブラウザで表示",
        saveToDiskNotice: "受信しながらそのままお使いのパソコンに書き込み、ブラウザのメモリを使いません。<strong>期限はありません：</strong>ファイルは保存され、いつ削除するかはあなたが決めます。",
        viewInBrowserNotice: "ブラウザのメモリに読み込み、プレビューとタイマーを表示します。<strong>期限が切れると破棄されます。</strong>小さいファイル向けです。",
        savingToDisk: "ディスクに保存中...",
        savedToDiskTitle: "ファイルをパソコンに保存しました",
        savedToDiskNotice: "このファイルはもう Giraffile に依存せず、期限もありません。お使いのパソコンにあります。不要になったらご自身で削除してください。",
        errSaveCancelled: "保存をキャンセルしました。ファイルの受け取り方法を選んでください。",
        errSaveFailed: "ファイルをディスクに書き込めませんでした。もう一度試すか、ブラウザで受け取ってください。",
        step1Title: "ステップ 1：ファイルを選択",
        step1Desc: "直接かつ安全に共有したいファイルを選んでください。",
        step2Title: "ステップ 2：有効期間",
        step2Desc: "リンクが完全に破棄されるまで、どれくらいの時間利用できるかを設定します。",
        step3Title: "ステップ 3：リンクを作成",
        step3Desc: "すぐに共有できる、安全な P2P リンクを作成します。",
        btnNextStep: "次のステップ",
        btnBack: "‹ 戻る",
        btnNext: "次へ ›",
        indStep1: "1. ファイル",
        indStep2: "2. 時間",
        indStep3: "3. リンク",
        privTitle: "プライバシー、細かい注意書きなし",
        privLead: "Giraffile が何を守るのか、使う前に知っておきたいこと。",
        privOkTitle: "守られること",
        privOk1: "エンドツーエンド暗号化（AES-256-GCM）：リンクを持つ人だけがファイルを読めます。",
        privOk2: "ファイルはどのサーバーにもアップロードされません。ブラウザからブラウザへ直接送られます。",
        privOk3: "鍵はリンクの「#」の後ろにあり、ブラウザがどのサーバーにも送ることはありません。",
        privOk4: "途中でデータが改ざん・並べ替え・切り詰めされると、ダウンロードは中止されます。",
        privOk5: "リンクは自動的に期限切れになります。選択に応じて 2分、5分、10分です。",
        privWarnTitle: "知っておいてほしいこと",
        privWarn1: "リンクを持つ人は誰でもファイルを開けます。共有する相手を選んでください。",
        privWarn2: "2台のデバイスをつなぐために公開サーバー（シグナリングと STUN）を使います。IP アドレスは見えますが、内容やファイル名は見えません。",
        privWarn3: "中継サーバーがないため、制限の厳しいネットワーク（企業、一部のルーター）では接続できない場合があります。",
        privWarn4: "ダウンロード中はタブを開いたままにしてください。閉じるとリンクは使えなくなります。",
        privWarn5: "Giraffile はファイルを解析しません。送信元を確認し、ウイルス対策ソフトを使ってください。",
        footTagline: "ファイルを安全に送るキリン",
        footColProject: "プロジェクト",
        footGitHub: "GitHub のコード",
        footReleases: "各バージョンの新機能",
        footColSupport: "サポート",
        footIssues: "問題を報告",
        footIdeas: "改善を提案",
        footPhoto: "写真：Wolfgang Hasselmann（Unsplash）"
    }
};

function changeLanguage(lang) {
    if (supportedLangs.includes(lang)) {
        currentLang = lang;
        try { localStorage.setItem('girafile-lang', currentLang); } catch (e) { /* almacenamiento bloqueado */ }
        document.documentElement.lang = currentLang;
        aplicarTraduccion();
    }
}

function aplicarTraduccion() {
    const t = i18n[currentLang] || i18n['es'];
    document.title = t.pageTitle;
    document.documentElement.lang = currentLang;

    // Sincronizar el selector de idioma: nombre visible y opción marcada
    document.querySelectorAll('#langList [role="option"]').forEach((op) => {
        const activa = op.dataset.lang === currentLang;
        op.setAttribute('aria-selected', activa ? 'true' : 'false');
        if (activa) {
            const actual = document.getElementById('langCurrent');
            if (actual) actual.textContent = op.textContent;
        }
    });

    // Asigna texto a un elemento si existe
    const poner = (id, texto) => {
        const el = document.getElementById(id);
        if (el) el.innerText = texto;
    };

    // 1. Ubicar o crear #brandHeroContainer JUSTO DEBAJO de .top-controls
    let brandHero = document.getElementById('brandHeroContainer');
    if (!brandHero) {
        brandHero = document.createElement('div');
        brandHero.id = 'brandHeroContainer';

        const topControls = document.querySelector('.top-controls');
        if (topControls) {
            topControls.insertAdjacentElement('afterend', brandHero);
        } else {
            const mainContainer = document.querySelector('.container') || document.body;
            mainContainer.insertBefore(brandHero, mainContainer.firstChild);
        }
    }

    brandHero.innerHTML = `
        <div class="hero-intro">
            <h2 class="hero-hook">${t.hook}</h2>
        </div>
    `;

    // 2. Renderizado exclusivo de las tarjetas dentro de #infoBoxContainer
    const infoBox = document.getElementById('infoBoxContainer');
    if (infoBox) {
        infoBox.innerHTML = `
            <p style="margin-top: 15px; margin-bottom: 12px; font-weight: bold; text-align: center; font-size: 1.75rem;">${t.useTitle}</p>

            <div class="cards-container">
                <div class="card-item">
                    <div class="card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                    </div>
                    <div>${t.use1}</div>
                </div>
                <div class="card-item">
                    <div class="card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>
                    </div>
                    <div>${t.use2}</div>
                </div>
                <div class="card-item">
                    <div class="card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    </div>
                    <div>${t.use3}</div>
                </div>
            </div>
        `;
    }

    // 3. Traducción de elementos de navegación, formulario, pasos y pie de página
    poner('btnBeneficios', t.btnBenefits);
    poner('btnSubirArchivo', t.btnUpload);

    // Textos de los pasos
    poner('lblStep1Title', t.step1Title);
    poner('lblStep1Desc', t.step1Desc);
    poner('lblStep2Title', t.step2Title);
    poner('lblStep2Desc', t.step2Desc);
    poner('lblStep3Title', t.step3Title);
    poner('lblStep3Desc', t.step3Desc);

    // Botones de pasos e indicadores
    poner('btnNextToStep2', t.btnNextStep);
    poner('btnStep2Back', t.btnBack);
    poner('btnStep2Next', t.btnNext);
    poner('btnStep3Back', t.btnBack);

    poner('indicatorStep1', t.indStep1);
    poner('indicatorStep2', t.indStep2);
    poner('indicatorStep3', t.indStep3);

    poner('lblDropZone', t.dropLabel);
    poner('lblExpiry', t.expiryLabel);
    poner('opt2m', t.opt2);
    poner('opt5m', t.opt5);
    poner('opt10m', t.opt10);
    poner('btnGenerar', t.btnGenerate);

    poner('btnDescargaDirecta', t.btnDownload);
    poner('btnSendAnother', t.btnSendAnother);

    poner('lblPreviewTitle', t.previewTitle);
    poner('lblTimeRemaining', t.timeRemaining);

    // Textos del encabezado y de las secciones de la portada: cada elemento indica su clave en data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const texto = t[el.dataset.i18n];
        if (typeof texto === 'string') el.textContent = texto;
    });

    // El texto accesible de la flecha "volver" del encabezado depende del idioma
    if (typeof actualizarBotonAtras === 'function') actualizarBotonAtras();

    const prompt = document.getElementById('dropZonePrompt');
    if (prompt) {
        if (typeof coleccionArchivos === 'undefined' || coleccionArchivos.length === 0) {
            prompt.innerText = t.dropPrompt;
        } else {
            // La lista y el espacio usado ya se muestran en el panel de al lado:
            // la zona de arrastre solo invita a añadir más.
            prompt.innerText = t.dropAddMore;
        }
    }
}

// Cargar la traducción al iniciar la página
document.addEventListener('DOMContentLoaded', () => {
    aplicarTraduccion();
});