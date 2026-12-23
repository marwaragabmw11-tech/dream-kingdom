/* 🖍️ أدوات الكتابة على الصفحة — مشتركة لكل صفحات المذاكرة.
   تضيف زرًّا عائمًا 🖍️ يفتح شريط أدوات: قلم، تظليل، خط، سهم، مستطيل، دائرة، كتابة، ممحاة، تحريك، نسخ النصوص،
   وصفحة بيضاء للشرح (سادة / سطور / مربعات، وأكثر من صفحة).
   الرسم يُحفظ على الجهاز لكل صفحة ولكل درس. الصفحة تقدر تحدد اسم الدرس الحالي بـ window.INK_KEY = () => '...'
   وتنادي INK.refresh() لما يتغير الدرس من غير تغيير الرابط.
   إصبعان على الشاشة أثناء الرسم = تمرير الصفحة. */
(function () {
  if (window.INK) return;
  const NS = 'http://www.w3.org/2000/svg';
  const LS = 'amina-ink-v1', LP = 'amina-pad-v1', LU = 'amina-ink-ui';
  const load = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const DB = load(LS), PD = load(LP);
  const U = Object.assign({ tool: 'pen', c: 'ink', hc: '#ffd60a', sz: 1, hide: false }, load(LU));
  const COLORS = ['ink', '#e63946', '#1d6fa5', '#0f9d58', '#f28c28', '#7b5cd6', '#ffd60a', '#ff5fa2'];
  const SIZES = { pen: [2.5, 5, 9], hl: [14, 22, 34], text: [17, 23, 31], rub: [14, 28, 52] };
  let MID = 0;
  const TOOLS = [['hand', '✋', 'قراءة'], ['pen', '✏️', 'قلم'], ['hl', '🖍️', 'تظليل'], ['line', '╱', 'خط'], ['arrow', '➜', 'سهم'], ['rect', '▭', 'مستطيل'], ['ell', '◯', 'دائرة'], ['text', '🔤', 'كتابة'], ['rub', '🧽', 'ممحاة'], ['erase', '✂️', 'حذف رسمة'], ['move', '✥', 'تحريك'], ['copy', '📋', 'نسخ']];
  const FONT = '"Baloo Bhaijaan 2","Baloo 2",system-ui,sans-serif';
  /* شاشات الأسئلة تُفتح نظيفة كل مرة: الكتابة القديمة تتحفظ جانبًا (آخر مرتين) وزر 📂 يرجّعها */
  let AGAIN = null, showOld = false;
  const isQ = () => /(^|\|)(week\|.|month\|.|uexam|set\||final)/.test(VIEW) || (/\/moasser\//.test(location.pathname) && /^#set-/.test(location.hash));
  const stash = (d, list) => { const L = list || d.o; if (!L.some(x => x.t !== 'rub')) { if (!list) d.o = []; return false; } d.old = (d.old || []).concat([L]).slice(-2); d.o = list ? d.o.filter(x => !list.includes(x)) : []; return true; };
  const setOld = (d, on) => { if (on) { d.tmp = d.o; d.o = (d.old && d.old.pop()) || []; } else if (d.tmp) { if (d.o.length) d.old = (d.old || []).concat([d.o]).slice(-2); d.o = d.tmp; delete d.tmp; } };
  const down = (o, y) => o.forEach(x => { if (x.p) x.p.forEach(p => { p[1] += y; }); if (x.a) { x.a[1] += y; x.a[3] += y; } if (x.t === 'text') x.y += y; });
  let open = false, tool = 'hand', saveT = 0;
  const saveNow = () => { try { localStorage.setItem(LS, JSON.stringify(DB)); localStorage.setItem(LP, JSON.stringify(PD)); localStorage.setItem(LU, JSON.stringify(U)); } catch (e) { toast('مساحة الحفظ امتلأت. امسحي رسومات قديمة 🗑'); } };
  const save = () => { clearTimeout(saveT); saveT = setTimeout(saveNow, 250); };
  addEventListener('pagehide', saveNow);
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  let VIEW = '';
  const key = () => { try { if (window.INK_KEY) return String(window.INK_KEY()); } catch (e) {} return location.pathname + location.hash + (VIEW ? '|' + VIEW : ''); };
  /* صفحات المواد تتنقّل بين الشاشات بدالة go(...): نربط الرسم بالشاشة المفتوحة */
  function hookGo() {
    const og = window.go; if (typeof og !== 'function' || og._ink) return;
    const ng = function (...a) { VIEW = a.slice(0, 3).filter(x => x != null && x !== '').map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join('|'); if (VIEW === 'home') VIEW = ''; const r = og.apply(this, a); setTimeout(() => INK.refresh(), 0); return r; };
    ng._ink = 1; try { window.go = ng; } catch (e) {}
  }
  const isAr = s => /[\u0600-\u06FF]/.test(s);

  /* ---------- الشكل ---------- */
  const css = h('style'); css.textContent = `
.ink-svg{position:absolute;left:0;top:0;z-index:45;overflow:visible;pointer-events:none;--ink-c:var(--ink,#1d2a3a);--ink-halo:light-dark(#fff,#111)}
.ink-svg.on{pointer-events:auto;touch-action:none;cursor:crosshair}.ink-svg.mv{cursor:grab}.ink-svg.er{cursor:cell}
.ink-svg *{pointer-events:none}.ink-svg.hid{display:none}
.ink-fab{position:fixed;right:12px;bottom:calc(var(--ink-b,0px) + 14px + env(safe-area-inset-bottom,0px));z-index:10002;width:54px;height:54px;border-radius:50%;border:0;background:#ffd166;color:#1d2a3a;font-size:26px;box-shadow:0 6px 18px rgba(0,0,0,.28);cursor:pointer}
.ink-fab.on{background:#0f7f78;color:#fff}.ink-fab.act{background:#fff;box-shadow:0 0 0 4px #0f7f78,0 6px 18px rgba(0,0,0,.28)}
.ink-mu{position:fixed;right:76px;bottom:calc(var(--ink-b,0px) + 20px + env(safe-area-inset-bottom,0px));z-index:10002;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#1d2a3a;font:800 22px/1 system-ui;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}.ink-mu[hidden]{display:none}
.ink-bar{position:fixed;left:0;right:0;bottom:var(--ink-b,0px);z-index:10001;background:light-dark(#fff,#211c16);color:light-dark(#1d2a3a,#f3ead9);box-shadow:0 -8px 24px rgba(0,0,0,.18);border-radius:18px 18px 0 0;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));font:700 13px ${FONT};direction:rtl}
.ink-bar[hidden],.ink-bar button[hidden]{display:none}
.ink-row{display:flex;gap:5px;overflow-x:auto;align-items:center;padding:3px 2px;scrollbar-width:none}.ink-row::-webkit-scrollbar{display:none}
.ink-bar button{flex:none;border:2px solid transparent;background:light-dark(#f3ede2,#302820);color:inherit;border-radius:12px;min-width:46px;min-height:46px;padding:2px 6px;font:700 12px/1.1 ${FONT};cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
.ink-bar button b{font-size:19px;line-height:1.1}
.ink-bar button.cur{border-color:#0f7f78;background:light-dark(#dff3f1,#16403c)}
.ink-bar .sw{min-width:34px;width:34px;height:34px;min-height:34px;border-radius:50%;border:3px solid light-dark(#fff,#211c16);box-shadow:0 0 0 2px light-dark(#ddd,#444)}
.ink-bar .sw.cur{box-shadow:0 0 0 3px #0f7f78}
.ink-bar .sz i{display:block;border-radius:50%;background:currentColor}
.ink-bar .sep{flex:none;width:2px;height:30px;background:light-dark(#eee,#3a3127)}
.ink-bar button:focus-visible,.ink-fab:focus-visible{outline:3px solid #f2a900;outline-offset:1px}
body.ink-open{padding-bottom:140px}
.ink-ed{position:fixed;z-index:10003;background:light-dark(#fff,#262019);color:light-dark(#1d2a3a,#f3ead9);border:2px solid #0f7f78;border-radius:14px;padding:8px;box-shadow:0 10px 30px rgba(0,0,0,.3);width:min(300px,calc(100vw - 20px));font:600 15px ${FONT}}
.ink-ed textarea{width:100%;box-sizing:border-box;min-height:80px;border:1px solid light-dark(#ddd,#444);border-radius:10px;padding:6px 8px;font:700 18px/1.4 ${FONT};background:transparent;color:inherit;resize:vertical}
.ink-ed div{display:flex;gap:6px;margin-top:6px}.ink-ed button{flex:1;min-height:42px;border:0;border-radius:10px;font:700 15px ${FONT};cursor:pointer;background:light-dark(#f3ede2,#302820);color:inherit}
.ink-ed button.ok{background:#0f7f78;color:#fff}
.ink-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--ink-b,0px) + 150px);z-index:10004;background:#1d2a3a;color:#fff;border-radius:16px;padding:9px 14px;font:700 15px ${FONT};direction:rtl;display:flex;gap:10px;align-items:center;max-width:calc(100vw - 24px);box-shadow:0 8px 24px rgba(0,0,0,.3)}
.ink-toast button{border:0;border-radius:10px;background:#ffd166;color:#1d2a3a;font:700 14px ${FONT};padding:6px 10px;min-height:38px;cursor:pointer;white-space:nowrap}
.ink-flash{outline:3px solid #0f9d58!important;outline-offset:2px;border-radius:6px}
body.ink-copy{cursor:copy}
.ink-fresh{display:flex;gap:8px;height:60px;align-items:center;box-sizing:border-box;margin:0;direction:rtl}
.ink-fresh button{border:2px solid #0f7f78;background:#0f7f78;color:#fff;border-radius:99px;height:46px;padding:0 16px;font:700 16px ${FONT};white-space:nowrap;cursor:pointer}
.ink-fresh .ol{background:transparent;color:inherit}.ink-fresh .ol.on{background:#ffd166;color:#1d2a3a}.ink-fresh [hidden]{display:none}
.ink-pad{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;background:#fffdf6;color:#1d2a3a;direction:rtl;font:700 15px ${FONT}}
.ink-pad[hidden]{display:none}
.ink-ph{display:flex;align-items:center;gap:6px;padding:calc(6px + env(safe-area-inset-top,0px)) 8px 6px;background:#0f7f78;color:#fff;overflow-x:auto}
.ink-ph .pn{white-space:nowrap}.ink-ph b{flex:1;min-width:70px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ink-ph button{flex:none;border:0;border-radius:10px;background:rgba(255,255,255,.18);color:#fff;font:700 14px ${FONT};min-height:40px;min-width:40px;padding:0 10px;cursor:pointer}
.ink-pp{flex:1;position:relative;overflow:hidden}
.ink-pp svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;--ink-c:#1d2a3a;--ink-halo:#fffdf6}
.ink-pp.bg1{background:repeating-linear-gradient(#fffdf6 0 35px,#bcd3ea 35px 36px)}
.ink-pp.bg2{background-color:#fffdf6;background-image:linear-gradient(#dfe7f0 1px,transparent 1px),linear-gradient(90deg,#dfe7f0 1px,transparent 1px);background-size:28px 28px}
body.ink-padopen{overflow:hidden}
@media (prefers-reduced-motion:no-preference){.ink-toast{animation:inkup .2s ease-out}@keyframes inkup{from{opacity:0;transform:translate(-50%,10px)}}}`;
  document.head.appendChild(css);

  /* ---------- أدوات الرسم ---------- */
  const W = () => document.documentElement.clientWidth;
  const colorOf = c => c === 'ink' ? 'var(--ink-c)' : c;
  let mctx; const meas = (s, fs) => { mctx = mctx || document.createElement('canvas').getContext('2d'); mctx.font = `700 ${fs}px ${FONT}`; return mctx.measureText(s).width; };
  function wrap(s, fs, mw) {
    const out = [];
    String(s).split('\n').forEach(par => { let line = ''; par.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (line && meas(t, fs) > mw) { out.push(line); line = w; } else line = t; }); out.push(line); });
    return out;
  }
  const smooth = p => { if (p.length < 3) return `M${p[0][0]} ${p[0][1]}L${(p[1] || p[0])[0] + .1} ${(p[1] || p[0])[1]}`; let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; d += `Q${p[i][0]} ${p[i][1]} ${mx.toFixed(1)} ${my.toFixed(1)}`; } const l = p[p.length - 1]; return d + `L${l[0]} ${l[1]}`; };
  const segD = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = dx * dx + dy * dy; return (pt) => { let t = L ? ((pt[0] - p[0]) * dx + (pt[1] - p[1]) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); const x = p[0] + t * dx - pt[0], y = p[1] + t * dy - pt[1]; return Math.sqrt(x * x + y * y); }; };

  function Board(svg, data, center) {
    this.svg = svg; this.data = data; this.center = center; this.g = el('g', {}, svg); this.hist = []; this.fut = []; this.cur = null; this.pts = new Map();
    svg.addEventListener('pointerdown', e => this.down(e)); svg.addEventListener('pointermove', e => this.move(e));
    svg.addEventListener('pointerup', e => this.up(e)); svg.addEventListener('pointercancel', e => this.up(e, 1));
  }
  const B = Board.prototype;
  B.off = function () { return this.center ? W() / 2 : 0; };
  B.pt = function (e) { if (this.center) return [+(e.pageX - this.off()).toFixed(1), +e.pageY.toFixed(1)]; const r = this.svg.getBoundingClientRect(); return [+(e.clientX - r.left).toFixed(1), +(e.clientY - r.top).toFixed(1)]; };
  B.snap = function () { this.hist.push(JSON.stringify(this.data().o)); if (this.hist.length > 60) this.hist.shift(); this.fut = []; };
  B.undo = function () { if (!this.hist.length) return toast('لا يوجد ما يُرجَع'); this.fut.push(JSON.stringify(this.data().o)); this.data().o = JSON.parse(this.hist.pop()); this.changed(); };
  B.redo = function () { if (!this.fut.length) return; this.hist.push(JSON.stringify(this.data().o)); this.data().o = JSON.parse(this.fut.pop()); this.changed(); };
  B.clear = function () { if (!this.data().o.length) return; this.snap(); this.data().o = []; this.changed(); toast('اتمسح الرسم. ↶ يرجّعه'); };
  B.changed = function () { save(); this.render(); };
  B.draw = function (o, g0) {
    const c = colorOf(o.c), tr = (o.tx || o.ty) ? { transform: `translate(${o.tx || 0} ${o.ty || 0})` } : {};
    const s = { stroke: c, 'stroke-width': o.w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...tr }, g = g0;
    if (o.t === 'pen') return el('path', { ...s, d: smooth(o.p) }, g);
    if (o.t === 'hl') return el('path', { ...s, d: smooth(o.p), 'stroke-opacity': .38, 'stroke-linecap': 'butt' }, g);
    if (o.t === 'text') {
      const g = el('g', { fill: c, 'font-size': o.fs, 'font-weight': 700, 'font-family': FONT, 'paint-order': 'stroke', stroke: 'var(--ink-halo)', 'stroke-width': 4, 'stroke-linejoin': 'round', ...tr }, g0);
      const al = o.al || (isAr(o.s) ? 'r' : 'l');
      wrap(o.s, o.fs, o.mw).forEach((ln, i) => { const rtl = /^[^A-Za-z\u0600-\u06FF]*[\u0600-\u06FF]/.test(ln), t = el('text', { x: o.x, y: o.y + i * o.fs * 1.3, direction: rtl ? 'rtl' : 'ltr', 'text-anchor': (al === 'l') === !rtl ? 'start' : 'end' }, g); t.textContent = ln || ' '; });
      return g;
    }
    const [x1, y1, x2, y2] = o.a;
    if (o.t === 'line') return el('path', { ...s, d: `M${x1} ${y1}L${x2} ${y2}` }, g);
    if (o.t === 'arrow') { const an = Math.atan2(y2 - y1, x2 - x1), L = 10 + o.w * 3, f = (k) => `${(x2 - L * Math.cos(an + k)).toFixed(1)} ${(y2 - L * Math.sin(an + k)).toFixed(1)}`; return el('path', { ...s, d: `M${x1} ${y1}L${x2} ${y2}M${f(.5)}L${x2} ${y2}L${f(-.5)}` }, g); }
    if (o.t === 'rect') return el('rect', { ...s, x: Math.min(x1, x2), y: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1), rx: 6 }, g);
    if (o.t === 'ell') return el('ellipse', { ...s, cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, rx: Math.abs(x2 - x1) / 2, ry: Math.abs(y2 - y1) / 2 }, g);
  };
  /* الممحاة: كل مسحة تُخفي ما تحتها مما رُسم قبلها فقط (قناع)، فلا يُحذف شيء */
  B.render = function () {
    const o = this.data().o; this.g.textContent = ''; this.g.setAttribute('transform', `translate(${this.off()} 0)`); this.els = []; this.rubs = new Map();
    let cur = el('g', {}), mk = null;
    o.forEach((x, i) => {
      if (x.t !== 'rub') { mk = null; this.els[i] = this.draw(x, cur); return; }
      if (!mk) { const id = 'inkm' + (++MID); mk = el('mask', { id, maskUnits: 'userSpaceOnUse', x: -1e5, y: -1e5, width: 3e5, height: 3e6 }, this.g); el('rect', { x: -1e5, y: -1e5, width: 3e5, height: 3e6, fill: '#fff' }, mk); const w = el('g', { mask: `url(#${id})` }); w.appendChild(cur); cur = el('g', {}); cur.appendChild(w); }
      this.rubs.set(x, el('path', { d: smooth(x.p), stroke: '#000', 'stroke-width': x.w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mk));
    });
    this.g.appendChild(cur);
  };
  B.hit = function (p, r) {
    const o = this.data().o;
    for (let i = o.length - 1; i >= 0; i--) {
      const x = o[i]; if (x.t === 'rub') continue; const q = [p[0] - (x.tx || 0), p[1] - (x.ty || 0)], rr = r + (x.w || 0) / 2;
      let segs = [];
      if (x.t === 'pen' || x.t === 'hl') { if (x.p.length === 1) segs = [[x.p[0], x.p[0]]]; for (let k = 1; k < x.p.length; k++) segs.push([x.p[k - 1], x.p[k]]); }
      else if (x.t === 'line' || x.t === 'arrow') segs = [[[x.a[0], x.a[1]], [x.a[2], x.a[3]]]];
      else if (x.t === 'rect') { const [a, b, c, d] = x.a, P = [[a, b], [c, b], [c, d], [a, d]]; segs = P.map((v, k) => [v, P[(k + 1) % 4]]); }
      else if (x.t === 'ell') { const cx = (x.a[0] + x.a[2]) / 2, cy = (x.a[1] + x.a[3]) / 2, rx = Math.abs(x.a[2] - x.a[0]) / 2, ry = Math.abs(x.a[3] - x.a[1]) / 2, P = []; for (let k = 0; k < 32; k++) P.push([cx + rx * Math.cos(k / 16 * Math.PI), cy + ry * Math.sin(k / 16 * Math.PI)]); segs = P.map((v, k) => [v, P[(k + 1) % 32]]); }
      else if (x.t === 'text') { const e = this.els && this.els[i]; if (e) { try { const bb = e.getBBox(); if (q[0] >= bb.x - r && q[0] <= bb.x + bb.width + r && q[1] >= bb.y - r && q[1] <= bb.y + bb.height + r) return i; } catch (er) {} } continue; }
      if (segs.some(s => segD(s[0], s[1])(q) <= rr)) return i;
    }
    return -1;
  };
  B.down = function (e) {
    if (tool === 'hand' || tool === 'copy') return;
    e.preventDefault(); try { this.svg.setPointerCapture(e.pointerId); } catch (er) {}
    this.pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (this.pts.size === 2) { if (this.cur && this.cur.rb) { this.data().o.pop(); this.hist.pop(); this.ring(); this.render(); } else if (this.cur) { this.tmp && this.tmp.remove(); } this.cur = null; if (this.erased) this.render(); this.pan = 1; return; }
    if (this.pts.size > 2) return;
    const p = this.pt(e); this.pan = 0; this.erased = 0;
    if (tool === 'pen' || tool === 'hl') { const hl = tool === 'hl'; this.cur = { t: tool, c: hl ? U.hc : U.c, w: SIZES[tool][U.sz], p: [p] }; }
    else if (['line', 'arrow', 'rect', 'ell'].includes(tool)) this.cur = { t: tool, c: U.c, w: SIZES.pen[U.sz], a: [p[0], p[1], p[0], p[1]] };
    else if (tool === 'erase') { this.cur = { er: 1 }; this.eraseAt(p); return; }
    else if (tool === 'rub') { const r = { t: 'rub', w: SIZES.rub[U.sz], p: [p] }; this.snap(); this.data().o.push(r); this.render(); this.cur = { rb: r, el: this.rubs.get(r) }; this.ring(p, r.w); return; }
    else if (tool === 'move') { const i = this.hit(p, 14); if (i < 0) return; this.snap(); const o = this.data().o[i]; this.cur = { mv: o, i, s: p, t0: [o.tx || 0, o.ty || 0] }; this.svg.classList.add('mvg'); return; }
    else if (tool === 'text') { this.cur = { tx: 1, p, cx: e.clientX, cy: e.clientY }; return; }
    this.tmp = this.draw(this.cur, this.g);
  };
  B.ring = function (p, w) { if (!p) { this.rg && this.rg.remove(); this.rg = null; return; } if (!this.rg) this.rg = el('circle', { fill: 'rgba(255,255,255,.35)', stroke: '#888', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, this.g); this.g.appendChild(this.rg); this.rg.setAttribute('cx', p[0]); this.rg.setAttribute('cy', p[1]); this.rg.setAttribute('r', w / 2); };
  B.eraseAt = function (p) { const i = this.hit(p, 12); if (i < 0) return; if (!this.erased) this.snap(); this.erased = 1; this.data().o.splice(i, 1); this.render(); };
  B.move = function (e) {
    if (!this.pts.has(e.pointerId)) return;
    const prev = this.pts.get(e.pointerId); this.pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (this.pan) { if (this.center) scrollBy(0, (prev[1] - e.clientY) / this.pts.size); return; }
    const c = this.cur; if (!c) return; const p = this.pt(e);
    if (c.er) return this.eraseAt(p);
    if (c.rb) { this.ring(p, c.rb.w); const l = c.rb.p[c.rb.p.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 1.6) return; c.rb.p.push(p); c.el.setAttribute('d', smooth(c.rb.p)); return; }
    if (c.mv) { c.mv.tx = c.t0[0] + p[0] - c.s[0]; c.mv.ty = c.t0[1] + p[1] - c.s[1]; const e2 = this.els[c.i]; if (e2) e2.setAttribute('transform', `translate(${c.mv.tx} ${c.mv.ty})`); return; }
    if (c.tx) return;
    if (c.p) { const l = c.p[c.p.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 1.6) return; c.p.push(p); this.tmp.setAttribute('d', smooth(c.p)); }
    else { c.a[2] = p[0]; c.a[3] = p[1]; if (e.shiftKey && (c.t === 'rect' || c.t === 'ell')) { const d = Math.max(Math.abs(c.a[2] - c.a[0]), Math.abs(c.a[3] - c.a[1])); c.a[2] = c.a[0] + Math.sign(c.a[2] - c.a[0] || 1) * d; c.a[3] = c.a[1] + Math.sign(c.a[3] - c.a[1] || 1) * d; } const n = this.draw(c, this.g); this.tmp.replaceWith(n); this.tmp = n; }
  };
  B.up = function (e, cancel) {
    if (!this.pts.has(e.pointerId)) return; this.pts.delete(e.pointerId);
    if (this.pts.size) return; if (this.pan) { this.pan = 0; return; }
    const c = this.cur; this.cur = null; this.svg.classList.remove('mvg'); if (!c) return;
    if (c.rb) { this.ring(); save(); return; }
    if (c.er) { if (this.erased) save(); return; }
    if (c.mv) { if (!c.mv.tx && !c.mv.ty) { delete c.mv.tx; delete c.mv.ty; } save(); return; }
    if (c.tx) { if (!cancel) this.textAt(c.p, c.cx, c.cy); return; }
    if (cancel) { this.tmp && this.tmp.remove(); return; }
    const ok = c.p ? true : Math.hypot(c.a[2] - c.a[0], c.a[3] - c.a[1]) > 5;
    if (!ok) { this.tmp && this.tmp.remove(); return; }
    this.snap(); this.data().o.push(c); this.changed();
  };
  B.textAt = function (p, cx, cy) {
    const o = this.data().o, i = this.hit(p, 6), old = i >= 0 && o[i].t === 'text' ? o[i] : null;
    editor(old ? old.s : '', cx, cy, !!old, (s, del) => {
      this.snap();
      if (old) { if (del || !s.trim()) o.splice(o.indexOf(old), 1); else { old.s = s; old.c = U.c; old.fs = SIZES.text[U.sz]; } }
      else if (s.trim()) { const sx = this.center ? p[0] + this.off() : p[0], room = this.center ? W() : this.svg.clientWidth, al = room - sx >= sx ? 'l' : 'r'; o.push({ t: 'text', x: p[0], y: p[1], s, al, c: U.c, fs: SIZES.text[U.sz], mw: Math.max(120, (al === 'l' ? room - sx : sx) - 10) }); }
      else { this.hist.pop(); return; }
      this.changed();
    });
  };
  B.addText = function (s, mw) {
    const o = this.data().o; let y = 40;
    (this.els || []).forEach((e2, k) => { try { const bb = e2.getBBox(); y = Math.max(y, bb.y + bb.height + (o[k].ty || 0) + 30); } catch (er) {} });
    const ar = isAr(s), fs = SIZES.text[0];
    this.snap(); o.push({ t: 'text', x: ar ? mw - 16 : 16, y: y + fs * .2, s, al: ar ? 'r' : 'l', c: 'ink', fs, mw: mw - 32 }); this.changed();
  };

  /* ---------- مربع الكتابة ---------- */
  let ED = null;
  function editor(val, cx, cy, editing, done) {
    closeEd(); const d = h('div', 'ink-ed'); d.dir = 'rtl';
    d.innerHTML = `<textarea aria-label="اكتبي هنا" placeholder="اكتبي هنا… (تقدري تلصقي نص منسوخ)"></textarea><div><button type="button" class="ok">✓ تم</button>${editing ? '<button type="button" class="del">🗑 امسحي</button>' : ''}<button type="button" class="no">✕</button></div>`;
    document.body.appendChild(d); const ta = d.querySelector('textarea'); ta.value = val;
    const r = d.getBoundingClientRect(), vh = innerHeight;
    d.style.left = Math.max(10, Math.min(cx - r.width / 2, innerWidth - r.width - 10)) + 'px';
    d.style.top = Math.max(10, Math.min(cy + 16, vh - r.height - 10)) + 'px';
    const fin = (ok, del) => { closeEd(); if (ok) done(ta.value, del); };
    d.querySelector('.ok').onclick = () => fin(1); d.querySelector('.no').onclick = () => fin(0); const dl = d.querySelector('.del'); if (dl) dl.onclick = () => fin(1, 1);
    ta.addEventListener('keydown', e => { if (e.key === 'Escape') fin(0); if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) fin(1); });
    ED = d; setTimeout(() => ta.focus(), 30);
  }
  const closeEd = () => { if (ED) { ED.remove(); ED = null; } };

  let TT = 0, TE = null;
  function toast(msg, btn, fn) {
    if (TE) TE.remove(); TE = h('div', 'ink-toast'); TE.setAttribute('role', 'status'); const s = h('span'); s.textContent = msg; TE.appendChild(s);
    if (btn) { const b = h('button'); b.type = 'button'; b.textContent = btn; b.onclick = () => { TE.remove(); TE = null; fn(); }; TE.appendChild(b); }
    document.body.appendChild(TE); clearTimeout(TT); TT = setTimeout(() => { if (TE) { TE.remove(); TE = null; } }, btn ? 4500 : 2200);
  }

  /* ---------- طبقة الرسم فوق الصفحة ---------- */
  let K = '', page, svg;
  const pageData = () => (DB[K] = DB[K] || { o: [] });
  function mountPage() {
    svg = el('svg', { class: 'ink-svg', 'aria-hidden': 'true' }); document.body.appendChild(svg);
    page = new Board(svg, pageData, true);
    const fit = () => { svg.style.height = '0px'; const d = document.documentElement; svg.style.width = d.clientWidth + 'px'; svg.style.height = Math.max(d.scrollHeight, document.body.scrollHeight) + 'px'; };
    INK.fit = fit; fit(); let w = W();
    try { new ResizeObserver(() => { fit(); if (W() !== w) { w = W(); page.render(); } }).observe(document.body); } catch (e) { addEventListener('resize', () => { fit(); page.render(); }); }
    refresh();
  }
  const FH = 60;
  function refresh() {
    const k = key(), q = isQ();
    if (k !== K) { K = k; page.hist = []; page.fut = []; showOld = false; if (q && DB[K]) { setOld(DB[K], false); if (!DB[K].f) down(DB[K].o, FH); if (stash(DB[K])) save(); } if (q) pageData().f = 1; }
    if (q) freshBar(); page.render(); INK.fit && INK.fit(); svg.classList.toggle('hid', !!U.hide); }
  /* شريط «من جديد»: ارتفاعه ثابت علشان الكتابة ماتتحركش من مكانها */
  function freshBar() {
    const app = document.getElementById('app'); if (!app) return; let b = app.querySelector('.ink-fresh');
    if (!b) { b = h('div', 'ink-fresh', '<button type="button" class="ag">🔄 من جديد</button><button type="button" class="ol"></button>'); b.dir = 'rtl'; b.querySelector('.ag').onclick = again; b.querySelector('.ol').onclick = old; app.prepend(b); }
    const d = pageData(), o = b.querySelector('.ol'); o.hidden = !(d.old && d.old.length) && !app.querySelector('[data-was]'); o.textContent = showOld ? '📄 الصفحة النضيفة' : '📂 حلّي القديم'; o.classList.toggle('on', showOld);
    if (showOld) marks(true);
  }
  const marks = on => document.querySelectorAll('#app [data-was]').forEach(c => { if (c.dataset.now) return; c.classList.toggle('done', on); const s = c.querySelector('.qstar,.qh .s'); if (s) s.textContent = on ? '⭐' : '☆'; });
  function old() { if (!isQ()) return; showOld = !showOld; setOld(pageData(), showOld); page.hist = []; page.fut = []; save(); marks(showOld); freshBar(); page.render(); toast(showOld ? 'ده حلّك القديم' : 'رجعنا للصفحة النضيفة'); }
  function again() { if (!isQ()) return; closeEd(); setOld(pageData(), false); showOld = false; stash(pageData()); page.hist = []; page.fut = []; save(); const f = AGAIN || window.INK_AGAIN; if (f) f(); scrollTo(0, 0); setTimeout(() => { refresh(); toast('الصفحة نضيفة، حلّي من جديد ✏️ (نجومك محفوظة)'); }, 30); }
  /* نفس الفكرة لجزء أسئلة داخل صفحة شرح (العلوم): نحفظ جانبًا الكتابة اللي فوق العنصر ده بس */
  const SEEN = {};
  const inside = e => { const r = e.getBoundingClientRect(), t = r.top + scrollY, b = r.bottom + scrollY; return pageData().o.filter(x => { const y = (x.p ? x.p[0][1] : x.a ? x.a[1] : x.y) + (x.ty || 0); return y >= t && y <= b; }); };
  function freshPart(e, force) { if (!page || !e || !e.isConnected) return; const k = K + '|' + e.id; if (SEEN[k] && !force) return; SEEN[k] = 1; const L = inside(e); if (L.length && stash(pageData(), L)) { save(); page.hist = []; page.fut = []; page.render(); } }
  addEventListener('hashchange', () => setTimeout(refresh, 60));

  /* ---------- الصفحة البيضاء ---------- */
  let PAD, padB, padK = '';
  const padRec = k => (PD[k] = PD[k] || { bg: 1, i: 0, pg: [{ o: [] }] });
  function mountPad() {
    PAD = h('div', 'ink-pad'); PAD.hidden = true; PAD.setAttribute('role', 'dialog'); PAD.setAttribute('aria-label', 'صفحة بيضاء للشرح');
    PAD.innerHTML = `<div class="ink-ph"><button type="button" data-p="x" aria-label="رجوع للدرس">✕</button><b>📄 الشرح</b><button type="button" data-p="prev" aria-label="الصفحة السابقة">▶</button><span class="pn"></span><button type="button" data-p="next" aria-label="الصفحة التالية">◀</button><button type="button" data-p="add" aria-label="صفحة جديدة">➕</button><button type="button" data-p="bg" aria-label="شكل الورقة: سادة أو سطور أو مربعات">▤</button><button type="button" data-p="del" aria-label="مسح هذه الصفحة">🗑</button></div><div class="ink-pp"></div>`;
    document.body.appendChild(PAD);
    const pp = PAD.querySelector('.ink-pp'), ps = el('svg', {}, pp);
    padB = new Board(ps, () => { const r = padRec(padK); return r.pg[r.i]; }, false);
    PAD.querySelector('.ink-ph').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const r = padRec(padK), a = b.dataset.p;
      if (a === 'x') return closePad();
      if (a === 'prev' && r.i > 0) r.i--; if (a === 'next' && r.i < r.pg.length - 1) r.i++;
      if (a === 'add') { r.pg.splice(r.i + 1, 0, { o: [] }); r.i++; }
      if (a === 'bg') r.bg = (r.bg + 1) % 3;
      if (a === 'del') { if (r.pg[r.i].o.length && !confirm('تمسحي الصفحة دي بكل اللي فيها؟')) return; r.pg.splice(r.i, 1); if (!r.pg.length) r.pg.push({ o: [] }); r.i = Math.min(r.i, r.pg.length - 1); }
      padB.hist = []; padB.fut = []; save(); padShow();
    });
  }
  function padShow() { const r = padRec(padK); PAD.querySelector('.pn').textContent = `${r.i + 1} / ${r.pg.length}`; PAD.querySelector('.ink-pp').className = 'ink-pp bg' + r.bg; padB.render(); }
  function openPad(k) { if (!PAD) mountPad(); closeEd(); padK = k || K; padB.hist = []; padB.fut = []; PAD.hidden = false; document.body.classList.add('ink-padopen'); if (tool === 'hand' || tool === 'copy') setTool('pen'); padShow(); paint(); }
  function closePad() { closeEd(); PAD.hidden = true; document.body.classList.remove('ink-padopen'); paint(); }
  const padOpen = () => PAD && !PAD.hidden;
  const board = () => padOpen() ? padB : page;

  /* ---------- النسخ ---------- */
  const PICK = '.ln,p,li,td,th,h1,h2,h3,h4,h5,figcaption,label,blockquote,.cap,button,summary,dd,dt';
  async function copyText(s) {
    try { await navigator.clipboard.writeText(s); return true; } catch (e) {
      const t = h('textarea'); t.value = s; t.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (er) {} t.remove(); return ok;
    }
  }
  document.addEventListener('click', e => {
    if (tool !== 'copy' || e.target.closest('.ink-bar,.ink-fab,.ink-toast,.ink-pad,.ink-ed')) return;
    e.preventDefault(); e.stopPropagation();
    let n = e.target.closest(PICK) || e.target; if (n.closest && n.closest('.ln')) n = n.closest('.ln');
    const s = (n.innerText || n.textContent || '').replace(/\n{3,}/g, '\n\n').trim(); if (!s) return;
    n.classList.add('ink-flash'); setTimeout(() => n.classList.remove('ink-flash'), 900);
    copyText(s).then(ok => toast(ok ? '✓ اتنسخ' : 'اتحفظ للصفحة البيضاء', '➕ في الصفحة البيضاء', () => { const k = K; openPad(k); padB.addText(s, PAD.querySelector('.ink-pp').clientWidth); }));
    INK.last = s;
  }, true);

  /* ---------- شريط الأدوات ---------- */
  let FAB, BAR, MU, told = 0;
  function setTool(t) { tool = t; if (t !== 'hand' && t !== 'copy') U.tool = t; save(); paint(); }
  function paint() {
    if (!BAR) return;
    BAR.hidden = !open; FAB.classList.toggle('on', open); FAB.style.bottom = open ? `calc(var(--ink-b,0px) + ${BAR.offsetHeight + 10}px)` : ''; if (open) { FAB.textContent = '✕'; FAB.setAttribute('aria-label', 'إخفاء الشريط (الأداة تفضل شغالة)'); }
    document.body.classList.toggle('ink-open', open && !padOpen());
    const draw = !['hand', 'copy'].includes(tool) && !padOpen();
    svg.classList.toggle('on', draw); svg.classList.toggle('mv', tool === 'move'); svg.classList.toggle('er', tool === 'erase' || tool === 'rub');
    document.body.classList.toggle('ink-copy', tool === 'copy');
    const act = !open && tool !== 'hand', T = TOOLS.find(t => t[0] === tool); FAB.classList.toggle('act', act); if (!open) { FAB.textContent = act && T ? T[1] : '🖍️'; FAB.setAttribute('aria-label', act ? `الأداة الحالية: ${T[2]}. اضغطي لإظهار الشريط` : 'أدوات الكتابة والرسم'); }
    MU.hidden = !act || tool === 'copy';
    BAR.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('cur', b.dataset.t === tool));
    const hl = tool === 'hl', cc = hl ? U.hc : U.c;
    BAR.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('cur', b.dataset.c === cc));
    const sz = SIZES[tool === 'hl' ? 'hl' : tool === 'text' ? 'text' : tool === 'rub' ? 'rub' : 'pen'];
    BAR.querySelectorAll('[data-s]').forEach(b => { b.classList.toggle('cur', +b.dataset.s === U.sz); const d = Math.min(24, tool === 'text' ? sz[b.dataset.s] * .6 : tool === 'rub' ? sz[b.dataset.s] * .45 : sz[b.dataset.s] * (hl ? .6 : 1.6)); b.firstChild.style.cssText = `width:${d}px;height:${d}px;color:${cc === 'ink' ? 'inherit' : cc}`; });
    const eye = BAR.querySelector('[data-a=eye]'); eye.innerHTML = U.hide ? '<b>🙈</b>إظهار' : '<b>👁️</b>إخفاء'; eye.title = U.hide ? 'إظهار الرسم' : 'إخفاء الرسم';
    BAR.querySelector('[data-a=eye]').hidden = padOpen(); BAR.querySelector('[data-a=pad]').hidden = padOpen(); BAR.querySelector('[data-t=hand]').hidden = padOpen(); BAR.querySelector('[data-t=copy]').hidden = padOpen();
    svg.classList.toggle('hid', !!U.hide);
  }
  function mountBar() {
    const nav = document.querySelector('nav.tabs,nav#nav'); if (nav) { const fixNav = () => document.documentElement.style.setProperty('--ink-b', (nav.offsetParent || getComputedStyle(nav).position === 'fixed') && nav.offsetHeight ? nav.offsetHeight + 'px' : '0px'); fixNav(); try { new ResizeObserver(fixNav).observe(nav); } catch (e) {} }
    FAB = h('button', 'ink-fab'); FAB.type = 'button'; document.body.appendChild(FAB);
    MU = h('button', 'ink-mu', '↶'); MU.type = 'button'; MU.setAttribute('aria-label', 'تراجع'); MU.hidden = true; MU.onclick = () => board().undo(); document.body.appendChild(MU);
    BAR = h('div', 'ink-bar'); BAR.setAttribute('role', 'toolbar'); BAR.setAttribute('aria-label', 'أدوات الكتابة والرسم');
    BAR.innerHTML = `<div class="ink-row"><button type="button" data-a="pad"><b>📄</b>صفحة بيضاء</button><span class="sep"></span>${TOOLS.map(t => `<button type="button" data-t="${t[0]}" aria-label="${t[2]}"><b>${t[1]}</b>${t[2]}</button>`).join('')}</div>
<div class="ink-row"><button type="button" data-a="undo" aria-label="تراجع"><b>↶</b>رجوع</button><button type="button" data-a="redo" aria-label="إعادة"><b>↷</b>إعادة</button><span class="sep"></span>${COLORS.map(c => `<button type="button" class="sw" data-c="${c}" aria-label="لون" style="background:${c === 'ink' ? 'light-dark(#1d2a3a,#f3ead9)' : c}"></button>`).join('')}<span class="sep"></span>${[0, 1, 2].map(s => `<button type="button" class="sz" data-s="${s}" aria-label="${['رفيع', 'وسط', 'سميك'][s]}"><i></i></button>`).join('')}<span class="sep"></span>
<button type="button" data-a="clear"><b>🗑️</b>مسح الكل</button><button type="button" data-a="eye"></button></div>`;
    document.body.appendChild(BAR);
    FAB.onclick = () => { open = !open; closeEd(); if (open && tool === 'hand') setTool(U.tool || 'pen'); paint(); if (!open && tool !== 'hand' && told++ < 2) toast('الشريط اتخفى والأداة لسه شغالة. لإيقافها اختاري ✋ قراءة'); };
    BAR.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t) { setTool(b.dataset.t); if (b.dataset.t === 'copy') toast('المسي أي جملة أو فقرة لنسخها'); if (b.dataset.t === 'text') toast('المسي المكان اللي عايزة تكتبي فيه'); if (b.dataset.t === 'hand' ) toast('دلوقتي تقدري تقلّبي الصفحة وتدوسي على الأزرار'); return; }
      if (b.dataset.c) { if (tool === 'hl') U.hc = b.dataset.c; else { U.c = b.dataset.c; if (['hand', 'copy', 'erase', 'rub', 'move'].includes(tool)) setTool('pen'); } save(); paint(); return; }
      if (b.dataset.s) { U.sz = +b.dataset.s; save(); paint(); return; }
      const a = b.dataset.a;
      if (a === 'undo') board().undo(); if (a === 'redo') board().redo();
      if (a === 'clear') { if (board().data().o.length && confirm(padOpen() ? 'تمسحي كل اللي في الصفحة البيضاء دي؟' : 'تمسحي كل الرسم والكتابة على الصفحة دي؟')) board().clear(); }
      if (a === 'eye') { U.hide = !U.hide; save(); paint(); toast(U.hide ? 'الرسم مخفي' : 'الرسم ظاهر'); }
      if (a === 'pad') openPad();
    });
    addEventListener('keydown', e => {
      if ((!open && tool === 'hand') || ED || /input|textarea|select/i.test((e.target.tagName || ''))) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? board().redo() : board().undo(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); board().redo(); }
      if (e.key === 'Escape' && padOpen()) closePad();
    });
    paint();
  }

  const INK = window.INK = { view: (...a) => { AGAIN = typeof a[3] === 'function' ? a[3] : null; VIEW = a.slice(0, 3).filter(x => x != null && x !== '').map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join('|'); if (VIEW === 'home') VIEW = ''; setTimeout(() => INK.refresh(), 0); },
    refresh: () => page && refresh(), openPad, toast, again, fresh: freshPart, get tool() { return tool; }, get key() { return K; } };
  const start = () => { hookGo(); mountPage(); mountBar(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
