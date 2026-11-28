/* تشغيل صفحات المذاكرة من غير إنترنت: بيسجّل sw.js (في جذر المستودع) وبيظهر رسالة صغيرة.
   ضيفيه في آخر أي صفحة:  <script src="../shared/offline.js"></script>  */
(function () {
  const me = document.currentScript && document.currentScript.src;
  if (!me || !('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const base = me.replace(/shared\/offline\.js.*$/, '');
  const KEY = 'amina-offline-ready';

  // أيقونة وmanifest علشان «إضافة للشاشة الرئيسية»
  const link = (rel, href, extra) => { if (document.querySelector(`link[rel="${rel}"]`)) return; const l = document.createElement('link'); l.rel = rel; l.href = href; Object.assign(l, extra || {}); document.head.appendChild(l); };
  link('manifest', base + 'manifest.webmanifest');
  link('apple-touch-icon', base + 'icons/icon-192.png');
  if (!document.querySelector('meta[name="theme-color"]')) { const m = document.createElement('meta'); m.name = 'theme-color'; m.content = '#7b61c9'; document.head.appendChild(m); }

  const css = document.createElement('style');
  css.textContent = '.ofl-toast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:9999;background:#2a2340;color:#fff;padding:10px 16px;border-radius:16px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:90vw;text-align:center;direction:rtl;transition:opacity .4s}.ofl-chip{position:fixed;top:8px;left:8px;z-index:9999;background:#e76f51;color:#fff;padding:4px 10px;border-radius:12px;font:700 13px system-ui,sans-serif;direction:rtl}@media print{.ofl-toast,.ofl-chip{display:none}}';
  document.head.appendChild(css);
  const toast = (msg, ms) => { const t = document.createElement('div'); t.className = 'ofl-toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 500); }, ms || 4500); };

  // شارة «بدون إنترنت»
  let chip;
  const net = () => { if (!navigator.onLine) { if (!chip) { chip = document.createElement('div'); chip.className = 'ofl-chip'; chip.textContent = '📴 بدون إنترنت'; document.body.appendChild(chip); } } else if (chip) { chip.remove(); chip = null; } };
  addEventListener('online', net); addEventListener('offline', net);

  navigator.serviceWorker.addEventListener('message', e => {
    const d = e.data || {};
    if (d.type === 'offline-ready') {
      let seen = null; try { seen = localStorage.getItem(KEY); } catch (err) {}
      if (seen !== d.version) { try { localStorage.setItem(KEY, d.version); } catch (err) {} toast('✅ كل صفحات المذاكرة اتحفظت على الجهاز — تقدري تفتحيها من غير إنترنت'); }
    }
  });

  addEventListener('load', () => {
    net();
    navigator.serviceWorker.register(base + 'sw.js', { scope: base }).then(reg => {
      const ask = w => w && w.postMessage({ type: 'ready?' });
      if (reg.active) {
        ask(reg.active);
        // تحديث المحفوظ في الخلفية مرة كل 12 ساعة لما يكون فيه نت
        let last = 0; try { last = +localStorage.getItem(KEY + '-refresh') || 0; } catch (err) {}
        if (navigator.onLine && Date.now() - last > 12 * 3600e3) { reg.active.postMessage({ type: 'refresh' }); try { localStorage.setItem(KEY + '-refresh', Date.now()); } catch (err) {} }
      }
    }).catch(() => {});
  });
})();

/* 📲 التثبيت على الشاشة الرئيسية (زي مكتبة الحفظ): كل صفحة مادة ليها manifest.webmanifest وأيقونة في فولدرها.
   - أندرويد/كروم: شريط «ثبّتي» بيظهر لما المتصفح يسمح بالتثبيت.
   - آيفون/آيباد (سفاري): شريط بيشرح «مشاركة ⬆️ ← إضافة إلى الشاشة الرئيسية».
   - مش بيظهر لو الصفحة متثبتة ومفتوحة كتطبيق، ولو اتقفل بـ«لاحقًا» مش بيرجع قبل 14 يوم.
   - window.DK_INSTALL() بتفتحه في أي وقت (مثلًا من زرار في الصفحة). */
(function () {
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone() || location.protocol === 'file:') return;
  const KEY = 'dk-install-later:' + location.pathname.replace(/index\.html$/, '');
  const later = () => { try { return Date.now() - (+localStorage.getItem(KEY) || 0) < 14 * 864e5; } catch (e) { return false; } };
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const appName = () => { const m = document.querySelector('meta[name="apple-mobile-web-app-title"]'); return (m && m.content) || document.title.split(/[·|—-]/)[0].trim(); };
  let deferred = null, bar = null;

  const css = document.createElement('style');
  css.textContent = '.dk-inst{position:fixed;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top));z-index:10000;background:#fff;color:#2a2340;border-radius:18px;box-shadow:0 8px 28px rgba(0,0,0,.25);padding:10px 12px;display:flex;gap:10px;align-items:center;direction:rtl;font:600 14.5px/1.5 system-ui,sans-serif;max-width:560px;margin:auto}.dk-inst img{width:44px;height:44px;border-radius:12px;flex:none}.dk-inst .t{flex:1}.dk-inst .t b{display:block;font-size:15.5px}.dk-inst button{border:0;border-radius:12px;padding:8px 12px;font:700 14px system-ui,sans-serif;cursor:pointer}.dk-inst .go{background:#2a9d8f;color:#fff}.dk-inst .no{background:#f0ecf7;color:#555}@media print{.dk-inst{display:none}}';
  document.head.appendChild(css);

  function show(force) {
    if (bar || standalone() || (!force && later())) return;
    const icon = (document.querySelector('link[rel="apple-touch-icon"]') || {}).href || '';
    bar = document.createElement('div'); bar.className = 'dk-inst';
    const txt = deferred ? `ثبّتيها على الشاشة الرئيسية: بتفتح زي التطبيق وبتشتغل من غير نت.`
      : ios ? `على الآيفون: اضغطي زرار المشاركة <b style="display:inline">⬆️</b> تحت، وبعدين «إضافة إلى الشاشة الرئيسية» ➕`
      : `من قائمة المتصفح ⋮ اختاري «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».`;
    bar.innerHTML = `${icon ? `<img src="${icon}" alt="">` : ''}<div class="t"><b>📲 ${appName()}</b>${txt}</div>${deferred ? '<button class="go">ثبّتي</button>' : ''}<button class="no">${deferred ? 'لاحقًا' : 'تمام'}</button>`;
    document.body.appendChild(bar);
    const go = bar.querySelector('.go');
    if (go) go.onclick = async () => { const d = deferred; close(); if (d) { d.prompt(); try { await d.userChoice; } catch (e) { } } deferred = null; };
    bar.querySelector('.no').onclick = () => { try { localStorage.setItem(KEY, Date.now()); } catch (e) { } close(); };
  }
  function close() { if (bar) { bar.remove(); bar = null; } }
  window.DK_INSTALL = () => show(true);

  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; setTimeout(() => show(false), 2500); });
  addEventListener('appinstalled', () => { deferred = null; close(); });
  if (ios) addEventListener('load', () => setTimeout(() => show(false), 4000));
})();
