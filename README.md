# ⚡ Plasma Bot - Assistant WhatsApp

Plasma Bot est un assistant automatisé intelligent conçu pour gérer les interactions professionnelles sur WhatsApp. Développé avec **Node.js** et la bibliothèque **Baileys**, il sert de pont entre mon portfolio et mes futurs collaborateurs.

## 🚀 Fonctionnalités

- **Réponses automatiques :** Gère les salutations et les questions fréquentes (tarifs, compétences, études).
- **Simulation humaine :** Intègre des délais de frappe (`composing`) pour une expérience utilisateur naturelle.
- **Orientation Client :** Redirige automatiquement vers mes projets en cours.
- **Couplage par Code :** Connexion sécurisée sans scanner de QR Code.
- **Anti-Spam :** Système de mémoire pour éviter de répondre plusieurs fois à la même personne.

## 🛠️ Tech Stack

- **Runtime :** Node.js
- **Librairie WA :** [@whiskeysockets/baileys](https://github.com)
- **Hébergement :** Render (avec mini-serveur HTTP pour le maintien en ligne)
- **Gestion d'état :** Multi-file Authentication

## 📂 Installation en local

1. **Cloner le projet :**
   ```bash
   git clone https://github.com
   cd plasma-bot
   ```

2. **Installer les dépendances :**
   ```bash
   npm install
   ```

3. **Lancer le bot :**
   ```bash
   node index.js
   ```

4. **Lier le compte :** Entrez votre numéro dans la console et saisissez le code reçu sur WhatsApp.

## 👤 Créateur

**Christ** - Étudiant à l'IUT de Douala & Développeur Front-End Junior.

> "Passionné par la tech, je développe des solutions qui simplifient la communication."

---
*Note : Ce projet est à but éducatif. Assurez-vous de respecter les conditions d'utilisation de WhatsApp.*
