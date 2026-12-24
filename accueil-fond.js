/* =========================================================
   Bandeau d'accueil : photo de fond tirée au hasard à chaque chargement
   Photos du FabLab Lannion (originaux fournis par l'animateur), recadrées en 3:2 ;
   chaque photo existe en -960 et -1920 (image/accueil/).
========================================================= */
(function () {
  var D = 'image/accueil/';
  var FONDS = [
    { img: 'soudure-etincelles', alt: 'Des bénévoles soudent à l’arc dans l’atelier : les étincelles jaillissent sous le masque de protection.' },
    { img: 'soudure-duo', alt: 'Deux personnes en masque de soudeur travaillent à l’arc dans l’atelier métal.' },
    { img: 'soudure-groupe', alt: 'Des bénévoles soudent à l’arc, masque sur le visage, dans l’atelier métal du FabLab.' },
    { img: 'reparation-electronique', alt: 'Gros plan sur les mains d’une personne qui répare un appareil électronique ouvert, un multimètre à côté.' },
    { img: 'batteries-velo', alt: 'Des participants de tous âges réparent ensemble des batteries de vélo électrique.' },
    { img: 'atelier-enceinte', alt: 'Un jeune monte une enceinte en bois découpé au laser, sur un établi couvert de fils et de composants.' }
  ];

  var hero = document.getElementById('hero');
  var credit = document.getElementById('hero-credit');
  if (!hero || !credit) return;

  var CLE = 'accueil-fond-precedent';
  function lire() { try { return parseInt(localStorage.getItem(CLE), 10); } catch (e) { return NaN; } }
  function ecrire(i) { try { localStorage.setItem(CLE, String(i)); } catch (e) { /* stockage indisponible */ } }

  // L'image par défaut (FONDS[0]) est déjà dans le HTML : on la réutilise
  var img = document.getElementById('hero-fond');
  if (!img) return;

  function afficher(i) {
    var f = FONDS[i];
    ecrire(i);
    if (img.src.indexOf(f.img + '-') !== -1) return; // déjà affichée
    img.className = 'hero__fond';
    img.alt = f.alt;
    img.srcset = D + f.img + '-960.webp 960w, ' + D + f.img + '-1920.webp 1920w';
    img.sizes = '100vw';
    img.src = D + f.img + '-1920.webp';
    credit.textContent = 'Photo : FabLab Lannion';
  }

  // Tirage au hasard, jamais deux fois la même photo d'affilée
  var precedent = lire();
  var i;
  do { i = Math.floor(Math.random() * FONDS.length); } while (FONDS.length > 1 && i === precedent);
  afficher(i);
})();
