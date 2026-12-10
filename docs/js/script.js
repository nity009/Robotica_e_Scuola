const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
  });
}

const checkButton = document.querySelector('#check-answer');

if (checkButton) {
  checkButton.addEventListener('click', () => {
    const selected = document.querySelector('input[name="quiz-answer"]:checked');
    const feedback = document.querySelector('#quiz-feedback');

    if (!selected) {
      feedback.textContent = 'Seleziona una risposta prima di continuare.';
      feedback.className = 'quiz-feedback feedback-neutral';
      return;
    }

    if (selected.value === 'b') {
      feedback.textContent = 'Esatto! Il robot può aiutare in alcune attività, ma l’insegnante mantiene un ruolo centrale.';
      feedback.className = 'quiz-feedback feedback-correct';
    } else {
      feedback.textContent = 'Non proprio. Rileggi la parte sul ruolo dell’insegnante e riprova.';
      feedback.className = 'quiz-feedback feedback-neutral';
    }
  });
}
