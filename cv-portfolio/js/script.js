'use strict';

/* ----- 1. Mode sombre / clair ----- */
const boutonTheme = document.querySelector('#bouton-theme');

function appliquerTheme(estSombre) {
  document.documentElement.classList.toggle('sombre', estSombre);
  boutonTheme.textContent = estSombre ? 'Mode clair' : 'Mode sombre';
  boutonTheme.setAttribute('aria-pressed', String(estSombre));
}

// localStorage peut être bloqué par le navigateur, d'où le try/catch
function lireTheme() {
  try {
    return localStorage.getItem('theme');
  } catch (erreur) {
    return null;
  }
}

function enregistrerTheme(theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch (erreur) {
    console.warn('Thème non enregistré :', erreur.message);
  }
}

appliquerTheme(lireTheme() === 'sombre');

boutonTheme.addEventListener('click', () => {
  const estSombre = !document.documentElement.classList.contains('sombre');
  appliquerTheme(estSombre);
  enregistrerTheme(estSombre ? 'sombre' : 'clair');
});

/* ----- 2. Bouton « retour en haut » ----- */
const boutonHaut = document.querySelector('#retour-haut');

window.addEventListener('scroll', () => {
  boutonHaut.classList.toggle('cache', window.scrollY < 400);
});

/* ----- 3. Apparition animée des cartes ----- */
const cartes = document.querySelectorAll('.apparition');

if ('IntersectionObserver' in window) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.classList.remove('masque');
        observateur.unobserve(entree.target);
      }
    });
  });

  cartes.forEach((carte) => {
    carte.classList.add('masque');
    observateur.observe(carte);
  });
}

/* ----- 4. Validation du formulaire ----- */
const formulaire = document.querySelector('#formulaire');
const confirmation = document.querySelector('#confirmation');
const champs = formulaire.querySelectorAll('input, textarea');

// Retourne le message d'erreur d'un champ, ou une chaîne vide s'il est valide
function trouverErreur(champ) {
  const valeur = champ.value.trim();

  if (valeur === '') {
    return 'Ce champ est obligatoire.';
  }
  if (champ.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur)) {
    return 'Adresse e-mail invalide (exemple : nom@domaine.tn).';
  }
  if (champ.id === 'message' && valeur.length < 10) {
    return 'Le message doit contenir au moins 10 caractères.';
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

  // map() valide tous les champs avant de vérifier le résultat
  const resultats = Array.from(champs).map(validerChamp);

  if (resultats.every(Boolean)) {
    formulaire.reset();
    confirmation.textContent = 'Formulaire valide. Démonstration : aucun message n’est envoyé.';
  } else {
    formulaire.querySelector('[aria-invalid="true"]').focus();
  }
});
