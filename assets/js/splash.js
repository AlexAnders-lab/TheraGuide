/* Заставка «нить → ветви», параллакс и наклон (наклон только в экспериментальном глубоком 3D). */
'use strict';
(function (TG) {
  const { $, f1 } = TG;

  function ball(cx, cy, r, id) {
    let e = '';
    for (let i = 0; i < 9; i++) e += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${f1(r * (.22 + .085 * i))}" transform="rotate(${i * 21 - 40} ${cx} ${cy})" fill="none" stroke="var(--acc2)" stroke-width="2.2" opacity="${(.45 + i * .05).toFixed(2)}"/>`;
    return `<ellipse cx="${cx + 8}" cy="${cy + r + 14}" rx="${f1(r * .95)}" ry="${f1(r * .18)}" fill="#000" opacity=".35"/>
<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><radialGradient id="${id}g" cx="35%" cy="30%" r="75%"><stop offset="0" style="stop-color:var(--card2)"/><stop offset="1" style="stop-color:var(--bg)"/></radialGradient></defs>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}g)"/><g clip-path="url(#${id})">${e}</g>
<path d="M${f1(cx - r * .75)} ${f1(cy - r * .35)} A${r} ${r} 0 0 1 ${f1(cx + r * .2)} ${f1(cy - r * .97)}" fill="none" stroke="var(--ink)" stroke-width="2" opacity=".35" stroke-linecap="round"/>`;
  }

  const BRANCHES = [
    ['M520 222 C560 200 600 140 660 120', 660, 120, 'доказательства', 0],
    ['M600 158 C630 120 660 96 712 78', 712, 78, 'вопрос', .25],
    ['M520 222 C590 226 650 230 722 228', 722, 228, 'другой взгляд', .15],
    ['M520 222 C566 252 606 306 664 338', 664, 338, 'последствия', .3],
    ['M612 304 C640 330 664 370 706 392', 706, 392, 'шаг', .5]
  ];

  function svg() {
    return `<svg viewBox="0 0 800 440" role="img" aria-label="Клубок нити, который распутывается в ветки: доказательства, вопрос, другой взгляд, последствия, шаг">
<g class="bob">${ball(170, 236, 84, 'tgb')}</g>
<path class="draw" style="--dur:1.6s" d="M238 286 C300 340 360 300 404 254 S470 206 520 222" fill="none" stroke="var(--acc2)" stroke-width="4.5" stroke-linecap="round"/>
${BRANCHES.map(b => `<path class="draw" style="--del:${1.4 + b[4]}s;--dur:1.2s" d="${b[0]}" fill="none" stroke="var(--acc)" stroke-width="3.5" stroke-linecap="round"/>
<g class="fade" style="--del:${2.4 + b[4]}s"><circle cx="${b[1]}" cy="${b[2]}" r="9" fill="var(--bg)" stroke="var(--acc)" stroke-width="3"/><text class="t" x="${b[1] + 16}" y="${b[2] + 5}">${b[3]}</text></g>`).join('')}
<circle cx="520" cy="222" r="6" fill="var(--acc2)" class="fade" style="--del:1.4s"/></svg>`;
  }

  function render() {
    const art = $('#art');
    if (!art) return;
    art.innerHTML = svg();
    art.querySelectorAll('.draw').forEach(p => {
      try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (e) { /* старые движки: без длины линия просто видна */ }
    });
    const rp = $('#replay');
    if (rp) rp.hidden = !TG.motionOn();
  }

  function init() {
    render();
    $('#replay').addEventListener('click', render);
    TG.onPrefs(render);

    const hero = $('#v-home .hero');
    hero.addEventListener('pointermove', e => {
      if (!TG.motionOn() || TG.root.dataset.depth === '0') return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--px', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
      hero.style.setProperty('--py', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    });
    addEventListener('scroll', () => { if (TG.motionOn()) hero.style.setProperty('--sy', Math.min(scrollY, 900)); }, { passive: true });

    document.addEventListener('pointermove', e => {
      if (!TG.deepOn() || !e.target.closest) return;
      const t = e.target.closest('.tilt');
      if (t) {
        const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        t.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
        t.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
      }
    });
    document.addEventListener('pointerout', e => {
      const t = e.target.closest && e.target.closest('.tilt');
      if (t && !t.contains(e.relatedTarget)) { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); }
    });
  }

  TG.splash = { init, render };
})(window.TG);
