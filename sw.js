/* Офлайн-кэш файлов приложения. Только свои файлы: внешних адресов нет.
   Данные пользователя здесь не хранятся, они в localStorage. Новая версия = новое имя кэша. */
'use strict';
const CACHE = 'theraguide-v0.1.0';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/css/app.css',
  'assets/js/arrow.js',
  'assets/js/core.js',
  'assets/js/main.js',
  'assets/js/map.js',
  'assets/js/record.js',
  'assets/js/settings.js',
  'assets/js/splash.js',
  'assets/fonts/manrope-cyrillic-400-normal.woff2',
  'assets/fonts/manrope-cyrillic-600-normal.woff2',
  'assets/fonts/manrope-cyrillic-800-normal.woff2',
  'assets/fonts/manrope-latin-400-normal.woff2',
  'assets/fonts/manrope-latin-600-normal.woff2',
  'assets/fonts/manrope-latin-800-normal.woff2',
  'assets/fonts/rubik-hebrew-400-normal.woff2',
  'assets/fonts/rubik-hebrew-700-normal.woff2',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/icon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('theraguide-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).catch(() =>
      req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
  );
});
