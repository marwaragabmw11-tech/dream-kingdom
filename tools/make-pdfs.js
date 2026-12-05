/* يصنع ملف PDF جاهزًا لكل ورقة تمارين/امتحان في صفحة مادة، بنفس شكل ورقة الطباعة + نموذج الإجابة في آخرها.
   الاستخدام (من جذر المستودع، والخادم المحلي شغّال على 8765):
     NODE_PATH=$(npm root -g) node tools/make-pdfs.js ict
   الصفحة لازم تعرّف window.PRINTABLES() و window.PRINT_FN(qs, title, sub). الملفات تُحفظ في <المادة>/pdf/<id>.pdf */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const subj = process.argv[2]; if (!subj) { console.error('usage: make-pdfs.js <subject-folder>'); process.exit(1); }
const out = path.join(__dirname, '..', subj, 'pdf'); fs.mkdirSync(out, { recursive: true });
(async () => {
  const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const ctx = await br.newContext({ serviceWorkers: 'block' });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:8765/${subj}/`, { waitUntil: 'load' }); await p.waitForTimeout(800);
  const list = await p.evaluate(() => window.PRINTABLES().map(x => ({ id: x.id, title: x.title, n: x.qs.length })));
  await p.emulateMedia({ media: 'print' });
  let total = 0;
  for (const it of list) {
    await p.evaluate(id => { const x = window.PRINTABLES().find(y => y.id === id); window.PRINT_FN(x.qs, x.title, x.sub);
      const sh = document.getElementById('pwSheet'); sh.classList.remove('pwNoKey');           /* نموذج الإجابة في آخر صفحة */
      const nm = sh.querySelectorAll('.pwName span'); if (nm[1]) nm[1].textContent = nm[1].textContent.replace(/[:：].*$/, ': ………………'); /* بدون تاريخ الصنع */
    }, it.id);
    await p.waitForTimeout(150);
    const f = path.join(out, it.id + '.pdf');
    await p.pdf({ path: f, format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' } });
    const sz = fs.statSync(f).size; total += sz;
    console.log(it.id.padEnd(10), String(it.n).padStart(3), 'q', (sz / 1024).toFixed(0).padStart(5), 'KB ', it.title);
  }
  console.log(list.length, 'files', (total / 1048576).toFixed(1), 'MB');
  await br.close();
})();
