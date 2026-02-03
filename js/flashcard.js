export let flashcards = JSON.parse(localStorage.getItem('flashcards')) || [
  { term: 'HTML', definition: 'Structure of web page' },
  { term: 'CSS', definition: 'Styling of web page' },
  { term: 'JavaScript', definition: 'Logic of web page' }
];

export let knownCards = JSON.parse(localStorage.getItem('knownCards')) || [];