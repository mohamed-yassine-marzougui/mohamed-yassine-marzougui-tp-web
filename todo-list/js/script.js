'use strict';

const CLE = 'taches';
const formulaire = document.querySelector('#formulaire');
const saisie = document.querySelector('#nouvelle');
const erreur = document.querySelector('#erreur');
const liste = document.querySelector('#liste');
const compteur = document.querySelector('#compteur');
const progression = document.querySelector('#progression');
const messageVide = document.querySelector('#vide');
const boutonNettoyer = document.querySelector('#nettoyer');
const boutonsFiltre = document.querySelectorAll('[data-filtre]');

let filtre = 'toutes';
let taches = charger();

// localStorage peut être bloqué ou contenir des données abîmées
function charger() {
  try {
    const donnees = JSON.parse(localStorage.getItem(CLE));
    return Array.isArray(donnees) ? donnees : [];
  } catch (e) {
    return [];
  }
}

function enregistrer() {
  try {
    localStorage.setItem(CLE, JSON.stringify(taches));
  } catch (e) {
    erreur.textContent = 'Sauvegarde impossible dans ce navigateur.';
  }
}

function creerBouton(symbole, libelle, action) {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = 'icone';
  bouton.textContent = symbole;
  bouton.setAttribute('aria-label', libelle);
  bouton.addEventListener('click', action);
  return bouton;
}

function creerElement(tache) {
  const element = document.createElement('li');
  element.classList.toggle('terminee', tache.terminee);

  const caseACocher = document.createElement('input');
  caseACocher.type = 'checkbox';
  caseACocher.checked = tache.terminee;
  caseACocher.setAttribute('aria-label', `Terminer : ${tache.texte}`);
  caseACocher.addEventListener('change', () => {
    tache.terminee = caseACocher.checked;
    mettreAJour();
  });

  // textContent empêche d'interpréter la saisie comme du HTML
  const texte = document.createElement('span');
  texte.className = 'texte';
  texte.textContent = tache.texte;
  texte.addEventListener('dblclick', () => modifier(tache));

  const boutonModifier = creerBouton('✏️', `Modifier : ${tache.texte}`, () => modifier(tache));
  const boutonSupprimer = creerBouton('🗑️', `Supprimer : ${tache.texte}`, () => {
    taches = taches.filter((autre) => autre !== tache);
    mettreAJour();
  });

  element.append(caseACocher, texte, boutonModifier, boutonSupprimer);
  return element;
}

function modifier(tache) {
  const texte = window.prompt('Modifier la tâche :', tache.texte);
  if (texte !== null && texte.trim() !== '') {
    tache.texte = texte.trim().slice(0, 120);
    mettreAJour();
  }
}

function afficher() {
  const visibles = taches.filter((tache) => {
    if (filtre === 'actives') return !tache.terminee;
    if (filtre === 'terminees') return tache.terminee;
    return true;
  });
  const restantes = taches.filter((tache) => !tache.terminee).length;
  const terminees = taches.length - restantes;

  liste.replaceChildren(...visibles.map(creerElement));
  compteur.textContent = `${restantes} tâche(s) restante(s)`;
  progression.value = taches.length === 0 ? 0 : terminees / taches.length;
  messageVide.hidden = visibles.length > 0;
  boutonNettoyer.hidden = terminees === 0;
}

function mettreAJour() {
  enregistrer();
  afficher();
}

formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const texte = saisie.value.trim();

  if (texte === '') {
    erreur.textContent = 'Écrivez une tâche avant d’ajouter.';
    return;
  }
  erreur.textContent = '';
  taches.push({ texte, terminee: false });
  saisie.value = '';
  mettreAJour();
});

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener('click', () => {
    filtre = bouton.dataset.filtre;
    boutonsFiltre.forEach((autre) => autre.setAttribute('aria-pressed', String(autre === bouton)));
    afficher();
  });
});

boutonNettoyer.addEventListener('click', () => {
  taches = taches.filter((tache) => !tache.terminee);
  mettreAJour();
});

afficher();
