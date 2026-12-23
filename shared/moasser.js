/* 🦊 ركن أسئلة كتاب المعاصر — محرك مشترك (english/moasser · science/moasser · math/moasser)
   الأسئلة تُكتب كنص بسيط داخل MO.load(`…`)، سطر لكل عنصر:
     = id | group | العنوان | بالعربي | صفحات الكتاب      مجموعة أسئلة جديدة
     # عنوان قسم
     ? سؤال ___ | *الصح | غلط | غلط                      اختيار (الترتيب زي الكتاب، والنجمة قبل الصح)
     T جملة صحيحة      F جملة خطأ => التصحيح
     G كلمات, الصندوق | نص فيه [إجابة]                    أكملي النص
     B جملة ___ (word) => إجابة / إجابة مقبولة            تُكتب بالكيبورد   (C مثلها؛ أكثر من فراغ يُفصل بـ ;)
     P جملة => الجملة بعد الترقيم / صيغة أخرى             تُراعى الحروف الكبيرة والعلامات
     A سؤال => إجابة || صيغة أخرى مقبولة                  كتابة ومقارنة
     W عنوان | كلمات, مساعدة | فقرة || فقرة ثانية
     O سؤال | جملة | جملة … => cdba                       ترتيب
     L نص استماع     R قطعة قراءة (_كلمة_ = تحتها خط)     I اسم رسمة من MOCFG.figs
     ^ السؤال بالعربي || الإجابة بالعربي                  للسؤال اللي قبله
     ~ ملاحظة للسؤال اللي قبله
     V عنوان | en=ar; en=ar     S عنوان | جملة | جملة     M عنوان | سطر | سطر     X en=ar (قاموس مساعد لا يظهر) */
(function () {
  'use strict';
  const MO = window.MO = { sets: [], dict: [] };
  const sp = (s, d) => s.split(d).map(x => x.trim()).filter(Boolean);
  const pairs = s => sp(s, ';').map(x => { const i = x.lastIndexOf('='); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; });
  const Q = '?TFGBCPAWO';
  MO.load = txt => {
    let set = null, last = null;
    txt.split('\n').forEach(line => {
      if (!line.trim()) return;
      const c = line[0], r = line.slice(2).trim(), [L, A] = (() => { const i = r.indexOf(' => '); return i < 0 ? [r, ''] : [r.slice(0, i).trim(), r.slice(i + 4).trim()]; })();
      if (c === '=') { const [id, g, t, ar, p] = r.split('|').map(x => x.trim()); set = { id, g, t, ar, p, b: [], n: 0 }; MO.sets.push(set); return; }
      if (c === 'X') { MO.dict.push(...pairs(r)); return; }
      if (c === '^') { const [q, a] = r.split('||').map(x => x.trim()); last.arq = q; last.ara = a || ''; return; }
      if (c === '~') { last.note = r; return; }
      let o = { k: c };
      if (c === '?') { const p = sp(r, ' | '); o.q = p[0]; o.o = p.slice(1).map(x => x.replace(/^\*/, '')); o.a = p.slice(1).findIndex(x => x[0] === '*'); }
      else if (c === 'T' || c === 'F') { o.q = L; o.a = c === 'T'; o.fix = A; o.k = 'T'; }
      else if (c === 'G') { const i = r.indexOf(' | '); o.w = sp(r.slice(0, i), ','); o.txt = r.slice(i + 3); o.a = [...o.txt.matchAll(/\[(.+?)\]/g)].map(m => m[1]); }
      else if (c === 'B' || c === 'C') { o.k = 'B'; o.q = L; o.a = A.split(' ; ').map(x => sp(x, ' / ')); }
      else if (c === 'P') { o.q = L; o.a = sp(A, ' / '); }
      else if (c === 'A') { o.q = L; o.a = sp(A, '||'); }
      else if (c === 'W') { const p = r.split(' | '); o.q = p[0].trim(); o.w = sp(p[1], ','); o.a = sp(p.slice(2).join(' | '), '||'); }
      else if (c === 'O') { const p = sp(L, ' | '); o.q = p[0]; o.s = p.slice(1); o.a = A; }
      else if (c === 'V') { const p = r.split(' | '); o.t = p[0]; o.v = pairs(p.slice(1).join(' ')); MO.dict.push(...o.v.filter(x => !/[:→]/.test(x[0]))); }
      else if (c === 'S' || c === 'M') { const p = r.split(' | '); o.t = p[0]; o.l = p.slice(1); }
      else o.t = r;
      if (Q.includes(c)) { o.n = ++set.n; last = o; }
      set.b.push(o);
    });
  };

  /* ---------- أدوات ---------- */
  const H = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BL = '<span class="mb"></span>';
  const fmt = s => esc(s).replace(/&lt;br&gt;/g, '<br>').replace(/_{3}/g, BL).replace(/_([^_]+)_/g, '<u>$1</u>');
  const raw = s => String(s).replace(/<br>/g, '. ').replace(/_{3}/g, ' blank ').replace(/_/g, '').replace(/[[\]]/g, '');
  const loose = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
  const strict = s => String(s).replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/\s+([.?!,])/g, '$1').trim();
  MO.loose = loose; MO.strict = strict;
  const say = (t, lang, end) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(raw(t)); u.lang = lang === 'ar' ? 'ar-EG' : 'en-US'; u.rate = .85; const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang || 'en')); if (v) u.voice = v; if (end) u.onend = u.onerror = end; speechSynthesis.speak(u); } catch (e) { end && end(); } };

  MO.start = () => {
    const C = window.MOCFG, app = document.getElementById('app'), KEY = 'amina-moasser-' + C.key;
    let S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {} S.st = S.st || {};
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
    const got = s => Object.keys(S.st).filter(k => k.startsWith(s.id + ':')).length;
    const upd = () => { document.getElementById('stars').textContent = '⭐ ' + Object.keys(S.st).length + ' / ' + MO.sets.reduce((a, s) => a + s.n, 0); };
    const words = t => { const x = ' ' + loose(t) + ' ', out = [], seen = {}; MO.dict.forEach(([e, a]) => { const k = loose(e.split('/')[0]); if (k && !seen[k] && (x.includes(' ' + k + ' ') || x.includes(' ' + k + 's '))) { seen[k] = 1; out.push([e, a]); } }); return out.slice(0, 14); };

    /* المعادلات جوه الكلام العربي تتقرأ من الشمال لليمين (للماث) */
    const arm = t => C.math ? esc(t).replace(/[A-Za-z0-9(][A-Za-z0-9 ,.:=+×÷−()²|≈\/]*[A-Za-z0-9)²]|\d/g, m => `<bdi dir="ltr">${m}</bdi>`) : esc(t);
    /* ---- كارت السؤال ---- */
    function card(q, s) {
      const id = s.id + ':' + q.n, c = H('div', 'q' + (S.st[id] ? ' done' : '')), body = H('div', 'qb'), fb = H('div', 'fb'), bar = H('div', 'bar');
      fb.setAttribute('aria-live', 'polite'); let miss = 0, over = false;
      const head = H('div', 'qh', `<span class="n">${q.n}</span><span class="s">${S.st[id] ? '⭐' : '☆'}</span>`); const sb = H('button', 'ib', '🔊'); sb.type = 'button'; sb.title = 'Listen'; sb.setAttribute('aria-label', 'Listen');
      sb.onclick = () => say(q.k === 'G' ? q.txt.replace(/\[.+?\]/g, '___') : q.k === 'W' ? q.q + '. ' + q.w.join(', ') : q.q + '. ' + (q.o || q.s || []).join('. ')); head.appendChild(sb); c.appendChild(head);
      if (q.k !== 'G') c.appendChild(H('div', 'qt', q.k === 'W' ? `✍️ ${fmt(q.q)}<div class="gw">${q.w.map(w => `<span>${esc(w)}</span>`).join('')}</div>` : fmt(q.q)));
      if (q.arq) c.appendChild(H('div', 'arq', arm(q.arq).replace(/___/g, '……'))).dir = 'rtl';
      const extra = () => (q.ara ? `<div class="ara" dir="rtl">🇪🇬 ${arm(q.ara)}</div>` : '') + (q.note ? `<div class="note" dir="rtl">⚠️ ${arm(q.note)}</div>` : '');
      const win = h => { over = true; fb.className = 'fb ok'; fb.innerHTML = (h || '✔ Bravo, Amina!') + extra(); if (miss < 2 && !S.st[id]) { S.st[id] = 1; save(); head.querySelector('.s').textContent = '⭐'; upd(); } c.classList.add('done'); ans.hidden = true; };
      const lose = h => { miss++; fb.className = 'fb no'; fb.innerHTML = h || 'Not yet — try again 💪 · <span dir="rtl">جرّبي تاني</span>'; if (miss > 1) ans.hidden = false; };
      const reveal = h => { over = true; fb.className = 'fb inf'; fb.innerHTML = '<b>Answer:</b> ' + h + extra(); ans.hidden = true; };
      const ans = H('button', 'b gh', '👀 Answer · الإجابة'); ans.type = 'button'; ans.hidden = true;
      const btn = (t, f, k) => { const b = H('button', k || 'b', t); b.type = 'button'; b.onclick = f; return b; };
      const input = ph => { const i = H('input', 'in'); i.type = 'text'; i.autocomplete = 'off'; i.autocapitalize = 'off'; i.spellcheck = false; i.placeholder = ph; i.dir = 'ltr'; i.setAttribute('aria-label', ph); return i; };
      if (q.k === '?' || q.k === 'T') {
        const o = q.k === 'T' ? ['✔ True', '✘ False'] : q.o, a = q.k === 'T' ? (q.a ? 0 : 1) : q.a, box = H('div', 'op' + (o.some(x => x.length > 16) ? ' one' : ''));
        const bs = o.map((x, i) => btn((q.k === 'T' ? '' : `<i>${'abcd'[i]}</i> `) + esc(x), () => { if (over) return; if (i === a) { bs[i].classList.add('r'); win(q.fix ? '✔ Right! <b>Correct it:</b> ' + esc(q.fix) : ''); } else { bs[i].classList.add('w'); lose(); } }, 'o'));
        box.append(...bs); body.appendChild(box); ans.onclick = () => { bs[a].classList.add('r'); reveal(esc(o[a]) + (q.fix ? ' — ' + esc(q.fix) : '')); };
      } else if (q.k === 'G') {
        const bank = H('div', 'bank'), tx = H('div', 'gt'); let cur = 0; const val = q.a.map(() => null);
        let k = 0; tx.innerHTML = fmt(q.txt).replace(/\[(.+?)\]/g, () => `<button type="button" class="gap" data-i="${k++}">(${k})</button>`);
        const gaps = [...tx.querySelectorAll('.gap')];
        const draw = () => { gaps.forEach((g, i) => { g.textContent = val[i] == null ? `(${i + 1})` : q.w[val[i]]; g.classList.toggle('cur', i === cur && !over); }); ws.forEach((b, i) => b.classList.toggle('used', val.includes(i))); };
        const ws = q.w.map((w, i) => btn(esc(w), () => { if (over) return; const at = val.indexOf(i); if (at >= 0) { val[at] = null; cur = at; } else { val[cur] = i; const nx = val.findIndex(v => v == null); if (nx >= 0) cur = nx; } gaps.forEach(g => g.classList.remove('r', 'w')); draw(); }, 'chip'));
        gaps.forEach((g, i) => g.onclick = () => { if (!over) { cur = i; draw(); } }); bank.append(...ws); body.append(bank, tx); draw();
        bar.appendChild(btn('Check ✔', () => { if (over) return; if (val.includes(null)) { fb.className = 'fb inf'; fb.textContent = 'Fill all the gaps first 🙂'; return; } let ok = true; gaps.forEach((g, i) => { const y = q.w[val[i]] === q.a[i]; g.classList.toggle('r', y); g.classList.toggle('w', !y); ok = ok && y; }); ok ? (win(), draw()) : lose(); }));
        ans.onclick = () => { over = true; q.a.forEach((x, i) => { val[i] = q.w.indexOf(x); gaps[i].classList.remove('w'); gaps[i].classList.add('r'); }); draw(); reveal(q.a.map((x, i) => `(${i + 1}) ${esc(x)}`).join(' · ')); };
      } else if (q.k === 'B') {
        const ins = q.a.map((_, i) => input(q.a.length > 1 ? `${C.math ? 'Answer' : 'Word'} ${i + 1}` : 'Write the answer…')); body.append(...ins);
        const chk = () => { if (over) return; if (ins.some(i => !i.value.trim())) { fb.className = 'fb inf'; fb.textContent = 'Write your answer first 🙂'; return; } let ok = true; ins.forEach((e, i) => { const y = q.a[i].some(x => C.eq ? C.eq(x, e.value, q) : loose(x) === loose(e.value)); e.classList.toggle('r', y); e.classList.toggle('w', !y); ok = ok && y; }); ok ? win(alt ? '✔ Bravo, Amina! <small>Also accepted: ' + alt + '</small>' : '') : lose(); };
        const alt = q.a.some(x => x.length > 1) ? q.a.map(x => x.map(esc).join(' / ')).join(' — ') : '';
        ins.forEach(e => e.onkeydown = ev => { if (ev.key === 'Enter') chk(); }); bar.appendChild(btn('Check ✔', chk)); ans.onclick = () => reveal('<b>' + q.a.map(x => x.map(esc).join(' / ')).join(' — ') + '</b>');
      } else if (q.k === 'P') {
        const e = input('Write the sentence correctly…'); e.classList.add('wide'); body.appendChild(e);
        const chk = () => { if (over) return; const v = strict(e.value); if (!v) { fb.className = 'fb inf'; fb.textContent = 'Write the sentence first 🙂'; return; }
          if (q.a.some(x => strict(x) === v)) { e.classList.add('r'); e.classList.remove('w'); return win(); } e.classList.add('w');
          const m = strict(q.a[0]), h = []; if (loose(m) !== loose(v)) h.push('check the spelling · راجعي هجاء الكلمات'); else { const f = x => x.replace(/[^A-Za-z ]/g, ''); if (f(m) !== f(v)) h.push('check the capital letters · راجعي الحروف الكبيرة'); if (m.replace(/[A-Za-z ]/g, '') !== v.replace(/[A-Za-z ]/g, '')) h.push('check the marks ( . ? , ’ ) · راجعي علامات الترقيم'); }
          lose('Almost! ' + (h.join('<br>') || 'try again')); };
        e.onkeydown = ev => { if (ev.key === 'Enter') chk(); }; bar.appendChild(btn('Check ✔', chk)); ans.onclick = () => reveal('<b>' + q.a.map(esc).join('<br>or: ') + '</b>');
      } else if (q.k === 'O') {
        let pick = ''; const line = H('div', 'ordl'); const draw = () => { line.textContent = q.a.split('').map((_, i) => pick[i] || '…').join(' → '); os.forEach((b, i) => b.classList.toggle('used', pick.includes('abcd'[i]))); };
        const os = q.s.map((x, i) => btn(`<i>${'abcd'[i]}</i> ` + esc(x), () => { if (over) return; const l = 'abcd'[i]; pick = pick.includes(l) ? pick.replace(l, '') : pick + l; draw(); if (pick.length === q.a.length) pick === q.a ? win() : (lose(), pick = '', setTimeout(draw, 700)); }, 'o'));
        const box = H('div', 'op one'); box.append(...os); body.append(H('div', 'mini', 'Tap the sentences in order · <span dir="rtl">اضغطي الجمل بالترتيب</span>'), box, line); draw(); ans.onclick = () => { pick = q.a; draw(); reveal('<b>' + q.a.split('').join(' → ') + '</b>'); };
      } else {   /* A · W : كتابة ثم مقارنة */
        const ta = H('textarea', 'ta'); ta.placeholder = q.k === 'W' ? 'Write 4 sentences here or in your notebook ✏️' : 'Write your answer here or in your notebook ✏️'; ta.setAttribute('aria-label', 'Your answer'); if (q.k === 'W') ta.rows = 5; body.appendChild(ta);
        const show = btn('✍️ I wrote it — compare · <span dir="rtl">قارني</span>', () => {
          show.remove(); const m = H('div', 'model', q.k === 'W' ? q.a.map((p, i) => `<div class="mp"><b>Model ${i + 1}:</b> ${esc(p)}</div>`).join('') : `<div class="mp"><b>Model answer:</b> ${esc(q.a[0])}</div>` + (q.a.length > 1 ? `<div class="mp"><b>Also accepted · <span dir="rtl">صيغ أخرى مقبولة</span>:</b><ul>${q.a.slice(1).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''));
          m.insertAdjacentHTML('beforeend', extra() + `<div class="mini" dir="rtl">${q.k === 'W' ? 'أي أربع جمل صحيحة فيها الكلمات المساعدة تُقبل.' : 'إجابتك صحيحة لو فيها نفس الفكرة، حتى لو بكلماتك.'}</div>`);
          const y = btn('✔ Mine is right', () => { y.remove(); no.remove(); over = true; const e = extra; fb.className = 'fb ok'; fb.textContent = '✔ Bravo, Amina!'; if (!S.st[id]) { S.st[id] = 1; save(); head.querySelector('.s').textContent = '⭐'; upd(); } c.classList.add('done'); }), no = btn('↺ I’ll try again', () => { m.remove(); y.remove(); no.remove(); bar.prepend(show); ta.focus(); }, 'b gh');
          body.appendChild(m); bar.prepend(y, no);
        }); bar.appendChild(show);
      }
      const ws = words([q.q || '', q.txt || '', ...(q.o || []), ...(q.w || []), ...(q.s || [])].join(' '));
      if (!q.arq && ws.length) { const w = H('div', 'wl'); w.hidden = true; w.innerHTML = ws.map(([e, a]) => `<span><b>${esc(e)}</b> <bdi dir="rtl">${esc(a)}</bdi></span>`).join(''); bar.appendChild(btn('ع · الكلمات', () => { w.hidden = !w.hidden; }, 'b gh')); body.appendChild(w); }
      bar.appendChild(ans); c.append(body, bar, fb); return c;
    }

    /* ---- الطباعة ---- */
    const lab = { '?': 'Choose the correct answer:', T: 'Write (T) or (F):' };
    MO.print = s => {
      const P = window.PRINT, items = []; let sec = '', pre = '', lis = '';
      s.b.forEach(q => {
        if (q.k === '#') { sec = q.t; return; } if (q.k === 'R') { pre = `<div class="pwT" style="font-weight:400;border-inline-start:3px solid #bbb;padding-inline-start:8px;margin-bottom:6px">${fmt(q.t)}</div>`; return; }
        if (q.k === 'L') { lis = q.t; return; } if (q.k === 'I') { pre = `<div class="pwFig">${C.figs[q.t]}</div>`; return; } if (!q.n) return;
        let h = `<div class="pwT">${q.k === 'G' ? '( ' + q.w.map(esc).join(' – ') + ' )' : fmt(q.q).split(BL).join(P.blank())}</div>`, key = '';
        if (q.k === '?') { h += P.opts(q.o.map((o, i) => 'abcd'[i] + ') ' + esc(o)), q.o.every(o => o.length < 16)); key = 'abcd'[q.a] + ') ' + esc(q.o[q.a]); }
        if (q.k === 'T') { h += '<div class="pwRow">(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</div>'; key = q.a ? 'T' : 'F' + (q.fix ? ' — ' + esc(q.fix) : ''); }
        if (q.k === 'G') { let k = 0; h += `<div style="line-height:2">${fmt(q.txt).replace(/\[(.+?)\]/g, () => `(${++k}) ` + P.blank())}</div>`; key = q.a.map((x, i) => `(${i + 1}) ${esc(x)}`).join(' · '); }
        if (q.k === 'B') { if (!/___/.test(q.q)) h += P.lines(C.math && q.arq ? 2 : 1); else if (C.math && q.arq) h += P.lines(1); key = q.a.map(x => x.map(esc).join(' / ')).join(' — '); }
        if (q.k === 'P') { h += P.lines(1); key = q.a.map(esc).join(' / '); }
        if (q.k === 'A') { h += P.lines(Math.max(1, Math.min(4, Math.ceil(q.a[0].length / 60)))); key = esc(q.a[0]) + (q.a[1] ? ' <small>— or: ' + q.a.slice(1).map(esc).join(' · ') + '</small>' : ''); }
        if (q.k === 'W') { h += `<div class="pwRow">Guiding words: ( ${q.w.map(esc).join(' – ')} )</div>` + P.lines(6); key = esc(q.a[0]); }
        if (q.k === 'O') { h += q.s.map((x, i) => `<div>${'abcd'[i]}) ${esc(x)}</div>`).join('') + `<div class="pwRow">${q.s.map(() => '(&nbsp;&nbsp;&nbsp;&nbsp;)').join(' → ')}</div>`; key = q.a.split('').join(' → '); }
        if (lis) { key += `<br><small><b>Listening text (for Mum to read):</b> ${esc(lis)}</small>`; lis = ''; }
        items.push({ sec, html: pre + h, key }); sec = ''; pre = '';
      });
      P.open({ title: s.t, sub: C.printSub, lang: 'en', dir: 'ltr', items, note: '✍️ Any answer with the same idea is correct. Mum checks with the answer key on the last page.' });
    };

    /* ---- الشاشات ---- */
    const go = id => { location.hash = id ? 'set-' + id : ''; };
    function home() {
      app.innerHTML = ''; app.appendChild(H('div', 'intro', C.intro)).dir = 'rtl';
      C.groups.forEach(([g, t, ar]) => {
        const L = MO.sets.filter(s => s.g === g); if (!L.length) return; app.appendChild(H('h2', '', `${t}<small dir="rtl">${ar}</small>`));
        const grid = H('div', 'grid'); L.forEach(s => { const k = got(s), b = H('button', 'it' + (k === s.n ? ' full' : ''), `<b>${esc(s.t)}</b><span dir="rtl">${esc(s.ar)}</span><em>⭐ ${k} / ${s.n} · p. ${s.p}</em><i style="width:${100 * k / s.n}%"></i>`); b.type = 'button'; b.onclick = () => go(s.id); grid.appendChild(b); }); app.appendChild(grid);
      });
    }
    function show(s) {
      app.innerHTML = ''; const top = H('div', 'top'), bk = H('button', 'b gh', '← ' + 'All tests · <span dir="rtl">كل الاختبارات</span>'); bk.type = 'button'; bk.onclick = () => go('');
      const pr = H('button', 'b', '🖨️ PDF'); pr.type = 'button'; pr.onclick = () => MO.print(s); top.append(bk, pr); app.append(top, H('h2', '', `${esc(s.t)}<small dir="rtl">${esc(s.ar)} · ${s.n} سؤال · ص <bdi dir="ltr">${s.p}</bdi></small>`));
      s.b.forEach(q => {
        if (q.n) return app.appendChild(card(q, s));
        if (q.k === '#') return app.appendChild(H('h3', 'sec', esc(q.t)));
        if (q.k === 'I') return app.appendChild(H('div', 'fig', C.figs[q.t]));
        if (q.k === 'V') { const d = H('details', 'box', `<summary>🔤 ${esc(q.t)}</summary>`), g = H('div', 'vg' + (/Def/.test(q.t) ? ' one' : '')); d.open = /Must/.test(q.t); q.v.forEach(([e, a]) => { const b = H('button', '', `<b>${esc(e)}</b><span dir="rtl">${esc(a)}</span>`); b.type = 'button'; b.onclick = () => say(e.replace('→', ',')); g.appendChild(b); }); d.appendChild(g); return app.appendChild(d); }
        if (q.k === 'S') { const d = H('details', 'box', `<summary>💬 ${esc(q.t)} · جمل لازم تتحفظ</summary>`); q.l.forEach(x => { const b = H('button', 'sl', '🔊 ' + esc(x)); b.type = 'button'; b.onclick = () => say(x); d.appendChild(b); }); return app.appendChild(d); }
        if (q.k === 'M') { const d = H('details', 'box rule', `<summary>📐 ${esc(q.t)}</summary>` + q.l.map(x => `<p dir="${/^[\u0600-\u06FF]/.test(x) ? 'rtl' : 'ltr'}">${x}</p>`).join('')); d.open = true; return app.appendChild(d); }
        const lis = q.k === 'L', d = H('div', 'pas' + (lis ? ' lis' : '')), t = H('div', 'pt', fmt(q.t)); t.hidden = lis; const pl = H('button', 'b', lis ? '🎧 Listen · اسمعي' : '🔊 Read it to me'); pl.type = 'button'; let on = false; const lb = pl.innerHTML;
        pl.onclick = () => { if (on) { try { speechSynthesis.cancel(); } catch (e) {} on = false; pl.innerHTML = lb; return; } on = true; pl.textContent = '⏹ Stop'; say(q.t, 'en', () => { on = false; pl.innerHTML = lb; }); }; d.appendChild(pl);
        if (lis) { const sh = H('button', 'b gh', '👀 Text · النص (لماما)'); sh.type = 'button'; sh.onclick = () => { t.hidden = !t.hidden; }; d.appendChild(sh); } d.appendChild(t); app.appendChild(d);
      });
      const i = MO.sets.indexOf(s), nx = MO.sets[i + 1], e = H('div', 'top'); if (nx) { const b = H('button', 'b', esc(nx.t) + ' →'); b.type = 'button'; b.onclick = () => go(nx.id); e.appendChild(b); } const rs = H('button', 'b gh', '↺ أعيدي من الأول'); rs.type = 'button'; rs.onclick = () => { if (confirm('نمسح نجوم المجموعة دي ونبدأ من جديد؟')) { Object.keys(S.st).forEach(k => { if (k.startsWith(s.id + ':')) delete S.st[k]; }); save(); upd(); show(s); scrollTo(0, 0); } }; e.appendChild(rs); app.appendChild(e);
    }
    const route = () => { try { speechSynthesis.cancel(); } catch (e) {} const m = location.hash.match(/^#set-(.+)$/), s = m && MO.sets.find(x => x.id === m[1]); s ? show(s) : home(); scrollTo(0, 0); if (window.INK) setTimeout(INK.refresh, 0); };
    addEventListener('hashchange', route); upd(); route();
  };
})();
