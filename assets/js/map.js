/* Карта мыслей (מפת חשיבה, mind map) с банком сократических вопросов.
   Широкий экран (≥900px): радиальная карта. Узкий: дерево-список. */
'use strict';
(function (TG) {
  const { $, esc, f1, COLS } = TG;
  let uid = 0;
  const N = (t, kind, kids, c) => ({ id: 'n' + (++uid), t, kind, kids: kids || [], open: true, c });
  const maxId = n => Math.max(+String(n.id).slice(1) || 0, ...n.kids.map(maxId));

  const KINDS = [['a', 'Мысль / ответ'], ['q', 'Вопрос'], ['cat', 'Раздел'], ['alt', 'Альтернативная мысль']];

  /* Вопросы сформулированы для TheraGuide, своими словами. */
  const BANK = [
    ['Доказательства', ['Какие факты подтверждают эту мысль?', 'Какие факты ей противоречат?', 'Это факт или моя интерпретация?']],
    ['Другой взгляд', ['Как ещё можно объяснить ситуацию?', 'Что бы я сказал другу на моём месте?', 'Как на это посмотрит человек, который меня уважает?']],
    ['Последствия', ['Что самое худшее, и как я с этим справлюсь?', 'Что самое лучшее?', 'Что наиболее вероятно?']],
    ['Польза', ['Чем мне помогает эта мысль, а чем мешает?', 'Что изменится, если думать иначе?']],
    ['Искажения', ['Нет ли тут чтения мыслей?', 'Не делаю ли я катастрофу из мелочи?', 'Не думаю ли я в духе «всё или ничего»?']],
    ['Действие', ['Что я могу сделать прямо сейчас?', 'Какой маленький шаг проверит эту мысль?']]
  ];

  /* Учебный пример выдуман и не связан с реальными людьми. */
  function sample() {
    uid = 0;
    return N('Я провалю доклад, и все решат, что я некомпетентен', 'root', [
      N('Доказательства за', 'cat', [N('На прошлом докладе я сбился на слайде с цифрами', 'a')], 0),
      N('Доказательства против', 'cat', [N('Доклад поручили мне, потому что я знаю тему', 'a'), N('Два прошлых доклада прошли нормально', 'a')], 1),
      N('Искажения мышления', 'cat', [N('Чтение мыслей', 'a'), N('Катастрофизация', 'a')], 2),
      N('Другой взгляд', 'cat', [N('Что бы я сказал коллеге на моём месте?', 'q', [N('«Сбиться не значит провалить»', 'a')])], 3),
      N('Последствия', 'cat', [N('Худшее: собьюсь, извинюсь, продолжу', 'a'), N('Вероятное: пара пауз, в целом нормально', 'a')], 4),
      N('Альтернативная мысль', 'alt', [N('Могу где-то сбиться, но тему знаю. Одна ошибка не перечёркивает мою компетентность', 'a')], 5)
    ]);
  }
  const emptyMap = () => { uid = 0; return N('', 'root', []); };

  TG.register('map', { empty: emptyMap, sample });
  TG.register('belief', { empty: () => ({ b: 50, a: 50 }), sample: () => ({ b: 80, a: 40 }) });

  let sel = null, hist = [], mode = '';
  let mapEl, wrap, ta;
  const M = () => TG.get('map');

  function valid(n) { return n && typeof n === 'object' && typeof n.id === 'string' && Array.isArray(n.kids) && n.kids.every(valid); }
  function find(id, n, par) {
    n = n || M();
    if (n.id === id) return { node: n, par: par || null };
    for (const k of n.kids) { const f = find(id, k, n); if (f) return f; }
    return null;
  }
  const colOf = (n, pc) => n.c != null ? COLS[n.c % COLS.length] : pc;
  const label = n => n.t ? esc(n.t) : (n.kind === 'root' ? 'Впишите автоматическую мысль' : 'Пусто');

  function nodeBtn(n, c, lv, style) {
    const hidden = !n.open && n.kids.length ? `<span class="more" aria-label="скрыто веток: ${n.kids.length}">+${n.kids.length}</span>` : '';
    return `<button type="button" class="node k-${esc(n.kind)}${n.id === sel ? ' sel' : ''}${n.t ? '' : ' empty'}" data-id="${esc(n.id)}" aria-pressed="${n.id === sel}" style="--c:${c};--lv:${lv};${style || ''}">${label(n)}${hidden}</button>`;
  }

  function render() {
    if (!valid(M())) TG.set('map', emptyMap());
    uid = Math.max(uid, maxId(M()));
    if (!sel || !find(sel)) sel = M().id;
    const R = M();
    const tt = $('#thoughtText');
    tt.textContent = R.t || 'Выберите центральный узел и впишите мысль справа.';
    tt.classList.toggle('empty', !R.t);
    mode = wrap.clientWidth >= 900 ? 'radial' : 'tree';
    mapEl.className = 'map ' + mode;
    if (mode === 'radial') {
      const out = [], lines = [], rx = [0, 215, 365, 480], ry = [0, 166, 276, 372];
      const put = (n, a, spread, lv, px, py, c) => {
        const L = Math.min(lv, 3);
        let x = 500 + rx[L] * Math.cos(a), y = 380 + ry[L] * Math.sin(a);
        x = Math.max(90, Math.min(910, x)); y = Math.max(40, Math.min(728, y));
        const mx = (px + x) / 2 - (y - py) * .12, my = (py + y) / 2 + (x - px) * .12;
        lines.push(`<path d="M${f1(px)} ${f1(py)} Q${f1(mx)} ${f1(my)} ${f1(x)} ${f1(y)}" stroke="${c}" stroke-width="${lv < 2 ? 3 : 2}" opacity="${lv < 2 ? .9 : .65}" vector-effect="non-scaling-stroke"/>`);
        out.push(nodeBtn(n, c, lv, `left:${f1(x / 10)}%;top:${f1(y / 7.6)}%`));
        if (n.open && n.kids.length) { const k = n.kids.length; n.kids.forEach((ch, j) => put(ch, a + spread * ((j + .5) / k - .5), Math.max(.25, spread / k * 1.3), lv + 1, x, y, colOf(ch, c))); }
      };
      out.push(nodeBtn(R, 'var(--acc)', 0, 'left:50%;top:50%'));
      if (R.open) { const n = R.kids.length; R.kids.forEach((k, i) => { const a = -Math.PI / 2 + Math.PI / n + i * 2 * Math.PI / n; put(k, a, 2 * Math.PI / n, 1, 500, 380, colOf(k, 'var(--acc)')); }); }
      mapEl.innerHTML = `<svg class="links" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>` + out.join('');
      mapEl.style.setProperty('--mrx', TG.deepOn() ? '9deg' : '0deg');
      mapEl.style.setProperty('--mry', '0deg');
    } else {
      const li = (n, c, lv) => `<li style="--c:${c}">${nodeBtn(n, c, lv)}${n.open && n.kids.length ? `<ul style="--c:${c}">${n.kids.map(k => li(k, colOf(k, c), lv + 1)).join('')}</ul>` : ''}</li>`;
      mapEl.innerHTML = `<ul>${li(R, 'var(--acc)', 0)}</ul>`;
      mapEl.style.removeProperty('--mrx');
    }
    syncTools();
    renderBelief();
  }

  function syncTools() {
    const f = find(sel); if (!f) return;
    if (document.activeElement !== ta) ta.value = f.node.t;
    ta.placeholder = f.node.kind === 'root' ? 'Например: «Я не справлюсь»' : 'Текст узла';
    $('#mDel').disabled = !f.par;
    $('#mFold').disabled = !f.node.kids.length;
    $('#mFold').textContent = f.node.open ? 'Свернуть' : 'Развернуть';
    $('#mUndo').disabled = !hist.length;
    const isRoot = f.node.kind === 'root';
    $('#kinds').innerHTML = isRoot ? '<span class="hint">Центральная мысль</span>' :
      KINDS.map(([k, l]) => `<button type="button" data-kind="${k}" aria-pressed="${f.node.kind === k}">${esc(l)}</button>`).join('');
  }

  function snapshot() { hist.push(JSON.stringify(M())); if (hist.length > 60) hist.shift(); }
  function mut(fn) { snapshot(); fn(); TG.save(); render(); }

  function renderBelief() {
    const B = TG.get('belief');
    $('#bBefore').value = B.b; $('#bAfter').value = B.a;
    $('#bBeforeV').textContent = B.b + '%'; $('#bAfterV').textContent = B.a + '%';
    $('#barB').style.width = B.b + '%'; $('#barA').style.width = B.a + '%';
  }

  function focusText() {
    if (window.matchMedia && matchMedia('(min-width:1400px)').matches) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    else { const s = mapEl.querySelector('.sel'); if (s && s.scrollIntoView) s.scrollIntoView({ block: 'center', behavior: TG.motionOn() ? 'smooth' : 'auto' }); }
  }

  function init() {
    mapEl = $('#map'); wrap = $('#mapwrap'); ta = $('#nodeText');
    mapEl.addEventListener('click', e => {
      const b = e.target.closest('.node'); if (!b) return;
      sel = b.dataset.id;
      mapEl.querySelectorAll('.node').forEach(x => { const on = x.dataset.id === sel; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on); });
      syncTools();
    });
    ta.addEventListener('focus', () => { snapshot(); syncTools(); });
    ta.addEventListener('input', () => { const f = find(sel); if (!f) return; f.node.t = ta.value; TG.save(); render(); });
    $('#kinds').addEventListener('click', e => { const b = e.target.closest('[data-kind]'); if (!b) return; mut(() => { find(sel).node.kind = b.dataset.kind; }); });
    $('#mAdd').addEventListener('click', () => { mut(() => { const f = find(sel); const nn = N('', 'a'); f.node.kids.push(nn); f.node.open = true; sel = nn.id; }); ta.focus(); });
    $('#mFold').addEventListener('click', () => mut(() => { const f = find(sel); f.node.open = !f.node.open; }));
    $('#mDel').addEventListener('click', () => mut(() => { const f = find(sel); if (!f.par) return; f.par.kids = f.par.kids.filter(k => k.id !== sel); sel = f.par.id; }));
    $('#mUndo').addEventListener('click', () => { if (!hist.length) return; TG.set('map', JSON.parse(hist.pop())); render(); });
    $('#mSample').addEventListener('click', () => mut(() => { TG.store().map = sample(); TG.store().belief = { b: 80, a: 40 }; sel = M().id; }));
    $('#mClear').addEventListener('click', () => {
      if (!confirm('Очистить карту мыслей и оценки? Отменить можно кнопкой «Отменить».')) return;
      mut(() => { TG.store().map = emptyMap(); TG.store().belief = { b: 50, a: 50 }; sel = M().id; });
    });
    $('#bank').innerHTML = BANK.map(([c, qs]) => `<div class="bk"><h4>${esc(c)}</h4>${qs.map(q => `<button type="button" class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`).join('');
    $('#bank').addEventListener('click', e => {
      const b = e.target.closest('[data-q]'); if (!b) return;
      mut(() => { const f = find(sel); const ans = N('', 'a'); f.node.kids.push(N(b.dataset.q, 'q', [ans])); f.node.open = true; sel = ans.id; });
      focusText();
    });
    $('#bBefore').addEventListener('input', e => { TG.get('belief').b = +e.target.value; renderBelief(); TG.save(); });
    $('#bAfter').addEventListener('input', e => { TG.get('belief').a = +e.target.value; renderBelief(); TG.save(); });

    if (window.ResizeObserver) new ResizeObserver(() => {
      const m = wrap.clientWidth >= 900 ? 'radial' : 'tree';
      if (m !== mode && !$('#v-map').hidden) render();
    }).observe(wrap);

    document.addEventListener('pointermove', e => {
      if (!TG.deepOn() || !e.target.closest || !mapEl.classList.contains('radial')) return;
      const mw = e.target.closest('#mapwrap'); if (!mw) return;
      const r = mw.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      mapEl.style.setProperty('--mry', (x * 8).toFixed(2) + 'deg');
      mapEl.style.setProperty('--mrx', (9 - y * 6).toFixed(2) + 'deg');
    });
    TG.onPrefs(() => { if (!$('#v-map').hidden) render(); });
    TG.view('map', render);
  }

  TG.map = { init, render, BANK, reset() { hist = []; sel = null; } };
})(window.TG);
