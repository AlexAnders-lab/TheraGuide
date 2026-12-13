/* Настройки: объём, движение, контраст, экспериментальный глубокий 3D; экспорт, импорт и удаление данных. */
'use strict';
(function (TG) {
  const { $, $$ } = TG;
  const KNOWN = ['v', 'prefs', 'map', 'belief', 'rec', 'arrow'];

  function sync() {
    const P = TG.prefs();
    $$('#segDepth button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === (P.depth === '0' ? '0' : '1')));
    $('#segDepth').classList.toggle('off', !!P.deep);
    $('#optMotion').checked = !P.motion;
    $('#optContrast').checked = !!P.contrast;
    $('#optDeep').checked = !!P.deep;
  }
  const status = msg => { $('#dataStatus').textContent = msg; };
  const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };

  function exportData() {
    const data = JSON.stringify(Object.assign({ app: 'TheraGuide', exported: new Date().toISOString(), appVersion: TG.VERSION }, TG.store()), null, 2);
    const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = `theraguide-${stamp()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status('Файл сохранён в загрузки. Храните его там, где нет доступа посторонних.');
  }

  function parseImport(text) {
    let d;
    try { d = JSON.parse(text); } catch (e) { return null; }
    if (!d || typeof d !== 'object' || Array.isArray(d) || d.app !== 'TheraGuide') return null;
    const out = {};
    KNOWN.forEach(k => { if (d[k] !== undefined) out[k] = d[k]; });
    if (out.map !== undefined && (typeof out.map !== 'object' || !Array.isArray(out.map.kids))) delete out.map;
    if (out.rec !== undefined && !Array.isArray(out.rec)) delete out.rec;
    if (out.arrow !== undefined && !Array.isArray(out.arrow)) delete out.arrow;
    if (out.belief !== undefined && (typeof out.belief !== 'object' || out.belief === null)) delete out.belief;
    if (out.prefs !== undefined && (typeof out.prefs !== 'object' || out.prefs === null)) delete out.prefs;
    return out;
  }

  function afterReplace(msg) {
    if (TG.map.reset) TG.map.reset();
    TG.applyPrefs(); sync(); TG.route(); status(msg);
  }

  function init() {
    $('#ver').textContent = 'v' + TG.VERSION;
    $('#segDepth').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; TG.prefs().depth = b.dataset.v; TG.applyPrefs(); sync(); });
    $('#optMotion').addEventListener('change', e => { TG.prefs().motion = !e.target.checked; TG.applyPrefs(); });
    $('#optContrast').addEventListener('change', e => { TG.prefs().contrast = e.target.checked; TG.applyPrefs(); });
    $('#optDeep').addEventListener('change', e => { TG.prefs().deep = e.target.checked; TG.applyPrefs(); sync(); });
    $('#exportBtn').addEventListener('click', exportData);
    $('#importBtn').addEventListener('click', () => $('#importFile').click());
    $('#importFile').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0]; e.target.value = '';
      if (!f) return;
      if (f.size > 5 * 1024 * 1024) { status('Файл слишком большой для экспорта TheraGuide.'); return; }
      const r = new FileReader();
      r.onload = () => {
        const d = parseImport(String(r.result));
        if (!d) { status('Это не файл экспорта TheraGuide. Ничего не изменено.'); return; }
        if (!confirm('Заменить все текущие данные содержимым файла?')) { status('Импорт отменён.'); return; }
        TG.replaceAll(d); afterReplace('Данные загружены из файла.');
      };
      r.onerror = () => status('Не удалось прочитать файл.');
      r.readAsText(f);
    });
    $('#wipeBtn').addEventListener('click', () => {
      if (!confirm('Удалить все записи и настройки TheraGuide на этом устройстве? Это нельзя отменить. Если нужно, сначала сделайте экспорт.')) return;
      TG.replaceAll({});
      afterReplace('Все данные удалены с этого устройства.');
      try { localStorage.removeItem(TG.KEY); } catch (e) { /* ничего */ }
    });
    TG.view('settings', () => { sync(); status(TG.storageOk() ? '' : 'Браузер не даёт сохранять данные: записи пропадут после закрытия вкладки.'); });
    sync();
  }

  TG.settings = { init, parseImport };
})(window.TG);
