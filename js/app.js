import { flashcards } from './flashcard.js';
import { displayCard, flipCard, markKnown, resetApp } from './logic.js';
import { setupEvents } from './events.js';

displayCard();
setupEvents();