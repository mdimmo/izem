# Izem — Charbon de noix de coco

Site vitrine statique, bilingue français / arabe, pour **Izem Coconut Charcoal** (Casablanca, Maroc).
Aucune dépendance, aucun backend, aucun paiement en ligne : la commande part vers un **Google Sheet** (via Apps Script), avec WhatsApp en solution de secours.

---

## 1. Contenu du dépôt

```
izem-store/
├── index.html              Page principale (8 sections + héros)
├── mentions-legales.html   Mentions légales
├── confidentialite.html    Politique de confidentialité
├── 404.html                Page d’erreur
├── assets/
│   ├── css/main.css        Design system complet (responsive, RTL, animations)
│   ├── js/main.js          Interactions + dictionnaire FR / AR
│   └── img/                Visuels WebP optimisés, favicons, image de partage
├── google-sheet/
│   ├── Code.gs             Script Google Apps Script (réception des commandes)
│   └── README.md           Installation du Google Sheet, pas à pas
├── favicon.ico
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .nojekyll               Désactive Jekyll sur GitHub Pages
└── .gitignore
```

Les sources lourdes (`assets/packs/`, gabarit `assets/logo.png`) restent en local et ne sont pas versionnées.

## 2. Aperçu local

```powershell
cd izem-store
python -m http.server 8848
# http://127.0.0.1:8848/
```

Ou double-cliquer `index.html` : le site fonctionne aussi en `file://`.

## 3. Déploiement GitHub Pages

Le site est prêt pour un hébergement statique (branche `main`, dossier racine).

1. Le dépôt est publié sur GitHub (voir l’URL communiquée).
2. Dans **Settings → Pages** : Source = *Deploy from a branch*, Branch = `main`, Folder = `/ (root)`.
3. Le site est servi sous `https://<compte>.github.io/<dépôt>/` en une à deux minutes.

Chaque `git push` sur `main` republie automatiquement le site.

### Domaine personnalisé `izem.store`

1. Dans **Settings → Pages → Custom domain**, saisir `izem.store` (cela crée un fichier `CNAME`).
2. Chez le registrar DNS, configurer :
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` → `<compte>.github.io`
3. Activer **Enforce HTTPS** après propagation DNS.

Tant que le DNS n’est pas configuré, ne pas ajouter le fichier `CNAME` : le site resterait accessible via l’URL `github.io`.

## 4. Commandes → Google Sheet

Le formulaire envoie chaque commande à un **Web App Google Apps Script** qui
l’ajoute dans une feuille et envoie un e-mail de notification.

1. Créer la feuille et coller `google-sheet/Code.gs`.
2. Déployer le Web App (*Exécuter en tant que : Moi*, *Accès : Tout le monde*).
3. Coller l’URL `/exec` dans `assets/js/main.js` :

```js
const SHEET_ENDPOINT = 'https://script.google.com/macros/s/…/exec';
```

Guide détaillé : [`google-sheet/README.md`](google-sheet/README.md).

Tant que `SHEET_ENDPOINT` est vide, le bouton ouvre WhatsApp comme avant.
Si l’envoi échoue (réseau coupé), le site propose un lien WhatsApp de secours.

## 5. Modifier le site

- **Textes FR / AR** : dictionnaire `dict` en haut de `assets/js/main.js`. Les clés correspondent aux attributs `data-i18n`, `data-i18n-html` et `data-i18n-ph` du HTML.
- **Couleurs, typographies, espacements** : variables CSS dans `:root` (`assets/css/main.css`).
- **Numéro WhatsApp** : constante `WA_NUMBER` dans `assets/js/main.js` et liens `wa.me` dans `index.html`.
- **Images** : remplacer les fichiers de `assets/img/` en conservant les noms et proportions.

## 6. Données vérifiées

- Importateur : El Faraj de Commerce SARL — 64, rue Abdellah El Mediouini, 1er étage, n° 2, Casablanca.
- Contact : +212 661 107 744 · myizemking@gmail.com
- Origine : Indonésie — 100 % coque de noix de coco, sans additif chimique.
- Analyse : cendres 1,8–2 %, carbone fixe 79–85 %, matières volatiles 13–15 %, 7 500 kcal/kg, combustion 2 h minimum.
- Formats : 72 / 96 / 120 briquettes, 20 × 20 × 20 mm, boîte de 1 kg.

## 7. À compléter quand les informations seront disponibles

- Prix de vente et frais de livraison (aucun prix n’est affiché volontairement).
- Identifiants légaux complets : RC, ICE, IF (mentions légales).
- Nom de l’hébergeur définitif (mentions légales).
- Balisage `offers` du JSON-LD `Product` dès que les tarifs seront publics.

---

© Izem Coconut Charcoal — Casablanca. Tous droits réservés.
