// Only in Natter's own web app, not on claude.ai: the home screen icon, working offline, a voice and an ear from Natter's server, and linking your own Claude.
window.NATTER = (() => {
  const UA = navigator.userAgent, added = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const iphone = /iPhone|iPad/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1, android = /Android/.test(UA);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]), oops = code => Object.assign(new Error(code), { code });
  const script = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = () => { e.remove(); no(oops('network')); }; document.head.append(e); });

  // ---------- on the home screen ----------
  let ask = null, hidden = false; const packed = new Set();
  const draw = () => document.querySelectorAll('.keep').forEach(e => { e.outerHTML = hint(); });
  function hint() {
    if (added || hidden || !iphone && !android) return '';
    return `<aside class="keep"><div><b>Put Natter on your phone first</b><p>${iphone ? 'Tap Share (it may be under the three dots), then Add to Home Screen. Open it from there.' : ask ? 'It gets its own icon, like any other app.' : 'Open your browser\'s menu, then tap Install app or Add to Home screen.'} Your progress stays on this phone${iphone ? ', and won\'t move across by itself if you start here' : ''}.</p></div>${ask ? '<button class="btn" data-keep="add">Add it</button>' : ''}<button class="link" data-keep="hide">Not now</button></aside>`;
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

  // ---------- speaking ----------
  // Anything without a recording is read out by Natter's server. Each line is kept on the phone, so it's instant next time and there without internet.
  const SAID = 'natter-said', saying = {}, warmed = new Set();
  const warm = lang => { if (lang && !warmed.has(lang)) { warmed.add(lang); fetch(`api/hello?lang=${lang}`).catch(() => warmed.delete(lang)); } };
  async function fetchSay(text, lang, you) {
    const key = new URL(`said/${lang}/${you ? 1 : 0}/${encodeURIComponent(text)}`, location.href).href, box = await window.caches?.open(SAID).catch(() => null), had = await box?.match(key); if (had) return had.blob();
    let r; for (let go = 0; ; go++) {
      try { r = await fetch(`api/say?lang=${lang}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, you: !!you }) }); } catch { throw oops('network'); }
      if (r.ok) break; if (go || ![500, 502, 503, 504].includes(r.status)) throw oops(r.status === 429 ? 'too-fast' : `server ${r.status}`); await new Promise(ok => setTimeout(ok, 1200));
    }
    const b = await r.blob(); try { await box?.put(key, new Response(b, { headers: { 'content-type': 'audio/mpeg' } })); const ks = Math.random() < .03 && await box?.keys(); if (ks && ks.length > 3000) for (const k of ks.slice(0, 600)) await box.delete(k); } catch {} return b;
  }
  const say = (text, lang, you) => { const id = `${lang}${you ? 1 : 0}${text}`; return saying[id] ??= fetchSay(text, lang, you).then(b => ({ url: URL.createObjectURL(b) }), e => { delete saying[id]; return { why: e.code }; }); };

  // ---------- listening ----------
  // 'playback' lets an iPhone play sound with its silent switch on. The microphone needs the other one.
  const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch {} }; session('playback');
  const canListen = () => !!(navigator.mediaDevices?.getUserMedia && (window.AudioContext || window.webkitAudioContext));
  function to16k(parts, rate) {
    const n = parts.reduce((a, p) => a + p.length, 0), x = new Float32Array(n); let at = 0; for (const p of parts) { x.set(p, at); at += p.length; }
    const k = rate / 16000, out = new Int16Array(Math.floor(n / k)); // each new sample is a weighted average of the old ones around it, which keeps hiss out
    for (let i = 0; i < out.length; i++) { const c = i * k; let s = 0, w = 0; for (let j = Math.max(0, Math.ceil(c - k)); j <= c + k && j < n; j++) { const g = 1 - Math.abs(j - c) / (k + 1e-6); s += x[j] * g; w += g; } out[i] = Math.max(-1, Math.min(1, w ? s / w : 0)) * 32767; } return out;
  }
  // Starts straight away inside the tap. Stops by itself after a pause, or when stop() is called.
  function listen({ lang, live, think, mark = () => {}, pause = 1100 }) {
    let over = false, stop, dead = false, stream, ac; const ended = new Promise(r => { stop = r; });
    try { session('play-and-record'); ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) { mark(e.name); }
    const done = (async () => {
      const parts = []; let node, src; try {
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
        catch (e) { mark(e.name); throw oops(['NotAllowedError', 'SecurityError'].includes(e.name) ? 'not-allowed' : 'audio-capture'); }
        mark('opened'); if (over) return []; if (ac.state !== 'running') await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 1500))]); mark(ac.state);
        const rate = ac.sampleRate; let floor = .004, loud = 0, spoke = 0, quiet = 0, t = 0;
        const take = x => {
          if (over) return; parts.push(x); let s = 0; for (const v of x) s += v * v; const rms = Math.sqrt(s / x.length), ms = 1000 * x.length / rate; t += ms;
          floor = rms < floor ? rms * .5 + floor * .5 : floor * (spoke ? 1.002 : 1.02); const on = rms > Math.max(.006, floor * 2.6);
          if (on) { loud += ms; quiet = 0; if (loud > 120 && !spoke) { spoke = t; mark('speech'); } } else { quiet += ms; if (!spoke && quiet > 250) loud = 0; }
          if (spoke ? quiet > pause || t > 25000 : t > 8000) { mark(spoke ? 'pause' : 'silence'); stop(); }
        };
        src = ac.createMediaStreamSource(stream);
        try { await ac.audioWorklet.addModule('ear.js'); node = new AudioWorkletNode(ac, 'ear'); node.port.onmessage = e => take(e.data); }
        catch { node = ac.createScriptProcessor(2048, 1, 1); node.onaudioprocess = e => take(e.inputBuffer.getChannelData(0).slice()); mark('old way'); }
        src.connect(node); node.connect(ac.destination); live(); await ended; over = true; if (dead) return []; think();
        const pcm = to16k(parts, rate); mark(`${(pcm.length / 16000).toFixed(1)}s`); if (!spoke) return [];
        let r; try { r = await fetch(`api/hear?lang=${lang}`, { method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: pcm.buffer }); } catch { throw oops('network'); }
        if (!r.ok) throw oops(r.status === 429 ? 'rate_limited' : 'network'); const { heard } = await r.json(); mark(`heard ${heard.length}`); return heard;
      } finally { over = true; try { src?.disconnect(); node?.disconnect(); } catch {} stream?.getTracks().forEach(x => x.stop()); ac?.close().catch(() => {}); session('playback'); }
    })();
    return { done, stop: () => { over ||= !stream; stop(); }, abort: () => { dead = over = true; stop(); } };
  }

  // ---------- your own Claude ----------
  const KEY = 'natter.key', read = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } }, dlg = document.getElementById('dlg'); let claude = null, stale = false;
  const me = { hint, pack, added, say, warm, listen, canListen, onclaude: () => {}, linked: () => !!claude, stale: () => stale };
  const open = async key => { if (!window.NATTER_CLAUDE) await script('claude.js'); return window.NATTER_CLAUDE(key, me.base); };
  const wrap = c => ({ json: async p => { try { return await c.json(p); } catch (e) { if (e.code === 'not_granted') { claude = null; stale = true; } throw e; } } });
  const begin = async () => { const key = read(); if (key) try { claude = wrap(await open(key)); } catch { /* no internet: try again next time */ } me.onclaude(claude); };
  function linkForm(say = '', busy) {
    dlg.innerHTML = claude ? `<form method="dialog" data-k="unlink"><h2>Your Claude is linked</h2><p>The coach, open chats and made-to-order lessons use the credit on your own Claude account. Your key is saved on this phone only.</p><div class="row"><button type="button" class="btn ghost" data-link="off">Unlink it</button><button class="btn">Close</button></div></form>`
      : `<form data-k="link"><h2>Link your own Claude</h2><p>This adds a coach who plans around your slips, chats with no script and lessons for whatever you've got coming up. Everything else in Natter is free without it.</p>
    <ol class="how"><li>Make an account at <a href="https://platform.claude.com" target="_blank" rel="noopener">platform.claude.com</a>. It's separate from the Claude app, and a Pro or Max plan doesn't cover it.</li><li>In Billing, add a little credit. That's what the chats use up, so set a monthly spend limit there too.</li><li>In API keys, create a key called Natter and copy it.</li><li>Paste it here.</li></ol>
    <label>Your key<input id="linkkey" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sk-ant-..." required></label><p class="soft">It's saved on this phone and only ever sent to Anthropic, the company that makes Claude. It never goes to Natter\'s own server. What you say in a chat goes to Claude, and Anthropic keeps it for up to 30 days.</p>
    <p role="alert">${esc(say)}</p><div class="row"><button class="btn" ${busy ? 'disabled' : ''}>${busy ? 'Checking it...' : 'Link it'}</button><button type="button" class="link" data-link="close">Not now</button></div></form>`; if (!dlg.open) dlg.showModal();
  }
  dlg.addEventListener('submit', async e => {
    if (e.target.dataset.k !== 'link') return; e.preventDefault(); const key = document.getElementById('linkkey').value.trim();
    if (!/^sk-ant-\S{20,}$/.test(key)) return linkForm('That doesn\'t look like a whole key. It starts with sk-ant- and is quite long.'); linkForm('', true);
    try { const c = await open(key); await c.check(); try { localStorage.setItem(KEY, key); } catch {} claude = wrap(c); stale = false; me.onclaude(claude); linkForm(); }
    catch (x) { linkForm(x.code === 'not_granted' ? 'Claude didn\'t accept that key. Check you copied all of it, or make a new one.' : x.say || 'I couldn\'t reach Claude just now. Check your internet and try again.'); }
  });
  dlg.addEventListener('click', e => { const k = e.target.dataset?.link; if (k === 'close') dlg.close(); if (k === 'off') { try { localStorage.removeItem(KEY); } catch {} claude = null; me.onclaude(null); dlg.close(); } });
  return Object.assign(me, { link: () => linkForm(), begin });
})();
