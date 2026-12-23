/* 📝 ملخص الوحدة + كلمات الكويزات — مكوّن مشترك لكل صفحات المواد.
   UNITSUM.render({ facts, why, ifs, tips, words, exam }) يرجّع عنصرًا جاهزًا:
     facts/tips: [[en, ar], …]  ·  why: [[en, ar, [[بديل en, بديل ar], …]?], …] (جمل because)
     ifs: نفس شكل why (جمل If… → النتيجة)  ·  words: [[en, ar], …] كلمات جت في الكويزات ومش في الشرح
     exam: true لإضافة كلمات الأسئلة نفسها (Complete, Give reason…)
   en ممكن تكون فاضية في المواد العربية؛ ساعتها السطر عربي بس. **كلمة** = كلمة مهمة. المس أي سطر لتسمعه. */
(function () {
  if (window.UNITSUM) return;
  const css = document.createElement('style');
  css.textContent = `
.us{margin:18px 0;border-radius:20px;background:light-dark(#fffdf6,#1f1a14);color:light-dark(#1d2a3a,#f3ead9);box-shadow:0 4px 16px rgba(0,0,0,.08);overflow:hidden;font-family:"Baloo Bhaijaan 2","Baloo 2",system-ui,sans-serif}
.us>details{border-top:2px solid light-dark(#f1e7d4,#3a3127)}.us>details:first-of-type{border-top:0}
.us summary{cursor:pointer;list-style:none;padding:14px 16px;font-weight:800;font-size:19px;display:flex;align-items:center;gap:8px;background:light-dark(#fff3cf,#3b3218)}
.us summary::-webkit-details-marker{display:none}.us summary::after{content:"▾";margin-inline-start:auto;transition:transform .2s}.us details[open]>summary::after{transform:rotate(180deg)}
.us summary small{font-weight:700;font-size:14px;opacity:.75}
.us .in{padding:8px 10px 14px}
.us h4{margin:14px 6px 6px;font-size:17px;color:light-dark(#0f7f78,#4fc4bb)}
.us-ln{display:block;width:100%;text-align:start;border:0;background:light-dark(#fff,#262019);color:inherit;border-radius:14px;padding:8px 12px;margin:6px 0;font:600 17px/1.5 inherit;cursor:pointer;box-shadow:0 1px 0 light-dark(#eee,#332a20)}
.us-ln .e{display:block;direction:ltr;text-align:left}.us-ln .a{display:block;direction:rtl;text-align:right;font-weight:500;font-size:16px;opacity:.8}
.us-ln .e:empty,.us-ln .a:empty{display:none}.us-ln .e:empty+.a{font-weight:700;font-size:17px;opacity:1}
.us-ln b{color:light-dark(#0f7f78,#4fc4bb)}
.us-ln.now{outline:3px solid #f2a900}
.us-k{border-inline-start:5px solid #f2a900}.us-w{border-inline-start:5px solid #1d6fa5}.us-i{border-inline-start:5px solid #f28c28}.us-t{border-inline-start:5px solid #e63946}
.us-tag{display:block;font-size:13px;font-weight:800;opacity:.75;margin-bottom:2px}
.us-alt{margin:2px 0 0;padding-top:4px;border-top:1px dashed light-dark(#ddd,#444)}.us-alt i{display:block;font-style:normal;font-size:13px;font-weight:700;opacity:.65;direction:rtl;text-align:right}
.us-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,180px),1fr));gap:8px}
.us-g .us-ln{margin:0;text-align:center}.us-g .us-ln .e,.us-g .us-ln .a{text-align:center}.us-g .us-ln .e{font-weight:800}
.us.top{margin:12px 0 18px;border:3px solid #f2a900;box-shadow:0 6px 18px rgba(242,169,0,.25)}
.us.top summary{font-size:21px;padding:16px;background:linear-gradient(90deg,#ffd76a,#ffeeb0);color:#1d2a3a}
.us.top details+details summary{background:linear-gradient(90deg,#9fd3ff,#d9eeff)}
.us.top summary .hint{display:block;font-size:13px;font-weight:700;opacity:.7}
.us.top summary>span{flex:1}
.us-jump{display:block;width:100%;margin:14px 0;border:3px dashed #f2a900;background:light-dark(#fff8df,#2d2614);color:inherit;border-radius:18px;padding:12px;font:800 18px "Baloo Bhaijaan 2",system-ui,sans-serif;cursor:pointer}
.us-ln:focus-visible,.us summary:focus-visible{outline:3px solid #f2a900;outline-offset:1px}`;
  document.head.appendChild(css);
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const EXAM = [['Complete', 'أكملي'], ['Choose the correct answer', 'اختاري الإجابة الصحيحة'], ['Give reason', 'علّلي'], ['What happens if…?', 'ماذا يحدث لو…؟'], ['Put (✓) or (✗)', 'ضعي ✓ أو ✗'], ['Correct the underlined word', 'صحّحي ما تحته خط'], ['Odd one out', 'الكلمة المختلفة'], ['Mention / State', 'اذكري'], ['Compare', 'قارني'], ['Find', 'أوجدي'], ['Write', 'اكتبي'], ['Explain', 'اشرحي'], ['Arrange', 'رتّبي'], ['Match', 'صِلي']];
  let syn = window.speechSynthesis, now = null;
  function speak(t, ar, el) {
    if (!syn) return; try { syn.cancel(); } catch (e) {}
    if (now) now.classList.remove('now'); now = el; el.classList.add('now');
    const u = new SpeechSynthesisUtterance(t.replace(/\*\*/g, '')); u.lang = ar ? 'ar-EG' : 'en-US'; u.rate = .9;
    const v = syn.getVoices().filter(x => (x.lang || '').toLowerCase().startsWith(ar ? 'ar' : 'en')); if (v[0]) u.voice = v[0];
    u.onend = u.onerror = () => el.classList.remove('now'); syn.speak(u);
  }
  const ln = (x, cls, tag) => `<button type="button" class="us-ln ${cls || ''}">${tag ? `<span class="us-tag">${tag}</span>` : ''}<span class="e" lang="en">${md(x[0])}</span><span class="a" lang="ar">${md(x[1])}</span>${x[2] && x[2].length ? `<span class="us-alt"><i>إجابة مقبولة أيضًا:</i>${x[2].map(y => `<span class="e" lang="en">${md(y[0])}</span><span class="a" lang="ar">${md(y[1])}</span>`).join('')}</span>` : ''}</button>`;
  function render(d, o) {
    o = o || {};
    const box = document.createElement('section'); box.className = 'us' + (o.top ? ' top' : ''); box.dir = 'rtl';
    const hint = o.top ? '<small class="hint">👆 اضغطي هنا لتفتحي · اضغطي على أي جملة لتسمعيها</small>' : '';
    let h = `<details${o.top ? '' : ' open'}><summary><span>📝 Unit summary <small>ملخص الوحدة${o.top ? ': أهم المعلومات + علّلي + النتيجة' : ''}</small>${hint}</span></summary><div class="in">`;
    if (d.facts) h += `<h4>⭐ Key facts · أهم المعلومات</h4>` + d.facts.map(x => ln(x, 'us-k')).join('');
    if (d.why) h += `<h4>🔍 Give reason · علّلي (because / لأن)</h4>` + d.why.map(x => ln(x, 'us-w')).join('');
    if (d.ifs) h += `<h4>➡️ What happens if…? · النتيجة</h4>` + d.ifs.map(x => ln(x, 'us-i')).join('');
    if (d.tips) h += `<h4>⚠️ Be careful · انتبهي</h4>` + d.tips.map(x => ln(x, 'us-t')).join('');
    h += `</div></details>`;
    if (d.words && d.words.length) h += `<details><summary><span>🔤 Quiz words <small>كلمات الكويزات اللي مش في الشرح</small>${hint}</span></summary><div class="in"><div class="us-g">${d.words.map(x => ln(x)).join('')}</div>${d.exam ? `<h4>❓ Question words · كلمات الأسئلة</h4><div class="us-g">${EXAM.map(x => ln(x)).join('')}</div>` : ''}</div></details>`;
    box.innerHTML = h;
    box.addEventListener('click', e => { const b = e.target.closest('.us-ln'); if (!b) return; const a = e.target.closest('.a'); const t = a ? a.textContent : (b.querySelector('.e').textContent || b.querySelector('.a').textContent); speak(t, !!a || !b.querySelector('.e').textContent, b); });
    return box;
  }
  // زرار في آخر الوحدة يرجّعها للملخص اللي في أولها ويفتحه
  function jump(box) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'us-jump'; b.dir = 'rtl';
    b.textContent = '⬆️ 📝 راجعي ملخص الوحدة وكلمات الكويزات';
    b.onclick = () => { const d = box.querySelector('details'); if (d) d.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    return b;
  }
  // يحط الملخص بعد عنوان الوحدة مباشرة، وزرار الرجوع له في آخرها
  function place(d, after, end) {
    const box = render(d, { top: true });
    if (after && after.parentNode) after.after(box);
    if (end) end.appendChild(jump(box));
    return box;
  }
  window.UNITSUM = { render, jump, place, EXAM };
})();
