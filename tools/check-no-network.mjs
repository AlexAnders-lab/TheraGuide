#!/usr/bin/env node
// Проверка «никаких скрытых сетевых запросов» для THERAGuide.
// Запуск: node tools/check-no-network.mjs  (код выхода 1 при нарушении)
// Ищет внешние адреса и сетевые API в файлах приложения и проверяет политику CSP.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SCAN = ['index.html', 'sw.js', 'manifest.webmanifest', 'assets/css', 'assets/js', 'assets/icons'];
const TEXT = /\.(html|js|mjs|css|webmanifest|json|svg)$/;

const files = [];
const walk = p => {
  const full = join(ROOT, p);
  if (statSync(full).isDirectory()) readdirSync(full).forEach(n => walk(join(p, n)));
  else if (TEXT.test(p)) files.push(p);
};
SCAN.forEach(walk);

// Пространства имён XML — это идентификаторы, по ним ничего не загружается.
const NS_OK = /^https?:\/\/www\.w3\.org\//;
const RULES = [
  { re: /https?:\/\/[^\s"'<>)]+/gi, why: 'внешний адрес', allow: m => NS_OK.test(m) },
  { re: /(?:src|href|action)\s*=\s*["']?\s*\/\//gi, why: 'адрес без протокола (//…)' },
  { re: /url\(\s*["']?\s*\/\//gi, why: 'адрес без протокола в CSS' },
  { re: /@import\b/gi, why: 'CSS @import' },
  { re: /\b(XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts|RTCPeerConnection)\b/g, why: 'сетевой API' },
  // fetch разрешён только в sw.js: там он берёт файлы самого приложения с того же адреса.
  { re: /\bfetch\s*\(/g, why: 'fetch()', allowFile: f => f === 'sw.js' },
  { re: /\bimport\s*\(\s*["'`]https?:/g, why: 'динамический импорт с внешнего адреса' }
];

const problems = [];
for (const f of files) {
  const text = readFileSync(join(ROOT, f), 'utf8');
  for (const r of RULES) {
    if (r.allowFile && r.allowFile(f)) continue;
    for (const m of text.matchAll(r.re)) {
      if (r.allow && r.allow(m[0])) continue;
      const line = text.slice(0, m.index).split('\n').length;
      problems.push(`${f}:${line}: ${r.why}: ${m[0].slice(0, 80)}`);
    }
  }
}

// sw.js обязан отвечать только на запросы своего адреса.
const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
if (!/origin\s*!==\s*self\.location\.origin/.test(sw)) problems.push('sw.js: нет проверки «только свой адрес» перед fetch');

// В index.html должна стоять CSP, запрещающая сетевые запросы из страницы.
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const csp = (html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/) || [])[1] || '';
for (const need of ["default-src 'self'", "connect-src 'none'", "script-src 'self'", "font-src 'self'"]) {
  if (!csp.includes(need)) problems.push(`index.html: в CSP нет «${need}»`);
}
if (/<script(?![^>]*\bsrc=)[^>]*>\s*\S/i.test(html)) problems.push('index.html: встроенный <script> (держим скрипты в файлах)');

if (problems.length) {
  console.error('Найдены возможные сетевые запросы:\n' + problems.map(p => '  ' + p).join('\n'));
  process.exit(1);
}
console.log(`OK: ${files.length} файлов проверено, внешних адресов и сетевых API нет.`);
