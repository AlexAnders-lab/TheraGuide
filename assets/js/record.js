/* Дневник мыслей (יומן מחשבות, thought record). Оригинальная форма TheraGuide, без порогов и норм. */
'use strict';
(function (TG) {
  const { $, esc } = TG;
  const COLS = [
    ['sit', 'Ситуация', 'Где, когда, что произошло (обобщённо)'],
    ['emo', 'Эмоция, 0–100', 'Например: тревога 70'],
    ['thought', 'Автоматическая мысль', 'Что пронеслось в голове'],
    ['dist', 'Искажение', 'Какое искажение похоже'],
    ['pro', 'За', 'Факты в пользу мысли'],
    ['con', 'Против', 'Факты против мысли'],
    ['alt', 'Сбалансированная мысль', 'Более точный взгляд'],
    ['after', 'Эмоция после, 0–100', 'Например: тревога 40']
  ];
  /* Общеупотребительные названия искажений, своими словами. */
  const DISTS = ['Катастрофизация', 'Чтение мыслей', 'Всё или ничего', 'Сверхобобщение', 'Предсказание будущего', 'Долженствование', 'Навешивание ярлыков', 'Персонализация', 'Обесценивание хорошего', 'Эмоциональное обоснование'];

  const sample = () => [{ sit: 'Вечер перед докладом на работе', emo: 'Тревога 80', thought: 'Я провалю доклад, все решат, что я некомпетентен', dist: 'Чтение мыслей, катастрофизация', pro: 'В прошлый раз сбился на цифрах', con: 'Тему знаю; два прошлых доклада прошли нормально', alt: 'Могу где-то сбиться, но в целом расскажу; одна ошибка не равна некомпетентности', after: 'Тревога 45' }];
  TG.register('rec', { empty: () => [{}], sample });

  let lastDist = null;
  const rows = () => { const r = TG.get('rec'); if (!Array.isArray(r)) { TG.set('rec', [{}]); return TG.get('rec'); } return r; };

  function render() {
    const R = rows();
    $('#recT').innerHTML = `<thead><tr>${COLS.map(c => `<th scope="col">${esc(c[1])}</th>`).join('')}<th scope="col"><span class="vh">Удалить</span></th></tr></thead><tbody>${R.map((r, i) =>
      `<tr>${COLS.map(c => `<td contenteditable="true" spellcheck="true" data-r="${i}" data-k="${c[0]}" data-l="${esc(c[1])}" data-ph="${esc(c[2])}" aria-label="${esc(c[1])}, запись ${i + 1}">${esc(typeof r[c[0]] === 'string' ? r[c[0]] : '')}</td>`).join('')}<td class="del"><button type="button" data-del="${i}" aria-label="Удалить запись ${i + 1}">×</button></td></tr>`).join('')}</tbody>`;
  }

  function init() {
    $('#dists').innerHTML = DISTS.map(d => `<button type="button" data-d="${esc(d)}">${esc(d)}</button>`).join('');
    const T = $('#recT');
    T.addEventListener('input', e => { const td = e.target.closest('td[data-k]'); if (!td) return; rows()[+td.dataset.r][td.dataset.k] = td.textContent; TG.save(); });
    T.addEventListener('focusin', e => { const td = e.target.closest('td[data-k="dist"]'); if (td) lastDist = +td.dataset.r; });
    T.addEventListener('paste', e => {
      const td = e.target.closest('td[data-k]'); if (!td || !e.clipboardData) return;
      e.preventDefault();
      const txt = e.clipboardData.getData('text/plain');
      if (!(document.execCommand && document.execCommand('insertText', false, txt))) { td.textContent += txt; td.dispatchEvent(new Event('input', { bubbles: true })); }
    });
    T.addEventListener('click', e => {
      const b = e.target.closest('[data-del]'); if (!b) return;
      const i = +b.dataset.del, R = rows();
      const filled = Object.values(R[i] || {}).some(v => String(v).trim());
      if (filled && !confirm('Удалить эту запись?')) return;
      R.splice(i, 1); if (!R.length) R.push({});
      TG.save(); render();
    });
    $('#dists').addEventListener('mousedown', e => { if (e.target.closest('[data-d]')) e.preventDefault(); });
    $('#dists').addEventListener('click', e => {
      const b = e.target.closest('[data-d]'); if (!b) return;
      const R = rows(); const i = lastDist != null && R[lastDist] ? lastDist : R.length - 1;
      const cur = (R[i].dist || '').trim();
      const parts = cur ? cur.split(/\s*,\s*/) : [];
      if (!parts.some(p => p.toLowerCase() === b.dataset.d.toLowerCase())) parts.push(parts.length ? b.dataset.d.toLowerCase() : b.dataset.d);
      R[i].dist = parts.join(', ');
      TG.save(); render();
    });
    $('#recAdd').addEventListener('click', () => { rows().push({}); TG.save(); render(); const t = T.querySelector('tbody tr:last-child td'); if (t) t.focus(); });
    $('#recSample').addEventListener('click', () => { const R = rows(); if (R.length === 1 && !Object.values(R[0]).some(v => String(v).trim())) R.length = 0; R.push(...sample()); TG.save(); render(); });
    $('#recClear').addEventListener('click', () => { if (!confirm('Очистить весь дневник мыслей? Это нельзя отменить.')) return; TG.set('rec', [{}]); render(); });
    TG.view('record', render);
  }

  TG.record = { init, render, COLS, DISTS };
})(window.TG);
