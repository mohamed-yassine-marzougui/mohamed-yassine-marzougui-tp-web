'use strict';

/* ----- Menu hamburger (mobile) ----- */
const hamburger = document.querySelector('#hamburger');
const menu = document.querySelector('#menu');

function ouvrirMenu(ouvert) {
  menu.classList.toggle('ferme', !ouvert);
  hamburger.setAttribute('aria-expanded', String(ouvert));
  hamburger.textContent = ouvert ? '✕ Fermer' : '☰ Menu';
}

ouvrirMenu(false);
hamburger.addEventListener('click', () => ouvrirMenu(menu.classList.contains('ferme')));
menu.addEventListener('click', () => ouvrirMenu(false));

/* ----- Formulaire de réservation ----- */
const formulaire = document.querySelector('#formulaire');
const confirmation = document.querySelector('#confirmation');
const champs = Array.from(formulaire.querySelectorAll('input'));

// Date du jour au format AAAA-MM-JJ, à l'heure locale
function aujourdhui() {
  const date = new Date();
  const mois = String(date.getMonth() + 1).padStart(2, '0');
  const jour = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${mois}-${jour}`;
}

document.querySelector('#date').min = aujourdhui();

function trouverErreur(champ) {
  const valeur = champ.value.trim();

  if (valeur === '') {
    return 'Ce champ est obligatoire.';
  }
  if (champ.id === 'date' && valeur < aujourdhui()) {
    return 'Choisissez une date à partir d’aujourd’hui.';
  }
  if (champ.id === 'personnes') {
    const nombre = Number(valeur);
    if (!Number.isInteger(nombre) || nombre < 1 || nombre > 12) {
      return 'Indiquez un nombre entier entre 1 et 12.';
    }
  }
  return '';
}

function validerChamp(champ) {
  const erreur = trouverErreur(champ);
  document.querySelector(`#erreur-${champ.id}`).textContent = erreur;
  champ.setAttribute('aria-invalid', String(erreur !== ''));
  return erreur === '';
}

champs.forEach((champ) => {
  champ.addEventListener('input', () => {
    confirmation.textContent = '';
    if (champ.getAttribute('aria-invalid') === 'true') {
      validerChamp(champ);
    }
  });
});

formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const resultats = champs.map(validerChamp);

  if (resultats.every(Boolean)) {
    formulaire.reset();
    confirmation.textContent = 'Demande valide ! Démonstration : aucune réservation n’est envoyée.';
  } else {
    formulaire.querySelector('[aria-invalid="true"]').focus();
  }
});
