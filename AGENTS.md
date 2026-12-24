# AGENTS.md — Maintenance du site du FabLab de Lannion

Règles à suivre pour modifier le site, destinées aux bénévoles (avec ou sans assistant IA).

Le document a trois parties :
1. **Règles** : à respecter à chaque modification, quelle qu'elle soit. À lire en entier avant de commencer.
2. **Procédures** : la marche à suivre pour une tâche précise (tarifs, planning, photo, partenaire…). À lire au moment de la tâche.
3. **Décisions et leurs raisons** : pourquoi certains choix ont été faits. À lire avant de remettre l'un d'eux en cause.

## Sommaire
- [Règles](#règles)
  - [Principes du site](#principes-du-site) · [Où est quoi](#où-est-quoi) · [Vocabulaire du FabLab](#vocabulaire-du-fablab) · [Narratif du FabLab](#narratif-du-fablab)
  - [Charte graphique et couleurs](#charte-graphique-et-couleurs) · [Polices](#polices) · [Homogénéité entre les pages](#homogénéité-entre-les-pages)
  - [Accessibilité](#accessibilité) · [Emojis](#emojis) · [Images et photos](#images-et-photos)
  - [Footer copié dans chaque page](#footer-copié-dans-chaque-page) · [Ordre des sections de l'accueil](#ordre-des-sections-de-laccueil) · [Tester en local avant de publier](#tester-en-local-avant-de-publier)
- [Procédures](#procédures)
  - [Ajouter ou renommer une page](#ajouter-ou-renommer-une-page) · [Mettre à jour les tarifs depuis le wiki](#mettre-à-jour-les-tarifs-depuis-le-wiki) · [Planning du mois](#planning-du-mois)
  - [Changer un horaire](#changer-un-horaire) · [Changer une coordonnée](#changer-une-coordonnée)
  - [Ajouter une photo au bandeau d'accueil](#ajouter-une-photo-au-bandeau-daccueil) · [Remplacer une affiche de club](#remplacer-une-affiche-de-club) · [Refaire les captures Framateam](#refaire-les-captures-framateam)
  - [Ajouter un réseau social](#ajouter-un-réseau-social) · [Ajouter ou retirer un partenaire](#ajouter-ou-retirer-un-partenaire) · [Changer la graisse des titres](#changer-la-graisse-des-titres)
- [Décisions et leurs raisons](#décisions-et-leurs-raisons)
  - [Footer recopié plutôt que chargé par fetch](#footer-recopié-plutôt-que-chargé-par-fetch) · [Ordre des sections de l'accueil : la logique](#ordre-des-sections-de-laccueil--la-logique) · [Graisse des titres en SemiBold](#graisse-des-titres-en-semibold)

---

## Règles

### Principes du site
- Site **100 % statique** : des fichiers HTML, CSS et JavaScript, sans Jekyll, sans outil de génération, sans base de données. Ce qu'on voit dans les fichiers est exactement ce qui est publié.
- **Publication automatique** : chaque `push` sur la branche `main` publie le site sur GitHub Pages ([.github/workflows/static.yml](.github/workflows/static.yml)). Rien ne doit être poussé sur `main` sans avoir été vérifié en local.
- **Liens et chemins relatifs** (`tarifs.html`, `image/…`), jamais `/tarifs.html` ni l'adresse complète du site : le site doit marcher aussi bien sous son domaine que dans un sous-dossier.
  - Exceptions voulues, où l'adresse complète `https://www.fablab-lannion.org/…` est obligatoire : `<link rel="canonical">` de chaque page et les liens de `llms.txt` (ils désignent l'adresse officielle de la page, pas un chemin de navigation).
  - Exception voulue dans `404.html` : `<base href="/">` dans le `<head>`, et lien d'évitement vers `404.html#contenu` au lieu de `#contenu`. GitHub Pages sert cette page pour toute adresse inexistante, à n'importe quelle profondeur (`/2015/03/article.html`…) : sans `<base>`, les liens relatifs (style, menu, footer) partiraient de ce faux dossier et ne se chargeraient pas ; avec `<base>`, un `#contenu` seul renverrait vers l'accueil. Ne pas recopier ce `<base>` dans une autre page.
- **JavaScript sans bibliothèque externe** (pas de CDN, pas de framework). Le contenu important (textes, horaires, footer) est écrit dans le HTML pour rester lisible sans JavaScript et par les moteurs de recherche.
  - Exception voulue : le menu est construit par `navbar.js` (un seul fichier à modifier pour toutes les pages). Sans JavaScript, les liens du footer, écrits dans le HTML, permettent quand même de naviguer : garder dans le footer les liens vers toutes les pages du menu.
- **Tout le dépôt est publié** : le workflow met en ligne tous les fichiers suivis par git (`AGENTS.md`, `CLAUDE.md`, `modeles/` compris). N'écrire dans le dépôt, commentaires compris, aucune information privée (coordonnées personnelles, mots de passe, notes internes).
- **Noms de fichiers** en minuscules, sans accent ni espace (`club-3d.html`, `soudure-duo-960.webp`).
- Une modification = un commit, avec un message en français qui dit ce qui change et sur quelle page.

### Où est quoi
| Fichier | Contenu |
|---|---|
| `index.html`, `actualites.html`, `tarifs.html`, `partenaires.html`, `contacts.html`, `club-3d.html`, `club-robotique.html`, `mentions-legales.html` | Les pages |
| `navbar.js` | Le menu (liste des pages) et le bouton thème clair/sombre |
| `modeles/footer.html` | Modèle du footer, recopié dans chaque page (voir « Footer copié dans chaque page »). Le dossier `modeles/` est exclu des moteurs de recherche (`robots.txt`) |
| `style.css` | Le style commun : couleurs de la charte, variables, composants |
| `fonts.css` + `fonts/` | La police Fredoka et ses réglages (voir « Polices ») |
| `accueil.css`, `accueil-fond.js` | Propres à la page d'accueil (bandeau à photo tirée au hasard) |
| `ateliers.css` | Cartes et pages des ateliers : `index.html` (« Nos ateliers »), `club-3d.html`, `club-robotique.html` |
| `planning-data.json` | Données du planning du mois, lues par `index.html` (semaine) et `actualites.html` (mois) (voir « Planning du mois ») |
| `image/` | Images du site (WebP ou SVG), et affiches des clubs en PDF (`image/affiches/`, à ne pas déplacer : leurs liens circulent hors du site) |
| `404.html` | Page « Page introuvable », servie par GitHub Pages pour toute adresse inexistante (voir l'exception aux liens relatifs dans « Principes du site ») |
| `club3d/`, `clubrobotique/`, `horaires-et-acces/`, `blog/`, `about/`, `oorobot/`, `trender/`, `trender_fr/`, `2026/` | Redirections des adresses de l'ancien site (avant décembre 2026) vers les nouvelles pages : ne pas supprimer, des liens externes y mènent encore |
| `robots.txt`, `llms.txt` | Consignes pour les robots ; résumé du FabLab pour les assistants IA (à garder à jour : voir « Changer un horaire ») |

### Vocabulaire du FabLab
- **Atelier libre** : les créneaux d'ouverture en accès libre, en dehors des formations et ateliers (mercredi, vendredi, samedi).
- **Atelier partagé** : un autre nom du lieu lui-même (le FabLab).
- **Ateliers / formations** : les événements de l'agenda, sur inscription.
- Ne pas confondre : des horaires d'ouverture sont ceux de l'« atelier libre ».

### Narratif du FabLab
Tous les messages du site (et des flyers, kakémonos…) suivent les 4 axes fournis par l'animateur, dans cet ordre de priorité :
1. Atelier partagé pour toutes et tous
2. Découverte du numérique et de la technique
3. Prototypage et petites séries
4. Réparation et réemploi

### Charte graphique et couleurs
- Les 4 couleurs du logo sont des variables de `style.css` (`--color-violet`, `--color-bleu`, `--color-vert`, `--color-ardoise` et leurs déclinaisons). **Toujours utiliser ces variables**, jamais un code couleur écrit en dur, et **jamais d'attribut `style="…"`** dans le HTML : tout le style passe par des classes dans les fichiers CSS.
- Chaque couleur a des usages limités pour rester lisible (contraste) :
  - **Vert** : jamais en texte sur fond clair ; possible en fond avec texte foncé dessus.
  - **Bleu** : sur fond clair, seulement pour les grands textes, bordures et icônes.
  - **Violet** : texte possible sur fond clair ; sur fond sombre, grands textes seulement.
  - **Ardoise** : texte principal sur fond clair.
- Le site a **deux thèmes** (clair et sombre) : les couleurs de texte et de fond passent par les variables de thème (`--text`, `--heading`, `--link`, `--bg`…), à vérifier dans les deux.
- Exception voulue : les **couleurs des catégories du planning** (`actualites.html`) reprennent celles de l'outil externe qui produit le planning. Elles sont définies une seule fois dans `style.css` (`--planning-*`, classes `.planning-couleur--*`) et leurs libellés une seule fois dans `CATEGORIES` (script d'`actualites.html`) : ne pas les remplacer par la charte ni les recopier ailleurs.

### Polices
- Les polices se règlent uniquement dans `fonts.css` (jamais de `font-family` ni de `font-weight` de titre en dur ailleurs).
- Tout nouvel élément en Fredoka doit utiliser la variable `--graisse-titres`, pas une graisse en dur (voir « Changer la graisse des titres »). Les boutons, prix et gros chiffres gardent leur graisse propre (dans `style.css`).

### Homogénéité entre les pages
Les mesures communes sont des **variables CSS dans `:root` de `style.css`**, commentées : c'est la seule source des valeurs (ne pas les recopier ailleurs). Toute nouvelle page réutilise ces variables et classes au lieu d'en créer de nouvelles.
- **Haut de page** : lien d'évitement « Aller au contenu », `<nav-bar>`, `<main id="contenu">`, un seul `h1`. La barre de navigation fixe est déjà compensée par le `padding-top` du `body` : ne pas ajouter `--hauteur-navbar` en plus.
- **Hauteur du titre** : l'espace entre la barre et le `h1` est `--marge-haut-page`, appliqué en `padding-top` de la première section de chaque page (Actualités : `.planning-mensuel-section` ; Tarifs : `.tarifs`). Vérification : le `h1` doit être à la même distance du haut que sur `actualites.html` (185 px à l'écriture de cette règle, mobile et ordinateur).
- **Largeurs** : deux seulement. Largeur de page = classe `.container` (variable `--largeur-contenu`) pour toute section, grille ou planning : bords alignés sur la navbar et le footer. Texte courant (introductions, encarts `.bloc-texte`, pages de texte) = `max-width: var(--largeur-lecture)`, centré. Aucun `max-width` ni largeur en dur ailleurs.
- **`h1`** : style commun de `style.css` (couleur `--heading`, police des titres). Pas de taille propre à une page, pas de dégradé ni de texte transparent (`background-clip:text`) : invisible en mode contraste élevé.
- **Boutons** : hauteur ≥ 2,75rem (44 px), texte centré, pas d'ombre permanente ; mouvement au survol seulement dans `@media (prefers-reduced-motion: no-preference)`. Réutiliser une classe de bouton existante.
- **Liens dans le texte** : couleur `var(--link)` et soulignés. Liens externes : classe `.lien-externe`, `rel="noopener noreferrer"` et « (nouvel onglet) » en `.sr-only`.
- **Fonds de section rythmés** : classes communes de `style.css`, posées explicitement sur chaque `section`, jamais `nth-child` (ajouter ou retirer une section décalerait toutes les couleurs) : `section-fond--teinte-1` (bleu pâle), `section-fond--teinte-2` (vert pâle), `section-fond--accent` (violet plein, texte, liens et boutons inversés en blanc, focus `--focus-sur-accent`). Contrastes vérifiés dans les deux thèmes (ratios en commentaire des variables `--bg-section-*`). Pas deux sections colorées à la suite : alterner avec le fond neutre.
- **Panacher les couleurs de la charte** : toute page créée ou retouchée varie les 4 couleurs (violet, bleu, vert, ardoise) au lieu de rester en neutre, **en réutilisant le CSS existant** plutôt qu'en créant de nouvelles règles : fonds `section-fond--*` ci-dessus, et repères décoratifs du type liseré/pastille (modèle : `--famille-*` et `.tarifs-famille--*` de `tarifs.html`). La couleur reste décorative, jamais seule porteuse d'information (un titre ou un texte dit la même chose). Respecter les restrictions de la charte : pas de vert en texte sur fond clair, bleu réservé au grand texte, aux bordures et aux icônes en thème clair, violet en petit texte seulement en thème clair.
- **Gabarit de page de contenu** : bandeau `.tarifs` (h1 + intro + `.tarifs-sommaire`), sections `.tarifs-section` avec `.section-title` aligné à gauche, bloc final `.tarifs-suite` sur `section-fond--accent` avec `.tarifs-bouton`. Partagé par `tarifs.html` et `partenaires.html` malgré le préfixe « tarifs » : le réutiliser tel quel pour toute nouvelle page de ce type (renommage générique possible plus tard, sur toutes les pages à la fois).
- **Éléments non cliquables** (cartes de prix…) : aucun effet de survol, qui ferait croire à un lien.
- Pourquoi : en passant d'Actualités à Tarifs, le titre « sautait » de 52 px (marges différentes) ; chaque page avait aussi ses propres boutons et dégradés. Une valeur unique par mesure garde le site homogène quand une page est ajoutée ou modifiée.

### Accessibilité
Le site vise le niveau AA du RGAA / WCAG 2.1.
- **Titres** : un seul `h1` par page, puis `h2`, `h3`… sans sauter de niveau. Ne pas faire un titre avec du gras ou une grande taille : utiliser une balise de titre.
- **Images** : `alt` qui donne l'information de l'image ; `alt=""` pour une image purement décorative ou une icône à côté d'un texte qui dit la même chose. Logo cliquable : `alt` = destination (« FabLab Lannion – accueil »). Pas de texte important uniquement dans une image (une affiche : reprendre son texte en HTML).
- **Liens** : intitulé compréhensible seul (jamais « cliquez ici » ni « en savoir plus » seul). Lien vers un autre site qui s'ouvre dans un nouvel onglet : voir « Liens dans le texte » dans « Homogénéité entre les pages ». `<a>` pour aller ailleurs, `<button>` pour agir ; jamais un bloc cliquable fait avec un `div`.
- **Couleur** : jamais seule porteuse d'information (les liens dans le texte sont soulignés, les catégories du planning ont un libellé). Contraste minimum : 4,5:1 pour le texte courant, 3:1 pour les grands textes, les icônes et les bordures de boutons, dans les deux thèmes.
- **Tailles** : texte en `rem` (jamais en `px` : le réglage de taille de police du navigateur ne s'y applique pas), pas de hauteur fixe sur un bloc de texte, zones cliquables d'au moins 44×44 px sur mobile. Rien ne doit déborder en largeur à 320 px.
- **Animations** : seulement dans `@media (prefers-reduced-motion: no-preference)`, rien qui clignote.
- **Clavier** : jamais `outline: none` sans un autre style de focus visible ; pas de `tabindex` supérieur à 0.
- **Avant de publier** : validateur HTML (https://validator.w3.org/) et un audit automatique (Lighthouse dans Chrome, ou extension WAVE / axe) sur les pages modifiées.

### Emojis
- Tout emoji affiché sur le site (texte HTML ou généré en JavaScript, par exemple les emojis des événements du planning) est placé dans `<span aria-hidden="true">…</span>` : toujours masqué aux lecteurs d'écran.
- Pourquoi : un lecteur d'écran lit chaque emoji par son nom (« pingouin, ordinateur portable, pingouin, Café Linux »), ce qui allonge et brouille l'écoute. Les emojis sont décoratifs : le texte qui les suit doit porter seul le sens.

### Images et photos
- **Pas de visage reconnaissable** sans autorisation de droit à l'image. Vérifier aussi les droits d'auteur des images et des logos de partenaires.
- Chaque crédit exigé par une licence (photo, icône) est cité dans `mentions-legales.html`.
- **WebP obligatoire** : toute image publiée sur le site est en **WebP** (photos, vignettes d'affiches…) ou en **SVG** (logos, icônes). Pas de JPG ni de PNG publiés, sauf les favicons (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`), que les navigateurs attendent dans ces formats.
- `width` et `height` toujours renseignés, à la taille réelle du fichier.
- Les affiches en PDF restent en PDF (document téléchargeable), mais sont compressées (images internes en JPEG) et leur poids est indiqué dans le lien.
- Pourquoi : le WebP pèse deux à trois fois moins qu'un JPG de qualité équivalente (vignettes des clubs : 78 → 34 Ko et 113 → 59 Ko), ce qui accélère l'affichage sur mobile et sur les connexions lentes.

**Tailles utilisées** (à respecter pour une nouvelle image du même type) :

| Usage | Dossier | Taille du fichier | Nom |
|---|---|---|---|
| Photo de fond du bandeau d'accueil | `image/accueil/` | 2 fichiers : 960×640 et 1920×1280 (format 3:2) | `sujet-960.webp`, `sujet-1920.webp` |
| Photo des cartes « Nos ateliers » | `image/accueil/` | 960×640 (3:2) | `sujet-960.webp` |
| Vignette d'affiche (lien vers le PDF) | `image/affiches/` | 480 px de large environ | `nom-480.webp` + `nom.pdf` |
| Logo de partenaire | `image/partenaires/` | au plus 480 px de large et 240 px de haut | `nom-de-la-structure.webp` |
| Icône de réseau social | `image/reseaux/` | SVG | `nom-du-reseau.svg` |
| Capture d'écran explicative | `image/contacts/` | 700 px de large environ | `outil-etapeN-sujet.webp` |

- Ne pas publier une photo plus grande que la plus grande taille du tableau : le navigateur la réduirait quand même, après l'avoir téléchargée.

### Footer copié dans chaque page
- Le footer est **recopié en HTML dans chaque page**. Il n'est plus chargé par `fetch`. Le modèle à jour est `modeles/footer.html`.
- **Toute modification du footer doit être répercutée sur tous les fichiers HTML qui le contiennent.** Après une modification, vérifier avec `grep -L` / `grep -l` qu'aucune page n'a été oubliée.
- Pourquoi ce choix : voir « Footer recopié plutôt que chargé par fetch ».

### Ordre des sections de l'accueil
- Ordre actuel de `index.html` : hero → « Ce que vous pouvez faire au FabLab » (services) → infos pratiques (`#infos`) → « Nos ateliers » → « Cette semaine au FabLab » → « Soutenir le FabLab ».
- Un changement d'ordre doit respecter la logique décrite dans « Ordre des sections de l'accueil : la logique ».

### Tester en local avant de publier
- Dans un terminal, à la racine du dépôt : `python3 -m http.server`, puis ouvrir http://localhost:8000. Ouvrir directement le fichier HTML (`file://`) ne suffit pas : le planning ne se charge pas.
- Vérifier la page modifiée **en thème clair et en thème sombre** (bouton de la barre de navigation), **sur ordinateur et en largeur mobile** (outils de développement du navigateur), et au **zoom 200 %**.
- Parcourir la page **au clavier seulement** (Tab, Maj+Tab, Entrée, Échap) : tout est atteignable, le focus est toujours visible.
- **Après la publication** : la mise en ligne prend quelques minutes (onglet **Actions** du dépôt GitHub : la publication doit finir en vert). Les fichiers CSS et JS n'ont pas de numéro de version : le navigateur peut garder l'ancien style en mémoire. Avant de conclure que la modification n'est pas passée, recharger la page en vidant le cache (Ctrl+Maj+R, ou Cmd+Maj+R sur Mac).

---

## Procédures

### Ajouter ou renommer une page
- Copier une page existante proche (gabarit : voir « Homogénéité entre les pages »), changer `<title>` (format « Nom de la page - FabLab Lannion »), `<meta name="description">` et `<link rel="canonical">`.
- Ajouter la page au menu dans `navbar.js` si elle doit y figurer, et à `llms.txt`.
- Dans le footer de la nouvelle page, mettre `aria-current="page"` sur son propre lien s'il y figure. Après un renommage, chercher l'ancien nom dans tout le dépôt (`grep -rn "ancien-nom.html" .`) et corriger chaque lien.

### Mettre à jour les tarifs depuis le wiki
La source de référence des tarifs est le wiki du FabLab : https://wiki.fablab-lannion.org/books/tarifs. La page `tarifs.html` en reprend les données avec la mise en page du site. Pour la mettre à jour :
1. **Exporter le wiki en Markdown** : ouvrir le livre « Tarifs » sur le wiki, menu **Exporter** (dans les actions, à droite sur ordinateur), puis **Fichier Markdown** (`.md`). Si le menu n'apparaît pas, se connecter au wiki d'abord. Le fichier obtenu contient du Markdown et des tableaux en HTML : c'est normal.
2. **Donner ce fichier à l'assistant IA** avec une consigne du type :
   > Voici l'export Markdown du wiki des tarifs. Mets à jour **uniquement les données** de `tarifs.html` (prix, libellés des prestations, unités, conditions, machines ajoutées ou retirées) pour qu'elles correspondent à l'export. **Ne change pas la mise en page** : garde la structure HTML, les classes, les titres, l'ordre des sections et le style existants ; ne recopie pas le style ni les tableaux HTML du wiki. Signale-moi les différences trouvées et tout ce qui est ambigu au lieu de deviner.
3. **Relire la différence** avant de publier (`git diff tarifs.html`) : seuls des textes et des montants doivent avoir changé, pas les balises ni les classes. Comparer quelques prix au wiki.
4. Si une machine est ajoutée ou retirée, garder la même structure que les lignes voisines, puis vérifier la page dans les deux thèmes et en mobile (voir « Tester en local avant de publier »).
5. **Des tarifs sont aussi écrits hors de `tarifs.html`** : Club 3D (`club-3d.html`, 2 fois, et la carte du club dans `index.html`) et Club robotique (`club-robotique.html`, tableau selon le quotient familial). Si l'export du wiki les contient, les mettre à jour aussi ; pour retrouver un montant partout : `grep -rn "40 €" --include="*.html" .` (en remplaçant par le montant cherché).

### Planning du mois
Un seul fichier, `planning-data.json`, pour un seul mois, lu par deux pages : `actualites.html` (tout le mois) et `index.html` (bloc « Cette semaine au FabLab »). Il vient de l'outil externe qui produit le planning : ne pas le modifier à la main, sauf pour corriger une faute.
- **Format attendu** :
  - `month` : mois et année en toutes lettres, séparés par une espace (`"Janvier 2027"`), avec la majuscule et les accents (`"Février"`, `"Août"`, `"Décembre"`). Une autre écriture fait échouer l'affichage (« Mois invalide »).
  - `columns` : les jours affichés dans le tableau du mois (`"Mardi"`, `"Mercredi"`…).
  - `events` : un objet par événement, avec `day` (numéro du jour dans le mois), `col` (jour de la semaine, parmi `columns`), `title`, `desc`, `timeStart`, `timeEnd`, `color` (catégorie), `emoji`, `image` (petite image intégrée au fichier, affichée en décoration).
- **Ce que les pages font du fichier** :
  - Si le fichier porte sur un mois passé, l'accueil affiche « Le programme des prochaines semaines n'est pas encore publié » : c'est voulu, mais c'est le signal qu'il faut publier le mois suivant.
  - Si la semaine en cours n'a aucun événement, l'accueil montre les 3 prochains.
  - Une valeur de `color` inconnue est affichée comme `teal` (« Logiciels »).
- **Nouvelle catégorie dans l'outil** (nouvelle valeur de `color`) : ajouter son libellé dans `CATEGORIES` (script d'`actualites.html`), sa couleur dans `style.css` (variable `--planning-…` et classe `.planning-couleur--…`, à côté des autres), puis vérifier que le texte sur cette couleur garde un contraste suffisant dans les deux thèmes.

### Changer un horaire
- Le site est statique, sans build ni `fetch` (voir « Footer copié dans chaque page ») : une même information peut être écrite dans plusieurs pages.
- Chaque copie est précédée d'un commentaire repère `<!-- HORAIRES-… : à modifier aussi dans … -->`. Avant de changer un horaire : `grep -rn "HORAIRES-" --include="*.html" .`, puis modifier **toutes** les copies listées.
  - `HORAIRES-ATELIER-LIBRE` : horaires de l'atelier libre, dans `index.html` (section `#infos`, source de référence) et `contacts.html`.
  - `HORAIRES-CLUB-3D` : `index.html`, `club-3d.html` (2 fois).
- `llms.txt` (résumé pour les assistants IA) reprend aussi les horaires de l'atelier libre, l'adresse et le contact : le mettre à jour en même temps.
- `actualites.html` n'affiche pas les horaires : son bandeau renvoie vers `index.html#infos`. Ne pas y recopier les horaires.
- Pourquoi : les copies avaient déjà divergé (format différent, mention « en autonomie » manquante). Moins de copies = moins d'erreurs.

### Changer une coordonnée
L'adresse, le téléphone, les e-mails et le lien d'adhésion HelloAsso sont dans le footer de chaque page, dans `modeles/footer.html`, dans `llms.txt`, et aussi dans le texte de plusieurs pages. Ils n'ont pas de commentaire repère comme les horaires : il faut les chercher.
- Avant de changer une coordonnée, lister toutes ses copies, puis modifier chacune :
  - téléphone : `grep -rn "07 67 89 26 94\|33767892694" --include="*.html" --include="*.txt" .` (il est écrit deux fois par copie : le texte affiché et le lien `tel:+33…`) ;
  - adresse : `grep -rn "73ème Territorial" --include="*.html" --include="*.txt" .`, et le lien « Voir sur la carte » (coordonnées GPS dans l'adresse OpenStreetMap) : `grep -rn "openstreetmap" --include="*.html" .` ;
  - e-mails : `grep -rn "contact@fablab-lannion.org"` et `grep -rn "atelier@fablab-lannion.org"` (inscriptions aux ateliers : accueil, actualités, clubs, contacts) ;
  - adhésion et dons : `grep -rn "helloasso" --include="*.html" --include="*.txt" .`.
- Relancer la même recherche après modification : l'ancienne valeur ne doit plus apparaître nulle part.

### Ajouter une photo au bandeau d'accueil
La photo de fond du hero change à chaque visite, sans jamais montrer deux fois de suite la même. La liste est dans `accueil-fond.js` (tableau `FONDS`).
- **Ajouter une photo** : préparer les deux tailles (voir le tableau de « Images et photos »), puis ajouter une ligne `{ img: 'sujet', alt: '…' }` dans `FONDS` (le nom sans `-960.webp`). Le `alt` décrit ce qu'on voit (la photo porte l'ambiance de la page).
- **La première photo de la liste (`FONDS[0]`) est aussi écrite dans `index.html`** (`<img id="hero-fond">`) : c'est elle qui s'affiche sans JavaScript et avant le tirage. Si on la change ou la retire, mettre à jour `index.html` (`src`, `srcset`, `alt`) avec la nouvelle première photo.
- Le crédit affiché sous la photo est fixe (« Photo : FabLab Lannion », dans `index.html` et `accueil-fond.js`) : une photo d'une autre source demande d'adapter ce crédit, et de le citer dans `mentions-legales.html`.
- Toujours sans visage reconnaissable (voir « Images et photos »), et le texte clair du bandeau (titre, mots-clés, boutons) doit rester lisible sur la photo, dans les deux thèmes.

### Remplacer une affiche de club
- Le lien affiche la vignette WebP et un texte avec le poids du PDF : « Voir l'affiche du Club 3D (PDF, 433 Ko) ». Après avoir remplacé un PDF, **mettre à jour ce poids** (taille du fichier en Ko) et refaire la vignette.
- Le texte important de l'affiche (dates, horaires, prix) doit aussi être écrit dans la page (voir « Accessibilité »).

### Refaire les captures Framateam
- La section `#framateam` de `contacts.html` explique l'inscription avec 3 captures (`image/contacts/framateam-etape*.webp`). Si l'interface de Framateam change, refaire les captures, mettre à jour `width`/`height` et surtout le `alt`, qui décrit ce que la capture montre (boutons entourés, champs), ainsi que le texte de l'étape.

### Ajouter un réseau social
Dans le bloc « En ligne » du footer :
- Icône en SVG dans `image/reseaux/`, puis une ligne dans `style.css`, à côté des autres : `.lien-reseau--nom { --icone-reseau:url("image/reseaux/nom.svg"); }`.
- Lien sur le modèle des voisins : classes `lien-externe lien-reseau lien-reseau--nom`, `target="_blank" rel="noopener noreferrer"`, « Le FabLab sur » et « (nouvel onglet) » en `.sr-only` (le lecteur d'écran entend « Le FabLab sur Instagram (nouvel onglet) »).
- L'ajouter dans `modeles/footer.html` et dans le footer de **chaque page** (voir « Footer copié dans chaque page »), et citer l'auteur de l'icône dans `mentions-legales.html` si sa licence l'exige.

### Ajouter ou retirer un partenaire
`partenaires.html` a deux listes : « Nos partenaires » (`#partenaires`, structures avec qui le FabLab travaille) et « Ils nous ont soutenus » (`#soutiens`, collectivités et fondations qui financent ou ont financé).
- Une structure = un `<li class="partenaire-card">` copié sur ses voisins : logo dans `<div class="partenaire-logo">`, nom en `<h3>`, puis une phrase de présentation en `<p>` (facultative).
- Le logo a `alt=""` : le nom est déjà écrit juste en dessous dans le `h3` (sinon le lecteur d'écran le lirait deux fois). `width`/`height` à la taille réelle, `loading="lazy"`.
- Logo en WebP, au plus 480×240 px, sur fond blanc ou transparent : la case du logo reste blanche, même en thème sombre, pour que les logos restent lisibles.
- Mettre en commentaire HTML la source de la présentation (`<!-- Source : … -->`, comme pour les cartes existantes), et faire relire le texte par la structure ou le CA si possible.
- Vérifier le droit d'utiliser le logo (voir « Images et photos »).

### Changer la graisse des titres
- **Graisse de tout ce qui est en Fredoka (`h1` à `h6` et `.hero-surtitre`)** : variable `--graisse-titres` dans `fonts.css` (actuellement `600`, SemiBold). `style.css` et `accueil.css` l'appliquent avec un repli (`var(--graisse-titres, 700)`) si `fonts.css` n'est pas chargé.
- Valeurs possibles : de `300` (Light) à `700` (Bold). Le fichier Fredoka est une police variable limitée à ces graisses : `800` est ramené à `700`.
- Changer cette seule valeur modifie tous les titres et surtitres du site.

---

## Décisions et leurs raisons

### Footer recopié plutôt que chargé par fetch
- Le footer chargé par `fetch` n'est pas dans le HTML initial : il est invisible sans JavaScript et pour les robots et agents IA qui n'exécutent pas le JS. Les mentions légales, le contact et le lien GitHub n'étaient donc pas indexables (SEO et lisibilité par les agents).
- Le `fetch` fait apparaître le footer avec un léger retard, ajoute une requête réseau par page et ne fonctionne pas en `file://`.
- Le site est 100 % statique, sans build ni outil d'inclusion : GitHub Pages ne propose pas d'inclusion côté serveur.
- Choix assumé : on accepte le coût de maintenance (plusieurs fichiers à garder synchronisés) en échange de pages statiques simples, robustes et complètes.

### Ordre des sections de l'accueil : la logique

**Services avant les infos pratiques :**
- Le visiteur découvre d'abord ce qu'il peut faire au FabLab (« c'est quoi ? c'est pour moi ? »), et seulement ensuite comment venir. Les horaires et l'adresse servent à quelqu'un déjà convaincu.
- La zone juste sous le hero est la plus lue de la page : elle sert à convaincre. Les services y développent la promesse du titre (« Fabriquer, réparer, apprendre, ensemble ») et les mots-clés du hero.
- Les habitués, qui viennent surtout chercher les horaires, ne sont pas pénalisés : le bouton principal du hero, « Horaires et accès », mène directement à `#infos` (c'était l'ancien bouton « Venir au FabLab », renommé). Le footer reprend aussi l'adresse et le contact.
- Argument inverse écarté faute de statistiques de visite : si la plupart des visiteurs sont des habitués, des infos en haut leur feraient gagner du temps. À revoir si des statistiques le montrent.

**« Cette semaine » reste après « Nos ateliers » :**
- L'agenda cite des activités (Club 3D, Repair-Café…) sans les expliquer : il vient après leur présentation pour dire « quand y aller ».
- Il peut être vide quand aucun événement n'est publié : placé haut, un bloc vide donnerait l'image d'un lieu inactif.
- Les ateliers (robots, 3D, réparation) doivent être mis en avant, à la demande du président de l'association.
- On pourra le remonter juste après les infos pratiques quand il affichera, s'il n'y a aucun événement, les rendez-vous réguliers (horaires d'ouverture, clubs).

### Graisse des titres en SemiBold
- L'animateur du FabLab a jugé le Bold trop lourd ; le SemiBold (`600`) a été retenu.
