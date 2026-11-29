const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();

const search = document.getElementById('resourceSearch');
const resourceCards = [...document.querySelectorAll('.resource-card')];
const resourceCount = document.getElementById('resourceCount');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  resourceCards.forEach(card => {
    const match = (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  resourceCount.textContent = `${visible} ${visible === 1 ? 'resource category' : 'resource categories'}`;
});

const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
quizOptions.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
  quizOptions.querySelectorAll('button').forEach(option => option.classList.remove('correct', 'incorrect'));
  if (button.dataset.answer === 'true') {
    button.classList.add('correct');
    quizFeedback.textContent = 'Correct! Fish sacrificed = 75 − 55 = 20 tonnes. Rice gained = 30 − 20 = 10 tonnes. Opportunity cost = 20 ÷ 10 = 2 tonnes of fish per additional tonne of rice.';
  } else {
    button.classList.add('incorrect');
    quizFeedback.textContent = 'Not quite. Calculate fish sacrificed (75 − 55 = 20), then divide by rice gained (30 − 20 = 10). The correct answer is B: 2 tonnes of fish.';
  }
}));

// Replace this placeholder with the public URL of your existing student portal.
const STUDENT_PORTAL_URL = '#contact';
document.getElementById('portalLink').href = STUDENT_PORTAL_URL;
