document.addEventListener('DOMContentLoaded', () => {
  const isTatar = document.documentElement.lang === 'tt';
  const fontButton = document.getElementById('font-button');
  fontButton?.addEventListener('click', () => {
    const enlarged = document.body.classList.toggle('large-type');
    fontButton.setAttribute('aria-pressed', String(enlarged));
    fontButton.textContent = enlarged ? 'Аа −' : 'Аа +';
    fontButton.title = isTatar
      ? (enlarged ? 'Гадәти хәреф зурлыгы' : 'Хәрефләрне зурайту')
      : (enlarged ? 'Обычный размер текста' : 'Увеличить текст');
  });

  document.querySelectorAll('.language-button').forEach(button => {
    button.addEventListener('click', () => {
      const language = button.dataset.language;
      document.querySelectorAll('.language-button').forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.getElementById('translation-ru').hidden = language !== 'ru';
      document.getElementById('translation-tt').hidden = language !== 'tt';
    });
  });
});
