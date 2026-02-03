import { flashcards, knownCards } from './flashcard.js';

export function updateDOM() {
  document.getElementById('counter').textContent = `Remaining: ${flashcards.length}`;
  document.getElementById('knownCount').textContent = knownCards.length;
  const list = document.getElementById('knownList');
  list.innerHTML = '';
  knownCards.forEach(card => {
    const li = document.createElement('li');
    li.textContent = card.term;
    list.appendChild(li);
  });
}