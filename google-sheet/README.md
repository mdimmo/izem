# Recevoir les commandes dans un Google Sheet

Le site est 100 % statique : il ne peut pas écrire directement dans Google.
La solution gratuite et sans serveur est un **Web App Google Apps Script** lié à
une feuille. Le formulaire envoie la commande à ce Web App, qui ajoute une ligne
dans le Sheet et vous prévient par e-mail.

> Tant que l’URL n’est pas renseignée dans le site, le bouton continue d’ouvrir
> WhatsApp exactement comme avant. Aucune commande n’est perdue.

---

## 1. Créer la feuille

1. Ouvrez <https://sheets.new> avec le compte Google qui doit recevoir les commandes.
2. Renommez le fichier : **Izem — Commandes**.
3. Menu **Extensions → Apps Script**.

## 2. Coller le script

1. Dans l’éditeur, supprimez le contenu par défaut (`function myFunction() {}`).
2. Copiez tout le contenu de [`Code.gs`](./Code.gs) et collez-le.
3. Vérifiez la ligne `notifyEmail` (adresse qui reçoit l’alerte e-mail).
4. Enregistrez (icône disquette), puis **Exécuter → setup** et autorisez l’accès.
   La feuille « Commandes » est créée et mise en forme.

## 3. Publier le Web App

1. En haut à droite : **Déployer → Nouveau déploiement**.
2. Type : **Application web** (icône engrenage).
3. Renseignez :
   - **Description** : `Commandes izem.store`
   - **Exécuter en tant que** : `Moi`
   - **Qui a accès** : `Tout le monde` *(et non « Tout le monde disposant d’un compte Google »)*
4. **Déployer**, puis **Autoriser l’accès** :
   - choisissez le compte,
   - *Advanced / Paramètres avancés* → **Accéder à … (unsafe)** → **Autoriser**.
5. Copiez l’**URL de l’application web** : elle ressemble à
   `https://script.google.com/macros/s/AKfycb.../exec`.

## 4. Brancher le site

Ouvrez `assets/js/main.js` et remplacez :

```js
const SHEET_ENDPOINT = '';
```

par :

```js
const SHEET_ENDPOINT = 'https://script.google.com/macros/s/…/exec';
```

Puis commitez et poussez. (Ou envoyez-moi l’URL, je le fais.)

## 5. Vérifier

1. Ouvrez l’URL `/exec` dans un navigateur : vous devez voir
   `{"ok":true,"service":"izem-orders",…}`.
2. Passez une commande test sur le site (nom, téléphone, ville).
3. La ligne apparaît dans l’onglet **Commandes**, et un e-mail arrive.
4. Le statut se change via le menu déroulant : `Nouvelle`, `Confirmée`,
   `Livrée`, `Annulée`.

---

## Bon à savoir

- **Coût** : gratuit (quotas Apps Script : ~20 000 requêtes/jour, 100 e-mails/jour).
- **Données** : les commandes restent dans votre compte Google, aucun service tiers.
- **Sécurité** : le script ignore les robots (champ piège + délai minimal) et
  n’accepte que des champs texte limités en longueur.
- **Modifier le script plus tard** : `Déployer → Gérer les déploiements → ✏️ →
  Version : Nouvelle version → Déployer`. L’URL `/exec` reste la même.
- Si vous changez de feuille, recréez un déploiement et mettez à jour
  `SHEET_ENDPOINT`.
