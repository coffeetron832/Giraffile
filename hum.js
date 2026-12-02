// hum.js - Lógica de traducción e idioma de Giraffile

const supportedLangs = ['es', 'en', 'pt', 'fr', 'sw'];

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
        footer: '<a href="https://github.com/coffeetron832/Giraffile" target="_blank" rel="noopener noreferrer" style="color: var(--text-color); text-decoration: underline; font-weight: bold;">Giraffile</a> v2.7.0 | © 2026 jahp. Licencia MIT. | <a href="#" onclick="abrirDisclaimer(event)" style="color: var(--text-color); text-decoration: underline; margin-left: 5px;">Aviso Legal</a>',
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
        indStep3: "3. Enlace"
    },
    en: {
        pageTitle: "Giraffile - Share files easily, quickly and securely",
        hook: "Share any file privately",
        btnBenefits: "Benefits",
        btnUpload: "Start",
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
        footer: '<a href="https://github.com/coffeetron832/Giraffile" target="_blank" rel="noopener noreferrer" style="color: var(--text-color); text-decoration: underline; font-weight: bold;">Giraffile</a> v2.7.0 | © 2026 jahp. MIT License. | <a href="#" onclick="abrirDisclaimer(event)" style="color: var(--text-color); text-decoration: underline; margin-left: 5px;">Legal Disclaimer</a>',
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
        indStep3: "3. Link"
    },
    pt: {
        pageTitle: "Giraffile - Compartilhe arquivos de forma fácil, rápida e segura",
        hook: "Compartilhe qualquer arquivo de forma privada",
        btnBenefits: "Benefícios",
        btnUpload: "Começar",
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
        footer: '<a href="https://github.com/coffeetron832/Giraffile" target="_blank" rel="noopener noreferrer" style="color: var(--text-color); text-decoration: underline; font-weight: bold;">Giraffile</a> v2.7.0 | © 2026 jahp. Licença MIT. | <a href="#" onclick="abrirDisclaimer(event)" style="color: var(--text-color); text-decoration: underline; margin-left: 5px;">Aviso Legal</a>',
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
        indStep3: "3. Link"
    },
    fr: {
        pageTitle: "Giraffile - Partagez des fichiers facilement, rapidement et en toute sécurité",
        hook: "Partagez n'importe quel fichier en toute confidentialité",
        btnBenefits: "Avantages",
        btnUpload: "Commencer",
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
        footer: '<a href="https://github.com/coffeetron832/Giraffile" target="_blank" rel="noopener noreferrer" style="color: var(--text-color); text-decoration: underline; font-weight: bold;">Giraffile</a> v2.7.0 | © 2026 jahp. Licence MIT. | <a href="#" onclick="abrirDisclaimer(event)" style="color: var(--text-color); text-decoration: underline; margin-left: 5px;">Avis Juridique</a>',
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
        indStep3: "3. Lien"
    },
    // Swahili: pedir revisión a un hablante nativo antes de publicar
    sw: {
        pageTitle: "Giraffile - Shiriki faili kwa urahisi, haraka na kwa usalama",
        hook: "Shiriki faili yoyote kwa siri",
        btnBenefits: "Faida",
        btnUpload: "Anza",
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
        footer: '<a href="https://github.com/coffeetron832/Giraffile" target="_blank" rel="noopener noreferrer" style="color: var(--text-color); text-decoration: underline; font-weight: bold;">Giraffile</a> v2.7.0 | © 2026 jahp. Leseni ya MIT. | <a href="#" onclick="abrirDisclaimer(event)" style="color: var(--text-color); text-decoration: underline; margin-left: 5px;">Taarifa ya Kisheria</a>',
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
        indStep3: "3. Kiungo"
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

    // Sincronizar el valor visible del selector <select id="langSelect">
    const langSelect = document.getElementById('langSelect');
    if (langSelect && langSelect.value !== currentLang) {
        langSelect.value = currentLang;
    }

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
    const footerText = document.getElementById('footerText');
    if (footerText) footerText.innerHTML = t.footer;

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