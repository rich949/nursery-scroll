// Only in Natter's own app, not on claude.ai: putting it on the home screen, and keeping it working without internet.
window.NATTER = (() => {
  const UA = navigator.userAgent, added = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const iphone = /iPhone|iPad/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1, android = /Android/.test(UA);
  let ask = null, hidden = false; const packed = new Set();
  const draw = () => document.querySelectorAll('.keep').forEach(e => { e.outerHTML = hint(); });
  function hint() {
    if (added || hidden || !iphone && !android) return '';
    return `<aside class="keep"><div><b>Put Natter on your phone first</b><p>${iphone ? 'Tap Share (it may be under the three dots), then Add to Home Screen. Open it from there.' : ask ? 'It gets its own icon and works without internet.' : 'Open your browser\'s menu, then tap Install app or Add to Home screen.'} Your progress stays on this phone${iphone ? ', and won\'t move across if you start here' : ''}.</p></div>${ask ? '<button class="btn" data-keep="add">Add it</button>' : ''}<button class="link" data-keep="hide">Not now</button></aside>`;
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; draw(); });
  addEventListener('appinstalled', () => { hidden = true; draw(); });
  document.addEventListener('click', e => {
    const k = e.target.closest?.('[data-keep]')?.dataset.keep; if (!k) return;
    if (k === 'add' && ask) { ask.prompt(); ask = null; } else hidden = true; draw();
  });
  // Ask the phone not to clear saved progress when it runs short of space.
  if (added) navigator.storage?.persist?.().catch(() => {});
  const worker = navigator.serviceWorker; worker?.register('sw.js').catch(() => {});
  // Recordings are big, so only fetch them for the language being learned.
  const pack = lang => { if (!worker || packed.has(lang)) return; packed.add(lang); worker.ready.then(r => r.active?.postMessage({ pack: lang })).catch(() => {}); };
  return { hint, pack, added };
})();
