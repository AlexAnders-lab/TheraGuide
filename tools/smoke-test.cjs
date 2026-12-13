// Быстрая проверка приложения в jsdom: разделы, карта, дневник, стрелка, настройки, хранение, экранирование.
// Запуск: npm install && npm test
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2] || path.join(__dirname, '..');
const vc = new VirtualConsole(); const errs = [];
vc.on('jsdomError', e => errs.push('jsdomError: ' + (e.stack || e.message)));
vc.on('error', e => errs.push('console.error: ' + e));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/<script src="([^"]+)" defer><\/script>/g, '');
const scripts = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)" defer>/g)].map(m => m[1]);
const dom = new JSDOM(html, { url: 'https://example.test/theraguide/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window;
w.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} });
w.confirm = () => true;
w.SVGElement.prototype.getTotalLength = () => 100;
w.HTMLElement.prototype.scrollIntoView = function () {};
const ok = (c, m) => { if (!c) { errs.push('FAIL: ' + m); } else console.log('ok -', m); };
for (const s of scripts) { try { w.eval(fs.readFileSync(path.join(ROOT, s), 'utf8')); } catch (e) { errs.push(s + ': ' + e.stack); } }
const $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
const go = h => { w.location.hash = h; w.TG.route(); };
ok(!$('#v-home').hidden && $('#art svg'), 'home + splash');
ok($$('#art .draw').length === 6, 'splash has 6 drawn paths');
ok(w.document.documentElement.dataset.depth === '1', 'default depth soft');
go('#/map');
ok($('#v-home').hidden && !$('#v-map').hidden, 'route to map');
ok($('.nav a[aria-current=page]').textContent === 'Карта мыслей', 'nav current');
ok($$('#map .node').length === 1 && $('#map .node.empty'), 'empty map has one placeholder root');
// type root text
const ta = $('#nodeText'); ta.dispatchEvent(new w.Event('focus')); ta.value = 'Я не справлюсь'; ta.dispatchEvent(new w.Event('input'));
ok($('#thoughtText').textContent === 'Я не справлюсь', 'root text edit updates thought');
$('#bank [data-q]').click();
ok($$('#map .node').length === 3, 'bank question adds q+answer');
ok($('#map .node.sel').classList.contains('k-a'), 'answer node selected');
$('#mAdd').click(); ok($$('#map .node').length === 4, 'add branch');
$('#kinds [data-kind=alt]').click(); ok($('#map .node.sel.k-alt'), 'change kind to alt');
$('#mUndo').click(); ok(!$('#map .node.k-alt'), 'undo kind change');
$('#mDel').click(); ok($$('#map .node').length === 3, 'delete node');
$('#mSample').click(); ok($$('#map .node').length === 17, 'sample map 17 nodes');
ok($('#bBefore').value === '80', 'sample belief');
$('#mClear').click(); ok($$('#map .node').length === 1, 'clear map');
$('#mUndo').click(); ok($$('#map .node').length === 17, 'undo clear');
// record
go('#/record');
ok($$('#recT tbody tr').length === 1, 'record has 1 empty row');
const td = $('#recT td[data-k=dist]'); td.dispatchEvent(new w.FocusEvent('focusin', { bubbles: true }));
$('#dists [data-d]').click(); $$('#dists [data-d]')[1].click();
ok(w.TG.get('rec')[0].dist === 'Катастрофизация, чтение мыслей', 'distortion chips fill column');
$('#recSample').click(); ok($$('#recT tbody tr').length === 2, 'sample row added (non-empty first kept)');
$('#recAdd').click(); ok($$('#recT tbody tr').length === 3, 'add row');
$('#recT [data-del="2"]').click(); ok($$('#recT tbody tr').length === 2, 'delete row');
const td2 = $('#recT td[data-k=sit]'); td2.textContent = 'Обобщённая ситуация'; td2.dispatchEvent(new w.Event('input', { bubbles: true }));
ok(w.TG.get('rec')[0].sit === 'Обобщённая ситуация', 'cell edit saved');
// arrow
go('#/arrow');
ok($$('#steps .step').length === 1 && $('#aDel').disabled, 'arrow empty 1 step');
$('#aAdd').click(); $('#aAdd').click(); ok($$('#steps .step').length === 3 && $('#steps .step.core'), 'arrow add steps, core marked');
$('#aSample').click(); ok($$('#steps .step').length === 4, 'arrow sample');
$('#aDel').click(); ok($$('#steps .step').length === 3, 'arrow remove last');
// settings
go('#/settings');
ok($('#ver').textContent === 'v0.1.0', 'version shown');
$('#optDeep').click(); ok(w.document.documentElement.dataset.depth === '2', 'deep 3D toggle on');
$('#optDeep').click(); ok(w.document.documentElement.dataset.depth === '1', 'deep 3D off');
$('#segDepth [data-v="0"]').click(); ok(w.document.documentElement.dataset.depth === '0', 'flat');
$('#optMotion').click(); ok(w.document.documentElement.dataset.motion === 'off', 'reduce motion');
$('#optContrast').click(); ok(w.document.documentElement.dataset.contrast === 'high', 'contrast');
// persistence
const saved = JSON.parse(w.localStorage.getItem('theraguide-v1'));
ok(saved.map && saved.rec.length === 2 && saved.arrow.length === 3 && saved.prefs.depth === '0', 'saved to localStorage');
// import parsing
const P = w.TG.settings.parseImport;
ok(P('{"x":1}') === null && P('nope') === null, 'import rejects foreign files');
const imp = P(JSON.stringify(Object.assign({ app: 'TheraGuide', evil: 1 }, saved, { rec: 'bad' })));
ok(imp && !('evil' in imp) && !('rec' in imp) && imp.map, 'import keeps known valid keys only');
// XSS via imported text
w.TG.replaceAll({ map: { id: 'n1', t: '<img src=x onerror=alert(1)>', kind: 'root', kids: [], open: true }, rec: [{ sit: '<b>x</b>' }] });
w.TG.map.reset(); go('#/map');
ok(!$('#map img') && $('#map .node').textContent.includes('<img'), 'map text escaped');
go('#/record'); ok(!$('#recT b'), 'record text escaped');
// wipe
go('#/settings'); $('#wipeBtn').click();
ok(w.localStorage.getItem('theraguide-v1') === null, 'wipe removes storage');
go('#/map'); ok($$('#map .node').length === 1, 'after wipe map empty');
// plain anchor does not switch view
w.location.hash = '#main'; ok(w.TG.route() === null && !$('#v-map').hidden, 'plain anchor ignored');
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('ALL OK');
