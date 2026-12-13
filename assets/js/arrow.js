/* Стрелка вниз (החץ היורד, downward arrow): от автоматической мысли к глубинному убеждению. */
'use strict';
(function (TG) {
  const { $, esc } = TG;
  const AQ = ['А если это так, что это значит?', 'Что в этом самое плохое для меня?', 'Что это говорит обо мне?'];
  const ARR = i => `<svg class="arr" style="--i:${i}" viewBox="0 0 24 34" width="24" aria-hidden="true"><path d="M12 2v26M4 20l8 10 8-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const empty = () => [{ q: 'Автоматическая мысль', a: '' }];
  const sample = () => [
    { q: 'Если я собьюсь на слайде с цифрами…', a: 'Будет неловкая пауза' },
    { q: 'Что это будет значить?', a: 'Все увидят, что я не готов' },
    { q: 'И если это так, что тогда?', a: 'Решат, что мне нельзя доверять важное' },
    { q: 'Что это говорит обо мне?', a: 'Я недостаточно компетентен' }
  ];
  TG.register('arrow', { empty, sample });

  const steps = () => { const s = TG.get('arrow'); if (!Array.isArray(s) || !s.length) { TG.set('arrow', empty()); return TG.get('arrow'); } return s; };
  const str = v => typeof v === 'string' ? v : '';

  function render() {
    const s = steps();
    $('#steps').innerHTML = s.map((x, i) => {
      const core = i === s.length - 1 && s.length > 1;
      return `<div class="step card${core ? ' core' : ''}" style="--i:${i}"><p class="q" contenteditable="true" data-i="${i}" data-f="q" aria-label="Вопрос шага ${i + 1}">${esc(str(x.q))}</p><p class="a" contenteditable="true" data-i="${i}" data-f="a" aria-label="Ответ на шаг ${i + 1}">${esc(str(x.a))}</p>${core ? '<span class="badge">Глубинное убеждение (<bdi lang="he" dir="rtl">אמונת יסוד</bdi>, core belief)</span>' : ''}</div>${i < s.length - 1 ? ARR(i) : ''}`;
    }).join('');
    $('#aDel').disabled = s.length < 2;
  }

  function init() {
    $('#steps').addEventListener('input', e => { const p = e.target.closest('[data-f]'); if (!p) return; steps()[+p.dataset.i][p.dataset.f] = p.textContent; TG.save(); });
    $('#aAdd').addEventListener('click', () => { const s = steps(); s.push({ q: AQ[(s.length - 1) % AQ.length], a: '' }); TG.save(); render(); const l = $('#steps').querySelector('.step:last-child .a'); if (l) l.focus(); });
    $('#aDel').addEventListener('click', () => { const s = steps(); if (s.length < 2) return; const last = s[s.length - 1]; if (str(last.a).trim() && !confirm('Убрать последний шаг вместе с ответом?')) return; s.pop(); TG.save(); render(); });
    $('#aSample').addEventListener('click', () => { if (steps().some(x => str(x.a).trim()) && !confirm('Заменить текущие шаги учебным примером?')) return; TG.set('arrow', sample()); render(); });
    $('#aClear').addEventListener('click', () => { if (!confirm('Очистить стрелку вниз? Это нельзя отменить.')) return; TG.set('arrow', empty()); render(); });
    TG.view('arrow', render);
  }

  TG.arrow = { init, render };
})(window.TG);
