(() => {
  'use strict';
  const {cards, groups} = window.LETTER_ANALYSIS;
  const $ = id => document.getElementById(id);
  const pairLabels = {
    ru:[['Хамс','Джахр'],['Шидда','Байния','Рахава'],['Истигаля','Истифаль'],['Итбак','Инфитах'],['Изляк','Исмат']],
    tt:[['Һәмс','Җәһр'],['Шиддә','Бәйния','Рахава'],['Истигълә','Истифаль'],['Итбак','Инфитәх'],['Изләк','Исмәт']]
  };
  const singles = [
    {key:'Сафир',ru:'Сафир',tt:'Сафир'},
    {key:'Инхираф',ru:'Инхираф',tt:'Инхираф'},
    {key:'Тәкрир',ru:'Такрир',tt:'Тәкрир'},
    {key:'Гуннә',ru:'Гунна',tt:'Гуннә'},
    {key:'Калькаля',ru:'Калькаля',tt:'Калькаля'},
    {key:'Лин',ru:'Лин',tt:'Лин'},
    {key:'Хафа',ru:'Хафа',tt:'Хафа'},
    {key:'Тәфәшши',ru:'Тафашши',tt:'Тәфәшши'},
    {key:'Иститалә',ru:'Иститаля',tt:'Иститалә'}
  ];
  const copy = {
    ru:{letter:'Буква',of:'из',none:'Нет непарных свойств',correct:'Правильные свойства',noSingles:'Непарных свойств нет.',place:'Место произношения',prev:'← Предыдущая',next:'Следующая →',check:'Проверить',reset:'Попробовать заново',right:'Субханаллах! Верно. Можно перейти к следующей букве или пройти эту ещё раз.',revise:'Уже хорошо! Посмотрите, что нужно поправить, и попробуйте ещё раз.',lin:'Лин проявляется при сукуне после фатхи.',done:'Вы просмотрели все 29 букв. Можно выбрать любую букву сверху и повторить.'},
    tt:{letter:'Хәреф',of:'/ ',none:'Парсыз сыйфатлар юк',correct:'Дөрес сыйфатлар',noSingles:'Парсыз сыйфатлар юк.',place:'Әйтелеш урыны',prev:'← Алдагысы',next:'Киләсе →',check:'Тикшерү',reset:'Яңадан эшләү',right:'Сөбханаллаһ! Дөрес. Киләсе хәрефкә күчәргә яисә моны яңадан эшләргә була.',revise:'Яхшы! Кайсы җавапларны төзәтергә кирәклеген карагыз һәм яңадан эшләп карагыз.',lin:'Лин сәкенле хәреф алдыннан фәтхә булганда күренә.',done:'29 хәрефне карап чыктыгыз. Югарыдан теләсә кайсын сайлап кабатларга була.'}
  };
  let lang = 'ru';
  try { lang = localStorage.getItem('letter-analysis-lang') === 'tt' ? 'tt' : 'ru'; } catch(e) {}
  let index = 0;
  let state = fresh();
  function fresh(){return {pairs:[null,null,null,null,null],singles:new Set(),group:null,checked:false};}
  function makeChoice(label, selected, status, onClick){
    const b=document.createElement('button'); b.type='button'; b.className='choice'+(selected?' selected':'')+(status?' '+status:'');
    b.textContent=label; b.setAttribute('aria-pressed',selected?'true':'false'); b.addEventListener('click',onClick); return b;
  }
  function mark(selected,correct){if(!state.checked)return '';if(selected&&correct)return 'correct';if(selected&&!correct)return 'incorrect';if(!selected&&correct)return 'missed';return '';}
  function optionsFor(card){
    const list=[...card.singles];
    for(let n=0;list.length<Math.max(4,card.singles.length+2)&&n<singles.length*2;n++){
      const candidate=singles[(index*3+n)%singles.length].key;
      if(!list.includes(candidate))list.push(candidate);
    }
    return [...list,'__none__'];
  }
  function renderAlphabet(){
    const root=$('alphabet');root.replaceChildren();
    cards.forEach((card,i)=>{
      const b=document.createElement('button');b.type='button';b.textContent=card.letter;
      b.className=i===index?'active':'';b.lang='ar';
      b.setAttribute('aria-label',(lang==='ru'?'Буква ':'Хәреф ')+(i+1)+': '+card.name[lang]);
      if(i===index)b.setAttribute('aria-current','step');
      b.addEventListener('click',()=>go(i));root.append(b);
    });
  }
  function renderPairs(card){
    const root=$('pair-rows');root.replaceChildren();
    pairLabels[lang].forEach((row,i)=>{
      const line=document.createElement('div');line.className='pair-row';
      const number=document.createElement('span');number.className='pair-number';number.textContent=String(i+1).padStart(2,'0');line.append(number);
      const options=document.createElement('div');options.className='choices';
      row.forEach((label,j)=>{
        const selected=state.pairs[i]===j;
        options.append(makeChoice(label,selected,mark(selected,card.pairs[i]===j),()=>{state.pairs[i]=j;state.checked=false;render();}));
      });line.append(options);root.append(line);
    });
  }
  function renderSingles(card){
    const root=$('single-choices');root.replaceChildren();
    optionsFor(card).forEach(key=>{
      const selected=state.singles.has(key);
      const correct=key==='__none__'?card.singles.length===0:card.singles.includes(key);
      const label=key==='__none__'?copy[lang].none:singles.find(s=>s.key===key)[lang];
      root.append(makeChoice(label,selected,mark(selected,correct),()=>{
        if(key==='__none__')state.singles=new Set(selected?[]:['__none__']);
        else{state.singles.delete('__none__');selected?state.singles.delete(key):state.singles.add(key);}
        state.checked=false;render();
      }));
    });
    const answer=$('single-answer');answer.replaceChildren();answer.classList.toggle('show',state.checked);
    if(state.checked){
      const title=document.createElement('strong');title.textContent=copy[lang].correct;
      const content=document.createElement('span');content.textContent=card.singles.length?card.singles.map(k=>singles.find(s=>s.key===k)[lang]).join(' · '):copy[lang].noSingles;
      answer.append(title,content);
      if(card.singles.includes('Лин')){const note=document.createElement('p');note.textContent=copy[lang].lin;answer.append(note);}
    }
  }
  function renderGroup(card){
    const root=$('group-choices');root.replaceChildren();
    groups.forEach((group,i)=>{
      const selected=state.group===i;
      root.append(makeChoice(group[lang],selected,mark(selected,card.group===i),()=>{state.group=i;state.checked=false;render();}));
    });
    const answer=$('makhraj-answer');answer.replaceChildren();answer.classList.toggle('show',state.checked);
    if(state.checked){const title=document.createElement('strong');title.textContent=copy[lang].place+' · '+groups[card.group][lang];const detail=document.createElement('span');detail.textContent=card.makhraj[lang];answer.append(title,detail);}
  }
  function exact(card){
    return state.pairs.every((value,i)=>value===card.pairs[i])&&state.group===card.group&&
      (card.singles.length===0 ? state.singles.size===1&&state.singles.has('__none__') : state.singles.size===card.singles.length&&card.singles.every(s=>state.singles.has(s)));
  }
  function render(){
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
    const card=cards[index];
    $('progress').textContent=lang==='ru'?(index+1)+' / '+cards.length+' букв':(index+1)+' / '+cards.length+' хәреф';
    $('letter-name').textContent=card.name[lang];$('letter-display').textContent=card.letter;
    renderAlphabet();renderPairs(card);renderSingles(card);renderGroup(card);
    $('prev').textContent=copy[lang].prev;$('prev').disabled=index===0;
    $('next').textContent=copy[lang].next;$('next').disabled=index===cards.length-1;
    $('check').textContent=copy[lang].check;$('reset').textContent=copy[lang].reset;
    $('result').textContent=state.checked?(exact(card)?copy[lang].right:copy[lang].revise):'';
  }
  function go(to){index=to;state=fresh();render();$('practice').scrollIntoView({block:'start',behavior:'smooth'});}
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;try{localStorage.setItem('letter-analysis-lang',lang);}catch(e){}render();}));
  $('prev').addEventListener('click',()=>{if(index>0)go(index-1);});
  $('next').addEventListener('click',()=>{if(index<cards.length-1)go(index+1);});
  $('check').addEventListener('click',()=>{state.checked=true;render();});
  $('reset').addEventListener('click',()=>{state=fresh();render();});
  render();
})();
