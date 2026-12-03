/* =====================================================================
   👩‍🏫 الشرح مع المدرّسة — محرّك مشترك لكل المواد
   TEACH.render(lesson, opts) → عنصر HTML فيه الدرس كبطاقات متتابعة (زي حصة حقيقية):
     🎯 الهدف ← 🧩 الشرح ← 🖼️ تخيّلي ← 🎭 حكاية ← 🎮 نشاط ← ⚠️ انتبهي ← ✍️ جملة الامتحان ← ✅ اختبري نفسك ← 🧠 الخلاصة
   شكل بيانات الدرس:
   {
     goal: 'هتتعلمي…',                 // 🎯 هدف الدرس (جملة أو اتنين)
     why:  'ليه مهم…',                  //    ليه بنتعلمه (من حياتها)
     cards: [                           // البطاقات بالترتيب (أي عدد)
       { k: 'explain'|'picture'|'story'|'act'|'mistake'|'exam'|'summary'|'trick', t: 'العنوان', h: 'HTML', w: widget? }
     ],
     quiz: [ { q, o: [..], a: رقم الصح, why: 'ليه' } ]   // ✅ اختبري نفسك
   }
   أنشطة (w):
     { type:'sort',  bins:['…','…'], items:[['نص', رقم الصندوق], …] }   تصنيف: اضغطي الكارت وبعدين الصندوق
     { type:'order', items:['أول','تاني',…], prompt }                    ترتيب: اضغطي بالترتيب الصح
     { type:'match', pairs:[['…','…'], …] }                               توصيل
     { type:'flip',  cards:[['وش','ضهر'], …] }                            بطاقات تتقلب
     { type:'pick',  q, o:[…], a, why }                                   سؤال سريع جوه البطاقة
   جمل الامتحان العربية: <div class="examline ar"><span class="q">السؤال</span>الإجابة</div> (TEACH.A(سؤال، إجابة) بتعملها)
   الكلمات الإنجليزي جوه النص: <i class="en">word</i> → بتتقري بصوت إنجليزي لما تتلمس، وقراءة البطاقة بتقرا كل لغة بصوتها.
   opts: { onDone(stars), dir:'rtl', lang:'ar' }
   ===================================================================== */
(function () {
  const KINDS = {
    goal: ['🎯', 'هدف الدرس', '#ff7a59'], explain: ['🧩', 'الشرح', '#5b6cff'], picture: ['🖼️', 'تخيّلي', '#00a6a6'],
    story: ['🎭', 'حكاية', '#c77dff'], act: ['🎮', 'العبي وتعلّمي', '#2a9d8f'], mistake: ['⚠️', 'انتبهي!', '#e76f51'],
    exam: ['✍️', 'جملة الامتحان', '#1d4ed8'], trick: ['⚡', 'حيلة الحفظ', '#f4a261'], quiz: ['✅', 'اختبري نفسك', '#16a34a'],
    summary: ['🧠', 'الخلاصة', '#7b61c9']
  };
  const css = `
  .tch{--c:#5b6cff;direction:rtl;text-align:right;font-size:17.5px;line-height:1.95}
  .tch .tbar{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0 10px}
  .tch .tbar button{border:0;border-radius:99px;width:34px;height:34px;font-size:17px;background:#0000000f;cursor:pointer;opacity:.55;padding:0}
  .tch .tbar button.on{opacity:1;background:var(--c);box-shadow:0 0 0 3px #fff,0 0 0 5px var(--c)}
  .tch .tbar button.done{opacity:1}
  .tch .tcard{border-radius:20px;padding:14px 16px;background:color-mix(in srgb,var(--c) 7%,#fff);border:2.5px solid color-mix(in srgb,var(--c) 45%,#fff);animation:tin .35s}
  body.dark .tch .tcard,html.dark .tch .tcard{background:color-mix(in srgb,var(--c) 14%,#1d1b26);color:#eee}
  @keyframes tin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  .tch .thd{display:flex;align-items:center;gap:8px;margin-bottom:6px}
  .tch .thd .ti{font-size:28px}.tch .thd b{font-size:19px;color:var(--c);flex:1}
  .tch .thd small{display:block;font-size:13px;color:#888;font-weight:600}
  .tch .say{border:0;background:var(--c);color:#fff;border-radius:12px;padding:5px 10px;font-size:16px;cursor:pointer}
  .tch i.en{font-style:normal;direction:ltr;unicode-bidi:isolate;display:inline-block;background:#fff;border:1.5px solid color-mix(in srgb,var(--c) 40%,#fff);border-radius:8px;padding:0 6px;font-weight:700;color:#1f2a60;cursor:pointer;line-height:1.6}
  body.dark .tch i.en,html.dark .tch i.en{background:#2b2840;color:#cfd6ff}
  .tch .big{font-size:22px;font-weight:800;text-align:center;margin:8px 0}
  .tch .box{background:#fff;border-radius:14px;padding:8px 12px;margin:8px 0;box-shadow:0 1px 4px #0001}
  body.dark .tch .box,html.dark .tch .box{background:#26233a}
  .tch .row{display:flex;gap:8px;flex-wrap:wrap;align-items:stretch;justify-content:center;margin:8px 0}
  .tch .row>div{flex:1 1 120px;background:#fff;border-radius:14px;padding:8px;text-align:center;box-shadow:0 1px 4px #0001}
  body.dark .tch .row>div,html.dark .tch .row>div{background:#26233a}
  .tch .row .e{font-size:34px;display:block}
  .tch .flow{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px;margin:8px 0;font-weight:700}
  .tch .flow span{background:#fff;border-radius:12px;padding:6px 10px;box-shadow:0 1px 4px #0001}
  body.dark .tch .flow span,html.dark .tch .flow span{background:#26233a}
  .tch .flow em{font-style:normal;font-size:20px;color:var(--c)}
  .tch .examline{direction:ltr;text-align:left;background:#fffbe6;border:2px dashed #e9c46a;border-radius:14px;padding:8px 12px;font-weight:700;margin:6px 0;color:#1f2a60}
  body.dark .tch .examline,html.dark .tch .examline{background:#2f2a1a;color:#ffe9a8}
  .tch .quran{font-family:'Amiri Quran','Amiri','Scheherazade New',serif;color:#0f6b4f;font-weight:700}
  .tch .examline.ar{direction:rtl;text-align:right;font-weight:600;line-height:1.9}
  .tch .examline.ar b{color:#b45309}
  .tch .examline .q{display:block;font-size:14px;color:#777;font-weight:700}
  .tch .nav{display:flex;gap:8px;margin-top:12px}
  .tch .nav button{flex:1;border:0;border-radius:14px;padding:11px;font-size:17px;font-weight:800;cursor:pointer}
  .tch .nav .nx{background:var(--c);color:#fff}.tch .nav .pv{background:#0000000f}
  .tch .w{margin-top:10px}
  .tch .chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}
  .tch .chip{border:2px solid #0002;background:#fff;border-radius:12px;padding:6px 10px;font-size:16px;font-weight:700;cursor:pointer}
  body.dark .tch .chip,html.dark .tch .chip{background:#26233a;color:#eee}
  .tch .chip.sel{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 30%,transparent)}
  .tch .chip.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}.tch .chip.no{background:#fee2e2;border-color:#dc2626;animation:shk .3s}
  @keyframes shk{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
  .tch .bins{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
  .tch .bin{border:2.5px dashed color-mix(in srgb,var(--c) 50%,#fff);border-radius:16px;min-height:90px;padding:6px;text-align:center;cursor:pointer;background:#ffffffaa}
  body.dark .tch .bin,html.dark .tch .bin{background:#ffffff10}
  .tch .bin>b{display:block;margin-bottom:4px}
  .tch .bin .chip{cursor:default;font-size:13.5px;padding:3px 8px;margin:2px;display:inline-block;white-space:normal;max-width:100%;word-break:break-word;unicode-bidi:plaintext}
  .tch .chip{unicode-bidi:plaintext}
  .tch .seq{min-height:46px;border:2.5px dashed #0002;border-radius:14px;padding:6px;margin:6px 0;display:flex;flex-direction:column;gap:4px}
  .tch .seq div{background:#dcfce7;border-radius:10px;padding:4px 10px;font-weight:700}
  .tch .flips{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
  .tch .flipc{perspective:600px;height:110px;cursor:pointer}
  .tch .flipc>div{position:relative;width:100%;height:100%;transition:transform .5s;transform-style:preserve-3d}
  .tch .flipc.on>div{transform:rotateY(180deg)}
  .tch .flipc .fa,.tch .flipc .fb{position:absolute;inset:0;backface-visibility:hidden;border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;font-weight:800;box-shadow:0 2px 6px #0002}
  .tch .flipc .fa{background:var(--c);color:#fff;font-size:18px}
  .tch .flipc .fb{background:#fff;transform:rotateY(180deg);font-size:15px;line-height:1.6}
  body.dark .tch .flipc .fb,html.dark .tch .flipc .fb{background:#26233a}
  .tch .fbk{margin-top:8px;border-radius:12px;padding:8px 12px;font-weight:700}
  .tch .fbk.ok{background:#dcfce7;color:#14532d}.tch .fbk.no{background:#fff1e6;color:#7c2d12}
  .tch .stars{font-size:30px;text-align:center;margin:6px 0}
  .tch ul,.tch ol{padding-inline-start:22px;margin:4px 0}
  @media print{.tch .nav,.tch .tbar,.tch .say{display:none}}`;
  let injected = false;
  const inject = () => { if (injected) return; injected = true; const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };
  const el = (t, c, h) => { const d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ding = ok => { try { const A = window.__tchA || (window.__tchA = new (window.AudioContext || window.webkitAudioContext)()); const o = A.createOscillator(), g = A.createGain(); o.connect(g); g.connect(A.destination); o.frequency.value = ok ? 880 : 220; g.gain.setValueAtTime(.12, A.currentTime); g.gain.exponentialRampToValueAtTime(.001, A.currentTime + .25); o.start(); o.stop(A.currentTime + .26); } catch (e) { } };

  /* 🔊 قراءة بصوتين: العربي بصوت عربي والإنجليزي (<i class="en">) بصوت إنجليزي — والآيات (.quran) لا يقرؤها الصوت الآلي */
  const voice = lang => { try { const vs = speechSynthesis.getVoices(); return vs.find(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang)) || null; } catch (e) { return null; } };
  function speakNode(node) {
    try { speechSynthesis.cancel(); } catch (e) { return; }
    const parts = [];
    const walk = n => { n.childNodes.forEach(c => {
      if (c.nodeType === 3) { const t = c.textContent.replace(/\s+/g, ' ').trim(); if (t) parts.push(['ar', t]); }
      else if (c.nodeType === 1 && !c.matches('button,.nav,.tbar,.chips,.bins,.flips,.seq,.opts,.quran')) { if (c.matches('i.en,.examline:not(.ar),[dir=ltr]')) parts.push(['en', c.textContent.trim()]); else walk(c); }
    }); };
    walk(node);
    const merged = []; parts.forEach(p => { const l = merged[merged.length - 1]; if (l && l[0] === p[0]) l[1] += ' ' + p[1]; else merged.push(p.slice()); });
    merged.forEach(([lang, t]) => { const u = new SpeechSynthesisUtterance(t.replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, '')); u.lang = lang === 'en' ? 'en-US' : 'ar-SA'; const v = voice(lang); if (v) u.voice = v; u.rate = lang === 'en' ? .85 : .95; speechSynthesis.speak(u); });
  }
  const sayEn = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; const v = voice('en'); if (v) u.voice = v; u.rate = .8; speechSynthesis.speak(u); } catch (e) { } };

  /* ---------- الأنشطة ---------- */
  function widget(w, done) {
    const box = el('div', 'w');
    if (w.type === 'sort') {
      box.appendChild(el('div', 'mini', w.prompt || '👆 اضغطي على البطاقة، ثم على الصندوق الصحيح.'));
      const chips = el('div', 'chips'), bins = el('div', 'bins'); let sel = null, left = w.items.length;
      shuf(w.items).forEach(([t, b]) => { const c = el('button', 'chip', t); c.onclick = () => { [...chips.children].forEach(x => x.classList.remove('sel')); sel = { c, b, t }; c.classList.add('sel'); }; chips.appendChild(c); });
      w.bins.forEach((name, i) => { const d = el('div', 'bin', `<b>${name}</b>`); d.onclick = () => {
        if (!sel) return; if (sel.b === i || (Array.isArray(sel.b) && sel.b.includes(i))) { ding(1); const k = el('span', 'chip ok', sel.t); d.appendChild(k); sel.c.remove(); sel = null; if (--left === 0) done(true); }
        else { ding(0); sel.c.classList.add('no'); const c = sel.c; setTimeout(() => c.classList.remove('no'), 400); }
      }; bins.appendChild(d); });
      box.append(chips, bins);
    }
    if (w.type === 'order') {
      box.appendChild(el('div', 'mini', w.prompt || '👆 اضغطي على الخطوات بالترتيب الصحيح.'));
      const seq = el('div', 'seq'), chips = el('div', 'chips'); let k = 0;
      shuf(w.items.map((t, i) => [t, i])).forEach(([t, i]) => { const c = el('button', 'chip', t); c.onclick = () => {
        if (i === k) { ding(1); seq.appendChild(el('div', '', (k + 1) + '. ' + t)); c.remove(); if (++k === w.items.length) done(true); }
        else { ding(0); c.classList.add('no'); setTimeout(() => c.classList.remove('no'), 400); }
      }; chips.appendChild(c); });
      box.append(seq, chips);
    }
    if (w.type === 'match') {
      box.appendChild(el('div', 'mini', w.prompt || '👆 اضغطي على كلمة من الأعلى، ثم على ما يناسبها في الأسفل.'));
      const A = el('div', 'chips'), B = el('div', 'chips'); let sel = null, left = w.pairs.length;
      shuf(w.pairs.map((p, i) => [p[0], i])).forEach(([t, i]) => { const c = el('button', 'chip', t); c.onclick = () => { [...A.children].forEach(x => x.classList.remove('sel')); sel = { c, i }; c.classList.add('sel'); }; A.appendChild(c); });
      shuf(w.pairs.map((p, i) => [p[1], i])).forEach(([t, i]) => { const c = el('button', 'chip', t); c.onclick = () => {
        if (!sel || c.classList.contains('ok')) return;
        if (sel.i === i) { ding(1); sel.c.classList.add('ok'); sel.c.disabled = true; c.classList.add('ok'); c.disabled = true; sel = null; if (--left === 0) done(true); }
        else { ding(0); c.classList.add('no'); setTimeout(() => c.classList.remove('no'), 400); }
      }; B.appendChild(c); });
      box.append(A, el('div', 'big', '⬇️'), B);
    }
    if (w.type === 'flip') {
      box.appendChild(el('div', 'mini', w.prompt || '👆 فكّري في الإجابة أولًا، ثم اقلبي البطاقة.'));
      const g = el('div', 'flips'); let seen = 0;
      w.cards.forEach(([a, b]) => { const c = el('div', 'flipc', `<div><div class="fa">${a}</div><div class="fb">${b}</div></div>`); c.onclick = () => { if (!c.classList.contains('on') && !c.dataset.s) { c.dataset.s = 1; if (++seen === w.cards.length) done(true); } c.classList.toggle('on'); const en = c.querySelector('.fa i.en'); if (en && c.classList.contains('on')) sayEn(en.textContent); }; g.appendChild(c); });
      box.appendChild(g);
    }
    if (w.type === 'pick') box.appendChild(pickQ(w, done));
    return box;
  }
  function pickQ(q, done) {
    const d = el('div', 'box'); d.appendChild(el('div', '', `<b>${q.q}</b>`));
    const ch = el('div', 'chips opts'), fb = el('div'); let tried = false;
    q.o.map((t, i) => [t, i]).forEach(([t, i]) => { const c = el('button', 'chip', t); c.onclick = () => {
      if (ch.dataset.done) return;
      if (i === q.a) { ding(1); c.classList.add('ok'); ch.dataset.done = 1; fb.className = 'fbk ok'; fb.innerHTML = '🎉 ' + (q.why || 'إجابة صحيحة!'); done(!tried); }
      else { ding(0); tried = true; c.classList.add('no'); fb.className = 'fbk no'; fb.innerHTML = '🤔 فكّري مرة أخرى' + (q.hint ? ': ' + q.hint : '…'); }
    }; ch.appendChild(c); });
    d.append(ch, fb); return d;
  }

  /* ---------- الدرس ---------- */
  function render(L, opts) {
    inject(); opts = opts || {};
    const cards = [{ k: 'goal', t: 'ماذا سنتعلم اليوم؟', h: `<p>${L.goal}</p>${L.why ? `<div class="box">💡 <b>لماذا نتعلمه؟</b> ${L.why}</div>` : ''}` }].concat(L.cards || []);
    if (L.quiz && L.quiz.length) {   /* الاختبار قبل الخلاصة: نختبر ثم نلخّص */
      const qc = { k: 'quiz', t: 'اختبري نفسك', quiz: L.quiz }, si = cards.findIndex(c => c.k === 'summary');
      if (si > 0) cards.splice(si, 0, qc); else cards.push(qc);
    }
    const root = el('div', 'tch'), bar = el('div', 'tbar'), stage = el('div');
    root.append(bar, stage);
    let i = 0, score = 0, answered = 0; const visited = new Set();
    cards.forEach((c, n) => { const b = el('button', '', (KINDS[c.k] || KINDS.explain)[0]); b.title = c.t || ''; b.onclick = () => show(n); bar.appendChild(b); });
    function show(n) {
      try { speechSynthesis.cancel(); } catch (e) { }
      i = n; visited.add(n);
      [...bar.children].forEach((b, k) => { b.classList.toggle('on', k === n); b.classList.toggle('done', visited.has(k)); });
      const c = cards[n], K = KINDS[c.k] || KINDS.explain;
      root.style.setProperty('--c', K[2]);
      stage.innerHTML = '';
      const card = el('div', 'tcard');
      const hd = el('div', 'thd', `<span class="ti">${K[0]}</span><b>${c.t || K[1]}<small>${K[1]} · ${n + 1} من ${cards.length}</small></b>`);
      const say = el('button', 'say', '🔊'); say.title = 'استمعي'; say.onclick = () => speakNode(body); hd.appendChild(say);
      const body = el('div', '', c.h || '');
      card.append(hd, body);
      if (c.w) card.appendChild(widget(c.w, () => { card.appendChild(el('div', 'fbk ok', c.w.done || '🌟 أحسنتِ! أنهيتِ النشاط.')); }));
      if (c.quiz) {
        score = 0; answered = 0;
        const res = el('div');
        c.quiz.forEach(q => body.appendChild(pickQ(q, firstTry => { answered++; if (firstTry) score++; if (answered === c.quiz.length) {
          const st = score === c.quiz.length ? 3 : score >= c.quiz.length - 1 ? 2 : 1;
          res.innerHTML = `<div class="stars">${'⭐'.repeat(st)}${'☆'.repeat(3 - st)}</div><div class="fbk ok">${st === 3 ? 'ممتازة يا أمينة! فهمتِ الدرس كله 🎉' : st === 2 ? 'أحسنتِ جدًا! راجعي السؤال الذي أخطأتِ فيه 💪' : 'لا بأس 🌸 ارجعي إلى الشرح والحكاية مرة أخرى، ثم جرّبي من جديد.'}</div>`;
          if (opts.onDone) opts.onDone(st);
        } })));
        body.appendChild(res);
      }
      body.querySelectorAll('i.en').forEach(x => x.onclick = e => { e.stopPropagation(); sayEn(x.textContent); });
      const nav = el('div', 'nav');
      if (n > 0) { const p = el('button', 'pv', '→ السابق'); p.onclick = () => show(n - 1); nav.appendChild(p); }
      if (n < cards.length - 1) { const x = el('button', 'nx', (KINDS[cards[n + 1].k] || KINDS.explain)[0] + ' التالي ←'); x.onclick = () => { show(n + 1); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; nav.appendChild(x); }
      card.appendChild(nav);
      stage.appendChild(card);
    }
    show(0);
    return root;
  }
  const A = (q, a) => `<div class="examline ar">${q ? `<span class="q">${q}</span>` : ''}${a}</div>`;
  window.TEACH = { render, speakNode, sayEn, A };
})();
