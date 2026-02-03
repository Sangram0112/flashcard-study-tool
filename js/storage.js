export function saveData(flashcards, knownCards) {
  localStorage.setItem('flashcards', JSON.stringify(flashcards));
  localStorage.setItem('knownCards', JSON.stringify(knownCards));
}