/* THERAGuide core: общее состояние, хранение на устройстве, настройки вида, маршруты.
   Никаких сетевых запросов: данные живут только в localStorage этого браузера. */
'use strict';
window.TG = (function () {
  const VERSION = '0.1.0';
  const KEY = 'theraguide-v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const f1 = n => Math.round(n * 10) / 10;
  const root = document.documentElement;
  const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const COLS = ['#ff9a76', '#6fb3ff', '#c3a6ff', '#5fd0c2', '#e2b56a', '#9ad98c', '#ff7fb0'];

  /* ---------- хранение ---------- */
  let store = {};
  let storageOk = true;
  function load() {
    try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }
    if (typeof store !== 'object' || Array.isArray(store)) store = {};
    store.v = 1;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); storageOk = true; } catch (e) { storageOk = false; }
  }
  load();

  const DEFAULT_PREFS = { depth: '1', deep: false, motion: !RM, contrast: false };
  const prefs = () => (store.prefs = Object.assign({}, DEFAULT_PREFS, store.prefs || {}));
  prefs();

  /* модули регистрируют пустое состояние и учебный пример */
  const kinds = {};
  function register(name, def) { kinds[name] = def; }
  function get(name) {
    if (store[name] == null) store[name] = kinds[name].empty();
    return store[name];
  }
  function set(name, val) { store[name] = val; save(); }

  /* ---------- вид ---------- */
  const listeners = [];
  function onPrefs(fn) { listeners.push(fn); }
  function applyPrefs() {
    const P = prefs();
    const depth = P.deep ? '2' : (P.depth === '0' ? '0' : '1');
    root.dataset.depth = depth;
    root.dataset.motion = P.motion ? 'on' : 'off';
    if (P.contrast) root.dataset.contrast = 'high'; else delete root.dataset.contrast;
    if (!P.motion || depth !== '2') $$('.tilt').forEach(t => { t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); });
    save();
    listeners.forEach(fn => { try { fn(P); } catch (e) { /* не ломаем остальное */ } });
  }
  const motionOn = () => prefs().motion;
  const deepOn = () => root.dataset.depth === '2' && motionOn();

  /* ---------- маршруты ---------- */
  const views = {};
  function view(name, onShow) { views[name] = onShow; }
  function route() {
    const raw = location.hash || '#/';
    if (raw.indexOf('#/') !== 0) return null; /* обычные якоря страницы не трогают разделы */
    const h = raw.slice(2).split('?')[0];
    const name = h && document.getElementById('v-' + h) ? h : 'home';
    $$('.view').forEach(v => { v.hidden = v.id !== 'v-' + name; });
    $$('.nav a').forEach(a => {
      const t = a.getAttribute('href').replace(/^#\/?/, '') || 'home';
      if (t === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const sec = document.getElementById('v-' + name);
    document.title = name === 'home' ? 'THERAGuide' : (sec && sec.dataset.title ? sec.dataset.title + ' · THERAGuide' : 'THERAGuide');
    if (views[name]) views[name]();
    return name;
  }

  return { VERSION, KEY, $, $$, esc, f1, root, RM, COLS, store: () => store, load, save, storageOk: () => storageOk, prefs, register, kinds, get, set, onPrefs, applyPrefs, motionOn, deepOn, view, route,
    replaceAll(data) { store = data; store.v = 1; prefs(); save(); } };
})();
