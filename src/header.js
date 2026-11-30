const wordmark = document.querySelector('.wordmark');
const logo = wordmark.querySelector('.mark');
const name = wordmark.querySelector('.wordmark-name');

logo.addEventListener('click', () => {
  if (!window.matchMedia('(max-width: 650px)').matches) return;
  wordmark.classList.remove('is-revealing');
  void name.offsetWidth;
  wordmark.classList.add('is-revealing');
});

name.addEventListener('animationend', () => wordmark.classList.remove('is-revealing'));
