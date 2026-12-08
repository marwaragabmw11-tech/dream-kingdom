/* =====================================================================
   ورقة الطباعة المشتركة — Printable worksheet (math · social · science)
   PRINT.open({ title, sub, dir, lang, items:[{html, key, work}], note })
     html : the question as HTML (already escaped by the caller)
     key  : the answer for the answer key (HTML)
     work : height of a "show your work" box in lines (0 = none)
   The page shows a preview with options: «⬇️ Save PDF» (makes the file in the browser, works offline
   and inside the installed app) or «🖨️ Print» (window.print()).
   ===================================================================== */
(function () {
  const CSS = `
#pwRoot{position:fixed;inset:0;z-index:9999;background:#e9e4dc;overflow:auto;-webkit-overflow-scrolling:touch;font-family:'Baloo 2','Baloo Bhaijaan 2',system-ui,sans-serif;color:#222}
#pwRoot .pwBar{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 12px;background:#2d2a32;color:#fff}
#pwRoot .pwBar b{flex:1 1 100%;font-size:16px}
#pwRoot .pwBar label{display:flex;align-items:center;gap:6px;font-size:15px;background:rgba(255,255,255,.12);border-radius:12px;padding:4px 10px}
#pwRoot .pwBar input{width:18px;height:18px}
#pwRoot .pwBar button{border:0;border-radius:14px;padding:8px 16px;font-family:inherit;font-weight:800;font-size:16px;cursor:pointer}
#pwRoot .pwGo{background:#ff7a59;color:#fff}
#pwRoot .pwPdf{background:#2fa36b;color:#fff}
#pwRoot .pwPdf[disabled]{opacity:.7}
#pwRoot .pwX{background:#fff;color:#2d2a32}
#pwRoot .pwHint{font-size:13px;opacity:.85;flex:1 1 100%}
.pwSheet{background:#fff;max-width:800px;margin:14px auto 40px;padding:28px 30px;box-shadow:0 4px 18px rgba(0,0,0,.15);font-size:15.5px;line-height:1.55}
.pwHead{display:flex;justify-content:space-between;gap:10px;align-items:flex-end;border-bottom:3px double #444;padding-bottom:8px;margin-bottom:12px}
.pwHead h1{font-size:21px;margin:0}
.pwHead .pwSub{font-size:13.5px;color:#555}
.pwName{display:flex;gap:18px;flex-wrap:wrap;font-size:14px;margin:6px 0 14px}
.pwName span{flex:1;min-width:150px;border-bottom:1.5px solid #888;padding-bottom:2px}
.pwNote{font-size:13px;color:#555;border:1.5px dashed #bbb;border-radius:8px;padding:6px 10px;margin-bottom:12px}
.pwQ{display:flex;gap:8px;padding:9px 0 11px;border-bottom:1px solid #e3e3e3;break-inside:avoid;page-break-inside:avoid}
.pwN{flex:none;min-width:26px;height:26px;border:2px solid #333;border-radius:50%;text-align:center;font-weight:800;font-size:13.5px;line-height:22px}
.pwB{flex:1;min-width:0}
.pwT{font-weight:700}
.pwSec{font-weight:800;font-size:15px;background:#f1eee8;border-radius:6px;padding:3px 10px;margin:14px 0 2px;break-after:avoid;page-break-after:avoid}
.pwOpts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 18px;margin-top:5px}
.pwOpts.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.pwOpts div::before{content:'○ ';font-size:17px}
.pwLine{border-bottom:1.5px solid #999;height:30px}
.pwBlank{display:inline-block;min-width:120px;border-bottom:1.5px solid #777;height:1.2em;vertical-align:bottom}
.pwBlank.s{min-width:70px}
.pwWork{border:1.5px dashed #aaa;border-radius:8px;margin-top:6px;position:relative;background-image:linear-gradient(#eee 1px,transparent 1px);background-size:100% 26px}
.pwWork::before{content:attr(data-l);position:absolute;top:2px;inset-inline-start:8px;font-size:11.5px;color:#888;background:#fff;padding:0 4px}
.pwRow{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;margin-top:5px}
.pwImg{max-width:260px;max-height:170px;display:block;margin:6px 0}
.pwFig{max-width:280px;margin:6px 0}
.pwFig svg{max-width:100%;height:auto}
.pwKey{break-before:page;page-break-before:always;margin-top:26px}
.pwKey h2{font-size:18px;border-bottom:2px solid #444;padding-bottom:4px}
.pwKey ol{padding-inline-start:26px;margin:0}
.pwKey li{margin:4px 0;break-inside:avoid}
.pwKey small{color:#666}
.pwTbl{border-collapse:collapse;margin-top:6px;direction:ltr}
.pwTbl td{border:1.5px solid #777;min-width:40px;height:34px;text-align:center;font-weight:700;padding:0 6px}
.pwCol{font:800 20px/1.25 'Baloo 2',monospace;letter-spacing:9px;direction:ltr;display:inline-block;margin:6px 0 0;text-align:right}
.pwCol .ln{border-top:2.5px solid #333;height:30px}
@media print{
  @page{size:A4;margin:12mm}
  body>*:not(#pwRoot){display:none!important}
  html,body{background:#fff!important}
  #pwRoot{position:static;background:#fff;overflow:visible}
  #pwRoot .pwBar{display:none}
  .pwSheet{box-shadow:none;margin:0;max-width:none;padding:0}
  .pwNoKey .pwKey{display:none}
  .pwNoName .pwName{display:none}
}`;
  let root = null;
  function css() { if (document.getElementById('pwCss')) return; const s = document.createElement('style'); s.id = 'pwCss'; s.textContent = CSS; document.head.appendChild(s); }
  const T = (lang, en, ar) => lang === 'ar' ? ar : en;
  function work(n, lang) { return n ? `<div class="pwWork" data-l="${T(lang, 'Show your work', 'مكان الحل')}" style="height:${Math.max(2, n) * 26 + 8}px"></div>` : ''; }
  function lines(n) { let h = ''; for (let i = 0; i < n; i++) h += '<div class="pwLine"></div>'; return h; }
  function close() { if (root) { root.remove(); root = null; } document.documentElement.style.overflow = ''; }
  function open(o) {
    css(); close();
    const lang = o.lang || 'en', dir = o.dir || (lang === 'ar' ? 'rtl' : 'ltr');
    root = document.createElement('div'); root.id = 'pwRoot'; root.dir = dir; root.lang = lang;
    const date = new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB');
    const qs = o.items.map((it, i) => (it.sec ? `<div class="pwSec">${it.sec}</div>` : '') +
      `<div class="pwQ"><div class="pwN">${i + 1}</div><div class="pwB">${it.html}${work(it.work || 0, lang)}</div></div>`).join('');
    const key = o.items.map(it => `<li>${it.key || '—'}</li>`).join('');
    root.innerHTML = `<div class="pwBar" dir="${dir}">
        <b>🖨️ ${T(lang, 'Print or save the sheet to answer on paper', 'اطبعي الورقة أو احفظيها PDF لتحلّيها كتابةً')}</b>
        <label><input type="checkbox" id="pwK"> ${T(lang, 'Answer key on the last page', 'نموذج الإجابة في آخر صفحة')}</label>
        <label><input type="checkbox" id="pwNm" checked> ${T(lang, 'Name & date', 'الاسم والتاريخ')}</label>
        <button class="pwPdf" id="pwPdf">⬇️ ${T(lang, 'Save PDF to the device', 'احفظي PDF على الجهاز')}</button>
        <button class="pwGo" id="pwGo">🖨️ ${T(lang, 'Print', 'اطبعي')}</button>
        <button class="pwX" id="pwX">✕ ${T(lang, 'Close', 'إغلاق')}</button>
        <span class="pwHint">${T(lang, '⬇️ saves a PDF file straight to Downloads (works offline). 🖨️ sends it to a printer. Tick «Answer key» to add the answers on the last page for Mum.', '⬇️ يحفظ ملف PDF مباشرة في «التنزيلات» (ويعمل بدون إنترنت). 🖨️ للطابعة. علّمي «نموذج الإجابة» لتُضاف الإجابات في آخر صفحة لماما.')}</span>
      </div>
      <div class="pwSheet pwNoKey" id="pwSheet">
        <div class="pwHead"><div><h1>${o.title}</h1><div class="pwSub">${o.sub || ''}</div></div><div class="pwSub">${o.items.length} ${T(lang, 'questions', 'سؤال')}</div></div>
        <div class="pwName"><span>${T(lang, 'Name', 'الاسم')}: </span><span>${T(lang, 'Date', 'التاريخ')}: ${date}</span><span>${T(lang, 'Score', 'الدرجة')}: &nbsp;&nbsp;&nbsp; / ${o.items.length}</span></div>
        ${o.note ? `<div class="pwNote">${o.note}</div>` : ''}
        ${qs}
        <div class="pwKey"><h2>🔑 ${T(lang, 'Answer key', 'نموذج الإجابة')} — ${o.title}</h2><ol>${key}</ol></div>
      </div>`;
    document.body.appendChild(root);
    document.documentElement.style.overflow = 'hidden';
    const sh = root.querySelector('#pwSheet');
    root.querySelector('#pwK').onchange = e => sh.classList.toggle('pwNoKey', !e.target.checked);
    root.querySelector('#pwNm').onchange = e => sh.classList.toggle('pwNoName', !e.target.checked);
    root.querySelector('#pwGo').onclick = () => window.print();
    const pb = root.querySelector('#pwPdf');
    pb.onclick = async () => {
      const old = pb.innerHTML; pb.disabled = true; pb.innerHTML = '⏳ ' + T(lang, 'Making the PDF…', 'جارٍ تجهيز الملف…');
      try { await savePdf(sh, o.title, dir); pb.innerHTML = '✅ ' + T(lang, 'Saved — check Downloads', 'تم الحفظ — في «التنزيلات»'); }
      catch (e) { console.error(e); pb.innerHTML = '⚠️ ' + T(lang, 'Could not make the PDF — use Print', 'تعذّر صنع الملف — استخدمي «اطبعي»'); }
      setTimeout(() => { pb.disabled = false; pb.innerHTML = old; }, 4000);
    };
    root.querySelector('#pwX').onclick = close;
    root.scrollTop = 0;
  }
  /* ---------- ⬇️ حفظ PDF مباشرة على الجهاز (بدون نافذة الطباعة؛ يعمل داخل التطبيق المثبّت وبدون إنترنت) ----------
     نرسم الورقة صفحةً صفحة (A4) في صورة، ثم نجمع الصور في ملف PDF ونحمّله. لا نقطع سؤالًا بين صفحتين. */
  const A4W = 794, A4H = 1123, MG = 38, CW = A4W - 2 * MG, CH = A4H - 2 * MG, SCALE = 2;
  const toDataURL = src => fetch(src).then(r => r.blob()).then(b => new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); }));
  async function savePdf(sheet, title, dir) {
    const box = document.createElement('div');
    box.style.cssText = `position:fixed;left:-20000px;top:0;width:${CW}px;background:#fff`;
    const clone = sheet.cloneNode(true); clone.removeAttribute('id');
    clone.style.cssText = 'margin:0;max-width:none;padding:0;box-shadow:none;width:' + CW + 'px';
    clone.querySelectorAll('.pwKey').forEach(k => { if (sheet.classList.contains('pwNoKey')) k.remove(); else k.style.marginTop = '0'; });
    if (sheet.classList.contains('pwNoName')) clone.querySelectorAll('.pwName').forEach(n => n.remove());
    const wrap = document.createElement('div'); wrap.dir = dir; wrap.className = 'pwPdfWrap'; wrap.appendChild(clone); box.appendChild(wrap);
    document.body.appendChild(box);
    /* رسومات SVG داخل الأسئلة: ننسخ ألوانها المحسوبة من صفحة المادة (لأن ملف الصورة لا يرى تنسيقات الصفحة) */
    const SVGP = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'opacity', 'fill-opacity', 'font-size', 'font-weight', 'font-family', 'text-anchor', 'dominant-baseline'];
    clone.querySelectorAll('svg, svg *').forEach(el => { const cs = getComputedStyle(el); SVGP.forEach(k => { const v = cs.getPropertyValue(k); if (v) el.style.setProperty(k, v); }); });
    for (const im of clone.querySelectorAll('img')) { try { im.src = await toDataURL(im.src); } catch (e) { im.remove(); } }
    /* نرسم ونقيس بنفس التنسيق بالضبط: ملف الصورة لا يرى خطوط الصفحة ولا تنسيقاتها، فنقيس داخل إطار معزول فيه نفس التنسيق فقط،
       وإلا اختلفت الأطوال وانقطع آخر سطر في الصفحة (وهو ما حدث في نموذج الإجابة). */
    const css = (document.getElementById('pwCss') || {}).textContent || '';
    const FONT = "system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans','Noto Naskh Arabic','Noto Sans Arabic',Tahoma,Arial,sans-serif";
    const cssScreen = css.replace(/@media print\{[\s\S]*$/, '') + `.pwPdfWrap,.pwPdfWrap *{font-family:${FONT}!important}.pwPdfWrap{color:#222;background:#fff;width:${CW}px}.pwSheet{font-size:15.5px;line-height:1.55}`;
    const html = new XMLSerializer().serializeToString(wrap);
    box.remove();
    const fr = document.createElement('iframe');
    fr.style.cssText = `position:fixed;left:-20000px;top:0;width:${CW}px;height:${A4H}px;border:0`;
    document.body.appendChild(fr);
    const fd = fr.contentDocument; fd.open();
    fd.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff}${cssScreen}</style></head><body>${html}</body></html>`); fd.close();
    await new Promise(ok => setTimeout(ok, 60));
    if (fd.fonts && fd.fonts.ready) { try { await fd.fonts.ready; } catch (e) {} }
    const mclone = fd.querySelector('.pwPdfWrap').firstElementChild;
    /* أماكن قطع الصفحات: عند حدود الأسئلة، ونموذج الإجابة يبدأ في صفحة جديدة */
    const atoms = []; const base = mclone.getBoundingClientRect().top;
    const add = (el, force) => { const r = el.getBoundingClientRect(); atoms.push({ t: r.top - base, b: r.bottom - base, force, sec: el.classList.contains('pwSec') }); };
    [...mclone.children].forEach(el => { if (el.classList.contains('pwKey')) { const h = el.querySelector('h2'); if (h) add(h, true); el.querySelectorAll('li').forEach(li => add(li)); } else add(el); });
    const total = mclone.getBoundingClientRect().height + 6, pages = []; let start = 0;
    fr.remove();
    atoms.forEach((a, i) => { if ((a.force && a.t > start + 1) || (a.b - start > CH && a.t > start + 1)) {
      const pv = atoms[i - 1], cut = pv && pv.sec && pv.t > start + 1 ? pv.t : a.t;  /* عنوان القسم لا يبقى وحده في آخر الصفحة */
      pages.push([start, cut]); start = cut; } });
    pages.push([start, Math.max(start + 1, total)]);
    /* نرسم كل صفحة: SVG فيه الورقة (foreignObject) ← صورة ← لوحة رسم ← JPEG */
    const imgs = [];
    for (const [y0, y1] of pages) {
      const h = Math.ceil(y1 - y0);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CW * SCALE}" height="${h * SCALE}" viewBox="0 0 ${CW} ${h}"><foreignObject x="0" y="0" width="${CW}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${CW}px;height:${h}px;overflow:hidden;background:#fff"><style>${cssScreen.replace(/</g, '\\3c ')}</style><div style="margin-top:${-y0}px">${html}</div></div></foreignObject></svg>`;
      const img = new Image(); img.decoding = 'sync';
      await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
      const cv = document.createElement('canvas'); cv.width = CW * SCALE; cv.height = h * SCALE;
      const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
      const jpg = cv.toDataURL('image/jpeg', 0.88);
      imgs.push({ bytes: Uint8Array.from(atob(jpg.split(',')[1]), c => c.charCodeAt(0)), w: cv.width, h: cv.height, ch: h });
    }
    const blob = buildPdf(imgs);
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = String(title || 'worksheet').replace(/<[^>]+>/g, '').replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 80) + '.pdf';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  /* ملف PDF بسيط: كل صفحة A4 فيها صورة JPEG */
  function buildPdf(imgs) {
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
    const put = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; put(`${n} 0 obj\n`); body(); put('\nendobj\n'); };
    const PW = 595.28, PH = 841.89, k = PW / A4W, n = imgs.length;
    put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    obj(1, () => put('<< /Type /Catalog /Pages 2 0 R >>'));
    obj(2, () => put(`<< /Type /Pages /Count ${n} /Kids [${imgs.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] >>`));
    imgs.forEach((im, i) => {
      const pg = 3 + i * 3, xo = pg + 1, cs = pg + 2;
      const w = CW * k, h = im.ch * k, x = MG * k, y = PH - MG * k - h;
      obj(pg, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im${i} ${xo} 0 R >> >> /Contents ${cs} 0 R >>`));
      obj(xo, () => { put(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`); put(im.bytes); put('\nendstream'); });
      const c = `q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im${i} Do Q`;
      obj(cs, () => put(`<< /Length ${c.length} >>\nstream\n${c}\nendstream`));
    });
    const total = 3 + n * 3, xref = len;
    let t = `xref\n0 ${total}\n0000000000 65535 f \n`; for (let i = 1; i < total; i++) t += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    put(t + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  window.PRINT = { open, close, lines, work, esc, opts: (arr, four) => `<div class="pwOpts${four ? ' four' : ''}">${arr.map(x => `<div>${x}</div>`).join('')}</div>`, blank: s => `<span class="pwBlank${s ? ' s' : ''}"></span>` };
})();
