function renderNav() {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  var hash = window.location.hash || '';
  
  var links = [
    {href: 'index.html#sota',    text: 'Сота',         page: 'index.html', anchor: '#sota'},
    {href: 'index.html#mirror',  text: 'Зеркало 144',  page: 'index.html', anchor: '#mirror'},
    {href: 'index.html#call',    text: 'Призыв',       page: 'index.html', anchor: '#call'},
    {href: 'index.html#cal',     text: 'Калибровщик',  page: 'index.html', anchor: '#cal'},
    {href: 'registry.html',      text: 'Древо',        page: 'registry.html'}
  ];
  
  var nav = document.createElement('nav');
  nav.className = 'sticky top-0 z-50 border-b border-slate-700 bg-slate-900/90 backdrop-blur';
  
  var html = '<div class="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-3 items-center justify-between">'
    + '<a href="index.html" class="font-bold text-lg bg-gradient-to-r from-amber-400 to-teal-400 bg-clip-text text-transparent hover:opacity-80 transition">'
    + 'Ա СОБОРНОЕ ТЕЛО · 144</a>'
    + '<div class="flex gap-4 text-sm flex-wrap">';
  
  links.forEach(function(link) {
    var isActive = false;
    if (link.page === path || (path === '' && link.page === 'index.html')) {
      if (link.anchor) {
        isActive = (hash === link.anchor || (hash === '' && link.anchor === '#sota'));
      } else {
        isActive = true;
      }
    }
    var cls = isActive ? 'text-amber-400 font-semibold' : 'text-slate-300 hover:text-amber-400';
    html += '<a href="' + link.href + '" class="' + cls + ' transition">' + link.text + '</a>';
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
