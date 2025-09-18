# Chantier Photo — Frontend (React PWA) + Firebase

## Setup local
1. Copier ce dossier.
2. Créer un projet Firebase et récupérer les variables (Project settings → SDK config).
3. Ajouter un fichier `.env` à la racine :

VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

4. Installer et lancer :
npm install
npm run dev

5. Pour déployer : Vercel/Netlify. Configure les mêmes variables d'environnement dans le dashboard.

## Notes
- Pour tests rapides, vérifie les règles Firestore/Storage (ne pas laisser en lecture/écriture ouverte en production).
- Sur iPhone, utiliser Safari et `capture="environment"` sur l'input permet d'ouvrir la caméra.
