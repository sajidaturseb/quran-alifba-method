document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('prophetic-zikr-list');
  if (!list) return;
  const isTatar = document.documentElement.lang === 'tt';
  propheticZikr.forEach((entry, index) => {
    const card = document.createElement('article');
    card.className = 'zikr-card';
    const top = document.createElement('div');
    top.className = 'zikr-card-top';
    const label = document.createElement('span');
    label.textContent = `${String(index + 1).padStart(2, '0')} · ${isTatar ? (entry.kindTt || 'ХӘДИСЛӘРДӘГЕ ЗИКЕР') : (entry.kindRu || 'ЗИКР ИЗ ХАДИСОВ')}`;
    const page = document.createElement('strong');
    page.textContent = `${isTatar ? 'Бит' : 'Стр.'} ${entry.page}`;
    top.append(label, page);
    const title = document.createElement('h3');
    title.className = 'zikr-entry-title';
    title.textContent = isTatar ? entry.titleTt : entry.titleRu;
    const arabic = document.createElement('p');
    arabic.className = 'arabic-verses arabic-phrase';
    arabic.lang = 'ar'; arabic.dir = 'rtl'; arabic.textContent = entry.arabic;
    const meaning = document.createElement('p');
    meaning.className = 'translations entry-meaning';
    meaning.lang = isTatar ? 'tt' : 'ru';
    meaning.textContent = isTatar ? entry.meaningTt : entry.meaningRu;
    card.append(top, title, arabic, meaning);
    if (entry.noteRu) {
      const note = document.createElement('p');
      note.className = 'prophetic-note';
      note.textContent = isTatar ? entry.noteTt : entry.noteRu;
      card.append(note);
    }
    const source = document.createElement('p');
    source.className = 'prophetic-source';
    source.textContent = `${isTatar ? 'Чыганак' : 'Источник'}: ${isTatar ? entry.sourceTt : entry.sourceRu}`;
    card.append(source);
    list.append(card);
    if (index === 9) {
      const figure = document.createElement('figure');
      figure.className = 'story-figure';
      const image = document.createElement('img');
      image.src = 'illustration-flower-by-stream.webp';
      image.alt = isTatar ? 'Таш янында үскән чәчәк һәм елга' : 'Цветок у ручья среди камней';
      image.loading = 'lazy';
      const caption = document.createElement('figcaption');
      caption.textContent = isTatar ? 'Кечкенә чәчәк тә үсәргә юл таба. Күңел өчен дә зикер мизгеле табылсын.' : 'Даже маленький цветок находит место для роста. Пусть и в нашем дне найдётся время для зикра.';
      figure.append(image, caption);
      list.append(figure);
    }
  });
  const sourceGallery = document.getElementById('full-source-gallery');
  if (sourceGallery) {
    const pages = [...Array.from({length: 19}, (_, i) => i + 11), 44, 45, 46];
    pages.forEach(number => {
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.src = `source-tt-full-${number}.jpg`;
      image.alt = isTatar ? `«Зикер» китабы, ${number} нче бит` : `Книга «Зикер», страница ${number}`;
      const caption = document.createElement('figcaption');
      caption.textContent = isTatar ? `${number} нче бит` : `Страница ${number}`;
      figure.append(image, caption);
      sourceGallery.append(figure);
    });
  }
});
