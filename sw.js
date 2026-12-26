/* مملكة أمينة للمذاكرة — شغل من غير إنترنت (Service Worker)
   الملف ده متولّد تلقائي من tools/sw.template.js بالأمر: python3 tools/build-offline.py — متعدّليهوش بإيدك.
   الفكرة: أول مرة الصفحة تتفتح والنت شغال، كل ملفات صفحات المذاكرة بتتحفظ على الجهاز.
   بعد كده: لو فيه نت بناخد أحدث نسخة (ونحدّث المحفوظ)، ولو مفيش نت بنفتح من المحفوظ. */
const VERSION = '9908227265';
const CACHE = 'amina-study-' + VERSION;
const FONTS = 'amina-fonts';
const FILES = [
"./",
"arabic/a1.js",
"arabic/a2.js",
"arabic/a3.js",
"arabic/a_book.js",
"arabic/a_rev.js",
"arabic/aengine.js",
"arabic/alearn.js",
"arabic/aprint.js",
"arabic/astories.js",
"arabic/avocab.js",
"arabic/index.html",
"arabic/manifest.webmanifest",
"arabic/summary.js",
"arabic/teach.js",
"english/e1.js",
"english/e2.js",
"english/e3.js",
"english/e4.js",
"english/eengine.js",
"english/elearn.js",
"english/eshuf.js",
"english/index.html",
"english/manifest.webmanifest",
"english/moasser/cfg.js",
"english/moasser/exams1.js",
"english/moasser/exams2.js",
"english/moasser/index.html",
"english/moasser/units.js",
"english/summary.js",
"english/teach.js",
"icons/arabic-192.png",
"icons/arabic-512.png",
"icons/english-192.png",
"icons/english-512.png",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/ict-192.png",
"icons/ict-512.png",
"icons/kingdom-192.png",
"icons/kingdom-512.png",
"icons/lessons-192.png",
"icons/lessons-512.png",
"icons/math-192.png",
"icons/math-512.png",
"icons/religion-192.png",
"icons/religion-512.png",
"icons/science-192.png",
"icons/science-512.png",
"icons/social-192.png",
"icons/social-512.png",
"ict/ict_ar.js",
"ict/iengine.js",
"ict/index.html",
"ict/lessons.js",
"ict/manifest.webmanifest",
"ict/q1.js",
"ict/q2.js",
"ict/q3.js",
"ict/summary.js",
"ict/teach.js",
"index.html",
"manifest.webmanifest",
"math/engine.js",
"math/img/cake.webp",
"math/img/face.webp",
"math/img/japan.webp",
"math/img/mishmish.webp",
"math/img/u1.webp",
"math/img/u2.webp",
"math/img/u3.webp",
"math/img/u4.webp",
"math/img/u5.webp",
"math/img/u6.webp",
"math/img/u7.webp",
"math/img/u8.webp",
"math/index.html",
"math/learn.js",
"math/learn_en.js",
"math/manifest.webmanifest",
"math/moasser/auto.js",
"math/moasser/cfg.js",
"math/moasser/cum1.js",
"math/moasser/cum2.js",
"math/moasser/ex1.js",
"math/moasser/ex2.js",
"math/moasser/index.html",
"math/moasser/month.js",
"math/moasser/rev1.js",
"math/moasser/rev2.js",
"math/mprint.js",
"math/q1.js",
"math/q2.js",
"math/q3.js",
"math/q4.js",
"math/q5.js",
"math/qm1.js",
"math/qm2.js",
"math/steps_en.js",
"math/summary.js",
"math/teach.js",
"math/times.js",
"religion/index.html",
"religion/manifest.webmanifest",
"religion/r1.js",
"religion/r2.js",
"religion/r3.js",
"religion/rengine.js",
"religion/rlearn.js",
"religion/rprint.js",
"religion/rquran.js",
"religion/rshuf.js",
"religion/summary.js",
"religion/teach.js",
"science/bank.js",
"science/bank_ar.js",
"science/index.html",
"science/lessons/art.js",
"science/lessons/art2.js",
"science/lessons/book.js",
"science/lessons/book_1.js",
"science/lessons/book_2.js",
"science/lessons/book_3.js",
"science/lessons/book_4.js",
"science/lessons/book_5.js",
"science/lessons/book_6.js",
"science/lessons/book_7.js",
"science/lessons/book_8.js",
"science/lessons/book_story.js",
"science/lessons/book_sum.js",
"science/lessons/ch1.js",
"science/lessons/ch2.js",
"science/lessons/ch3.js",
"science/lessons/ch4.js",
"science/lessons/ch5.js",
"science/lessons/ch6.js",
"science/lessons/ch7.js",
"science/lessons/ch8.js",
"science/lessons/index.html",
"science/lessons/kit.js",
"science/lessons/manifest.webmanifest",
"science/lessons/teach.js",
"science/lessons/tools.js",
"science/lessons/weekly.js",
"science/manifest.webmanifest",
"science/moasser/cfg.js",
"science/moasser/data.js",
"science/moasser/index.html",
"science/sprint.js",
"shared/ink.js",
"shared/moasser.css",
"shared/moasser.js",
"shared/offline.js",
"shared/print.js",
"shared/teach.js",
"shared/uexam_ar.js",
"shared/unitsum.js",
"social/img/explorer.webp",
"social/img/m1books.webp",
"social/img/m1farmer.webp",
"social/img/m1map.webp",
"social/img/m2alex.webp",
"social/img/m2civil.webp",
"social/img/m2coast.webp",
"social/img/m2factory.webp",
"social/img/m2library.webp",
"social/img/m2police.webp",
"social/img/m2train.webp",
"social/img/su1.webp",
"social/img/su2.webp",
"social/img/su3.webp",
"social/img/w14azhar.webp",
"social/img/w6house.webp",
"social/img/w6lamp.webp",
"social/img/w7field.webp",
"social/img/w7market.webp",
"social/img/w7quake.webp",
"social/img/w8drone.webp",
"social/img/w9damietta.webp",
"social/img/xface.webp",
"social/index.html",
"social/manifest.webmanifest",
"social/s1.js",
"social/s2.js",
"social/s3.js",
"social/sengine.js",
"social/slearn.js",
"social/sm1.js",
"social/sm2.js",
"social/sm3.js",
"social/spics.js",
"social/sprint.js",
"social/summary.js",
"social/teach.js",
"study-kingdom/data.js",
"study-kingdom/game.js",
"study-kingdom/index.html",
"study-kingdom/manifest.webmanifest",
"study-kingdom/words.js"
];
const NET_TIMEOUT = 3500;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // ملف ملف، علشان لو واحد فشل الباقي يتحفظ عادي
    await Promise.allSettled(FILES.map(f => c.add(new Request(f, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('amina-study-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
    const cs = await self.clients.matchAll({ includeUncontrolled: true });
    cs.forEach(c => c.postMessage({ type: 'offline-ready', version: VERSION }));
  })());
});

// الصفحة بتطلب «ready?» علشان تعرف إن الحفظ خلص، و«refresh» علشان نحدّث كل المحفوظ في الخلفية
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'ready?') e.waitUntil((async () => {
    const c = await caches.open(CACHE), keys = await c.keys();
    e.source && e.source.postMessage({ type: keys.length >= FILES.length * 0.9 ? 'offline-ready' : 'offline-partial', version: VERSION });
  })());
  if (d.type === 'refresh') e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(FILES.map(async f => { const r = await fetch(f, { cache: 'no-cache' }); if (r.ok) await c.put(f, r); }));
  })());
});

const timeout = (p, ms) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('timeout')), ms); p.then(v => { clearTimeout(t); res(v); }, err => { clearTimeout(t); rej(err); }); });
const isFont = u => u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
const isAsset = u => /\.(webp|png|jpe?g|gif|svg|mp3|wav|ogg|woff2?|pdf)$/i.test(u.pathname);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // الخطوط من جوجل: من المحفوظ الأول، ولو مش محفوظة نجيبها ونحفظها
  if (isFont(url)) {
    e.respondWith((async () => {
      const c = await caches.open(FONTS), hit = await c.match(req);
      if (hit) return hit;
      try { const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }
      catch (err) { return new Response('', { status: 200, headers: { 'Content-Type': 'text/css' } }); }
    })());
    return;
  }
  if (url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const page = () => { let p = url.pathname; if (!/\.[a-z0-9]+$/i.test(p)) p = p.replace(/\/?$/, '/index.html'); return c.match(new URL(p, url).href); };
    const cached = () => c.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? page() : null));
    // الصور: من المحفوظ الأول (مش بتتغير كتير)
    if (isAsset(url)) {
      const hit = await cached();
      if (hit) return hit;
      const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r;
    }
    // الصفحات والسكريبتات: أحدث نسخة من النت، ولو مفيش نت (أو بطيء) من المحفوظ
    try {
      const r = await timeout(fetch(req, { cache: 'no-cache' }), NET_TIMEOUT);
      if (r.ok) c.put(req, r.clone());
      return r;
    } catch (err) {
      // «…/arabic» من غير «/» في الآخر: نحوّلها لـ«…/arabic/» علشان مسارات الملفات تشتغل
      if (req.mode === 'navigate' && !/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith('/')) return Response.redirect(url.pathname + '/' + url.search, 302);
      const hit = await cached();
      if (hit) return hit;
      if (req.mode === 'navigate') return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;text-align:center;padding:40px" dir="rtl"><h2>📴 مفيش إنترنت</h2><p>الصفحة دي لسه ماتحفظتش على الجهاز. افتحيها مرة والنت شغال، وبعد كده هتشتغل من غير نت.</p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      throw err;
    }
  })());
});
