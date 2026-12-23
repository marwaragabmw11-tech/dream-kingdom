(function () {
  const post = x => `<rect x="${x}" y="46" width="14" height="48" rx="4" fill="#a9643a"/>`;
  const band = (x, hs) => `<rect x="${x}" y="4" width="240" height="132" rx="14" fill="#fffaf0" stroke="#b9b3cc" stroke-width="2"/>` + hs.map(h => `<path d="M${x + 34} 70Q${x + 120} ${70 + h} ${x + 206} 70" fill="none" stroke="#e39b00" stroke-width="3"/>`).join('') + post(x + 24) + post(x + 202);
  const lens = (x, dark) => `<rect x="${x}" y="4" width="240" height="156" rx="14" fill="#eef7fc" stroke="#b9b3cc" stroke-width="2"/><path d="M${x + 62} 88H${x + 178}L${x + 214} 148H${x + 26}Z" fill="${dark ? '#33323a' : '#fff'}" stroke="#77738a" stroke-width="2"/><path d="M${x + 84} 44H${x + 156}L${x + 122} 116H${x + 118}Z" fill="#ffd54a" opacity=".75"/><circle cx="${x + 120}" cy="117" r="4" fill="#ff8a00"/><ellipse cx="${x + 120}" cy="42" rx="42" ry="15" fill="#d6f0fb" stroke="#4c4a5a" stroke-width="5"/><path d="M${x + 78} 44L${x + 34} 58" stroke="#4c4a5a" stroke-width="9" stroke-linecap="round"/>`;
  const num = (x, y, n) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="800" fill="#26243a" font-family="sans-serif">${n}</text>`;
  window.MOCFG = { key: 'sci-nov', printSub: 'Science · Primary 4 · Term 1 · El-Moasser November Test',
    figs: { bands: `<svg viewBox="0 0 500 166" role="img" aria-label="Figure 1: a rubber band with a big vibration. Figure 2: a rubber band with a small vibration.">${band(4, [-104, -70, -35, 0, 35, 70, 104])}${band(256, [-22, -8, 8, 22])}${num(124, 160, '1')}${num(376, 160, '2')}</svg>`,
      paper: `<svg viewBox="0 0 500 190" role="img" aria-label="Figure 1: a magnifying glass focusing sunlight on black paper. Figure 2: the same on white paper.">${lens(4, 1)}${lens(256, 0)}${num(124, 184, '1')}${num(376, 184, '2')}</svg>` },
    intro: '🧪 أسئلة <b>المعاصر على اختبار شهر نوفمبر</b> (الضوء والصوت): ثلاثة اختبارات وتمارين كتاب الأداءات والتقييمات، بالترجمة وبإجابات الكتاب النموذجية وصيغ أخرى مقبولة.',
    groups: [['tests', 'November tests', 'نماذج اختبار نوفمبر'], ['exer', 'Exercises on the second month', 'تمارين الشهر الثاني من كتاب الأداءات والتقييمات']] };
})();
