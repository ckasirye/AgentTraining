const form = document.querySelector('#survey-form');
const progressBar = document.querySelector('#progress-bar');
const progressValue = document.querySelector('#progress-value');
const navLinks = [...document.querySelectorAll('.section-nav a')];
const sections = [...document.querySelectorAll('.survey-section')];
const successMessage = document.querySelector('#success-message');

function updateProgress() {
  const questions = [...document.querySelectorAll('[data-question]')];
  const answered = questions.filter((question) => {
    return [...question.querySelectorAll('input, textarea')].some((input) => input.type === 'radio' ? input.checked : input.value.trim());
  }).length;
  const percentage = Math.round((answered / questions.length) * 100);
  progressBar.style.width = `${percentage}%`;
  progressValue.textContent = `${percentage}%`;
}

form.addEventListener('input', updateProgress);
form.addEventListener('change', updateProgress);

const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
}, { rootMargin: '-18% 0px -65% 0px', threshold: [0, .25, .5] });
sections.forEach((section) => observer.observe(section));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  form.hidden = true;
  document.querySelector('.survey-aside').hidden = true;
  document.querySelector('.intro').hidden = true;
  successMessage.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelector('#edit-response').addEventListener('click', () => {
  form.hidden = false;
  document.querySelector('.survey-aside').hidden = false;
  document.querySelector('.intro').hidden = false;
  successMessage.hidden = true;
});

updateProgress();