document.addEventListener('DOMContentLoaded', () => {
  const buttons = [...document.querySelectorAll('[data-choose-lang]')];
  const choose = lang => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(element => { element.hidden = element.dataset.lang !== lang; });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.chooseLang === lang)));
  };
  buttons.forEach(button => button.addEventListener('click', () => choose(button.dataset.chooseLang)));
  document.getElementById('daily-font')?.addEventListener('click', event => {
    const active = document.body.classList.toggle('daily-large');
    event.currentTarget.setAttribute('aria-pressed', String(active));
    event.currentTarget.textContent = active ? 'Аа −' : 'Аа +';
  });
});
