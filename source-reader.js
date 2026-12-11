const authorProfiles=[["384–322 до н. э.","Древнегреческий философ, ученик Платона и основатель Ликея. В «Политике» исследовал полис как естественную общность, формы правления и общее благо.","Portrait of Aristotle, set on a restored bust, Colosseum.jpg","Античный мраморный портрет, II в. н. э.; фото Szilas, общественное достояние."],["354–430","Христианский философ и епископ Гиппона в Северной Африке. В трактате «О граде Божием» различал земной и небесный грады, исследовал справедливость, власть и мир.","AugustineLateran.jpg","Фреска VI века, Латеран, Рим; общественное достояние."],["ок. 1225–1274","Средневековый философ и богослов, доминиканец. Соединил аристотелевскую философию с христианским учением; разработал концепцию естественного закона, общего блага и границ власти.","Saint Thomas Aquinas by Carlo Crivelli.jpg","Карло Кривелли; общественное достояние."],["1588–1679","Английский философ, один из основоположников договорной теории государства. В «Левиафане» обосновал суверенную власть через проблему безопасности и представительства.","Hobbes Beck.jpg","Портрет, приписываемый Давиду Беку, ок. 1650; общественное достояние."],["1632–1704","Английский философ и теоретик ограниченного правления. Защищал естественные права, согласие управляемых, свободу совести и право сопротивления нарушению политического доверия.","Godfrey Kneller - Portrait of John Locke (Hermitage).jpg","Годфри Кнеллер, портрет из Эрмитажа; общественное достояние."],["1711–1776","Шотландский философ, историк и представитель Просвещения. Критиковал договорное обоснование власти, объясняя политическое повиновение через общественную пользу и сложившиеся институты.","David Hume.jpg","Аллан Рэмзи; общественное достояние."],["1712–1778","Женевский философ и писатель эпохи Просвещения. В «Об общественном договоре» развил концепции общей воли, народного суверенитета и гражданской свободы.","'Portrait of Jean-Jacques Rousseau' by François Guérin.jpg","Франсуа Герен; общественное достояние."],["1724–1804","Немецкий философ, создатель критической философии. В учении о праве обосновывал публичный правопорядок через совместимость свобод, а первоначальный договор понимал как идею разума.","Immanuel Kant (portrait).jpg","Исторический портрет; общественное достояние."],["1818–1883","Немецкий философ, экономист и общественный теоретик. Исследовал классовые отношения, капитализм, отчуждение и различие политической и человеческой эмансипации.","Karl Marx.jpg","Фотография 1875 г.; общественное достояние."],["1864–1920","Немецкий социолог, экономист и историк. Разработал типологию легитимного господства и определение современного государства через монополию легитимного физического принуждения.","Max Weber, 1918.jpg","Эрнст Готтман, 1918; общественное достояние."],["1906–1975","Немецко-американский политический мыслитель. Исследовала тоталитаризм, публичную свободу, гражданство и коллективное действие; различала власть и насилие.","FM-2019-1-5-9-17-Niggl-Radloff-B-Hannah-Arendt.jpg","Barbara Niggl Radloff, 1958; Münchner Stadtmuseum, Sammlung Fotografie. CC BY-SA 4.0.","https://creativecommons.org/licenses/by-sa/4.0/"],["1882–1973","Французский философ-томист и христианский персоналист. Развивал идеи достоинства личности, естественного права, общего блага и плюралистической демократии; участвовал в обсуждении оснований прав человека в ЮНЕСКО.","27.05.1969. Don Clément Jacob. M; Maritain chez Privat. (1969) - 53Fi3461.jpg","Жак Маритен и Дом Клеман Жакоб, 1969. André Cros / Archives municipales de Toulouse, 53Fi3461. CC BY-SA 4.0.","https://creativecommons.org/licenses/by-sa/4.0/"],["Основана в 1945 г.","Международная организация, созданная для поддержания мира и международного сотрудничества. Генеральная Ассамблея приняла Всеобщую декларацию прав человека 10 декабря 1948 года.","Logo of the United Nations.png","Эмблема ООН; источник и условия использования — Wikimedia Commons."],["ок. 427–347 до н. э.","Древнегреческий философ, ученик Сократа и основатель Академии в Афинах. В «Государстве», «Политике» и «Законах» исследовал справедливость, власть знания, политическое воспитание и роль закона.","Plato-Musei Capitolini.jpg","Портрет Платона, Капитолийские музеи. Источник: Wikimedia Commons, автор и условия CC BY-SA 3.0 указаны на странице файла.","https://creativecommons.org/licenses/by-sa/3.0/"]];
function renderSourceReader(root,quiz,read,save){
 const authorGroups=[["Аристотель",[0]],["Аврелий Августин",[1]],["Фома Аквинский",[2]],["Томас Гоббс",[3]],["Джон Локк",[4]],["Дэвид Юм",[5]],["Жан-Жак Руссо",[6]],["Иммануил Кант",[10]],["Карл Маркс",[11]],["Макс Вебер",[7]],["Ханна Арендт",[12]],["Жак Маритен",[9,13]],["ООН",[8]],["Платон",[14,15,16]]];
 const $=(tag,text,cls)=>{let e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 const link=(href,label)=>{let a=$('a',label);a.href=href;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener noreferrer'}return a};
 const closeReading=(d,summary)=>{d.open=false;summary.focus({preventScroll:true});summary.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});refreshFloatingCollapse()};
 const addCollapseButton=(d,summary,body)=>{const b=$('button','↑ Свернуть','collapse-reading');b.type='button';b.setAttribute('aria-label','Свернуть раздел: '+summary.textContent);b.onclick=()=>closeReading(d,summary);body.append(b)};
 const floatingCollapse=$('button','↑ Свернуть','floating-collapse');
 floatingCollapse.type='button';floatingCollapse.hidden=true;
 floatingCollapse.style.cssText='position:fixed;right:max(12px,env(safe-area-inset-right));top:50%;transform:translateY(-50%);z-index:25;font-size:13px;line-height:1.3;padding:8px 11px;border-radius:7px;box-shadow:0 2px 9px #173c3929;white-space:nowrap;opacity:.95';
 let activeReading=null,collapseFrame=0;
 function refreshFloatingCollapse(){
  activeReading=null;
  if(!root.hidden&&root.getClientRects().length){
   const targetY=window.innerHeight*.5;
   let best=Infinity;
   for(const d of root.querySelectorAll('details.reading-card[open]')){
    if(d.classList.contains('assessment')||!d.querySelector('.excerpt-languages'))continue;
    const rect=d.getBoundingClientRect();
    const header=d.querySelector('summary').getBoundingClientRect();
    if(rect.bottom<=0||header.bottom>=window.innerHeight)continue;
    const distance=targetY<header.bottom?header.bottom-targetY:targetY>rect.bottom?targetY-rect.bottom:0;
    if(distance<best){best=distance;activeReading=d}
   }
  }
  floatingCollapse.hidden=!activeReading;
  if(activeReading)floatingCollapse.setAttribute('aria-label','Свернуть отрывок: '+activeReading.querySelector('summary').textContent);
 }
 function scheduleFloatingCollapse(){if(collapseFrame)return;collapseFrame=requestAnimationFrame(()=>{collapseFrame=0;refreshFloatingCollapse()})}
 floatingCollapse.onclick=()=>{if(activeReading&&activeReading.open)closeReading(activeReading,activeReading.querySelector('summary'))};
 window.addEventListener('scroll',scheduleFloatingCollapse,{passive:true});
 window.addEventListener('resize',scheduleFloatingCollapse,{passive:true});
 window.addEventListener('hashchange',scheduleFloatingCollapse);
 root.addEventListener('toggle',scheduleFloatingCollapse,true);
 const visibilityObserver=new MutationObserver(scheduleFloatingCollapse);
 visibilityObserver.observe(root,{attributes:true,attributeFilter:['hidden']});

 const collapse=(title,desc,build)=>{let d=$('details',null,'reading-card'),s=$('summary');s.append($('span',title,'reading-title'),$('small',desc,'reading-meta'));d.append(s);let body=$('div',null,'reading-body');d.append(body);let filled=false;d.addEventListener('toggle',()=>{if(d.open&&!filled){filled=true;build(body);addCollapseButton(d,s,body)}});return d};

 const ws=(lang,page)=>'https://'+lang+'.wikisource.org/wiki/'+encodeURIComponent(page.replace(/ /g,'_'));
 const ruWiki={
  0:['Политика (Аристотель)','С. А. Жебелёв, Викитека; общественное достояние'],
  1:['О граде Божьем (Августин)','Исторический русский перевод, Викитека'],
  6:['Общественный договор или Принципы государственного права (Руссо; Нестерова)','Перевод Нестеровой, 1906; Викитека, общественное достояние'],
  14:['Политика или государство (Платон; Карпов)','В. Н. Карпов, 1863; Викитека'],
  15:['Политик (Платон; Карпов)','В. Н. Карпов; Викитека'],
  16:['Платоновы разговоры о законах (Платон; Оболенский)/содержание','Перевод Оболенского; Викитека']
 };
 const originals={
  0:['grc','Древнегреческий текст','https://aristotle.johnhboyer.com/Pol/'],
  1:['la','Латинский текст','https://la.wikisource.org/wiki/De_civitate_Dei/Liber_XIX'],
  2:['la','Латинский текст, Corpus Thomisticum','https://www.corpusthomisticum.org/sth2090.html'],
  7:['de','Немецкий оригинал','https://de.wikisource.org/wiki/Politik_als_Beruf'],
  10:['de','Немецкий оригинал, Akademie-Ausgabe','https://korpora.org/kant/aa06/230.html'],
  14:['grc','Греческий текст, издание Бёрнета','https://www.ancientlanguagesproject.org/ancient-greek/texts/republic'],
  15:['grc','Греческий текст, издание Бёрнета','https://moderntranslationproject.com/plato/statesman/greek/text/'],
  16:['grc','Греческий текст','https://reader.humanitext.ai/en/library/tlg0059.tlg034.humanitext-grc2']
 };
 const englishOriginal=new Set([3,4,5,8,9,12]);
 const roman=n=>['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV','XXV'][n];
 const textBlock=(value,lang)=>{let t=$('div',null,'primary-text');t.lang=lang;value.split(/\n\s*\n/).forEach(p=>{if(p.trim())t.append($('p',p.replace(/\s*\n\s*/g,' ').trim()))});return t};
 const addSource=(box,url,label)=>{if(url){let p=$('p',null,'edition-note');p.append(link(url,label));box.append(p)}};
 const apiCache=new Map();
 async function wikiSection(lang,page,heading,occurrence=0){
  const base='https://'+lang+'.wikisource.org/w/api.php';
  const get=async params=>{const url=base+'?'+new URLSearchParams({action:'parse',page,format:'json',formatversion:'2',origin:'*',...params});if(!apiCache.has(url)){apiCache.set(url,fetch(url).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).catch(e=>{apiCache.delete(url);throw e}))}const d=await apiCache.get(url);if(!d.parse)throw Error('Нет раздела');return d.parse};
  const index=heading?(await get({prop:'sections'})).sections.filter(v=>heading.test(v.line.trim()))[occurrence]?.index:undefined;if(heading&&index===undefined)throw Error('Глава не найдена');
  const raw=(await get(heading?{prop:'text',section:index}:{prop:'text'})).text,doc=new DOMParser().parseFromString(raw,'text/html');doc.querySelectorAll('script,style,.mw-editsection,.reference,.noprint,.ws-noexport,.mw-references-wrap,ol.references,table,.navbox').forEach(n=>n.remove());
  const paragraphs=[...doc.querySelectorAll('p')].map(p=>p.textContent.trim()).filter(Boolean);if(!paragraphs.length)throw Error('Нет текста главы');return paragraphs.join('\n\n')
 }
 function languageReader(body,i,x,external={}){
  const bar=$('div',null,'excerpt-languages'),panel=$('div',null,'excerpt-language-panel');bar.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:0 0 15px;padding-bottom:10px;border-bottom:1px solid var(--line)';bar.setAttribute('role','group');bar.setAttribute('aria-label','Язык отрывка');panel.setAttribute('aria-live','polite');body.append(bar,panel);
  const versions={},s=sourceList[i],ru=ruWiki[i],bib=russianEditions[i],orig=originals[i],ref=x.ref||'';
  if(x.text&&x.lang==='англ.')versions.en={text:x.text,note:x.edition,lang:'en',url:s.url};
  if(x.text&&x.lang==='фр.')versions.original={text:x.text,note:x.edition,lang:'fr',url:s.url};
  if(englishOriginal.has(i)&&versions.en)versions.original={...versions.en,note:'Английский оригинал. '+(x.edition||'')};
  if(x.originalText)versions.original={text:x.originalText,note:x.originalEdition,lang:x.originalLang||orig?.[0]||'und',url:x.originalUrl||orig?.[2]};
  if(!versions.original&&orig)versions.original={note:orig[1],url:orig[2],lang:orig[0]};
  if(i===1&&versions.original&&!versions.original.text)versions.original.url=ref.includes('IV')?'https://la.wikisource.org/wiki/De_civitate_Dei/Liber_IV':'https://la.wikisource.org/wiki/De_civitate_Dei/Liber_XIX';
  if(i===2&&ref.includes('96'))versions.original={note:'Латинский текст, Corpus Thomisticum',url:'https://www.corpusthomisticum.org/sth2093.html',lang:'la'};
  if(i===0&&versions.original&&!versions.original.text&&ref.includes('Книга I,'))versions.original.url=ws('el','Πολιτικά/Α');
  if(x.englishText)versions.en={text:x.englishText,note:x.englishEdition,lang:'en',url:x.englishUrl};
  if(x.russianText)versions.ru={text:x.russianText,note:x.russianEdition||'Учебный перевод',lang:'ru',url:x.russianUrl||undefined};
  if(!versions.ru&&ru)versions.ru={note:ru[1],url:ws('ru',ru[0]),lang:'ru'};
  if(i===1&&!x.russianText){const book=ref.includes('IV')?4:19;const m=ref.match(/глава\s+(\d+)/);const page=ru[0]+'/'+book;versions.ru={...versions.ru,url:ws('ru',page)};if(m&&!versions.ru.text){const n=roman(Number(m[1]));versions.ru.load=()=>wikiSection('ru',page,new RegExp('^Глава\\s+'+n+'[.\\s]*$','i'));}}
  if(i===6){const m=ref.match(/Книга\s+(\d+),\s*глава\s+(\d+)/);if(m){const book=Number(m[1]),chapter=Number(m[2]),n=roman(chapter);if(!x.russianText)versions.ru={note:ru[1],url:ws('ru',ru[0]),lang:'ru',load:()=>wikiSection('ru',ru[0],new RegExp('^ГЛАВА\\s+'+n+'[.\\s]*$','i'),book-1)};versions.en={note:'Английский перевод Г. Д. Г. Коула, 1913 — внешнее издание',url:ws('en','The Social Contract (tr. Cole)/Book '+book),lang:'en'};}}
  if(i===14&&!x.russianText&&ref.includes('полностью')){
   const m=ref.match(/^Книга (VI|VII|VIII)\b/);
   if(m){const book={VI:'шестая',VII:'седьмая',VIII:'восьмая'}[m[1]],page='Политика или государство. Книга '+book+' (Платон; Карпов)';
    versions.ru={note:'В. Н. Карпов, 1863. Полная книга '+m[1]+'. Викитека; общественное достояние.',url:ws('ru',page),lang:'ru',load:()=>wikiSection('ru',page,null)};
   }
  }
  if(x.russianText&&!x.russianUrl&&!x.publishedTranslation){const g=x.edition?.match(/Gutenberg\s*#(\d+)/i);if(g)versions.ru.url='https://www.gutenberg.org/ebooks/'+g[1];}
  if(external.url){const k=external.lang==='англ.'?'en':'original';versions[k]={...versions[k],url:external.url,note:versions[k]?.note||'Внешнее издание ('+external.lang+')'};if(englishOriginal.has(i)&&k==='en')versions.original=versions.en;}
  if(external.ruUrl&&!versions.ru)versions.ru={url:external.ruUrl,note:'Внешнее русское издание; права на перепубликацию не подтверждены',lang:'ru'};
  if(!versions.ru&&bib?.[1])versions.ru={url:bib[1],note:'Русское издание: '+bib[0]+'; права на перепубликацию не подтверждены',lang:'ru'};
  const originLang={0:'др.-греч.',1:'лат.',2:'лат.',6:'фр.',7:'нем.',10:'нем.',11:'нем.',13:'фр.',14:'др.-греч.',15:'др.-греч.',16:'др.-греч.'}[i];const languageChoices=englishOriginal.has(i)?[['en','English'],['ru','Русский']]:[['original','Оригинал'+(originLang?' ('+originLang+')':'')],['en','English'],['ru','Русский']];let active=read('excerptLanguage','ru');if(active==='original'&&englishOriginal.has(i))active='en';if(!languageChoices.some(([k])=>k===active))active='ru';let revision=0;
  const buttons={};
  async function show(k){active=k;save('excerptLanguage',k);const ticket=++revision;Object.entries(buttons).forEach(([key,b])=>{b.setAttribute('aria-pressed',String(key===k));b.style.background=key===k?'var(--green)':'transparent';b.style.color=key===k?'white':'var(--green)'});const v=versions[k];panel.replaceChildren();if(!v){panel.append($('p','Эта языковая версия пока не подготовлена.','muted'));return}if(v.note)panel.append($('p',v.note,'edition-note'));if(v.text){panel.append(textBlock(v.text,v.lang||'und'));addSource(panel,v.url,'Источник / полное издание');return}if(v.load){const pending=$('p','Загрузка соответствующей главы из Викитеки…','muted');panel.append(pending);try{const text=await v.load();if(ticket!==revision)return;v.text=text;pending.replaceWith(textBlock(text,v.lang||'und'));addSource(panel,v.url,'Источник / полное издание и история редакций');if(v.url.includes('wikisource.org'))addSource(panel,'https://creativecommons.org/licenses/by-sa/4.0/','Условия использования электронной транскрипции (CC BY-SA 4.0)');return}catch(e){if(ticket!==revision)return;pending.remove();if(v.fallback){panel.replaceChildren($('p',v.fallbackNote||'Учебный перевод','edition-note'),textBlock(v.fallback,'ru'));addSource(panel,v.url,'Историческое издание в Викитеке');return}}}panel.append($('p','Полный текст этого места пока не встроен. Откройте издание и найдите указанный отрывок: '+ref+'.','muted'));addSource(panel,v.url,'Открыть издание') }
  for(const [k,label] of languageChoices){const b=$('button',label);b.type='button';b.style.cssText='padding:5px 13px;font-size:13px;border:1px solid var(--green);border-radius:5px';b.onclick=()=>show(k);buttons[k]=b;bar.append(b)}show(active);
 }

 const sections={
  0:["Самодостаточность полиса","Человек как политическое существо","Речь, справедливость и политическая общность","Критерий правильного устройства"],
  1:["Царство и разбойничье сообщество"],
  2:["Определение закона (q. 90, a. 4)","Справедливый закон и совесть (q. 96, a. 4)","Несправедливый закон и пределы повиновения (q. 96, a. 4)"],
  3:["Естественные законы и принуждение","Учреждение суверенной власти"],
  4:["Согласие и образование общества (§ 95)","Право большинства (§ 96)","Доверительная власть (§ 149)"],
  5:["Критика предполагаемого согласия","Свобода выхода из государства"],
  6:["Проблема общественного договора","Условия договора","Равенство участников","Общая воля","Гражданская и нравственная свобода"],
  7:["Определение государства","Определение политики","Три основания господства"],
  8:["Статья 21: политическое участие","Статья 21: воля народа"],
  10:["Определение права","Всеобщий принцип права","Правомерное принуждение"],
  11:["Политическая эмансипация","Права человека и гражданина"]
 };
 const externalReadings={
  7:[["Государство, политика, основания господства","Начальный раздел, от определения государства до перехода к вопросу о профессиональном политике","https://de.wikisource.org/wiki/Politik_als_Beruf","нем.","https://grachev62.narod.ru/hrest/chapt24.htm","рус."],["Политика как профессия","Раздел о жизни для политики и за счёт политики","https://de.wikisource.org/wiki/Politik_als_Beruf","нем.","https://grachev62.narod.ru/hrest/chapt24.htm","рус."]],
  8:[["Свобода совести, слова и ассоциаций","Ст. 18–20","https://www.un.org/en/about-us/universal-declaration-of-human-rights","англ.","https://www.un.org/ru/about-us/universal-declaration-of-human-rights","рус."],["Участие в управлении и выборы","Ст. 21 полностью","https://www.un.org/en/about-us/universal-declaration-of-human-rights","англ.","https://www.un.org/ru/about-us/universal-declaration-of-human-rights","рус."]],
  9:[["Политическое общество и государство","Глава I","https://openlibrary.org/books/OL6086555M/Man_and_the_state.","англ.","https://predanie.ru/book/220815-chelovek-i-gosudarstvo/","рус."],["Проблема суверенитета","Глава II","https://openlibrary.org/books/OL6086555M/Man_and_the_state.","англ.","https://predanie.ru/book/220815-chelovek-i-gosudarstvo/","рус."],["Демократическая хартия","Глава V","https://openlibrary.org/books/OL6086555M/Man_and_the_state.","англ.","https://predanie.ru/book/220815-chelovek-i-gosudarstvo/","рус."]],
  10:[["Всеобщий принцип права, право и принуждение","AA VI, 229–232, введение в учение о праве, §§ B–E","https://korpora.org/kant/aa06/230.html","нем."],["Гражданское состояние и первоначальный договор","AA VIII, 289–306, «О поговорке…», раздел II","https://korpora.org/kant/aa08/289.html","нем."],["Государственное право","AA VI, 311–323, §§ 43–49","https://korpora.org/kant/aa06/311.html","нем."]],
  11:[["Политическая и человеческая эмансипация","Часть I, рассуждение о политическом освобождении","https://www.marxists.org/archive/marx/works/1844/jewish-question/","англ.","https://kritikaprava.org/library/255/k_evrejskomu_voprosu","рус."],["Права человека и гражданина","Часть I, анализ droits de l'homme и droits du citoyen","https://www.marxists.org/archive/marx/works/1844/jewish-question/","англ.","https://kritikaprava.org/library/255/k_evrejskomu_voprosu","рус."]],
  12:[["Власть и насилие","On Violence, раздел II; для открытого чтения — предшествующее эссе 1969 г.","https://www.nybooks.com/articles/1969/02/27/a-special-supplement-reflections-on-violence/","англ."],["Власть, авторитет, сила и принуждение","При чтении выделите различение основных терминов в разделе II книги; открытая версия эссе — дополнительный источник.","https://www.nybooks.com/articles/1969/02/27/a-special-supplement-reflections-on-violence/","англ."]],
  13:[["Практическое согласие и философское обоснование прав","Эссе 1947 г. целиком","https://www.unesco.org/en/articles/human-rights-and-natural-law-0","англ.","https://www.unesco.org/ru/articles/prava-cheloveka-i-estestvennoe-pravo-0?hub=1063","рус."]]
 };
 const analysisQuestions={14:"Реконструируйте ответ Сократа Фрасимаху. Почему знание блага могло бы обосновать власть, и что ограничивает этот аргумент?",15:"Почему политическое знание выше общего закона в идеальном случае? Почему закон необходим при отсутствии истинного политика?",16:"Как сочетаются служение правителей закону и цель нравственного воспитания? Сопоставьте убеждение и принуждение.",0:"Как из природной социальности человека Аристотель выводит первенство полиса? Реконструируйте аргумент и укажите возможное возражение.",1:"Достаточна ли справедливость для различения государства и разбойничьей организации? Какую роль играет земной мир?",2:"Различите три вида несправедливого закона. Почему Фома допускает исполнение некоторых несправедливых установлений?",3:"Реконструируйте переход от естественного состояния к авторизации суверена. Какую роль играют равенство и недоверие?",4:"Как Локк переходит от согласия индивидов к праву большинства? В каком смысле законодательная власть остаётся доверенной?",5:"Почему Юм считает молчаливое согласие недостаточным? Различите добровольность и полезность политического порядка.",6:"Как Руссо пытается совместить подчинение закону со свободой? Почему общая воля не совпадает с волей всех?",7:"Чем социологическое понятие легитимного господства отличается от морального оправдания власти?",8:"Какие права обеспечивают содержательное политическое участие, помимо права голосовать?",9:"Как Маритен различает политическое общество и государство? Почему это ограничивает суверенитет?",10:"Почему принуждение может быть совместимо с всеобщим законом свободы у Канта?",11:"Почему юридическое равенство, согласно Марксу, не исчерпывает человеческую эмансипацию?",12:"Как Арендт различает власть и насилие? Возможна ли власть без принуждения?",13:"Как возможно согласие о правах при несовместимых метафизических убеждениях?"};
 root.replaceChildren($('h2','Хрестоматия'),$('p','Выберите автора. Разверните нужный отрывок; обязательное и дополнительное чтение разделены. Над отрывком можно выбрать оригинал, английский или русский перевод. Для защищённых и ещё не встроенных версий указаны точные места и внешние издания.','muted'));
 const layout=$('div',null,'reader-layout'),top=$('div',null,'author-top'),menu=$('nav',null,'author-menu'),profile=$('section',null,'author-profile'),pane=$('div',null,'author-pane');menu.setAttribute('aria-label','Выбор автора');profile.setAttribute('aria-label','Информация об авторе');profile.setAttribute('aria-live','polite');menu.append($('div','Авторы','eyebrow'));top.append(menu,profile);layout.append(top,pane);root.append(layout);
 let chosen=Number(read('readingAuthor',0));if(!Number.isInteger(chosen)||chosen<0||chosen>=authorGroups.length)chosen=0;
 const buttons=authorGroups.map(([name,ix],j)=>{let b=$('button',name,'author-choice');b.type='button';b.onclick=()=>{choose(j);if(layout.getBoundingClientRect().top<0)layout.scrollIntoView({block:'start'});};menu.append(b);return b});menu.insertBefore(buttons[buttons.length-1],buttons[0]);
 function choose(j){chosen=j;save('readingAuthor',j);buttons.forEach((b,k)=>{b.setAttribute('aria-pressed',String(j===k));b.classList.toggle('selected',j===k)});const p=authorProfiles[j],file=p[2].replace(/ /g,'_'),wiki='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),picture=$('figure',null,'author-portrait'),photo=$('img'),credit=$('figcaption'),bio=$('div',null,'author-bio');photo.alt=authorGroups[j][0];photo.width=110;photo.height=138;photo.referrerPolicy='no-referrer';photo.src='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=250';photo.onerror=()=>{photo.hidden=true;picture.classList.add('portrait-unavailable');};let picLink=link(wiki,'');picLink.append(photo);picture.append(picLink);credit.append(link(wiki,p[3]));if(p[4]){credit.append(document.createTextNode(' · '),link(p[4],'Лицензия'));}picture.append(credit);bio.append($('h3',authorGroups[j][0],'profile-name'),$('div',p[0],'profile-dates'),$('p',p[1],'profile-description'));profile.replaceChildren(bio,picture);pane.replaceChildren();authorGroups[j][1].forEach(i=>{
 const s=sourceList[i],f=readingFragments[i],ru=russianEditions[i],a=$('article',null,'source-work');a.append($('h4',s.title,'work-title'),$('p',s.ref,'muted'));
 const links=$('div',null,'source-links');
 links.append(link('library/#'+libraryIds[i],withLanguage('Библиотека Politeia',libraryTextLanguages[i])),link(s.url,s.link));
 if(ru?.[1])links.append(link(ru[1],ru[2]));if(s.royal)links.append(link(s.royal,'RoyalLib (рус.)'));
 const temp=$('div');temp.innerHTML=s.text;let seen=new Set([...links.querySelectorAll('a')].map(a=>a.getAttribute('href')));temp.querySelectorAll('a').forEach(l=>{let href=l.getAttribute('href');if(!href||seen.has(href)||href.startsWith('library/'))return;seen.add(href);let lang=href.includes('johnhboyer')?'др.-греч., англ.':href.includes('korpora.org')?'нем.':href.includes('newadvent')||href.includes('mit.edu')||href.includes('gutenberg')||href.includes('stanford.edu')?'англ.':href===ru?.[1]?'рус.':'';links.append(link(href,withLanguage(l.textContent,lang)))});
 a.append(links);if(ru)a.append($('p',ru[0],'edition-note'));
 let full=typeof expandedReadings!=='undefined'?(expandedReadings[i]||[]):[];
 if(full.length){for(const lev of ['Обязательное','Дополнительное']){let items=full.filter(x=>x.level===lev);if(!items.length)continue;a.append($('h5',lev+' чтение','reading-section-title'));items.forEach(x=>a.append(collapse(x.title,x.ref+' · отрывок',body=>languageReader(body,i,x))))}}
 if(externalReadings[i]){a.append($('h5','Чтение по внешнему изданию','reading-section-title'));externalReadings[i].forEach(([title,ref,url,lang,ruUrl,ruLang])=>a.append(collapse(title,ref+' · внешний источник',body=>languageReader(body,i,{ref},{url,lang,ruUrl,ruLang}))))}
 if(f.paras?.length){a.append($('h5','Краткие фрагменты','reading-section-title'));f.paras.forEach((p,k)=>a.append(collapse(sections[i]?.[k]||('Фрагмент '+(k+1)), 'Учебный перевод / цитата',body=>languageReader(body,i,{ref:f.ref,russianText:p,russianEdition:f.note||'Учебный перевод / цитата'}))))}
 if(f.summary)a.append(collapse('Ориентиры к чтению','Редакторская аннотация (не авторский текст)',body=>body.append($('p',f.summary))));
 let td=$('details',null,'reading-card assessment'),ts=$('summary','Тест по произведению');td.append(ts);quiz(td,'source'+i,'Проверка понимания',s.q);const closeTest=$('div',null,'reading-body');addCollapseButton(td,ts,closeTest);td.append(closeTest);a.append(td);
 a.append(collapse('Реконструкция аргументации','Письменное аналитическое задание',body=>{body.append($('p',analysisQuestions[i]));let ta=$('textarea');ta.placeholder='Ваш ответ';ta.setAttribute('aria-label','Аналитическое задание: '+s.title);ta.value=read('sourceEssay:'+i,'');ta.oninput=()=>save('sourceEssay:'+i,ta.value);body.append(ta)}));pane.append(a)
 });scheduleFloatingCollapse()}
 root.append(floatingCollapse);
 choose(chosen);
 scheduleFloatingCollapse();
}
