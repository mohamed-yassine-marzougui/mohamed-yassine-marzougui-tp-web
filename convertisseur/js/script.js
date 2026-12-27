'use strict';

// facteur = valeur d'une unité exprimée dans l'unité de base (mètre, kilogramme, dinar)
const UNITES = {
  longueur: {
    mm: { nom: 'Millimètre', facteur: 0.001 },
    cm: { nom: 'Centimètre', facteur: 0.01 },
    m: { nom: 'Mètre', facteur: 1 },
    km: { nom: 'Kilomètre', facteur: 1000 },
    mi: { nom: 'Mile', facteur: 1609.344 },
  },
  masse: {
    g: { nom: 'Gramme', facteur: 0.001 },
    kg: { nom: 'Kilogramme', facteur: 1 },
    t: { nom: 'Tonne', facteur: 1000 },
    lb: { nom: 'Livre', facteur: 0.45359237 },
  },
  temperature: {
    '°C': { nom: 'Celsius' },
    '°F': { nom: 'Fahrenheit' },
    K: { nom: 'Kelvin' },
  },
  // Taux d'exemple, en dinars tunisiens
  devise: {
    TND: { nom: 'Dinar tunisien', facteur: 1 },
    EUR: { nom: 'Euro', facteur: 3.4 },
    USD: { nom: 'Dollar américain', facteur: 2.9 },
  },
};

const formulaire = document.querySelector('#formulaire');
const categorie = document.querySelector('#categorie');
const valeur = document.querySelector('#valeur');
const depart = document.querySelector('#depart');
const arrivee = document.querySelector('#arrivee');
const resultat = document.querySelector('#resultat');
const erreur = document.querySelector('#erreur');
const note = document.querySelector('#note');

function remplirUnites() {
  const unites = UNITES[categorie.value];

  [depart, arrivee].forEach((liste) => {
    const options = Object.entries(unites).map(([code, unite]) => new Option(`${unite.nom} (${code})`, code));
    liste.replaceChildren(...options);
  });
  arrivee.selectedIndex = 1;
  note.hidden = categorie.value !== 'devise';
}

// Les températures passent par le Celsius
function convertirTemperature(nombre, de, vers) {
  let celsius = nombre;
  if (de === '°F') celsius = (nombre - 32) * 5 / 9;
  if (de === 'K') celsius = nombre - 273.15;

  if (vers === '°F') return celsius * 9 / 5 + 32;
  if (vers === 'K') return celsius + 273.15;
  return celsius;
}

function convertir() {
  const texte = valeur.value.trim().replace(',', '.');
  const nombre = Number(texte);
  let message = '';

  if (texte === '') {
    message = 'Saisissez une valeur.';
  } else if (!Number.isFinite(nombre)) {
    message = 'La valeur doit être un nombre.';
  }

  erreur.textContent = message;
  valeur.setAttribute('aria-invalid', String(message !== ''));
  if (message !== '') {
    resultat.textContent = '—';
    return;
  }

  const unites = UNITES[categorie.value];
  const total = categorie.value === 'temperature'
    ? convertirTemperature(nombre, depart.value, arrivee.value)
    : nombre * unites[depart.value].facteur / unites[arrivee.value].facteur;

  const format = new Intl.NumberFormat('fr-FR', { maximumSignificantDigits: 8 });
  resultat.textContent = `${format.format(nombre)} ${depart.value} = ${format.format(total)} ${arrivee.value}`;
}

categorie.addEventListener('change', () => {
  remplirUnites();
  convertir();
});
formulaire.addEventListener('input', convertir);
formulaire.addEventListener('submit', (evenement) => evenement.preventDefault());

document.querySelector('#inverser').addEventListener('click', () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});

remplirUnites();
convertir();
