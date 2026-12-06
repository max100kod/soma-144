function renderNav() {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  var hash = window.location.hash || '';
  
  var mainLinks = [
    {
      href: 'index.html',
      text: 'Сота Маамада',
      page: 'index.html',
      submenu: [
        {href: 'index.html#sota', text: 'Анатомия'},
        {href: 'index.html#mirror', text: 'Зеркало 144'},
        {href: 'index.html#call', text: 'Призыв'},
        {href: 'index.html#cal', text: 'Калибровщик'}
      ]
    },
    {
      href: 'registry.html',
      text: 'Древо',
      page: 'registry.html',
      submenu: [
        {href: 'registry.html', text: 'Все карты'},
        {href: 'registry.html?type=принцип', text: 'Принципы'},
        {href: 'registry.html?type=протокол', text: 'Протоколы'}
      ]
    }
  ];
  
  var nav = document.createElement('nav');
  nav.className = 'sticky top-0 z-50 border-b border-slate-700 bg-slate-900/90 backdrop-blur';
  
  var html = '<div class="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-3 items-center justify-between">'
    + '<a href="index.html" class="font-bold text-lg bg-gradient-to-r from-amber-400 to-teal-400 bg-clip-text text-transparent hover:opacity-80 transition">'
    + 'Ա СОБОРНОЕ ТЕЛО · 144</a>'
    + '<div class="flex gap-6 text-sm flex-wrap">';
  
  mainLinks.forEach(function(link) {
    var isActive = (link.page === path || (path === '' && link.page === 'index.html'));
    var mainCls = isActive ? 'text-amber-400 font-semibold' : 'text-slate-300 hover:text-amber-400';
    
    html += '<div class="relative group">';
    html += '<a href="' + link.href + '" class="' + mainCls + ' transition py-2">' + link.text + ' ▾</a>';
    
    if (link.submenu && link.submenu.length > 0) {
      html += '<div class="absolute left-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">';
      link.submenu.forEach(function(sub) {
        html += '<a href="' + sub.href + '" class="block px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-amber-400 transition">' + sub.text + '</a>';
      });
      html += '</div>';
    }
    
    html += '</div>';
  });
  
  html += '</div></div>';
  nav.innerHTML = html;
  
  document.body.insertBefore(nav, document.body.firstChild);
}

document.addEventListener('DOMContentLoaded', function() {
  if (typeof renderNav === 'function') renderNav();
});

window.addEventListener('hashchange', function() {
  var oldNav = document.querySelector('nav');
  if (oldNav) oldNav.remove();
  renderNav();
});
