/* 📘 ركن كتاب Pony — جزء مستقل داخل صفحة شرح الساينس.
   الشرح مكتوب بكلمات الكتاب ومصطلحاته وترتيب دروسه، سطر إنجليزي وتحته ترجمته. البيانات في book_1.js … book_8.js:
   PONY.add({n, title, ar, lessons:[{id, t, ar, p, les, words:[[en,ar]], b:[بلوكات], q:[أسئلة]}]})
   البلوكات: ['h',en,ar] عنوان · ['p',en,ar] جملة · ['key',en,ar] لازم تتحفظ · ['cau',en,ar] تحذير · ['def',term,ar,en,ar] تعريف
     ['steps',[[en,ar]…]] خطوات · ['flow',[[en,ar]…]] سبب ← نتيجة · ['tbl',[رؤوس],[صفوف]] كل خانة [en,ar] أو نص
     ['pic',درس,رقم المشهد,en,ar] رسمة من الدرس المتحرك · ['gr',سؤال,ترجمته,[[إجابة,ترجمتها]…]] علّلي بأكثر من صيغة مقبولة · ['note',ar] ملاحظة لأمينة
   الأسئلة: ['mc',q,ar,[الصح,غلط…],why] (أول اختيار هو الصح ويُخلط) · ['tf',جملة,ar,1|0,تصحيح] · ['gap','.. ___ ..',ar,'الإجابة',[باقي الكلمات]]
   **كلمة** = كلمة مهمة بلون مميز. */
(function () {
  const P = window.PONY = { ch: [], add(c) { this.ch.push(c); this.ch.sort((a, b) => a.n - b.n); } };
  const KEY = 'sci-pony-v1';
  let S = { at: '1-1', hide: false, slow: false, stars: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const raw = s => String(s).replace(/\*\*/g, '').replace(/___/g, ' … ');
  const css = document.createElement('style');
  css.textContent = `
body.bookmode>main,body.bookmode>footer,body.bookmode #openW,body.bookmode .starbox{display:none}
body:not(.bookmode)>#bookView{display:none}
.bookBtn{border:0;background:#ffd166;color:#1d2a3a;border-radius:99px;padding:4px 14px;font:800 15px "Baloo Bhaijaan 2","Baloo 2",sans-serif;cursor:pointer;min-height:40px}
#bookGo{width:100%;text-align:right;border:0;border-radius:16px;padding:12px 16px;font:700 18px 'Baloo Bhaijaan 2',sans-serif;background:#0f7f78;color:#fff;cursor:pointer;margin-top:14px}
#bookGo small,#sumGo small{opacity:.9;font-size:13px}
#storyGo{width:100%;text-align:right;border:0;border-radius:16px;padding:12px 16px;font:700 18px 'Baloo Bhaijaan 2',sans-serif;background:#7b5cd6;color:#fff;cursor:pointer;margin-top:10px}#storyGo small{display:block;font-size:13px}
#sumGo{width:100%;text-align:right;border:0;border-radius:16px;padding:12px 16px;font:700 18px 'Baloo Bhaijaan 2',sans-serif;background:#f2a900;color:#1d2a3a;cursor:pointer;margin-top:10px}#sumGo small{display:block}
.les.sumchip{background:#fff1c9!important;border-color:#f2a900!important;color:#1d2a3a!important}
#bookView .bl button[data-l$='-S'],#bookView .bl button[data-l$='-W'],#bookView .bl button[data-l$='-T']{background:#fff1c9;border-color:#f2a900;color:#1d2a3a}#bookView .bl button.cur[data-l$='-S'],#bookView .bl button.cur[data-l$='-W'],#bookView .bl button.cur[data-l$='-T']{background:#f2a900}
#bookView{--bk:light-dark(#0f7f78,#4fc4bb);--hl:light-dark(#fff3cf,#3b3218);max-width:860px;margin:0 auto;padding:12px max(3vw,12px) 60px}
#bookView .ar{display:block;font-family:"Baloo Bhaijaan 2","Baloo 2",sans-serif}
#bookView .bnav{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:thin}
#bookView .bnav button{flex:none;border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:6px 16px;font:800 15px var(--f);cursor:pointer;min-height:44px}
#bookView .bnav button.cur{background:#0f7f78;border-color:#0f7f78;color:#fff}
#bookView .bl button{border-radius:14px;text-align:start;line-height:1.25}
#bookView .bl small{display:block;font:600 13px "Baloo Bhaijaan 2",sans-serif;opacity:.85}
.btools{position:sticky;top:0;z-index:6;display:flex;gap:8px;flex-wrap:wrap;padding:8px 0;background:var(--bg)}
.btools button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:4px 14px;font:700 15px "Baloo Bhaijaan 2","Baloo 2",sans-serif;cursor:pointer;min-height:44px}
.btools button.on{background:#f2a900;border-color:#f2a900;color:#1d2a3a}
.btitle{margin:10px 0 4px;font-size:clamp(23px,5vw,31px);line-height:1.2;font-weight:800;color:var(--bk)}
.btitle .ar{font-size:.72em;color:var(--muted);font-weight:700}
.bpg{color:var(--muted);font-size:14px;margin:0 0 12px}
.bh{margin:26px 0 8px;font-size:21px;font-weight:800;line-height:1.3;color:var(--bk)}
.bh .ar{font-size:17px;color:var(--muted);font-weight:700}
.ln{display:block;width:100%;text-align:left;background:none;border:0;color:var(--ink);font:600 18px/1.5 var(--f);padding:8px 10px;margin:4px 0;border-radius:12px;cursor:pointer}
.ln .ar{direction:rtl;text-align:right;font:500 17px/1.75 "Baloo Bhaijaan 2","Baloo 2",sans-serif;color:var(--muted);margin-top:2px}
.ln b{color:var(--bk);font-weight:800}
.ln.now{background:var(--hl)}
.ln:focus-visible,#bookView button:focus-visible{outline:3px solid #f2a900;outline-offset:1px}
.bkey{background:var(--hl);border-radius:16px;padding:4px 6px;margin:10px 0}
.bkey::before{content:"⭐ Must know · لازم تتحفظ";display:block;font:700 14px "Baloo Bhaijaan 2","Baloo 2",sans-serif;padding:6px 10px 0;color:light-dark(#7a5a00,#ffd166)}
.bcau{background:color-mix(in srgb,var(--bad) 11%,var(--card));border-radius:16px;padding:4px 6px;margin:10px 0}
.bcau::before{content:"⚠️ Caution · احذري";display:block;font:700 14px "Baloo Bhaijaan 2","Baloo 2",sans-serif;padding:6px 10px 0;color:var(--bad)}
.bdef{border:2px solid var(--bk);border-radius:16px;padding:8px 6px;margin:12px 0}
.bdef .tm{font-size:21px;font-weight:800;color:var(--bk)}
.bsteps{counter-reset:s;margin:8px 0}
.bsteps .ln{counter-increment:s;position:relative;padding-left:48px;background:var(--card);border:2px solid var(--line)}
.bsteps .ln::before{content:counter(s);position:absolute;left:10px;top:9px;width:28px;height:28px;border-radius:50%;background:#0f7f78;color:#fff;font:800 16px/28px var(--f);text-align:center}
.bflow{margin:10px 0 20px}
.bflow .ln{background:var(--card);border:2px solid var(--line);margin:0}
.bflow .dn{text-align:center;color:var(--bk);font-size:20px;line-height:1.3}
.btw{overflow-x:auto;margin:12px 0}
.bt{border-collapse:collapse;width:100%;background:var(--card);font-weight:600;font-size:16px}
.bt th,.bt td{border:2px solid var(--line);padding:6px 8px;text-align:center;vertical-align:middle}
.bt th{background:#0f7f78;color:#fff}
.bt .ln{padding:2px;margin:0;text-align:center;font-size:16px;line-height:1.35}.bt .ln .ar{text-align:center;font-size:15px;line-height:1.5}
.bt th .ln,.bt th .ln .ar,.bt th .ln b{color:#fff}
.bpic{margin:14px 0}.bpic svg{width:100%;height:auto;display:block;border-radius:18px}
.bpic [data-r]{opacity:1}.bpic text{font-family:var(--f)}
.bgr{border:2px dashed var(--bk);border-radius:16px;padding:6px;margin:12px 0}
.bgr .show{border:0;background:#0f7f78;color:#fff;border-radius:99px;padding:6px 16px;font:700 15px "Baloo Bhaijaan 2",sans-serif;min-height:44px;cursor:pointer;margin:2px 10px 8px}
.bgr .ans .ln{background:color-mix(in srgb,var(--ok) 11%,transparent)}
.bbc,.brs{border-radius:16px;padding:4px 6px;margin:10px 0;background:color-mix(in srgb,#1d6fa5 10%,var(--card));border-inline-start:5px solid #1d6fa5}
.brs{background:color-mix(in srgb,#f28c28 12%,var(--card));border-inline-start-color:#f28c28}
.bbc::before{content:"🔍 Because · السبب";display:block;font:700 14px "Baloo Bhaijaan 2","Baloo 2",sans-serif;padding:6px 10px 0;color:light-dark(#1d6fa5,#7cc0ee)}
.brs::before{content:"➡️ If… → Result · النتيجة";display:block;font:700 14px "Baloo Bhaijaan 2","Baloo 2",sans-serif;padding:6px 10px 0;color:light-dark(#a95600,#ffb46b)}
.balt{margin:0 10px 6px;padding-top:4px;border-top:1px dashed var(--line)}.balt>span{display:block;font:700 13px "Baloo Bhaijaan 2",sans-serif;color:var(--muted);text-align:right}
.bnote{direction:rtl;text-align:right;font:600 17px/1.8 "Baloo Bhaijaan 2",sans-serif;background:color-mix(in srgb,#7b5cd6 13%,var(--card));border-radius:16px;padding:10px 14px;margin:12px 0}
.bwords{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,190px),1fr));gap:8px;margin:8px 0}
.bwords .ln{background:var(--card);border:2px solid var(--line);margin:0;text-align:center;font-weight:800}
.bwords .ln .ar{text-align:center}
body.hidear #bookView .ln .ar{filter:blur(7px);transition:filter .2s}body.hidear #bookView .ln .ar.pk{filter:none}
.bq{border:2px solid var(--line);background:var(--card);border-radius:16px;padding:6px 8px 12px;margin:12px 0}
.bq.ok{border-color:var(--ok)}
.bq .bo{display:flex;flex-wrap:wrap;gap:8px;padding:4px 8px}
.bq .bo button{flex:1 1 auto;border:2px solid var(--line);background:transparent;color:var(--ink);border-radius:12px;padding:8px 14px;font:700 16px/1.35 var(--f);cursor:pointer;min-height:46px;text-align:center}
.bq .bo.col button{flex-basis:100%;text-align:left}
.bq .bo .right{background:color-mix(in srgb,var(--ok) 20%,transparent);border-color:var(--ok)}
.bq .bo .wrong{background:color-mix(in srgb,var(--bad) 14%,transparent);border-color:var(--bad)}
.bq .fbk{padding:6px 12px 0;font-weight:700}
.ssc{display:flex;align-items:center;gap:10px;margin:30px 0 4px}.ssc>i{flex:none;width:38px;height:38px;border-radius:50%;background:#f2a900;color:#1d2a3a;font:800 20px/38px var(--f);text-align:center}
.ssc h3{margin:0;font-size:21px;font-weight:800;line-height:1.3;color:var(--bk)}.ssc h3 .ar{font-size:17px;color:var(--muted);font-weight:700}
.ss{display:flex;gap:8px;align-items:flex-start;margin:8px 0}.ss .who{flex:none;width:66px;text-align:center;font:700 11px/1.2 var(--f);color:var(--muted);overflow-wrap:anywhere}.ss .who i{display:block;font-style:normal;font-size:32px;line-height:1.15}
.ss .ln{flex:1;width:auto;margin:0;background:var(--card);border:2px solid var(--line);border-radius:4px 18px 18px 18px}.ss.me .ln{border-color:#f2a900}
.ss .ln.now{background:var(--hl)}
.sch{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0}.sch .ln{width:auto;margin:0;background:var(--hl);text-align:center;font-weight:800}.sch .ln .ar{text-align:center}.sch>span{font-size:20px;font-weight:800;color:var(--bk)}
.stb{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;direction:rtl}.stb button{border:0;border-radius:99px;background:#7b5cd6;color:#fff;font:700 16px "Baloo Bhaijaan 2",sans-serif;min-height:46px;padding:0 18px;cursor:pointer}.stb button.on{background:#f2a900;color:#1d2a3a}
.stb p{flex-basis:100%;margin:0;text-align:right;font:600 16px/1.7 "Baloo Bhaijaan 2",sans-serif;color:var(--muted)}
.cloze .ss .ln:not(.op) .e b{color:transparent;background:color-mix(in srgb,#7b5cd6 24%,var(--card));border-radius:6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.bend{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
@media(prefers-reduced-motion:reduce){body.hidear #bookView .ln .ar{transition:none}}`;
  document.head.appendChild(css);

  /* ---------- الصوت ---------- */
  const syn = window.speechSynthesis; let run = 0;
  const voice = l => { try { const v = syn.getVoices().filter(x => x.lang && x.lang.toLowerCase().startsWith(l)); return v.find(x => /female|samantha|google|natural/i.test(x.name)) || v[0]; } catch (e) {} };
  const speak = (t, l, done) => {
    if (!syn) { done && done(); return; }
    let fin = false; const f = () => { if (!fin) { fin = true; clearTimeout(w); done && done(); } };
    const w = setTimeout(f, 3000 + t.length * 170);
    try { const u = new SpeechSynthesisUtterance(raw(t)); const v = voice(l); if (v) u.voice = v; u.lang = l === 'ar' ? 'ar-EG' : 'en-US'; u.rate = S.slow ? .65 : .9; u.onend = f; u.onerror = f; P._u = u; syn.speak(u); } catch (e) { f(); }
  };
  const hush = () => { run++; try { syn && syn.cancel(); } catch (e) {} document.querySelectorAll('.ln.now').forEach(x => x.classList.remove('now')); const r = document.getElementById('bRead'); if (r) { r.classList.remove('on'); r.textContent = '🔊 اقرأ الدرس كله'; } };

  const ln = (en, ar, cls) => `<button type="button" class="ln ${cls || ''}" lang="en"><span class="e">${md(en)}</span>${ar ? `<span class="ar" lang="ar">${md(ar)}</span>` : ''}</button>`;
  const WHO = { Grasshopper: '🦗', 'Pill bug': '🪲', Frog: '🐸', 'Fennec fox': '🦊', Jerboa: '🐭', Acacia: '🌳', Larva: '🐛', Butterfly: '🦋', Spider: '🕷️', Fofa: '🌱', Roots: '🥕', Stem: '🎋', Leaves: '🍃', Father: '👨', Wind: '💨', Sailor: '⛵', Band: '➰', Grandfather: '👴', Sand: '🏜️', Mud: '🟤', Farmer: '👨‍🌾', Leader: '👷' };
  const cell = c => Array.isArray(c) ? ln(c[0], c[1]) : md(c);
  const scenes = () => (window.CHAPTERS || []).flatMap(c => c.lessons);
  const pic = (id, i, en, ar) => { const l = scenes().find(x => x.id === id), s = l && l.scenes[i]; if (!s) return ''; let g = ''; try { g = s.svg(); } catch (e) { return ''; }
    return `<figure class="bpic"><svg viewBox="0 0 800 450" role="img" aria-label="${esc(raw(en || s.t))}">${g}</svg>${en ? ln(en, ar) : ''}</figure>`; };
  const B = {
    h: (e, a) => `<h3 class="bh">${md(e)}<span class="ar" dir="rtl" lang="ar">${md(a)}</span></h3>`,
    p: (e, a) => ln(e, a), key: (e, a) => `<div class="bkey">${ln(e, a)}</div>`, cau: (e, a) => `<div class="bcau">${ln(e, a)}</div>`,
    def: (t, ta, e, a) => `<div class="bdef">${ln(t, ta, 'tm')}${ln(e, a)}</div>`,
    steps: x => `<div class="bsteps">${x.map(y => ln(y[0], y[1])).join('')}</div>`,
    flow: x => `<div class="bflow">${x.map(y => ln(y[0], y[1])).join('<div class="dn" aria-hidden="true">⬇</div>')}</div>`,
    tbl: (h, r) => `<div class="btw"><table class="bt"><tr>${h.map(c => `<th>${cell(c)}</th>`).join('')}</tr>${r.map(x => `<tr>${x.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</table></div>`,
    bc: (e, a, alt) => `<div class="bbc">${ln(e, a)}${alt ? `<div class="balt"><span dir="rtl" lang="ar">إجابة مقبولة أيضًا:</span>${alt.map(x => ln(x[0], x[1])).join('')}</div>` : ''}</div>`,
    rs: (e, a, alt) => `<div class="brs">${ln(e, a)}${alt ? `<div class="balt"><span dir="rtl" lang="ar">إجابة مقبولة أيضًا:</span>${alt.map(x => ln(x[0], x[1])).join('')}</div>` : ''}</div>`,
    qw: w => `<div class="bwords">${w.map(x => ln(x[0], x[1])).join('')}</div>`,
    ssc: (n, e, a, id, i) => `<div class="ssc"><i>${n}</i><h3>${md(e)}<span class="ar" dir="rtl" lang="ar">${md(a)}</span></h3></div>${pic(id, i)}`,
    ss: (ic, who, e, a) => who ? `<div class="ss${ic ? ' me' : ''}"><span class="who"><i aria-hidden="true">${ic || WHO[who] || '💬'}</i>${esc(who)}</span>${ln(e, a)}</div>` : `<div class="ss">${ln(e, a)}</div>`,
    sch: x => `<div class="sch">${x.map(y => ln(y[0], y[1])).join('<span aria-hidden="true">→</span>')}</div>`,
    stb: () => `<div class="stb"><p>١) اسمعي القصة واقرئيها مرتين. ٢) اضغطي «أخفي الكلمات» وقولي الكلمة من ذاكرتك، ثم المسي الجملة لتتأكدي. ٣) أجيبي عن الأسئلة في الآخر بنفس الجمل.</p><button type="button" data-cloze>🙈 أخفي الكلمات المهمة</button></div>`,
    pic, note: a => `<div class="bnote">🐱 ${md(a)}</div>`,
    gr: (q, qa, an) => `<div class="bgr">${ln(q, qa)}<button type="button" class="show">فكّري ثم اضغطي: ${an.length > 1 ? 'إجابات مقبولة' : 'الإجابة'}</button><div class="ans" hidden>${an.map(x => ln(x[0], x[1])).join('')}</div></div>`
  };
  const all = () => P.ch.flatMap(c => c.lessons.map(l => (l.c = c, l)));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const quiz = l => (l.q || []).map((q, i) => {
    const o = q[0] === 'tf' ? [['✓ Correct', q[3] ? 1 : 0], ['✗ Wrong', q[3] ? 0 : 1]] : q[0] === 'gap' ? shuf([[q[3], 1], ...q[4].map(x => [x, 0])]) : shuf(q[3].map((x, k) => [x, k ? 0 : 1]));
    const why = q[0] === 'tf' ? q[4] : q[0] === 'mc' ? q[4] : '';
    return `<div class="bq" data-i="${i}" data-why="${esc(why || '').replace(/"/g, '&quot;')}">${ln(q[1], q[2])}<div class="bo ${q[0] === 'mc' ? 'col' : ''}">${o.map(x => `<button type="button" data-ok="${x[1]}">${md(x[0])}</button>`).join('')}</div><div class="fbk" aria-live="polite"></div></div>`;
  }).join('');

  let V = null;
  function draw(id, top) {
    const L = all(); if (!L.length) return; const l = L.find(x => x.id === id) || L[0]; hush(); S.at = l.id; save();
    try { history.replaceState(null, '', '#book-' + l.id); } catch (e) {}
    const c = l.c, i = L.indexOf(l), got = Object.keys(S.stars[l.id] || {}).length;
    document.body.classList.toggle('hidear', S.hide);
    V.innerHTML = `<nav class="bnav" aria-label="Chapters">${P.ch.map(x => `<button type="button" data-l="${x.lessons[0].id}" class="${x === c ? 'cur' : ''}">Chapter ${x.n}</button>`).join('')}</nav>
<nav class="bnav bl" aria-label="Lessons">${c.lessons.map(x => `<button type="button" data-l="${x.id}" class="${x === l ? 'cur' : ''}">${esc(x.t)}<small dir="rtl" lang="ar">${x.ar}</small></button>`).join('')}</nav>
<a class="moaGo" href="../moasser/" dir="rtl" lang="ar" style="margin:0 0 10px">🦊 أسئلة كتاب المعاصر — اختبار نوفمبر <small>(في مكان منفصل)</small></a>
<div class="btools" dir="rtl"><button type="button" id="bRead">🔊 اقرأ الدرس كله</button><button type="button" id="bSlow" class="${S.slow ? 'on' : ''}">🐢 بطيء</button><button type="button" id="bHide" class="${S.hide ? 'on' : ''}">🙈 إخفاء الترجمة</button></div>
<h2 class="btitle">${esc(l.t)}<span class="ar" dir="rtl" lang="ar">${l.ar}</span></h2>
<p class="bpg">Chapter ${c.n}: ${esc(c.title)} · <span dir="rtl" lang="ar">${c.ar}</span>${l.p ? ` · Pony p. ${l.p}` : ''}</p>
${l.words ? B.h('Main vocabulary', 'أهم الكلمات (اضغطي لتسمعي)') + `<div class="bwords">${l.words.map(w => ln(w[0], w[1])).join('')}</div>` : ''}
<div id="bBody">${l.b.map(x => B[x[0]] ? B[x[0]](...x.slice(1)) : '').join('')}</div>
${l.q ? B.h('Check yourself', 'اختبري نفسك') + `<p class="bpg" id="bSt" dir="rtl"></p><button type="button" class="bookBtn" data-again dir="rtl">🔄 من جديد</button><div id="bQuiz">${quiz(l)}</div>` : ''}
<div class="bend">${i > 0 ? `<button type="button" class="btn ghostb" data-l="${L[i - 1].id}">◀ Back</button>` : ''}${i < L.length - 1 ? `<button type="button" class="btn blue" data-l="${L[i + 1].id}">Next ▶</button>` : ''}${l.les ? `<button type="button" class="btn" data-anim="${l.les}">🎬 الدرس المتحرك</button>` : ''}</div>`;
    st(l); V.querySelectorAll('.bnav .cur').forEach(x => x.scrollIntoView({ block: 'nearest', inline: 'center' }));
    V.querySelectorAll('.bpic [data-r]').forEach(e => e.classList.add('shown')); V.querySelectorAll('.bpic [data-a]').forEach(e => e.classList.add('act'));
    V.querySelectorAll('.bpic .lstars').forEach(e => e.textContent = '');
    if (top) scrollTo(0, 0);
    if (window.INK) { INK.refresh(); setTimeout(() => INK.fresh(document.getElementById('bQuiz')), 500); }
  }
  const st = l => { const e = document.getElementById('bSt'); if (e) e.textContent = `نجومك هنا: ${Object.keys(S.stars[l.id] || {}).length} من ${l.q.length}`; };
  function readAll(btn) {
    if (btn.classList.contains('on')) { hush(); return; } hush(); const my = run; btn.classList.add('on'); btn.textContent = '⏹ إيقاف';
    const list = [...V.querySelectorAll('#bBody .ln')].filter(e => !e.closest('[hidden]')); let k = 0;
    const nx = () => { if (my !== run) return; V.querySelectorAll('.ln.now').forEach(x => x.classList.remove('now')); if (k >= list.length) { hush(); return; }
      const e = list[k++]; e.classList.add('now'); e.scrollIntoView({ block: 'center', behavior: 'smooth' }); speak(e.querySelector('.e').textContent, 'en', () => setTimeout(nx, 350)); }; nx();
  }
  function click(ev) {
    const t = ev.target, b = t.closest('button'); if (!b) return;
    if ('cloze' in b.dataset) { const y = document.getElementById('bBody'), on = y.classList.toggle('cloze'); y.querySelectorAll('.op').forEach(x => x.classList.remove('op')); b.classList.toggle('on', on); b.textContent = on ? '👁️ أظهري الكلمات' : '🙈 أخفي الكلمات المهمة'; return; }
    if (b.classList.contains('ln') && b.closest('.cloze')) b.classList.add('op');
    if ('again' in b.dataset) { const l = all().find(x => x.id === S.at), z = document.getElementById('bQuiz'); if (window.INK) INK.fresh(z, true); z.innerHTML = quiz(l); return; }
    if (b.dataset.l) return draw(b.dataset.l, true);
    if (b.dataset.anim) { P.close(); location.hash = '#lesson-' + b.dataset.anim; return; }
    if (b.id === 'bRead') return readAll(b);
    if (b.id === 'bSlow') { S.slow = !S.slow; save(); b.classList.toggle('on', S.slow); return; }
    if (b.id === 'bHide') { S.hide = !S.hide; save(); b.classList.toggle('on', S.hide); document.body.classList.toggle('hidear', S.hide); return; }
    if (b.classList.contains('show')) { b.nextElementSibling.hidden = false; b.remove(); return; }
    if (b.classList.contains('ln')) { hush(); b.classList.add('now'); const a = t.closest('.ar'); if (a) a.classList.add('pk'); else { const x = b.querySelector('.ar'); if (x && S.hide) x.classList.remove('pk'); }
      const my = run; speak((a || b.querySelector('.e')).textContent, a ? 'ar' : 'en', () => { if (my === run) b.classList.remove('now'); }); return; }
    if (b.dataset.ok) { const q = b.closest('.bq'), l = all().find(x => x.id === S.at), f = q.querySelector('.fbk'); if (q.classList.contains('ok')) return; const why = q.dataset.why;
      if (b.dataset.ok === '1') { b.classList.add('right'); q.classList.add('ok'); f.innerHTML = 'Correct! ' + md(why || ''); if (!q.dataset.miss) { (S.stars[l.id] = S.stars[l.id] || {})[q.dataset.i] = 1; save(); st(l); } }
      else { q.dataset.miss = 1; b.classList.add('wrong'); f.textContent = 'Not yet, try again. · حاولي مرة ثانية'; } }
  }
  P.open = id => { if (document.body.classList.contains('playing')) { const p = document.getElementById('play'); p && p.click(); } document.body.classList.add('bookmode'); const h = document.getElementById('bookBtn'); if (h) h.textContent = '🎬 الدروس المتحركة'; const t = document.getElementById('htitle'); if (t && !P.ht) { P.ht = t.innerHTML; t.innerHTML = 'Pony · Science Primary 4<small dir="rtl" lang="ar">شرح دروس الكتاب إنجليزي وعربي</small>'; } draw(id || S.at, true); };
  P.close = () => { hush(); document.body.classList.remove('bookmode', 'hidear'); V.innerHTML = ''; if (window.INK) setTimeout(INK.refresh, 0); const t = document.getElementById('htitle'); if (t && P.ht) { t.innerHTML = P.ht; P.ht = ''; } const h = document.getElementById('bookBtn'); if (h) h.textContent = '📘 كتاب Pony'; };
  /* زر تحت كل درس متحرك يفتح نفس الدرس من ركن الكتاب */
  P.link = l => {
    const c = P.ch.find(x => x.n === +String(l.id)[0]), nav = document.getElementById('lessons');
    let sb = document.getElementById('sumGo');
    if (!sb) { sb = document.createElement('button'); sb.type = 'button'; sb.id = 'sumGo'; sb.dir = 'rtl'; sb.lang = 'ar'; const g = document.getElementById('bookGo'); if (g) g.after(sb); }
    if (c && c.lessons.some(x => x.id === c.n + '-S')) {
      sb.hidden = false; sb.innerHTML = `📝 ملخص Chapter ${c.n} (علّلي + النتيجة) <small>و🔤 كلمات الكويزات المترجمة</small>`; sb.onclick = () => P.open(c.n + '-S');
      let ty = document.getElementById('storyGo'); if (!ty) { ty = document.createElement('button'); ty.type = 'button'; ty.id = 'storyGo'; ty.dir = 'rtl'; ty.lang = 'ar'; sb.before(ty); } ty.innerHTML = `📖 قصة Chapter ${c.n} مع مشمش <small>احفظي الكلمات وجمل الإجابات من القصة</small>`; ty.onclick = () => P.open(c.n + '-T');
      if (nav && !nav.querySelector('.sumchip')) [[c.n + '-T', '📖 Story', 'قصة الوحدة'], [c.n + '-S', '📝 Summary', 'ملخص الشابتر'], [c.n + '-W', '🔤 Quiz Words', 'كلمات الكويزات']].forEach(([id, t, a]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'les sumchip'; b.innerHTML = `<b>${t}</b><span dir="rtl">${a}</span><i></i>`; b.onclick = () => P.open(id); nav.appendChild(b); });
    } else sb.hidden = true;
    const b = document.getElementById('bookGo'); if (!b) return; const m = all().find(x => x.id === l.id) || all().find(x => x.les === l.id); b.hidden = !m; if (m) { b.innerHTML = `◂ 📘 نفس الدرس من كتاب Pony <small>(إنجليزي وترجمة · ص ${m.p})</small>`; b.onclick = () => P.open(m.id); } };
  window.INK_KEY = () => document.body.classList.contains('bookmode') ? 'sci-book-' + S.at : location.pathname + location.hash;
  P.start = () => {
    V = document.createElement('section'); V.id = 'bookView'; V.setAttribute('aria-label', 'Pony book'); document.querySelector('main').after(V); V.addEventListener('click', click);
    const h = document.createElement('button'); h.type = 'button'; h.id = 'bookBtn'; h.className = 'bookBtn'; h.textContent = '📘 كتاب Pony'; document.getElementById('openW').before(h);
    h.onclick = () => { if (document.body.classList.contains('bookmode')) { P.close(); const m = all().find(x => x.id === S.at); location.hash = '#lesson-' + ((m && m.les) || '1-1'); scrollTo(0, 0); } else P.open(); };
    const at = () => { const m = location.hash.match(/^#book-?(.*)$/); if (m) { const w = document.getElementById('welcome'); if (w) w.hidden = true; P.open(m[1]); } };
    addEventListener('hashchange', at); at();
  };
})();
