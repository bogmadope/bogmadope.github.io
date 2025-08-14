
// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    if(id.length>1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Placeholder alerts for sections in development
document.querySelectorAll('[data-wip]').forEach(el=>{
  el.addEventListener('click', e=>{
    e.preventDefault();
    alert('Раздел в разработке. Сейчас доступна только «Основная». 👌');
  });
});


// i18n toggle

// i18n toggle
const I18N = {"ru": {"nav.home": "Основная", "nav.about": "О себе", "nav.contacts": "Контакты", "hero.kicker": "Создание сайтов под задачу", "hero.title": "Минималистичные сайты, которые выглядят чисто и грузятся быстро", "hero.lead": "Привет! Я — Богдан. Делаю лёгкие, аккуратные сайты на <strong>чистом HTML/CSS/JS</strong> без лишних зависимостей. Проектирую структуру, подбираю шрифты и отрисовываю интерфейсы в индивидуальной цветовой палитре для каждого клиента с использованием различных нейросетевых инструментов. Этот сайт — не только визитка, но и <strong>часть моего портфолио</strong>: вы прямо сейчас видите качество и стиль, с которым я работаю.", "points.fastTitle": "Быстрый запуск", "points.fastText": "Лендинги и сайты-визитки за считанные дни: от макета до готового релиза с доменом и хостингом.", "points.cleanTitle": "Чистый код", "points.cleanText": "Адаптивная верстка, семантика, скорость. Проекты легко поддерживать и развивать.", "points.styleTitle": "Стиль и типографика", "points.styleText": "Сдержанный минимализм, продуманные шрифтовые пары и аккуратные сетки — без визуального шума.", "cta.order": "Заказать сайт", "cta.about": "Узнать обо мне", "about.kicker": "О себе", "about.title": "Кто я и чем могу помочь", "about.p1": "Меня зовут Богдан, мне 20 лет. Родился в Донецке. С 2023 года я плотно работаю с нейросетями и веб‑разработкой: тестирую инструменты, строю пайплайны, соединяю ИИ с классическим фронтендом и ускоряю рутину за счёт автоматизации.", "about.p2": "Делаю сайты быстро и аккуратно: от идеи и структуры до типографики и внедрения. Этот сайт я собрал за <strong>примерно один час</strong> — чтобы показать, как можно оперативно превратить задумку в живой результат без потери качества.", "about.p3": "Сейчас я активно ищу клиентов, которым важны скорость, ясная коммуникация и чистый код. Буду рад долгосрочному и продуктивному сотрудничеству — предложу решение под вашу задачу и доведу проект до публикации.", "contacts.kicker": "Контакты", "contacts.title": "Связаться со мной", "footer.line1": "© 2025 Богдан Бойко. Светлый минимализм на чистом коде.", "footer.line2": "Цвета интерфейса: <code>#cfcfce</code> и <code>#2e2e2e</code>. Факт: сайт, который вы видите, — часть портфолио."}, "en": {"nav.home": "Home", "nav.about": "About", "nav.contacts": "Contacts", "hero.kicker": "Websites tailored to your goals", "hero.title": "Minimal websites that look clean and load fast", "hero.lead": "Hi! I’m Bogdan. I build lightweight, neat websites with <strong>pure HTML/CSS/JS</strong> — no unnecessary bloat. I design the structure, pick typography, and create interfaces with a tailored color palette for every client using various AI tools. This site is not just a card — it’s <strong>part of my portfolio</strong>: you’re seeing the quality and style I work with.", "points.fastTitle": "Fast launch", "points.fastText": "Landing pages and business sites within days: from wireframe to release with domain and hosting.", "points.cleanTitle": "Clean code", "points.cleanText": "Responsive layout, semantics, performance. Projects are easy to maintain and evolve.", "points.styleTitle": "Style & typography", "points.styleText": "Reserved minimalism, well‑paired typefaces, tidy grids — no visual noise.", "cta.order": "Get a site", "cta.about": "About me", "about.kicker": "About", "about.title": "Who I am and how I can help", "about.p1": "My name is Bogdan, I’m 20. Born in Donetsk. Since 2023 I’ve been deeply into AI and web development: testing tools, building pipelines, combining AI with classic frontend and speeding up routine through automation.", "about.p2": "I deliver websites fast and tidy: from idea and structure to typography and shipping. I built this site in <strong>about one hour</strong> to show how quickly an idea can be turned into a live result without sacrificing quality.", "about.p3": "I’m actively looking for clients who value speed, clear communication and clean code. I’ll propose a solution for your task and take the project all the way to publication.", "contacts.kicker": "Contacts", "contacts.title": "Get in touch", "footer.line1": "© 2025 Bogdan Boiko. Light minimalism in clean code.", "footer.line2": "Interface colors: #cfcfce and #2e2e2e. Fact: the site you’re viewing is part of my portfolio."}};
const htmlEl = document.documentElement;
const KEY = 'site_lang';
function applyLang(lang){
  htmlEl.setAttribute('data-lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    const key = el.getAttribute('data-i18n');
    const val = I18N[lang] && I18N[lang][key];
    if(val){ el.innerHTML = val; }
  });
}
function setLang(lang){
  localStorage.setItem(KEY, lang);
  applyLang(lang);
}
(function(){
  const saved = localStorage.getItem(KEY) || 'ru';
  setLang(saved);
  const switcher = document.getElementById('langSwitch');
  if(switcher){
    switcher.addEventListener('click', function(){
      setLang(htmlEl.getAttribute('data-lang')==='ru' ? 'en' : 'ru');
    });
    switcher.addEventListener('keydown', function(e){
      if(e.key==='Enter' || e.key===' '){ e.preventDefault(); switcher.click(); }
    });
  }
})();
