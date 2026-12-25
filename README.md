# Site web du FabLab de Lannion

Le site publié sur https://www.fablab-lannion.org/

*This is the website of the FabLab of Lannion (France). Most of its readers speak French, so the documentation is in French.*

> [!IMPORTANT]
> **La branche principale est maintenant `main`, et plus `master`.**
> Depuis le 24 décembre 2026, le site en ligne est le nouveau site, sur la branche `main`. La branche `master` contient l'ancien site ([Jekyll](https://jekyllrb.com/docs/)) et n'est plus publiée. Elle est protégée par une règle de branche **« Lock branch »** (Settings → Branches) : elle est en lecture seule, et tout push y est refusé. **Ne plus travailler sur `master`.**

## Vous aviez déjà un clone ou un fork : quoi faire

### Vous avez un clone de ce dépôt

Passez sur la branche `main` :

```bash
git fetch origin
git switch main
git remote set-head origin -a   # facultatif : origin/HEAD désigne main au lieu de master
```

Votre branche locale `master` peut être supprimée (`git branch -d master`) ou gardée pour consulter l'ancien site.

### Vous avez un fork de ce dépôt

Un fork ne reçoit pas tout seul la nouvelle branche `main`. Le plus simple est de **supprimer votre fork sur GitHub et d'en refaire un** (bouton **Fork** de ce dépôt).

Pour garder votre fork, ajoutez-lui la branche `main` depuis votre clone local :

```bash
git remote add upstream https://github.com/FablabLannion/FablabLannion.github.io.git
git fetch upstream
git switch -c main upstream/main
git push -u origin main
```

Puis, sur GitHub, dans votre fork : **Settings → General → Default branch → `main`**. Vos pull requests viseront alors `main`.

### Vous aviez des modifications en cours sur `master`

Elles portent sur l'ancien site et ne peuvent pas être fusionnées dans le nouveau : les deux sites n'ont ni les mêmes fichiers ni la même technique. Repartez de `main` (`git switch -c ma-modif origin/main`) et reportez-y le contenu à la main.

## Tester le site en local

À la racine du dépôt :

```bash
python3 -m http.server
```

Puis ouvrir **http://localhost:8000**. Ouvrir directement le fichier HTML (`file://`) ne suffit pas : le planning ne se charge pas.

## Les deux branches

| Branche | Contenu | Publiée ? |
|---|---|---|
| `main` | **Le nouveau site** : des fichiers HTML, CSS et JavaScript, sans Jekyll ni outil de génération. | Oui : chaque push sur `main` publie le site en quelques minutes (GitHub Actions, onglet **Actions**). |
| `master` | **L'ancien site** ([Jekyll](https://jekyllrb.com/docs/), 2012-2026), avec ses 316 articles dans `_posts/`. | Non : lecture seule (règle de branche « Lock branch »). |

Pourquoi garder `master` :
- elle conserve l'historique et les articles de l'ancien site, vers lesquels renvoie la page 404 du nouveau site ;
- les anciennes adresses `/oorobot/`, `/trender/` et `/trender_fr/` redirigent vers leurs pages de documentation sur `master`.

**Ne pas supprimer `master`.**

## Contribuer

Trois façons de proposer une modification :
- **Vous êtes contributeur de ce dépôt** : créez une branche à partir de `main`, puis ouvrez une pull request vers `main`.
- **Vous n'êtes pas contributeur** : faites un fork de ce dépôt, travaillez dans votre fork, puis ouvrez une pull request vers le `main` de ce dépôt.
- **Vous ne connaissez pas git** : envoyez votre texte ou votre correction par mail à contact@fablab-lannion.org.

Vérifiez la page en local avant de proposer la pull request (voir « Tester le site en local ») : une fois fusionnée, elle est publiée.

### Montrer sa modification en ligne, depuis son fork

Pour faire relire une modification par quelqu'un qui n'a pas le site en local, vous pouvez publier votre fork sur votre propre compte GitHub :
1. Dans votre fork, onglet **Actions** : autoriser les workflows (GitHub les désactive dans un fork).
2. **Settings → Pages → Source → GitHub Actions**.
3. Chaque push sur la branche `main` de votre fork publie le site sur `https://<votre-compte>.github.io/FablabLannion.github.io/`.

Rien d'autre à configurer : les liens du site sont relatifs, il fonctionne aussi dans ce sous-dossier. Seule la page 404 ne s'y affiche pas correctement, ce qui est normal (voir AGENTS.md).

## Les règles du site : AGENTS.md

**Lire [AGENTS.md](AGENTS.md) avant toute modification.** Il réunit, pour les bénévoles comme pour les assistants IA :
- les **règles** à respecter à chaque modification : charte graphique, accessibilité, images, footer recopié dans chaque page… ;
- les **procédures** pour les tâches courantes : tarifs, planning du mois, horaires, coordonnées, photos, partenaires… ;
- les **décisions** déjà prises et leurs raisons, à lire avant de les remettre en cause.

## Licences

*Choix provisoire, en attente de validation par le conseil d'administration de l'association.*

- **Code** (HTML, CSS, JavaScript) : [licence Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0), comme l'ancien site (voir [LICENSE](LICENSE)).
- **Textes** du site : [licence Creative Commons BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Réutilisation libre, à condition de citer le FabLab de Lannion et de partager sous la même licence.
- **Exclus de ces licences** (tous droits réservés) :
  - le logo du FabLab et ses déclinaisons (`image/logo/`, `favicon.ico`) ;
  - les logos des partenaires (`image/partenaires/`), propriété de chaque structure ;
  - les photos et les affiches (`image/accueil/`, `image/affiches/`) ;
  - les captures d'écran de Framateam (`image/contacts/`).
- **Sous leur propre licence** :
  - la police Fredoka : SIL Open Font License 1.1 (`fonts/OFL-Fredoka.txt`) ;
  - les icônes des services de l'accueil : freeicons.io, auteurs cités dans `mentions-legales.html` ;
  - les logos des réseaux sociaux (`image/reseaux/`) : [Simple Icons](https://simpleicons.org/) (CC0) ; les marques appartiennent à leurs propriétaires.
