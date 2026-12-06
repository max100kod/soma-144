/* ==========================================================
   РЕЕСТР СТРАНИЦ. Единственное место, где регистрируется страница.
   status: "live" — файл существует, ссылка активна
   status: "planned" — не рендерится (не заявляем несуществующее)
   ========================================================== */
var PAGES = [
  {
    id: "sota", file: "index.html", title: "Сота Маамада", status: "live",
    sub: [
      {href: "index.html#sota",   text: "Анатомия"},
      {href: "index.html#mirror", text: "Зеркало 144"},
      {href: "index.html#call",   text: "Призыв"},
      {href: "index.html#cal",    text: "Калибровщик"}
    ]
  },
  {
    id: "kartoteka", file: "registry.html", title: "Онтокартотека", status: "live",
    sub: [
      {href: "registry.html?view=tree",  text: "Древо",     view: "tree"},
      {href: "registry.html?view=cards", text: "Картотека", view: "cards"},
      {href: "registry.html?view=table", text: "Реестр",    view: "table"},
      {href: "registry.html?view=types", text: "По типам",  view: "types"}
    ]
  },
  {
    id: "capture", file: "quick-capture.html", title: "Быстрый захват", status: "live",
    sub: []
  },
  { id: "inbox",    file: "inbox.html",    title: "Inbox",    status: "live", sub: [] },
  { id: "timeline", file: "timeline.html", title: "Таймлайн", status: "live", sub: [] },
  { id: "tasks",    file: "tasks.html",    title: "Задачи",   status: "live", sub: [] },
  { id: "filter", file: "filter.html", title: "Архонт-фильтр", status: "live", sub: [] },
  { id: "projects", file: "projects.html", title: "Проекты", status: "live", sub: [] },
  { id: "exodus", file: "russian-exodus.html", title: "Русский исход", status: "live", sub: [] },
  { id: "liniarium", file: "liniarium.html", title: "Линиарий", status: "live", sub: [] },
];

function navCurrentFile() {
  var f = window.location.pathname.split('/').pop();
  return (f === '' ? 'index.html' : f);
}

function navQueryView() {
  var m = window.location.search.match(/[?&]view=([^&]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

function renderNav() {
  var file = navCurrentFile();
  var view = navQueryView();
  var hash = window.location.hash;
  var i, j, p, s, active, cls, subActive;

  var old = document.getElementById('mainNav');
  if (old) old.parentNode.removeChild(old);

  var nav = document.createElement('nav');
  nav.id = 'mainNav';
  nav.className = 'sticky top-0 z-50 border-b border-slate-700 bg-slate-900/95 backdrop-blur';

  /* --- УРОВЕНЬ 1: разделы (файлы) --- */
  var h = '<div class="max-w-6xl mx-auto px-4 pt-3 pb-2 flex flex-wrap gap-x-5 gap-y-2 items-center">'
        + '<a href="index.html" class="font-bold text-base md:text-lg bg-gradient-to-r from-amber-400 to-teal-400 bg-clip-text text-transparent hover:opacity-80 transition mr-2">'
        + '\u0531 СОБОРНОЕ ТЕЛО · 144</a>';

  for (i = 0; i < PAGES.length; i++) {
    p = PAGES[i];
    if (p.status !== 'live') continue;
    active = (p.file === file);
    cls = active
      ? 'text-amber-400 font-semibold border-b-2 border-amber-400 pb-1'
      : 'text-slate-300 hover:text-amber-400 border-b-2 border-transparent pb-1';
    h += '<a href="' + p.file + '" class="text-sm transition ' + cls + '">' + p.title + '</a>';
  }
  h += '</div>';

  /* --- УРОВЕНЬ 2: подменю текущего раздела --- */
  var cur = null;
  for (i = 0; i < PAGES.length; i++) { if (PAGES[i].file === file) cur = PAGES[i]; }

  if (cur && cur.sub && cur.sub.length > 0) {
    h += '<div class="border-t border-slate-800 bg-slate-950/40">'
      +  '<div class="max-w-6xl mx-auto px-4 py-2 flex flex-wrap gap-x-4 gap-y-1 items-center">'
      +  '<span class="text-[10px] uppercase tracking-[0.18em] text-slate-600 mr-1">' + cur.title + '</span>';
    for (j = 0; j < cur.sub.length; j++) {
      s = cur.sub[j];
      subActive = false;
      if (s.view) { subActive = (view === s.view) || (!view && s.view === 'tree'); }
      else if (s.href.indexOf('#') !== -1) {
        subActive = (hash === s.href.substring(s.href.indexOf('#'))) || (!hash && j === 0);
      }
      cls = subActive
        ? 'text-teal-300 font-medium bg-slate-800 border-slate-600'
        : 'text-slate-400 hover:text-teal-300 border-transparent hover:bg-slate-800/60';
      h += '<a href="' + s.href + '" class="text-xs px-2 py-1 rounded border transition ' + cls + '">' + s.text + '</a>';
    }
    h += '</div></div>';
  }

  nav.innerHTML = h;
  document.body.insertBefore(nav, document.body.firstChild);
}

document.addEventListener('DOMContentLoaded', renderNav);
window.addEventListener('hashchange', renderNav);
window.addEventListener('popstate', renderNav);
window.addEventListener('navrefresh', renderNav);
