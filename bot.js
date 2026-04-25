const { 
    default: makeWASocket, 
    useMultiFileAuthState, 
    DisconnectReason, 
    delay, 
    fetchLatestBaileysVersion 
} = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const readline = require('readline');
const http = require('http');

// Petit serveur pour Render (évite le crash)
http.createServer((req, res) => {
    res.write("Plasma Bot est en ligne !");
    res.end();
}).listen(process.env.PORT || 3000);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (text) => new Promise((resolve) => rl.question(text, resolve));
const contactsRepondus = new Set(); // Garde en mémoire les numéros déjà aidés


async function startBot() {
    // 1. Gestion de l'authentification
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        auth: state,
        printQRInTerminal: false,
        browser: ["Ubuntu", "Chrome", "20.0.04"],
        syncFullHistory: false
    });

    // 2. Demande de code si non enregistré
    if (!sock.authState.creds.registered) {
        console.log("=== CONFIGURATION INITIALE ===");
        const phoneNumber = await question("Entrez votre numéro WhatsApp (ex: 2376XXXXXXXX) : ");
        const code = await sock.requestPairingCode(phoneNumber.trim().replace(/[^0-9]/g, ''));
        console.log(`\n👉 VOTRE CODE DE COUPLAGE : ${code}\n`);
    }

    sock.ev.on('creds.update', saveCreds);

    // 3. Gestion de la connexion
    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect?.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
            if (shouldReconnect) startBot();
        } else if (connection === 'open') {
            console.log('✅ BOT CONNECTÉ ET PRÊT !');
        }
    });

    // 4. LOGIQUE DES MESSAGES (Doit être DANS startBot)
    sock.ev.on('messages.upsert', async m => {
        const msg = m.messages[0];
        
        // Sécurités
        if (!msg.message || msg.key.fromMe || msg.key.remoteJid.includes('@g.us')) return;

        const sender = msg.key.remoteJid;
        const messageTimestamp = msg.messageTimestamp;
        const now = Math.floor(Date.now() / 1000);
        if (now - messageTimestamp > 30) return;

        // Nettoyage du texte (minuscules et sans accents)
        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
        const input = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        
        console.log(`📩 Message de ${sender} : ${text}`);

        // Simulation humaine
        await delay(1000 + Math.random() * 1000);
        await sock.sendPresenceUpdate('composing', sender);
        await delay(2000 + Math.random() * 2000);

        let reponse = "";

        if (input.includes("bonjour") || input.includes("salut")) {
            reponse = "Bonjour 👩‍💻 ! Je suis Plasma, un bot creer par Christ. \n \n Comment puis-je vous aider ? 😊";
        } 
        else if (input.includes("prix") || input.includes("tarif") || input.includes("html") || input.includes("css") || input.includes("maquette")) {
            reponse = "Nos tarifs varient selon vos besoins 💸. Décrivez votre besoin📄, Christ vous répondra bientôt !";
        }
        else if (input.includes("competence") || input.includes("etude") || input.includes("programme") || input.includes("hacker")) {
            reponse = "Actuellement étudiant a l'IUT de Douala. Mon createur Christ (😆)est un passionné de tech et Developpeur Front-End junior. \n D'ailleurs il a recement travailler sur un projet de site de messagerie instantannée.";
        }
        else if (input.includes("site") || input.includes("messagerie")) {
            reponse = "Voici le lien du projet : https://chatapp-vlay.onrender.com/ . Laissez-lui vos avis ! 😊";
        }
        else {
            reponse = "Merci pour votre message ! \nChrist est actuellement occupé 👩‍💻, mais votre message a été pris en compte il vous répondra dès que possible. ";
        }

        await sock.sendMessage(sender, { text: reponse });
        await sock.sendPresenceUpdate('paused', sender);
    });
}

// Lancement global
startBot().catch(err => console.error("Erreur critique:", err));
// Vide la mémoire toutes les 24 heures
setInterval(() => {
    contactsRepondus.clear();
    console.log("🧹 Mémoire des contacts réinitialisée.");
}, 24 * 60 * 60 * 1000);
