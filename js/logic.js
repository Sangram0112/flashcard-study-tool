import { flashcards, knownCards } from './flashcard.js';
import { updateDOM } from './dom.js';
import { saveData } from './storage.js';

let currentIndex = 0;
let isFlipped = false;

export function displayCard() {
  if (flashcards.length === 0) {
    document.getElementById('card').textContent = 'No more cards!';
    return;
  }
  const card = flashcards[currentIndex];
  document.getElementById('card').textContent = isFlipped ? card.definition : card.term;
  updateDOM();
}

export function flipCard() {
  isFlipped = !isFlipped;
  displayCard();
}

export function markKnown() {
  knownCards.push(flashcards.splice(currentIndex,1)[0]);
  isFlipped = false;
  saveData(flashcards, knownCards);
  displayCard();
}

export function resetApp() {
  localStorage.clear();
  location.reload();
}