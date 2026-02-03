import { flipCard, markKnown, resetApp } from './logic.js';

export function setupEvents() {
  document.getElementById('flipBtn').addEventListener('click', flipCard);
  document.getElementById('knownBtn').addEventListener('click', markKnown);
  document.getElementById('resetBtn').addEventListener('click', resetApp);
}