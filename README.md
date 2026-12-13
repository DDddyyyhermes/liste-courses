# Liste de courses — guide d'installation

Application web pour iPhone (et Android) qui permet de créer une liste de
courses avec la **date**, l'**article** et la **quantité**. Les données sont
enregistrées dans le navigateur : pas de compte, pas de serveur.

---

## Ce dont tu as besoin

- Un iPhone (ou iPad) avec **Safari**.
- Un compte GitHub si tu veux héberger l'application (gratuit).
- Optionnel : **GitHub Desktop** pour envoyer les fichiers plus simplement.

Tu n'as pas besoin de ligne de commande si tu utilises GitHub Desktop.

---

## Partie 1 — Mettre l'application en ligne

### Étape 1 : créer le dépôt GitHub

1. Connecte-toi à https://github.com.
2. Clique sur **+** (en haut à droite) → **New repository**.
3. Nomme-le par exemple `liste-courses`.
4. Choisis **Public** (GitHub Pages gratuit pour un dépôt public ; un dépôt
   privé nécessite un plan payant pour Pages).
5. Ne coche **pas** « Add a README file » ni l'initialisation avec une licence :
   on ajoutera les fichiers nous-mêmes.
6. Clique sur **Create repository**.

### Étape 2 : envoyer les fichiers (recommandé : GitHub Desktop)

1. Installe **GitHub Desktop** sur un ordinateur : https://desktop.github.com
2. Ouvre l'application et connecte-toi avec ton compte GitHub.
3. **File → Add local repository** → choisis le dossier de l'application
   (celui qui contient `index.html`).
   - Si GitHub Desktop propose de créer un dépôt, choisis **create a
     repository** avec le nom `liste-courses`, puis **publish repository**.
4. Clique sur **Publish repository** (ou **Push origin** si le dépôt existe).
5. Vérifie que les fichiers suivants sont bien dans le dépôt, à la racine :

   ```
   index.html
   assets/styles.css
   assets/app.js
   manifest.webmanifest
   sw.js
   icons/icon-192.png
   icons/icon-512.png
   icons/apple-touch-icon.png
   README.md
   ```

   ⚠️ `index.html` doit être **à la racine** du dépôt, pas dans un sous-dossier.

### Étape 2 (alternative) : en ligne de commande

Sur un ordinateur avec Git installé :

```bash
cd /chemin/vers/le/dossier/liste-courses
git init
git add .
git commit -m "Liste de courses"
git branch -M main
git remote add origin https://github.com/UTILEUR/liste-courses.git
git push -u origin main
```

Remplace `UTILEUR` par ton nom d'utilisateur GitHub.

### Étape 3 : activer GitHub Pages

1. Dans le dépôt : **Settings** (icône en bas à gauche).
2. Dans le menu de gauche : **Pages**.
3. Section **Build and deployment** :
   - **Source** : *Deploy from a branch*.
   - **Branch** : `main`, dossier `/ (root)`.
   - Clique sur **Save**.
4. Attends 1 à 3 minutes. Actualise la page Pages : l'URL apparaît :

   ```
   https://TON-COMPTE.github.io/liste-courses/
   ```

   Si le dépôt s'appelle exactement `TON-COMPTE.github.io`, l'URL est
   `https://TON-COMPTE.github.io/`.

Au départ, l'URL peut afficher une erreur : attend quelques minutes et
recharge, la publication Pages prend un peu de temps.

### Étape 4 : ouvrir sur l'iPhone

1. Ouvre Safari et va sur l'URL indiquée par GitHub Pages.
2. Vérifie que tu vois l'écran « Courses » avec le champ date.

---

## Partie 2 — Installer sur l'iPhone (comme une app)

1. Dans Safari, ouvre l'URL de GitHub Pages (pas dans une autre app).
2. Appuie sur le bouton **Partager** (icône carrée avec flèche vers le haut).
3. Fais défini vers le bas et choisis **Ajouter à l'écran d'accueil**.
4. Confirme **Ajouter**.
5. L'icône apparaît sur l'écran d'accueil : tape dessus pour l'ouvrir en mode
   « app » (sans barre d'adresse).

Astuce : pour que l'application fonctionne hors ligne, l'installation à
l'écran d'accueil est nécessaire (le service worker met le site en cache).

---

## Partie 3 — Utiliser l'application

1. Ouvre l'app depuis l'écran d'accueil.
2. Choisis la **date** en haut à droite (aujourd'hui par défaut).
3. Saisis le **produit ou l'article**, la **quantité** (par défaut 1) et
   l'**unité** (facultative).
4. Appuie sur **Ajouter**. L'article apparaît dans la liste.
5. Coche la case quand tu as l'article : il est barré.
6. **Vider les achetés** retire tous les articles cochés.
7. **Nouvelle liste** vide la liste du jour (après confirmation).

Chaque date a sa propre liste : si tu changes de date, tu vois la liste du
jour choisi.

---

## Partie 4 — Où sont enregistrées les données

- Dans le **navigateur** de l'iPhone, via un stockage local (`localStorage`).
- **Sur un appareil uniquement** : les listes ne se synchronisent pas entre
  l'iPhone, l'ordinateur, etc.
- En **navigation privée**, les données sont perdues à la fermeture.
- Si tu effaces les données du site dans Safari, les listes disparaissent.
- Pour conserver : évite la navigation privée et ne efface pas les données
  du site.

---

## Partie 5 — Mettre à jour l'application

Si les fichiers sont remplacés à jour :

1. Mets à jour le dépôt (GitHub Desktop : commit/push).
2. Dans `sw.js`, change la version du cache, par exemple
   `const CACHE = 'courses-v1';` → `const CACHE = 'courses-v2';`
3. Sur l'iPhone, ouvre l'URL puis **fermer** l'app (bouton d'applications) et
   la rouvrir : le nouveau service worker prend la main.

Sans ce changement de version, l'iPhone peut continuer à charger l'ancienne
version en cache.

---

## Dépannage

- **La page ne s'ouvre pas** : vérifie l'URL (avec le nom du dépôt), attend
  quelques minutes après l'activation de Pages, et vérifie que `index.html`
  est bien à la racine du dépôt.
- **Icônes ou manifeste non chargés** : vérifie les chemins
  (`assets/styles.css`, `icons/...`, sans `/` initial).
- **Pas de mode hors ligne** : installe l'app via *Ajouter à l'écran
  d'accueil* depuis Safari, et ouvre une fois le site en ligne.
- **Liste perdue** : les données sont dans le navigateur. Navigation privée
  ou effacement des données du site les supprime ; il n'y a pas de sauvegarde
  automatique externe.
- **Modification invisible** : cache du service worker ; change la version
  dans `sw.js` et rouvre l'app.

---

## Limites connues

- Pas de synchronisation entre appareils (pas de compte, pas de backend).
- Pas de courses partagées entre plusieurs personnes.
- Le texte saisi reste stocké sur l'appareil.

Pour un usage multi-appareils ou une sauvegarde automatique, il faudra un
service de stockage en ligne (compte ou backend), ce qui change
l'architecture.