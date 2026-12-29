const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));

document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    nav.classList.remove('open');
  })
);

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('status').textContent = 'Отправлено (тут будет сервер)';
  e.target.reset();
});
