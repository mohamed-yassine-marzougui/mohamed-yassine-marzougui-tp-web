'use strict';

const OBJECTIF = 5;
const COUPS = {
  pierre: { symbole: '✊', bat: 'ciseaux' },
  feuille: { symbole: '✋', bat: 'pierre' },
  ciseaux: { symbole: '✌️', bat: 'feuille' },
};

const boutons = document.querySelectorAll('.choix');
const duel = document.querySelector('#duel');
const resultat = document.querySelector('#resultat');
const scoreJoueur = document.querySelector('#score-joueur');
const scoreOrdi = document.querySelector('#score-ordi');
const historique = document.querySelector('#historique');

let joueur = 0;
let ordi = 0;

function choixOrdinateur() {
  const noms = Object.keys(COUPS);
  return noms[Math.floor(Math.random() * noms.length)];
}

function jouer(coupJoueur) {
  const coupOrdi = choixOrdinateur();
  let message = 'Égalité 🤝';

  if (COUPS[coupJoueur].bat === coupOrdi) {
    joueur += 1;
    message = 'Gagné ! 🎉';
  } else if (coupJoueur !== coupOrdi) {
    ordi += 1;
    message = 'Perdu 😕';
  }

  duel.textContent = `${COUPS[coupJoueur].symbole} vs ${COUPS[coupOrdi].symbole}`;
  // Relancer l'animation : retirer la classe, forcer le recalcul, la remettre
  duel.classList.remove('anime');
  void duel.offsetWidth;
  duel.classList.add('anime');

  const manche = document.createElement('li');
  manche.textContent = `${coupJoueur} contre ${coupOrdi} : ${message}`;
  historique.prepend(manche);

  const fini = joueur === OBJECTIF || ordi === OBJECTIF;
  if (fini) {
    message = joueur === OBJECTIF ? '🏆 Vous remportez la partie !' : 'L’ordinateur remporte la partie.';
  }
  resultat.textContent = message;
  actualiser(fini);
}

function actualiser(fini) {
  scoreJoueur.textContent = joueur;
  scoreOrdi.textContent = ordi;
  boutons.forEach((bouton) => {
    bouton.disabled = fini;
  });
}

boutons.forEach((bouton) => {
  bouton.addEventListener('click', () => jouer(bouton.dataset.choix));
});

document.querySelector('#rejouer').addEventListener('click', () => {
  joueur = 0;
  ordi = 0;
  historique.replaceChildren();
  duel.textContent = '❔ vs ❔';
  resultat.textContent = 'Choisissez votre coup.';
  actualiser(false);
});
