/* 🧮 شرح تلقائي بالعربي للأسئلة المتكررة (قيمة مكانية، تقريب، وحدات، عمليات…).
   MO.auto(q) => { ar: الشرح, val: الناتج المحسوب } — وبيتستخدم كمان في مراجعة الإجابات (tools/check-moasser-math.js) */
(function () {
  const N = s => +String(s).replace(/,/g, ''), F = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const PN = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions', 'ten millions', 'hundred millions', 'milliards'];
  const PA = ['الآحاد', 'العشرات', 'المئات', 'الآلاف', 'عشرات الآلاف', 'مئات الآلاف', 'الملايين', 'عشرات الملايين', 'مئات الملايين', 'المليارات'];
  const D = '\\d[\\d,]*';
  /* حساب تعبير بترتيب العمليات، مع خطوات */
  const ev = e => { const x = e.replace(/,/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); if (!/^[\d\s()+*\/.-]+$/.test(x)) return null; try { return Function('return (' + x + ')')(); } catch (e) { return null; } };
  MO.evalExpr = ev;
  const steps = e => {
    const out = []; let s = e.replace(/,/g, '').replace(/\s+/g, ' ').trim(); const go = (re) => { const m = s.match(re); if (!m) return false; const v = ev(m[0]); if (v === null || v % 1) return false; out.push(F2(m[0]) + ' = ' + F(v)); s = s.slice(0, m.index) + v + s.slice(m.index + m[0].length); return true; };
    const F2 = t => t.replace(/\d+/g, F); let g = 0;
    while (g++ < 14) {
      const p = s.match(/\(([^()]+)\)/);
      if (p) { let a = p[1].trim(); if (/^\d+$/.test(a)) { s = s.replace(p[0], a); continue; } const m = a.match(/\d+ [×÷] \d+/) || a.match(/\d+ [+−] \d+/); const v = ev(m[0]); out.push(F2(m[0]) + ' = ' + F(v)); a = a.replace(m[0], v); s = s.replace(p[0], '(' + a + ')'); continue; }
      if (go(/\d+ [×÷] \d+/)) continue; if (go(/\d+ [+−] \d+/)) continue; break;
    }
    return out;
  };
  const FAC = { mm: ['L', 1], cm: ['L', 10], centimeters: ['L', 10], dm: ['L', 100], m: ['L', 1000], meters: ['L', 1000], km: ['L', 1e6], kilometers: ['L', 1e6], g: ['M', 1], grams: ['M', 1], kg: ['M', 1000], kilograms: ['M', 1000], kilogram: ['M', 1000], ton: ['M', 1e6], tons: ['M', 1e6], ml: ['C', 1], milliliters: ['C', 1], l: ['C', 1000], liter: ['C', 1000], liters: ['C', 1000], seconds: ['T', 1], minutes: ['T', 60], minute: ['T', 60], hours: ['T', 3600], hour: ['T', 3600], days: ['T', 86400], day: ['T', 86400], weeks: ['T', 604800], week: ['T', 604800] };
  const u = x => FAC[String(x).toLowerCase()];
  const UN = Object.keys(FAC).sort((a, b) => b.length - a.length).join('|');
  const rel = (a, b) => { const x = u(a), y = u(b); if (x[1] === y[1]) return ''; const [big, sm] = x[1] > y[1] ? [a, b] : [b, a]; return `1 ${big.replace(/s$/, '')} = ${F(u(big)[1] / u(sm)[1])} ${sm}`; };
  const gcd = (a, b) => b ? gcd(b, a % b) : a, facs = n => { const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; };
  const nz = s => String(s).replace(/,(?=\d{3})/g, '').replace(/[ .]/g, '').replace(/s$/, '').toLowerCase();
  /* الشرح يظهر فقط لو ناتجه مطابق للإجابة */
  MO.autoAr = q => {
    let r = null; try { r = MO.auto(q); } catch (e) {} if (!r) return '';
    if (r.val === undefined || r.val === null) return r.ar;
    const al = q.k === '?' ? [[q.o[q.a]]] : q.a, vs = Array.isArray(r.val) ? r.val : [r.val];
    return vs.length === al.length && vs.every((x, i) => al[i].some(y => nz(y) === nz(x) || nz(y).replace(/[a-z²]+$/, '') === nz(x))) ? r.ar : '';
  };
  MO.auto = q => {
    let t = (q.q || '').replace(/_(\d)_/g, '$1').replace(/<br>/g, ' '), m; const has = r => r.test(t);
    const R = (ar, val) => ({ ar, val });
    if (q.k === 'A') return null;
    if ((m = t.match(new RegExp(`value of (?:the )?digit (\\d) in (?:the number )?(${D})(?: is| equals)? ___`))) && !/times/.test(t)) {
      const n = m[2].replace(/,/g, ''), i = n.length - 1 - n.indexOf(m[1]);
      return /place value/.test(t) ? R(`${m[2]}: الرقم ${m[1]} في خانة ${PA[i]} (${PN[i]}).`, PN[i]) : R(`الرقم ${m[1]} في خانة ${PA[i]}، يبقى قيمته ${F(+m[1] * 10 ** i)}.`, +m[1] * 10 ** i);
    }
    if (m = t.match(/underlined digit in (?:the number )?/)) { const x = q.q.match(/([\d,]*)_(\d)_([\d,]*)/), i = x[3].replace(/,/g, '').length; return R(`الرقم ${x[2]} بعده ${i} أرقام، يبقى خانته ${PA[i]} (${PN[i]}).`, PN[i]); }
    if (m = t.match(new RegExp(`digit ___ is in the (.+?) place in the number (${D})`)) || t.match(new RegExp(`lies in (ten thousand) in the number (${D})`))) { const nm = m[1].replace(/s$/, ''), i = PN.findIndex(p => p.replace(/s$/, '') === nm), n = m[2].replace(/,/g, ''); return R(`عدّي من اليمين لحد خانة ${PA[i]}، هتلاقي ${n[n.length - 1 - i]}.`, +n[n.length - 1 - i]); }
    /* التقريب */
    if (/nearest/.test(t) && (m = t.match(/nearest (milliard|hundred thousand|ten thousand|million|thousand|hundred|ten|100)\b/)) && !/≈ [\d,]+ rounding|Which|smallest|largest|estimat/i.test(t) && (t.match(/___/g) || ['']).length === 1) {
      const p = { ten: 10, hundred: 100, 100: 100, thousand: 1000, 'ten thousand': 1e4, 'hundred thousand': 1e5, million: 1e6, milliard: 1e9 }[m[1]], n = N(t.match(/\d[\d,]*\d/)[0]), d = Math.floor(n / (p / 10)) % 10, v = Math.round(n / p) * p, i = Math.log10(p);
      return R(`بصّي للرقم اللي على يمين خانة ${PA[i]}: هو ${d}، ${d >= 5 ? '5 أو أكتر فنزوّد 1' : 'أقل من 5 فالخانة تفضل زي ما هي'}، والباقي أصفار: ${F(v)}.`, v);
    }
    /* المحيط والمساحة */
    const cm = '(\\d+) ?(?:cm|m|meters?|centimeters)(?![²\\w])', nums = [...t.matchAll(new RegExp(cm, 'g'))].map(x => +x[1]);
    if (/square/i.test(t) && !/rectang|walked|frame|figure/.test(t) && /perimeter|area|side length|length of (?:the|its) side|length of its side/i.test(t)) {
      const ar = (t.match(/area(?: is| of| whose)? (?:of )?(\d+) (?:cm²|m²|square)/) || t.match(/(?:whose )?area (?:is )?(\d+) (?:cm²|m²)/) || [])[1], ask = t.slice(0).replace(/^.*?(,|\.|\?) /, '');
      const pg = (t.match(/perimeter(?: of a square)?(?: whose)?(?: is| of)? (\d+)/) || [])[1];
      if (ar && /side length/.test(t)) { const s = Math.sqrt(ar); return R(`نسأل: أي عدد × نفسه = ${ar}؟ ${s} × ${s} = ${ar}، يبقى الضلع ${s}.`, s); }
      if (pg && /side/.test(t) && !/area/.test(t)) return R(`المربع 4 أضلاع متساوية: ${pg} ÷ 4 = ${pg / 4}.`, pg / 4);
      if (!ar && !pg && nums.length === 1 && !(/perimeter/i.test(t) && /area/i.test(t))) { const s = nums[0]; if (/perimeter/i.test(t)) return R(`محيط المربع = الضلع × 4: ${s} × 4 = ${4 * s}.`, 4 * s); if (/area/i.test(t)) return R(`مساحة المربع = الضلع × نفسه: ${s} × ${s} = ${s * s}.`, s * s); }
    }
    if (/rectang|garden|long and|flower/i.test(t) && !/square/.test(t.replace('square c', '').replace('square m', '')) && !(/perimeter/i.test(t) && /area/i.test(t))) {
      const ar = (t.match(/area(?: is| of)? (\d+)/) || [])[1];
      if (ar && nums.length) { const s = nums[0]; return R(`المساحة ÷ الضلع المعروف: ${ar} ÷ ${s} = ${ar / s}.`, ar / s); }
      if (nums.length === 2) { const [a, b] = nums; if (/perimeter/i.test(t)) return R(`المحيط = (الطول + العرض) × 2: (${a} + ${b}) × 2 = ${2 * (a + b)}.`, 2 * (a + b)); if (/area/i.test(t)) return R(`المساحة = الطول × العرض: ${a} × ${b} = ${a * b}.`, a * b); }
    }
    if (/^Width of a rectangle/.test(t)) return R('المساحة = الطول × العرض، فالعرض = المساحة ÷ الطول.');
    if (/[Pp]erimeter of the square = side/.test(t)) return R('المربع له 4 أضلاع متساوية، فنضرب في 4.', 4);
    if (/length \(?L\)? .*width|length is \(L\)|length L and/.test(t) || /length L/.test(t)) return R(/area/.test(t) ? 'المساحة = الطول × العرض.' : 'المحيط = (الطول + العرض) × 2.');
    /* العامل المشترك والعوامل */
    if (m = t.match(/G\.C\.F (?:of|for) (\d+) and (\d+)/) || t.match(/^(\d+) and (\d+): G\.C\.F/)) { const a = +m[1], b = +m[2], g = gcd(a, b); return R(`عوامل ${a}: ${facs(a).join('، ')}. وعوامل ${b}: ${facs(b).join('، ')}. أكبر عامل مشترك ${g}.`, g); }
    if (/common factor of all/.test(t)) return R('الرقم 1 عامل لكل الأعداد، لأن أي عدد = 1 × نفسه.', 1);
    if (/common multiple (?:of|for) all/.test(t)) return R('الصفر مضاعف لكل الأعداد، لأن أي عدد × 0 = 0.', 0);
    if (/only even prime|smallest (?:even )?prime/.test(t)) return R('2 هو أصغر عدد أولي والزوجي الوحيد، لأن عوامله 1 و2 فقط.', 2);
    if (/smallest odd prime/.test(t)) return R('3 هو أول عدد أولي فردي (1 مش أولي لأن له عامل واحد بس).', 3);
    if (/prime number has/.test(t)) return R('العدد الأولي له عاملان فقط: 1 ونفسه.', 2);
    const av = q.k === '?' ? q.o[q.a] : null, an = av && /^[\d,]+$/.test(av) ? N(av) : null;
    if (/is a prime number\.?\??$/.test(t) && an) return R(`${an} له عاملان فقط: 1 و${an}، يبقى أولي. الباقي له عوامل أكتر.`);
    if (/composite number/.test(t) && an) return R(`عوامل ${an}: ${facs(an).join('، ')}. أكتر من عاملين، يبقى مؤلَّف (composite).`);
    if (m = t.match(/(\d+) is a factor of ___/)) return R(`${m[1]} × ${an / m[1]} = ${an}، يبقى ${m[1]} عامل من عوامل ${an}.`, an % m[1] === 0 ? an : -1);
    if (m = t.match(/___ is (?:a|one of the) factors? of (?:the number )?(\d+)/)) return R(`${an} × ${m[1] / an} = ${m[1]}، يبقى ${an} عامل من عوامل ${m[1]}.`, m[1] % an === 0 ? an : -1);
    if (m = t.match(/factors of (?:the number )?(\d+)(?: are| is|\.)/i)) return R(`هاتي أزواج الضرب اللي ناتجها ${m[1]}: ${facs(+m[1]).filter(x => x * x <= m[1]).map(x => x + '×' + m[1] / x).join('، ')}.`, facs(+m[1]).join(', '));
    if (/are the factors of (\d+)/.test(t)) { const n = +t.match(/are the factors of (\d+)/)[1]; return R(`هاتي أزواج الضرب اللي ناتجها ${n}: ${facs(n).filter(x => x * x <= n).map(x => x + '×' + n / x).join('، ')}.`, facs(n).join(', ')); }
    if (m = t.match(/___ is a common factor of (\d+) and (\d+)/)) return R(`${an} × ${m[1] / an} = ${m[1]} و${an} × ${m[2] / an} = ${m[2]}.`, m[1] % an === 0 && m[2] % an === 0 ? an : -1);
    if ((m = t.match(/___ is (?:a|one of the) (?:common )?multiples? (?:of|for) (?:the number )?(\d+)(?: and (\d+))?/)) && an) return R(m[2] ? `${an} = ${m[1]} × ${an / m[1]} = ${m[2]} × ${an / m[2]}، يبقى مشترك للاتنين.` : `${an} = ${m[1]} × ${an / m[1]}، يبقى مضاعف للـ${m[1]}.`, an % m[1] || (m[2] && an % m[2]) ? -1 : an);
    if ((m = t.match(/(?:number )?(\d+) is a multiple of (?:the number )?___/)) && an) return R(`${m[1]} = ${an} × ${m[1] / an}.`, m[1] % an ? -1 : an);
    if ((m = t.match(/^(\d+) is not a multiple of ___/)) && an) return R(`${m[1]} مش بتقبل القسمة على ${an} من غير باقٍ.`, m[1] % an ? an : -1);
    if (m = t.match(/___ is not a multiple of (\d+)/) || t.match(/NOT a multiple of (\d+)/)) return R(`${an} ÷ ${m[1]} فيها باقٍ ${an % m[1]}، يبقى مش مضاعف.`, an % m[1] ? an : -1);
    if ((m = t.match(/^(\d+) is a common multiple of ___|number (\d+) is a common multiple/)) && av) { const n = +(m[1] || m[2]), [a, b] = av.split(' and ').map(Number); return R(`${n} = ${a} × ${n / a} = ${b} × ${n / b}.`, n % a || n % b ? -1 : av); }
    if (m = t.match(/multiples? of (?:the )?(?:number )?(\d+) are/)) return R(`عدّي بالقفز ${m[1]} في كل مرة.`);
    if (m = t.match(/multiples of the number ___/)) { const a = t.match(/\d+/g).map(Number); return R(`كلهم بيقبلوا القسمة على ${an}: ${a.map(x => x + ' = ' + an + ' × ' + x / an).join('، ')}.`, a.some(x => x % an) ? -1 : an); }
    if (m = t.match(/multiples of (?:the )?(?:number )?(\d+)/i)) return R(`عدّي بالقفز ${m[1]} في كل مرة، وخدي اللي في المدى المطلوب بس.`);
    /* أمثال */
    if (m = t.match(new RegExp(`(?:number )?(${D}) (?:is|equals|is equal to) ___ times (?:of |the number )?(${D})`)) ) { const v = N(m[1]) / N(m[2]); return R(`كام مرة ${m[2]} جوه ${m[1]}؟ ${m[1]} ÷ ${m[2]} = ${F(v)}.`, v); }
    if (m = t.match(new RegExp(`(?:number )?(${D}) (?:is|equals|is equal to) (\\d+) times (?:the number )?___`))) { const v = N(m[1]) / m[2]; return R(`${m[1]} ÷ ${m[2]} = ${v}، والتحقق ${m[2]} × ${v} = ${m[1]}.`, v); }
    if (m = t.match(new RegExp(`(\\d+) times (?:of )?(?:the )?number (${D})`))) { const v = m[1] * N(m[2]); return R(`times يعني ضرب: ${m[2]} × ${m[1]} = ${F(v)}.`, v); }
    if (m = t.match(/(\d+) times (?:the number )?___ (?:is|=) (\d+)/)) return R(`${m[2]} ÷ ${m[1]} = ${m[2] / m[1]}.`, m[2] / m[1]);
    /* خصائص */
    if (/propert|expresses/.test(t) && /[+×]/.test(t)) {
      if (/\b(\d+) \+ 0 = \1/.test(t)) return R('أي عدد + 0 = نفس العدد: خاصية العنصر المحايد الجمعي (additive identity).', 'additive identity');
      if (/\) \+ \d+ = \d+ \+ \(/.test(t)) return R('الأقواس بس اللي اتنقلت والترتيب زي ما هو: خاصية الدمج (associative).', 'associative');
      if (m = t.match(/(\d+) ([+×]) (\d+) = (\d+) [+×] (\d+)/)) if (m[1] === m[5] && m[3] === m[4]) return R('العددين بدّلوا أماكنهم: خاصية الإبدال (commutative).', 'commutative');
      if (/ \+ 0 = ___/.test(t)) return R('أي عدد + 0 = نفس العدد: خاصية العنصر المحايد (additive identity).');
    }
    if (/additive identity(?: element)? is|is the additive identity/.test(t)) return R('العنصر المحايد في الجمع هو 0، لأن أي عدد + 0 = نفسه.', 0);
    if (/multiplicative identity/.test(t) && !/=/.test(t)) return R('العنصر المحايد في الضرب هو 1، لأن أي عدد × 1 = نفسه.', 1);
    /* وحدات */
    if (/=/.test(t) && !/[×÷]|table|\d:\d/.test(t) && (/^___/.test(t) || !/[A-Za-z] = \d/.test(t) || /^[\d,]+ .* = \d/.test(t))) {
      const T = t.replace(/^.*?: (?=.*=)/, '').replace(/\ban? (week|day|hour)\b/gi, '1 $1').replace(/\btwo\b/g, '2').replace(/^A /, '1 ').replace(/[.?]$/, '');
      let [l, r] = T.split(' = '); if (r) {
        const grab = s => [...s.matchAll(new RegExp(`(___|${D}) (${UN})(?![\\w²])`, 'gi'))].map(x => [x[1], x[2]]);
        const a = grab(l), b = grab(r); let known = a, un = b; if (a.some(x => x[0] === '___')) { known = b; un = a; }
        if (known.length && un.length && known.every(x => x[0] !== '___') && un.every(x => x[0] === '___' && u(x[1])[0] === u(known[0][1])[0]) && !/ − /.test(l)) {
          const tot = known.reduce((s, x) => s + N(x[0]) * u(x[1])[1], 0); const vs = []; let rest = tot; un.forEach((x, i) => { const v = i === un.length - 1 ? rest / u(x[1])[1] : Math.floor(rest / u(x[1])[1]); vs.push(v); rest -= v * u(x[1])[1]; });
          const rs = [...new Set(known.map(k => rel(k[1], un[un.length - 1][1])).concat(un.length > 1 ? [rel(un[0][1], un[1][1])] : []).filter(Boolean))];
          const sm = u(known[0][1])[1] < u(un[0][1])[1];
          const work = un.length === 1 ? (known.length > 1 ? known.map(k => F(N(k[0]) * u(k[1])[1] / u(un[0][1])[1])).join(' + ') + ' = ' + F(vs[0]) : sm ? `${known[0][0]} ÷ ${F(u(un[0][1])[1] / u(known[0][1])[1])} = ${F(vs[0])}` : `${known[0][0]} × ${F(u(known[0][1])[1] / u(un[0][1])[1])} = ${F(vs[0])}`) : un.map((x, i) => F(vs[i]) + ' ' + x[1]).join(' و');
          return R(`افتكري: ${rs.join('، و')}. يبقى ${work}.`, vs.length > 1 ? vs : vs[0]);
        }
      }
    }
    if (m = t.match(new RegExp(`How many (${UN}) (?:are |are there )?in (?:the )?(?:number )?(.+?)\\?`, 'i'))) { const k = [...m[2].matchAll(new RegExp(`(${D}) (${UN})(?![\\w²])`, 'gi'))]; if (k.length) { const f = u(m[1])[1], v = k.reduce((s, x) => s + N(x[1]) * u(x[2])[1], 0) / f, rs = [...new Set(k.map(x => rel(x[2], m[1])).filter(Boolean))]; return R(`افتكري: ${rs.join('، و')}. ${k.length > 1 ? k.map(x => F(N(x[1]) * u(x[2])[1] / f)).join(' + ') + ' = ' : ''}${F(v)}.`, v); } }
    if ((m = t.match(new RegExp(`(${D}) ÷ (${D}) = (${D})`))) && /dividend|divisor|quotient/.test(t)) return R(`المقسوم (dividend) هو ${m[1]}، والمقسوم عليه (divisor) بعد علامة ÷ هو ${m[2]}، والناتج (quotient) هو ${m[3]}.`);
    if (m = t.match(new RegExp(`(${D}) × (${D}) = (${D}), then \\3 ÷ \\2 = ___`))) return R(`القسمة عكس الضرب: ${m[1]} × ${m[2]} = ${m[3]}، يبقى ${m[3]} ÷ ${m[2]} = ${m[1]}.`, N(m[1]));
    if (m = t.match(new RegExp(`product of (${D}) × (${D}) is`))) t = `${m[1]} × ${m[2]} = ___`;
    if (m = t.match(new RegExp(`emainder of:? (${D}) ÷ (${D}) is`))) { const a = N(m[1]), b = N(m[2]), v = Math.floor(a / b); return R(`${b} × ${v} = ${b * v}، والباقي ${a} − ${b * v} = ${a % b}.`, a % b); }
    const G = { ones: 1, tens: 10, hundreds: 100, thousands: 1e3, millions: 1e6 };
    if (m = t.match(new RegExp(`^(${D}|___) ?(ones|tens|hundreds|thousands)? = (${D}|___) ?(ones|tens|hundreds|thousands|millions)?\\.?$`))) if (m[2] || m[4]) { const ga = G[m[2]] || 1, gb = G[m[4]] || 1, v = m[1] === '___' ? N(m[3]) * gb / ga : N(m[1]) * ga / gb, n = m[1] === '___' ? N(m[3]) * gb : N(m[1]) * ga; return R(`العدد كله ${F(n)}${(m[1] === '___' ? ga : gb) > 1 ? `، ونقسمه على ${F(m[1] === '___' ? ga : gb)}` : ''} يبقى ${F(v)}.`, v); }
    if (m = t.match(new RegExp(`How many (tens|hundreds) (?:are |are there )?in the number (${D})`))) return R(`${m[2]} ÷ ${G[m[1]]} = ${F(N(m[2]) / G[m[1]])}. يعني شيلي ${m[1] === 'tens' ? 'صفر' : 'صفرين'}.`, N(m[2]) / G[m[1]]);
    /* bar model */
    if (q.fig && /^bar:/.test(q.fig)) { const [a, b, c] = q.fig.slice(4).split(';').map(x => x.trim()), n = x => /^[\d,]+$/.test(x) ? N(x) : null; if (n(a) === null && n(b) !== null && n(c) !== null) return R(`الشريط الكبير = مجموع الجزئين: ${b} + ${c} = ${F(n(b) + n(c))}.`, n(b) + n(c)); const k = n(b) ?? n(c); if (n(a) !== null && k !== null && (n(b) === null || n(c) === null)) return R(`الجزء الناقص = الكل − الجزء المعروف: ${a} − ${F(k)} = ${F(n(a) - k)}.`, n(a) - k); }
    /* معادلات بحرف */
    const eq = t.match(new RegExp(`(${D}|\\b[A-Za-z]\\b) ([+−×]) (${D}|\\b[A-Za-z]\\b) = (${D})(?![\\d ]*[×÷+−(])`));
    if (eq && (/[A-Za-z]/.test(eq[1]) !== /[A-Za-z]/.test(eq[3]))) { const [, a, o, b, c] = eq, L = /[A-Za-z]/.test(a) ? a : b, k = N(L === a ? b : a), C = N(c); let v, w; if (o === '+') { v = C - k; w = `${c} − ${F(k)}`; } else if (o === '×') { v = C / k; w = `${c} ÷ ${F(k)}`; } else if (L === a) { v = C + k; w = `${c} + ${F(k)}`; } else { v = k - C; w = `${F(k)} − ${c}`; }
      return R(`${o === '−' && L === b ? 'العدد المطروح' : 'بالعملية العكسية'}: ${L} = ${w} = ${F(v)}.`, v); }
    if (m = t.match(new RegExp(`(?:If|Find)?:? ?\\b([a-zA-Z]) = (${D}) ([+−×]) (${D})(?:, then|$| = ___)`))) { const v = ev(m[2] + m[3] + m[4]); return R(`${m[2]} ${m[3]} ${m[4]} = ${F(v)}.`, v); }
    if (m = t.match(/\ba × (\d+) = \1 × (\d+)|\b\d+ × (\d+) = a ×|(\d+) × a = (\d+) × \4/)) { const v = +(m[2] || m[3] || m[5]); return R('بالإبدال: نفس العددين في الطرفين، فالحرف = العدد الناقص.', v); }
    /* مقارنة */
    const cmp = t.match(/^(.+?) ___ (.+)$/); if (cmp && av && /^[<>=]$/.test(av)) { const a = ev(cmp[1].replace(/[−]/g, '−')), b = ev(cmp[2]); if (a !== null && b !== null) return R(`${F(a)} ${a > b ? 'أكبر من' : a < b ? 'أصغر من' : 'يساوي'} ${F(b)}.`, a > b ? '>' : a < b ? '<' : '='); }
    /* عمليات حسابية: expr = ___ أو طرف ناقص */
    if (m = t.match(/((?:\(|\d)[\d,\s()+×÷−]*[\d)]) = ___ (?:R ___|, remainder ___|and remainder ___)/)) { const [a, b] = m[1].split('÷').map(N); const v = Math.floor(a / b); return R(`${b} × ${F(v)} = ${F(b * v)}، والباقي ${F(a)} − ${F(b * v)} = ${a % b}.`, [v, a % b]); }
    const sides = t.replace(/^.*?(?:: |to divide |product |find )(?=[\d(_])/, '').replace(/[.?]$/, '').split(' = ');
    if (sides.length === 2 && (t.match(/___/g) || []).length === 1) {
      const s0 = sides[0].trim(), s1 = sides[1].trim();
      if (s1 === '___' || s0 === '___') { const e = s1 === '___' ? s0 : s1, v = ev(e); if (v !== null) {
        const ops = (e.match(/[+−×÷]/g) || []);
        if (v % 1) { const [a, b] = e.split('÷').map(N); return R(`${b} × ${Math.floor(v)} = ${b * Math.floor(v)}، والباقي ${a - b * Math.floor(v)}.`, `${Math.floor(v)} R ${a - b * Math.floor(v)}`); }
        if (/^\(?[1-9][0-9]?0*(,000)*[\s\S]*\+/.test(e) && ops.every(o => o === '+' || o === '×') && ops.length > 1 && v > 1000) return R(`حطّي كل جزء في خانته، والخانة الناقصة صفر: ${F(v)}.`, v);
        if (ops.length === 1) { const [a, b] = e.split(/[+−×÷]/).map(N), o = ops[0];
          if (o === '×' && (a === 0 || b === 0)) return R('أي عدد × 0 = 0.', 0); if (o === '×' && (a === 1 || b === 1)) return R('أي عدد × 1 = نفس العدد.', v); if (o === '+' && b === 0) return R('أي عدد + 0 = نفس العدد.', v);
          if (o === '×' && (/0$/.test(a) || /0$/.test(b))) { const z = x => String(x).match(/0*$/)[0].length, n = z(a) + z(b), x = a / 10 ** z(a), y = b / 10 ** z(b); return R(`اضربي ${x} × ${y} = ${x * y}، وبعدين رجّعي ${n === 1 ? 'الصفر' : n === 2 ? 'الصفرين' : 'الـ' + n + ' أصفار'}: ${F(v)}.`, v); }
          if (o === '×') { const [L, S] = a > b ? [a, b] : [b, a]; if (S < 10) { const p = String(L).split('').map((d, i, A) => d * 10 ** (A.length - 1 - i)).filter(Boolean); return R(`فكّي ${F(L)}: ${p.map(x => `(${F(x)} × ${S})`).join(' + ')} = ${p.map(x => F(x * S)).join(' + ')} = ${F(v)}.`, v); } }
          if (o === '÷') return R(`${F(a)} ÷ ${F(b)} = ${F(v)}. اتأكدي بالضرب: ${F(v)} × ${F(b)} = ${F(a)}.`, v);
          if (o === '−') return R(`${F(a)} − ${F(b)} = ${F(v)}. اتأكدي بالجمع: ${F(v)} + ${F(b)} = ${F(a)}.`, v);
          return R(`رصّي الأرقام تحت بعض من ناحية الآحاد واجمعي: ${F(v)}.`, v); }
        return R(`بالترتيب: ${/\(/.test(e) ? 'الأقواس، ثم ' : ''}× و÷، ثم + و−. ${steps(e).join(' ← ')}.`, v); } }
      const other = s0.includes('___') ? s1 : s0, own = s0.includes('___') ? s0 : s1, tv = ev(other);
      if (tv !== null) { for (const c of [av && N(av), q.k === 'B' && N(q.a[0][0])]) if (c || c === 0) { const ok = ev(own.replace('___', c)) === tv, sw = own.replace('___', F(c)); return R(`الطرفين لازم يتساووا: ${sw} = ${other}${/[+×÷−]/.test(other) ? ` = ${F(tv)}` : ''}.`, ok ? c : -1); } }
    }
    /* الصيغة القياسية بالكلمات */
    if (/million|milliard/.test(t) && /standard form|in numbers|=|is ___/.test(t)) return R('اكتبي كل مجموعة 3 خانات لوحدها (ملايين | آلاف | آحاد)، ولو ناقصة كمّليها بأصفار.');
    if (/expanded form|Decompose/i.test(t)) return R('كل رقم × قيمته المكانية، والصفر مش بنكتبه، وبينهم علامة +.');
    if (/ is the compose|compose to|in standard form|standard form of the number:|in the standard form/.test(t) && (m = t.match(/[\d(][\d,\s()+×]*[\d)]/g))) { const v = ev(m.sort((a, b) => b.length - a.length)[0]); if (v) return R(`حطّي كل جزء في خانته، والخانة الناقصة صفر: ${F(v)}.`, v); }
    return null;
  };
})();
