/* Запуск: настройки вида, модули, маршруты, офлайн-кэш. */
'use strict';
(function (TG) {
  TG.applyPrefs();
  [TG.splash, TG.map, TG.record, TG.arrow, TG.settings].forEach(m => m.init());
  addEventListener('hashchange', () => { if (TG.route()) scrollTo(0, 0); });
  TG.route();

  const skip = document.querySelector('.skip');
  skip.addEventListener('click', e => { e.preventDefault(); const m = document.getElementById('main'); m.focus(); m.scrollIntoView(); });

  /* Офлайн: кэш файлов приложения. Только https или localhost, только свой адрес. */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* без офлайна приложение всё равно работает */ }); });
  }
})(window.TG);
