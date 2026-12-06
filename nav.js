function renderNav() {
  var nav = document.createElement('nav');
  nav.className = 'sticky top-0 z-50 border-b border-slate-700 bg-slate-900/90 backdrop-blur';
  nav.innerHTML = `
    <div class="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-3 items-center justify-between">
      <a href="index.html" class="font-bold text-lg bg-gradient-to-r from-amber-400 to-teal-400 bg-clip-text text-transparent hover:opacity-80 transition">
        Ա СОБОРНОЕ ТЕЛО · 144
      </a>
      <div class="flex gap-4 text-sm flex-wrap">
        <a href="index.html#sota" class="text-slate-300 hover:text-amber-400">Сота</a>
        <a href="index.html#mirror" class="text-slate-300 hover:text-amber-400">Зеркало</a>
        <a href="registry.html" class="text-slate-300 hover:text-amber-400">Древо</a>
        <a href="quick-capture.html" class="text-slate-300 hover:text-amber-400">Захват</a>
        <a href="inbox.html" class="text-slate-300 hover:text-amber-400">Inbox</a>
        <a href="timeline.html" class="text-slate-300 hover:text-amber-400">Таймлайн</a>
        <a href="tasks.html" class="text-slate-300 hover:text-amber-400">Задачи</a>
      </div>
    </div>
  `;
  document.body.insertBefore(nav, document.body.firstChild);
}

document.addEventListener('DOMContentLoaded', function() {
  if (typeof renderNav === 'function') renderNav();
});
