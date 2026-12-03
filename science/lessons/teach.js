/* 👩‍🏫 شرح المدرّسة — Science الصف الرابع، الترم الأول (28 درسًا)
   الشرح بالعربية الفصحى المبسّطة، والمصطلحات بالإنجليزية كما في الكتاب (المسيها لتسمعيها)،
   و«هكذا تكتبين في الامتحان» بالإنجليزية من أسئلة الكتاب وبنك الأسئلة (science/bank.js).
   المفتاح: رقم الدرس كما في ch*.js ('1-1' … '8-2') — يُعرض أسفل الدرس المتحرك عبر shared/teach.js */
(function () {
  const E = t => `<i class="en">${t}</i>`;
  const Q = (q, a) => `<div class="examline"><span class="q">${q}</span>${a}</div>`;
  window.SCI_TEACH = {

  /* ================= Chapter 1: Nature in Our Surroundings ================= */
  '1-1': {
    goal: `ستفرّقين بين ${E('living organisms')} (الكائنات الحية) و${E('non-living things')} (الأشياء غير الحية)، وتعرفين أين تعيش الكائنات من حولنا ولماذا.`,
    why: 'لأن كل درس بعده في هذا الفصل يبدأ من هنا: كائن حي يعيش في مكان يناسب احتياجاته.',
    cards: [
      { k: 'explain', t: 'ثلاث علامات للحياة', h: `<p>الكائن الحي يفعل ثلاثة أشياء: <b>يأكل ${E('eat')}، ويتنفس ${E('breathe')}، وينمو ${E('grow')}</b>.</p><div class="row"><div><span class="e">🐸🌻🐶</span><b>${E('Living')}</b><br>يأكل ويتنفس وينمو</div><div><span class="e">🪨💧🌬️</span><b>${E('Non-living')}</b><br>الصخر والماء والهواء: لا تأكل ولا تتنفس ولا تنمو</div></div>` },
      { k: 'explain', t: 'أين نجدها؟', h: `<ul><li>🌳 <b>قرب الحشائش والأشجار</b>: لأن فيها <b>طعامًا ومخبأ</b> (${E('food and shelter')}).</li><li>🪨 <b>تحت الحجارة</b>: التربة <b>رطبة</b> ${E('damp')}، فيحبها النمل والخنافس.</li><li>⛰️ <b>في ظل الصخور</b>: المكان بارد بعيد عن أشعة الشمس.</li><li>🏜️ حتى في الصحراء تعيش الكائنات: في الظل أو <b>تحت الأرض</b> حيث الجو أبرد.</li></ul>` },
      { k: 'picture', t: 'اختبار الأسئلة الثلاثة', h: `<p>أمام أي شيء اسألي ثلاثة أسئلة: هل يأكل؟ 🍽️ هل يتنفس؟ 🌬️ هل ينمو؟ 📏<br>ثلاث «نعم» ← <b>كائن حي</b>. أما «الماء» فنحتاجه للحياة، لكنه هو نفسه <b>ليس حيًّا</b>!</p>` },
      { k: 'act', t: 'حي أم غير حي؟', w: { type: 'sort', bins: ['🌱 Living', '🪨 Non-living'], items: [['frog', 0], ['tree', 0], ['ant', 0], ['sunflower', 0], ['rock', 1], ['water', 1], ['air', 1]] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>النبات كائن حي رغم أنه لا يمشي! هو ينمو ويتنفس ويصنع غذاءه.</li><li>الماء والهواء ضروريان للحياة، لكنهما <b>غير حيين</b>.</li></ul>` },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: Some living organisms prefer to live near grass and trees.', 'They find food and shelter there.') + Q('Why do some animals hide in burrows during hot weather?', 'To protect themselves from the sun’s heat.') + Q('Mention an example of a living organism that lives under rocks.', 'Ants, beetles or lizards.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('Living')} = يأكل + يتنفس + ينمو · يعيش حيث يجد ${E('food and shelter')}: الحشائش 🌳، تحت الحجارة 🪨، ظل الصخور ⛰️.</p>` }
    ],
    quiz: [
      { q: 'Which one is a living organism?', o: ['grasshopper', 'stone', 'air'], a: 0 },
      { q: 'Under a stone, the soil is:', o: ['damp', 'very hot'], a: 0, why: 'Damp = a little wet.' },
      { q: 'Animals live near trees because they find:', o: ['food and shelter', 'cold water only'], a: 0 }
    ]
  },

  '1-2': {
    goal: `ستتعلمين كيف <b>تلاحظين</b> ${E('observe')} مثل العلماء: بالعدسة المكبّرة ${E('magnifying glass')}، ثم تسجلين ما رأيتِ في ${E('record card')}.`,
    why: 'الملاحظة هي أول خطوة في العلم كله. والعدسة تكشف تفاصيل صغيرة لا تراها العين وحدها.',
    cards: [
      { k: 'explain', t: 'لاحظي ثلاثة أشياء', h: `<div class="row"><div><span class="e">🔷</span>${E('Shape')}<br>الشكل</div><div><span class="e">🎨</span>${E('Color')}<br>اللون</div><div><span class="e">📏</span>${E('Size')}<br>الحجم</div></div>` },
      { k: 'explain', t: 'كيف أستخدم العدسة؟', h: `<div class="row"><div><span class="e">🐜</span><b>شيء أستطيع تحريكه</b><br>العدسة قريبة من عيني، وأحرّك <b>الشيء</b> للأمام والخلف حتى تتضح الصورة.</div><div><span class="e">🌳</span><b>شيء لا أستطيع تحريكه</b><br>العدسة قريبة من عيني، وأحرّك <b>وجهي مع العدسة</b> حتى تتضح الصورة.</div></div><p>⚠️ <b>لا أنظر إلى الشمس أبدًا</b> بالعدسة، وألبس قفازًا لأحمي يدي من الأوساخ والجراثيم.</p>` },
      { k: 'explain', t: 'بطاقة التسجيل', h: `<ol><li>${E('Topic')}: الموضوع.</li><li>${E('Date')} و${E('Name')}: التاريخ واسمي.</li><li>ما وجدتُه: رسم بخطوط <b>رفيعة واضحة بلا تظليل</b> + جمل عن المكان والحجم والشكل واللون.</li><li>ما تعلّمتُه أو ما تساءلتُ عنه.</li></ol>` },
      { k: 'act', t: 'رتّبي بطاقة التسجيل', w: { type: 'order', items: ['Topic', 'Date and name', 'Sketch and sentences', 'What I learned or wondered'] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>الرسم العلمي <b>لا نظلّله</b>؛ خطوط رفيعة واضحة فقط.</li><li>في الشجرة الكبيرة أحرّك <b>وجهي</b> لا الشجرة 😄.</li></ul>` },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: We use a magnifying glass to examine the environment.', 'To see small details clearly (it makes things look bigger).') + Q('Mention three items you record on an observation record card.', 'The organism’s name, the date and the location (also its shape and colour).') + Q('Mention one safety rule when using a magnifying glass.', 'Never look directly at the Sun with it.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>👀 ${E('shape')} · ${E('color')} · ${E('size')} · 🔍 العدسة قرب العين · 🗂️ ${E('record card')}: موضوع، تاريخ، رسم، ما تعلمت.</p>` }
    ],
    quiz: [
      { q: 'If you cannot move the object, you move:', o: ['your face with the glass', 'the tree'], a: 0 },
      { q: 'Never look at ___ with a magnifying glass.', o: ['the Sun', 'a leaf'], a: 0 },
      { q: 'A science sketch is drawn with:', o: ['thin, clear lines', 'dark shading'], a: 0 }
    ]
  },

  '1-3': {
    goal: `ستتعلمين <b>التصنيف</b> ${E('classification')}: أن نجمع الكائنات المتشابهة في مجموعات حسب اللون والشكل، وتتعرفين على كائنات من بيئة مصر.`,
    why: 'العلماء يصنّفون ملايين الكائنات ليسهل عليهم دراستها، تمامًا كما ترتبين ألوانكِ في علبة.',
    cards: [
      { k: 'explain', t: 'ثلاث خطوات للتصنيف', h: `<div class="flow"><span>👀 ${E('Observe')}</span><em>←</em><span>🟰 ${E('Common points')}<br>ما يتشابه (له أرجل، له أجنحة)</span><em>←</em><span>≠ ${E('Differences')}<br>ما يختلف (الشكل، الحجم)</span><em>←</em><span>🗂️ ${E('Classify')}<br>أجمع المتشابه في مجموعة</span></div>` },
      { k: 'story', t: 'ديوي يرتّب الأصدقاء', h: `<p>وجد ديوي 💧 عند النيل: نخلة، وفراشة، وجرادة، وبطة، ونبات البردي. قال: «أولًا: <b>حيوانات</b> و<b>نباتات</b>». ثم نظر إلى الحيوانات: «من له <b>ست أرجل</b>؟» الفراشة والجرادة! هكذا صنع مجموعات داخل مجموعات 🗂️.</p>` },
      { k: 'explain', t: 'كائنات من مصر وأين تعيش', h: `<ul><li>${E('Hoopoe')} الهدهد: الحدائق والأراضي الزراعية.</li><li>${E('Sand cat')} قط الرمال: صحراء شرق النيل.</li><li>${E('Cattle egret')} أبو قردان: حوض النيل والحقول.</li><li>${E('Palm')} النخيل: الصحراء والواحات وحوض النيل.</li><li>${E('Lotus')} اللوتس و${E('Papyrus')} البردي: مستنقعات النيل والدلتا.</li></ul>` },
      { k: 'act', t: 'حيوان أم نبات؟', w: { type: 'sort', bins: ['🐾 Animals', '🌿 Plants'], items: [['hoopoe', 0], ['sand cat', 0], ['cattle egret', 0], ['palm', 1], ['lotus', 1], ['papyrus', 1], ['acacia', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('What is meant by classification?', 'Putting living organisms into groups by their similar characteristics.') + Q('Explain briefly the steps of classifying living organisms.', 'Observe them, find similar characteristics, then put them in groups.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('Observe')} ← ${E('common points')} ← ${E('differences')} ← ${E('classify')} 🗂️</p>` }
    ],
    quiz: [
      { q: '“Has 6 legs” is a:', o: ['common point', 'habitat'], a: 0 },
      { q: 'The lotus lives in:', o: ['wetlands of the Nile', 'dry deserts'], a: 0 },
      { q: 'Classification means:', o: ['putting organisms into groups', 'drawing a plant'], a: 0 }
    ]
  },

  '1-4': {
    goal: `ستعرفين كلمتين مهمتين جدًّا: ${E('habitat')} (الموطن) و${E('adaptation')} (التكيّف)، وتقارنين بين الصحراء وضفاف النيل.`,
    why: 'هاتان الكلمتان تفسّران لماذا لا نجد الضفدع في الصحراء، ولا الثعلب الصحراوي في الحقول؛ وتأتيان في الامتحان كثيرًا.',
    cards: [
      { k: 'explain', t: 'الموطن', h: `<p>${E('Habitat')} = المكان الذي يعيش فيه الكائن ويجد فيه <b>احتياجاته</b> (الطعام والماء والمأوى).</p><div class="row"><div><span class="e">🏞️</span><b>${E('Nile banks')}</b><br>ماء كثير · تربة رطبة ${E('moist')}<br>🐸 ${E('frog')} 🐝 ${E('bee')} 🍊 ${E('orange tree')}</div><div><span class="e">🏜️</span><b>${E('Desert')}</b><br>ماء قليل · تربة جافة · شمس حارة<br>🦊 ${E('fennec fox')} 🦎 ${E('lizard')} 🌳 ${E('acacia')}</div></div>` },
      { k: 'explain', t: 'التكيّف', h: `<p>${E('Adaptation')} = تغيّر في <b>أجزاء الجسم</b> أو <b>السلوك</b> يساعد الكائن على البقاء في مكانه.</p><ul><li>🌳 شجرة ${E('acacia')}: <b>أوراق صغيرة</b> تقلل فقد الماء، و<b>جذور عميقة</b> تصل إلى الماء.</li><li>🦎 السحلية: <b>لونها رملي</b> فتختبئ في الصحراء.</li></ul>` },
      { k: 'picture', t: 'تخيّلي البيت والمفتاح 🔑', h: `<p>الموطن مثل <b>البيت</b>، والتكيّف مثل <b>المفتاح</b> الذي يفتح هذا البيت. الضفدع معه مفتاح بيت النيل فقط؛ فإذا ذهب إلى الصحراء لا يستطيع العيش هناك!</p>` },
      { k: 'act', t: 'الصحراء أم النيل؟', w: { type: 'sort', bins: ['🏜️ Desert', '🏞️ Nile banks'], items: [['fennec fox', 0], ['jerboa', 0], ['acacia', 0], ['colocynth', 0], ['frog', 1], ['lotus', 1], ['orange tree', 1], ['water birds', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('What is meant by adaptation?', 'Changes in body parts or behaviour that help an organism survive.') + Q('Give reason: The roots of the acacia tree grow very deep.', 'To reach water deep underground in the dry desert.') + Q('Give reason: Some desert plants have small leaves.', 'To reduce water loss in the hot, dry desert.') + Q('What happens if we move a frog from the river to the desert?', 'It can’t find water and moist soil, so it dies.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🏠 ${E('habitat')} = المكان + الاحتياجات · 🔑 ${E('adaptation')} = جسم أو سلوك يساعد على البقاء · 🌳 الأكاسيا: أوراق صغيرة + جذور عميقة.</p>` }
    ],
    quiz: [
      { q: 'The desert is the habitat of the:', o: ['fennec fox', 'frog'], a: 0 },
      { q: 'Small leaves help the acacia to:', o: ['reduce water loss', 'catch insects'], a: 0 },
      { q: 'The soil along the Nile is:', o: ['moist', 'very dry'], a: 0 }
    ]
  },

  '1-5': {
    goal: 'ستعرفين كيف تعيش حيوانات الصحراء المصرية بذكاء: بأجسام خاصة وسلوك خاص.',
    why: 'أسئلة «علّل» عن الفنك واليربوع والجمل من أكثر أسئلة الفصل الأول في الامتحان.',
    cards: [
      { k: 'explain', t: 'تكيّف في الجسم', h: `<div class="row"><div><span class="e">🦊</span><b>${E('Fennec fox')}</b><br>👂 آذان كبيرة: تُخرج الحرارة الزائدة فتبرّد الجسم.<br>🐾 فرو سميك تحت القدمين: يحميهما من الرمل الساخن.</div><div><span class="e">🐭</span><b>${E('Jerboa')}</b><br>🦵 أرجل خلفية طويلة: يقفز كالكنغر فيتحرك بسرعة، ويقل وقت لمس الأرض الساخنة.</div></div>` },
      { k: 'explain', t: 'تكيّف في السلوك', h: `<ul><li>☀️ في النهار: تبقى في <b>جحور باردة</b> ${E('burrows')} تحت الأرض.</li><li>🌙 تنشط <b>ليلًا</b> حين تنخفض الحرارة.</li><li>🐪 ${E('Camel')}: يشرب كمية كبيرة من الماء مرة واحدة ويخزنها في جسمه.</li><li>بعض الحيوانات لا تكاد تشرب؛ تعيش على <b>الماء الموجود في طعامها</b>.</li></ul>` },
      { k: 'story', t: 'مكيّف الفنك', h: `<p>سأل ديوي 💧 الفنك: «لماذا أذناك كبيرتان هكذا؟» فضحك: «إنهما <b>مكيّف هوائي</b>! الحرارة تخرج منهما فيبرد جسمي. أما ابن عمي ثعلب الغابة فأذناه صغيرتان؛ لأن الغابة ليست حارة مثل الصحراء». 🦊❄️</p>` },
      { k: 'act', t: 'الجزء وفائدته', w: { type: 'match', pairs: [['big ears', 'lose body heat'], ['fur on the feet', 'protects from hot sand'], ['long back legs', 'jump fast'], ['active at night', 'avoid the heat'], ['drinks a lot at once', 'stores water']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: The fennec fox has large ears and fur on the soles of its feet.', 'Its ears lose body heat; the fur protects its feet from the hot sand.') + Q('Give reason: The hind legs of a jerboa are long.', 'To jump far and fast on the hot sand and escape enemies.') + Q('Give reason: Camels drink a large quantity of water at once.', 'Water is scarce in the desert, so it stores water in its body.') + Q('Compare: forest fox ears and fennec fox ears.', 'Forest fox: small ears. Fennec fox: very large ears that lose body heat.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🦊 آذان = تبريد · 🐾 فرو = حماية · 🐭 قفز سريع · 🕳️ جحر نهارًا 🌙 نشاط ليلًا · 🐪 تخزين الماء.</p>` }
    ],
    quiz: [
      { q: 'Big ears help the fennec fox to:', o: ['lose body heat', 'hear water'], a: 0 },
      { q: 'Many desert animals are active:', o: ['at night', 'at noon'], a: 0 },
      { q: 'What happens if the fennec fox had no fur on its feet?', o: ['its feet would burn on the hot sand', 'it would fly'], a: 0 }
    ]
  },

  '1-E': {
    goal: `ستتعرفين على ${E('scarab')} (الجعران): الخنفساء التي قدّسها المصري القديم، والتي تُسمّى «منظّف الصحراء».`,
    why: 'لتعرفي أن أصغر الكائنات لها دور كبير في حماية البيئة.',
    cards: [
      { k: 'explain', t: 'حارس البيئة', h: `<ul><li>يدحرج روث الحيوانات كرات، ويدفنها في التربة.</li><li>فيعطي التربة <b>غذاءً للنبات</b> 🌱.</li><li>ويقلل الأمراض لأن الروث لا يبقى على الأرض.</li><li>وفي الليل يهتدي بضوء <b>درب التبانة</b> ${E('Milky Way')} ليسير في خط مستقيم ✨.</li></ul>` },
      { k: 'exam', t: 'جملة تحفظينها', h: Q('Why are scarabs called guardians of the environment?', 'They bury dung in the soil, which feeds plants and prevents sickness.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🪲 ${E('scarab')} يدفن الروث ← تربة غنية 🌱 + أمراض أقل · يهتدي بالنجوم ✨.</p>` }
    ],
    quiz: [{ q: 'Scarabs find their way at night using:', o: ['the Milky Way', 'the Moon only'], a: 0 }]
  },

  /* ================= Chapter 2: How Insects Grow ================= */
  '2-1': {
    goal: `ستعرفين أول مرحلتين في حياة الحشرة: ${E('egg')} (البيضة) و${E('larva')} (اليرقة)، ومعنى ${E('molting')} (الانسلاخ).`,
    why: 'من يفهم البداية يفهم دورة الحياة كلها، وسيأتي في الامتحان: «علّل: اليرقة تأكل كثيرًا».',
    cards: [
      { k: 'explain', t: 'البيض', h: `<ul><li>تبدأ حشرات كثيرة حياتها من <b>بيضة</b>.</li><li>تضعها الأم غالبًا <b>على السطح السفلي للأوراق</b> 🍃.</li><li>الفراشة تختار النبات الذي <b>ستأكله صغارها</b>!</li><li>البيض <b>يختلف</b> في المكان والشكل واللون من حشرة لأخرى.</li></ul>` },
      { k: 'explain', t: 'اليرقة والانسلاخ', h: `<p>${E('Larva')} = الحشرة الصغيرة التي خرجت لتوّها من البيضة. <b>تأكل كثيرًا وتكبر بسرعة</b>؛ ونعرف مكانها من <b>ثقوب الأكل</b> في الأوراق.</p><p>${E('Molting')}: حين تكبر اليرقة يضيق جلدها، فتخلعه وتلبس جلدًا جديدًا أكبر؛ وتفعل ذلك <b>عدة مرات</b>.</p>` },
      { k: 'picture', t: 'مثل حذائكِ 👟', h: `<p>حين تكبر قدمكِ يضيق حذاؤكِ القديم فتشترين حذاءً أكبر. اليرقة تفعل الشيء نفسه مع <b>جلدها</b>! هذا هو ${E('molting')}.</p>` },
      { k: 'act', t: 'صح أم خطأ؟', w: { type: 'sort', bins: ['✅ True', '❌ False'], items: [['Larvae eat a lot', 0], ['Eggs are often under leaves', 0], ['A larva sheds its skin to grow', 0], ['All insect eggs look the same', 1], ['A larva never eats', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Define molting.', 'The larva sheds its old tight skin and grows a new, bigger one.') + Q('Explain: Newly hatched larvae eat large amounts of food.', 'To get energy and grow quickly; it stores food for the pupa stage, when it does not eat.') + Q('Are all insect eggs similar? Explain.', 'No. They differ in shape, colour and size by insect type.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🥚 ${E('egg')} تحت الورقة ← 🐛 ${E('larva')} تأكل وتكبر ← تخلع جلدها = ${E('molting')}.</p>` }
    ],
    quiz: [
      { q: 'The baby insect that comes out of the egg is the:', o: ['larva', 'pupa'], a: 0 },
      { q: 'Taking off the old skin is called:', o: ['molting', 'blooming'], a: 0 },
      { q: 'Many eggs are laid on the ___ of leaves.', o: ['underside', 'top'], a: 0 }
    ]
  },

  '2-2': {
    goal: `ستعرفين المرحلتين الأخيرتين: ${E('pupa')} (العذراء) و${E('adult insect')} (الحشرة البالغة)، وترتّبين دورة حياة الفراشة كاملة.`,
    why: 'سؤال «رتّبي مراحل دورة الحياة» و«قارني بين اليرقة والعذراء» يأتي في كل امتحان تقريبًا.',
    cards: [
      { k: 'explain', t: 'دورة الحياة', h: `<div class="flow"><span>🥚 ${E('Egg')}</span><em>←</em><span>🐛 ${E('Larva')}</span><em>←</em><span>🛌 ${E('Pupa')}</span><em>←</em><span>🦋 ${E('Adult')}</span></div><p>وهكذا تنمو أيضًا ${E('dung beetles')} و${E('bees')}.</p>` },
      { k: 'explain', t: 'العذراء: نائمة من الخارج، مشغولة من الداخل', h: `<ul><li>حين تتوقف اليرقة عن الأكل، تبحث عن مكان لتصير <b>عذراء</b>.</li><li>العذراء <b>لا تتحرك ولا تأكل</b>؛ تبدو كأنها نائمة.</li><li>لكن في داخلها يتحول الجسم من صغير إلى حشرة بالغة!</li><li>عند الخروج: ينشق ظهر العذراء، وتخرج الأجنحة <b>مجعّدة</b> ثم تنفرد بعد قليل.</li><li>الحشرة البالغة <b>تضع البيض</b> فتبدأ حياة جديدة 🔁.</li></ul>` },
      { k: 'story', t: 'ديوي ينتظر', h: `<p>رأى ديوي 💧 عذراء معلّقة تحت ورقة. انتظر يومًا ويومين.. لا شيء يتحرك! ظن أنها ماتت. وفي اليوم العاشر انشق ظهرها، وخرجت فراشة بأجنحة مجعّدة، ثم فردتها شيئًا فشيئًا وطارت 🦋. قال: «الصبر يصنع الأجنحة!»</p>` },
      { k: 'act', t: 'رتّبي دورة حياة الفراشة', w: { type: 'order', items: ['egg', 'larva', 'pupa', 'adult butterfly'] } },
      { k: 'act', t: 'اليرقة أم العذراء؟', w: { type: 'sort', bins: ['🐛 Larva', '🛌 Pupa'], items: [['eats a lot', 0], ['moves', 0], ['molts', 0], ['does not eat', 1], ['does not move', 1], ['body changes inside', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Compare the larva and the pupa (feeding – next stage).', 'Larva: eats a lot → becomes a pupa. Pupa: does not eat → becomes an adult.') + Q('Compare the pupa and the adult (movement – feeding).', 'Pupa: does not move or eat. Adult: moves, flies and feeds on nectar.') + Q('What happens if the larva stage is absent?', 'There is no feeding and growth, so no pupa or adult.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🥚 ← 🐛 ← 🛌 ← 🦋 ← 🥚 · العذراء لا تأكل ولا تتحرك لكنها تتغير من الداخل.</p>` }
    ],
    quiz: [
      { q: 'The stage that does not move or eat:', o: ['pupa', 'larva', 'adult'], a: 0 },
      { q: 'After the larva comes the:', o: ['pupa', 'egg'], a: 0 },
      { q: 'When the adult comes out, its wings are:', o: ['wrinkled at first', 'already hard'], a: 0 }
    ]
  },

  '2-3': {
    goal: 'ستعرفين تركيب جسم الحشرة البالغة، وكيف تميّزين الحشرة من غيرها (مثل العنكبوت).',
    why: 'سؤال «هل العنكبوت حشرة؟ ولماذا؟» سؤال تفكير مشهور، وإجابته في عدّ الأرجل!',
    cards: [
      { k: 'explain', t: 'ثلاثة أجزاء', h: `<div class="row"><div><span class="e">🗣️</span><b>${E('Head')}</b><br>عينان + فم + زوج من قرون الاستشعار ${E('antennae')} (2)</div><div><span class="e">💪</span><b>${E('Thorax')}</b><br>6 أرجل + 4 أجنحة</div><div><span class="e">🫃</span><b>${E('Abdomen')}</b><br>البطن</div></div>` },
      { k: 'picture', t: 'رقم الحشرة السحري: 3-6-2', h: `<div class="big">3️⃣ أجزاء · 6️⃣ أرجل · 2️⃣ قرنا استشعار</div><p>العنكبوت 🕷️ له <b>8 أرجل</b> ← إذن <b>ليس حشرة</b>. أما ${E('dragonfly')} و${E('grasshopper')} و${E('dung beetle')} فحشرات.</p>` },
      { k: 'explain', t: 'تربية الفراشات', h: `<ul><li>علبة شفافة جيدة التهوية.</li><li>كل يوم: أنظّف الفضلات بفرشاة، وأضع أوراقًا طازجة، ولا أتركها تجف حتى تنسلخ اليرقات بسهولة.</li><li>حين تستعد لتصير عذراء: أراقبها بهدوء.</li><li>أنتظر حتى تجف الأجنحة وتقوى، ثم أطلقها في الخارج 🦋.</li></ul>` },
      { k: 'act', t: 'أين يوجد؟', w: { type: 'sort', bins: ['Head', 'Thorax'], items: [['eyes', 0], ['mouth', 0], ['antennae', 0], ['6 legs', 1], ['4 wings', 1]] } },
      { k: 'act', t: 'حشرة أم لا؟', w: { type: 'sort', bins: ['✅ Insect', '❌ Not an insect'], items: [['butterfly', 0], ['grasshopper', 0], ['dragonfly', 0], ['dung beetle', 0], ['spider', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Mention the parts of an insect’s body.', 'Head, thorax and abdomen.') + Q('Where are the legs and wings of an insect?', 'On the thorax: 6 legs and 4 wings.') + Q('Is the spider an insect? Why?', 'No, because it has 8 legs (an insect has 6 legs).') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('head')} + ${E('thorax')} + ${E('abdomen')} · الأرجل الست والأجنحة على ${E('thorax')} · 🕷️ 8 أرجل ← ليس حشرة.</p>` }
    ],
    quiz: [
      { q: 'An insect has ___ legs.', o: ['6', '8', '4'], a: 0 },
      { q: 'The antennae are on the:', o: ['head', 'abdomen'], a: 0 },
      { q: 'The legs are on the:', o: ['thorax', 'head'], a: 0 }
    ]
  },

  /* ================= Chapter 3: How Plants Grow ================= */
  '3-1': {
    goal: `ستتعرفين على ${E('seeds')} (البذور) واختلافها، ومتى وكيف نزرعها ${E('sow')}.`,
    why: 'كل طعامنا تقريبًا يبدأ من بذرة صغيرة. وستزرعين بذرتكِ بنفسكِ!',
    cards: [
      { k: 'explain', t: 'بذور مختلفة', h: `<p>البذور تختلف في <b>الشكل واللون والحجم</b> حسب نوع النبات:</p><div class="row"><div><span class="e">🌻</span>${E('Sunflower')}<br>كبيرة، بخطوط سوداء وبيضاء</div><div><span class="e">🫘</span>${E('Fava bean')}<br>كبيرة ومفلطحة</div><div><span class="e">🟡</span>${E('Chickpea')}<br>صغيرة صفراء فاتحة</div></div>` },
      { k: 'explain', t: 'متى وكيف؟', h: `<ul><li>🌻 دوّار الشمس: <b>مارس – أبريل</b> (شهور دافئة).</li><li>🫘 الفول: <b>أكتوبر – نوفمبر</b> (شهور باردة).</li></ul><div class="flow"><span>👆 حفرة عمقها 1 سم</span><em>←</em><span>🌰 أضع البذرة</span><em>←</em><span>🟫 أغطيها بالتربة برفق</span><em>←</em><span>💧 أسقيها جيدًا</span></div>` },
      { k: 'act', t: 'رتّبي خطوات الزراعة', w: { type: 'order', items: ['Make a 1 cm hole', 'Put the seed in', 'Cover it gently with soil', 'Water it well'] } },
      { k: 'act', t: 'النبات وشهر زراعته', w: { type: 'match', pairs: [['sunflower', 'March – April'], ['fava bean', 'October – November']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: Seeds differ in size, shape and colour.', 'Because they come from different types of plants.') + Q('Compare fava bean and sunflower (best months to plant).', 'Fava bean: October – November. Sunflower: March – April.') + Q('What happens if a seed is put in the soil and given water?', 'It germinates (if it also has air and suitable warmth).') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🌰 بذور مختلفة · 🌻 مارس-أبريل · 🫘 أكتوبر-نوفمبر · حفرة 1 سم ← بذرة ← تربة ← ماء.</p>` }
    ],
    quiz: [
      { q: 'We sow beans in:', o: ['October – November', 'March – April'], a: 0 },
      { q: 'The hole for a seed is about:', o: ['1 cm deep', '30 cm deep'], a: 0 }
    ]
  },

  '3-2': {
    goal: `ستفرّقين بين ${E('seed leaves')} (الأوراق الفلقية) و${E('true leaves')} (الأوراق الحقيقية)، وتقيسين ${E('plant height')}.`,
    why: 'لتعرفي ماذا يحدث للنبتة الصغيرة يومًا بعد يوم، وكيف يقيس العلماء نموها بدقة.',
    cards: [
      { k: 'explain', t: 'نوعان من الأوراق', h: `<div class="row"><div><span class="e">🟢🟢</span><b>${E('Seed leaves')}</b><br>أول ما يظهر · <b>مستديرة</b> · تخزّن الغذاء للنبتة الصغيرة · لدوّار الشمس والفول <b>ورقتان</b></div><div><span class="e">🍃</span><b>${E('True leaves')}</b><br>تأتي بعدها · <b>حوافها مسننة</b> ولونها مختلف · يزيد عددها شيئًا فشيئًا</div></div>` },
      { k: 'explain', t: 'كيف أقيس طول النبات؟', h: `<p>${E('Plant height')} = من <b>سطح الأرض</b> إلى <b>قاعدة أعلى ورقة</b>، بالمسطرة أو بشريط ورقي 📏.</p>` },
      { k: 'picture', t: 'حقيبة الطعام 🎒', h: `<p>الأوراق الفلقية مثل <b>حقيبة الطعام</b> التي تحملينها في أول يوم رحلة: تأكلين منها حتى تصلي. والنبتة تأكل منها حتى تنمو أوراقها الحقيقية وتصنع غذاءها بنفسها.</p>` },
      { k: 'act', t: 'فلقية أم حقيقية؟', w: { type: 'sort', bins: ['Seed leaves', 'True leaves'], items: [['come out first', 0], ['round', 0], ['store food', 0], ['jagged edges', 1], ['come out later', 1], ['number increases', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Define the seed leaves (cotyledons).', 'Two seed leaves that store food for the young plant.') + Q('Mention the number of seed leaves of the fava bean plant.', 'Two.') + Q('Give reason: The seed does not need sunlight at first.', 'It uses the food stored in its seed leaves.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🟢 ${E('seed leaves')}: أولًا، مستديرة، غذاء · 🍃 ${E('true leaves')}: بعدها، مسننة · 📏 من الأرض إلى قاعدة أعلى ورقة.</p>` }
    ],
    quiz: [
      { q: 'The first leaves are called:', o: ['seed leaves', 'true leaves'], a: 0 },
      { q: 'True leaves often have:', o: ['jagged edges', 'no colour'], a: 0 }
    ]
  },

  '3-3': {
    goal: 'ستعرفين كيف تتحول الزهرة إلى ثمرة، وكيف تبدأ البذور الجديدة حياة جديدة.',
    why: 'لتفهمي لماذا نجد البذور داخل الطماطم والخيار، وكيف تستمر النباتات جيلًا بعد جيل.',
    cards: [
      { k: 'explain', t: 'من الزهرة إلى البذرة', h: `<div class="flow"><span>🌱 ${E('bud')}</span><em>←</em><span>🌸 ${E('flower')}</span><em>←</em><span>🥀 تذبل ${E('withers')}</span><em>←</em><span>🍅 قاعدتها تنتفخ ← ${E('fruit')}</span><em>←</em><span>🌰 بذور جديدة داخلها</span></div><p>تسقط البذور على الأرض، فتنبت من جديد 🔁. والزهرة خطوة مهمة لصنع البذور؛ زهرة دوّار شمس واحدة تصنع بذورًا كثيرة جدًّا!</p>` },
      { k: 'story', t: 'رحلة حبة الفول', h: `<p>زرعت أمينة حبة فول 🫘. نبتت، وظهرت أوراق، ثم أزهار بيضاء، ثم ذبلت الأزهار وظهرت <b>قرون</b> خضراء. فتحت قرنًا فوجدت فيه حبات فول جديدة! قال ديوي: «الحبة صنعت حبات!» 💧</p>` },
      { k: 'act', t: 'رتّبي نمو الفول', w: { type: 'order', items: ['seed', 'sprout', 'leaves', 'flowers', 'fruit (pod) with seeds'] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('What happens if new seeds fall on the soil?', 'They germinate into new plants (if conditions are suitable).') + Q('What happens after the flower withers?', 'Its base swells up and becomes a fruit with seeds inside.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🌸 ← 🥀 ← 🍅 ← 🌰 ← 🌱 · الثمرة تحمل البذور الجديدة.</p>` }
    ],
    quiz: [
      { q: 'The fruit forms from the base of the:', o: ['flower', 'root'], a: 0 },
      { q: 'New seeds are found inside the:', o: ['fruit', 'stem'], a: 0 }
    ]
  },

  '3-4': {
    goal: `ستعرفين الأجزاء الثلاثة لجسم النبات: ${E('roots')} و${E('stem')} و${E('leaves')}، ووظيفة كل جزء.`,
    why: 'وظائف أجزاء النبات من أهم أسئلة «ماذا يحدث لو…؟» في الامتحان.',
    cards: [
      { k: 'explain', t: 'ثلاثة أجزاء وثلاث وظائف', h: `<div class="row"><div><span class="e">🍃</span><b>${E('Leaves')}</b><br>بعضها عريض مسطّح ليلتقط <b>أكبر قدر من ضوء الشمس</b></div><div><span class="e">🌿</span><b>${E('Stem')}</b><br><b>يدعم</b> جسم النبات، وهو <b>طريق</b> ينقل الماء إلى الأوراق والأزهار</div><div><span class="e">🫚</span><b>${E('Roots')}</b><br>تنتشر تحت الأرض: <b>تثبّت</b> النبات و<b>تمتص الماء</b></div></div><p>مفاجأة: الجذور قد تكون <b>نصف</b> جسم النبات تقريبًا!</p>` },
      { k: 'picture', t: 'النبات مثل البيت 🏠', h: `<p>الجذور = <b>الأساس</b> تحت الأرض · الساق = <b>الأعمدة والمواسير</b> التي تنقل الماء · الأوراق = <b>ألواح الطاقة الشمسية</b> على السطح ☀️.</p>` },
      { k: 'act', t: 'الجزء ووظيفته', w: { type: 'match', pairs: [['roots', 'hold the plant and absorb water'], ['stem', 'supports and carries water'], ['leaves', 'catch sunlight']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: Some leaves are broad and flat.', 'To capture the greatest amount of sunlight.') + Q('Give reason: The stem is described as a transport network.', 'It carries water from the roots to all plant parts.') + Q('What happens if a plant’s stem is completely damaged?', 'Water can’t reach the leaves, so the plant wilts and dies.') + Q('Compare the root and the stem (main function).', 'Root: anchors the plant and absorbs water. Stem: supports the plant and carries water to the leaves.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🫚 ${E('roots')}: تثبيت + امتصاص · 🌿 ${E('stem')}: دعم + نقل · 🍃 ${E('leaves')}: ضوء الشمس.</p>` }
    ],
    quiz: [
      { q: 'Which part absorbs water from the soil?', o: ['roots', 'leaves'], a: 0 },
      { q: 'Which part carries water to the leaves?', o: ['stem', 'flower'], a: 0 },
      { q: 'Wide, flat leaves catch more:', o: ['sunlight', 'soil'], a: 0 }
    ]
  },

  /* ================= Chapter 4: Properties of Light ================= */
  '4-1': {
    goal: `ستعرفين ${E('light sources')} (مصادر الضوء)، و${E('reflection')} (انعكاس الضوء)، وأن الضوء يسير في <b>خطوط مستقيمة</b>.`,
    why: 'هذه القاعدة (الضوء يسير في خط مستقيم) تفسّر الظلال والمرايا وعرض الصوت والضوء في الأهرام!',
    cards: [
      { k: 'explain', t: 'مصدر الضوء والانعكاس', h: `<ul><li>${E('Light source')}: شيء يعطي ضوءه بنفسه، مثل ☀️ ${E('the Sun')} و💡 ${E('lamps')}.</li><li>${E('Reflection')}: حين يسقط الضوء على سطح (مثل المرآة) <b>فيرتد</b>.</li></ul><div class="row"><div><span class="e">🪞</span>سطح <b>أملس لامع</b>: يعكس الضوء في <b>اتجاه واحد</b></div><div><span class="e">🧱</span>سطح <b>خشن</b> مثل الجدار: يعكسه في <b>اتجاهات كثيرة</b></div></div>` },
      { k: 'explain', t: 'سباق التتابع بالمرايا', h: `<p>ضوء الشمس يسير في <b>خطوط مستقيمة</b> ما لم يعترضه شيء، والضوء المنعكس من المرآة يسير مستقيمًا أيضًا. بمرآة ثانية وثالثة نوصل الضوء أبعد. ولكي <b>نرى مسار الضوء</b> نرش رذاذ ماء أو قليلًا من النشا.</p><p>⚠️ لا نوجّه الضوء إلى العيون أو الوجوه أو نوافذ الفصل.</p>` },
      { k: 'picture', t: 'الضوء كرة تنطّ 🏀', h: `<p>تخيّلي الضوء كرة ترمينها على الحائط: إذا كان الحائط أملس عادت في اتجاه واحد واضح، وإذا كان خشنًا تبعثرت هنا وهناك.</p>` },
      { k: 'act', t: 'مصدر ضوء أم لا؟', w: { type: 'sort', bins: ['💡 Light source', '❌ Not a source'], items: [['the Sun', 0], ['a lamp', 0], ['a candle flame', 0], ['a mirror', 1], ['a wall', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Define: Light source.', 'Anything that gives off its own light, e.g. the Sun.') + Q('What do we call the bouncing back of light from a surface?', 'Reflection of light.') + Q('Why do we scatter a little starch (or water spray) where light passes?', 'To see the path of light clearly.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>☀️💡 ${E('light sources')} · 🪞 ${E('reflection')} · ➡️ الضوء يسير في خطوط مستقيمة.</p>` }
    ],
    quiz: [
      { q: 'Light travels in:', o: ['straight lines', 'circles'], a: 0 },
      { q: 'A mirror is a light source.', o: ['False', 'True'], a: 0, why: 'A mirror only reflects light.' },
      { q: 'A rough wall reflects light in:', o: ['many directions', 'one direction'], a: 0 }
    ]
  },

  '4-2': {
    goal: 'ستعرفين ماذا يحدث حين نجمع ضوء الشمس بالعدسة المكبّرة: يزداد اللمعان والحرارة.',
    why: 'لتفهمي قوة الشمس، وتعرفي قواعد الأمان التي تُسأل عنها في الامتحان.',
    cards: [
      { k: 'explain', t: 'كلما صغرت النقطة زادت الحرارة', h: `<div class="flow"><span>☀️ ضوء من مساحة واسعة</span><em>←</em><span>🔍 العدسة تجمعه</span><em>←</em><span>⚪ نقطة صغيرة</span><em>←</em><span>🔥 أكثر لمعانًا وأسخن</span></div><p>الورق <b>الأسود</b> يمتص الضوء أكثر من الأبيض، فيخرج منه دخان ويحترق، ثم نضعه في دلو ماء.</p>` },
      { k: 'mistake', t: 'ممنوعات مهمة ⚠️', h: `<ul><li>لا أنظر إلى الشمس بالعدسة: تؤذي عينيّ.</li><li>لا أجمع الضوء على جسم إنسان أو ملابسه أو كائن حي.</li><li>لا أنظر طويلًا إلى نقطة الضوء المجمّعة.</li></ul>` },
      { k: 'act', t: 'آمن أم خطر؟', w: { type: 'sort', bins: ['✅ Safe', '⛔ Dangerous'], items: [['work with an adult', 0], ['keep a bucket of water', 0], ['look at the Sun with the lens', 1], ['focus light on a friend', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('What happens if the spot of light from the magnifying glass becomes smaller?', 'It gets hotter and burns the paper faster.') + Q('Give reason: Black paper burns when sunlight is focused on it.', 'Black absorbs more heat from the focused light.') + Q('Mention two things you must NOT do in this experiment.', 'Don’t look at the Sun or the light spot; don’t focus light on people.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🔍 تجميع الضوء ← ⚪ نقطة أصغر = 🔥 أسخن · ⬛ الأسود يمتص أكثر · ⚠️ الأمان أولًا.</p>` }
    ],
    quiz: [
      { q: 'The smaller the point of light, the:', o: ['hotter it becomes', 'colder it becomes'], a: 0 },
      { q: 'Which paper burns faster?', o: ['black paper', 'white paper'], a: 0 }
    ]
  },

  '4-3': {
    goal: 'ستعرفين كيف يتكوّن الظل، ولماذا يكون دائمًا في الاتجاه المعاكس للشمس.',
    why: 'بهذه القاعدة الواحدة تجيبين عن أسئلة كثيرة: اتجاه الظل، وطوله، والمزولة.',
    cards: [
      { k: 'explain', t: 'كيف يتكوّن الظل؟', h: `<p>الضوء يسير في خط مستقيم ← يصطدم بجسم فيُحجب ← يتكوّن خلف الجسم مكان لا يصل إليه الضوء = ${E('shadow')} (الظل).</p><div class="flow"><span>☀️ ${E('Sun')}</span><em>—</em><span>🧍 ${E('object')}</span><em>—</em><span>⬛ ${E('shadow')}</span></div><p>الشمس والجسم والظل دائمًا على <b>خط مستقيم واحد</b>، والظل في <b>عكس</b> اتجاه الشمس.</p>` },
      { k: 'picture', t: 'ظلكِ يهرب من الشمس 🏃‍♀️', h: `<p>إذا كانت الشمس أمامكِ، فظلكِ خلفكِ. وإذا كانت خلفكِ، سبقكِ ظلكِ! كأنه يهرب دائمًا من الشمس.</p>` },
      { k: 'act', t: 'الشمس هنا… فأين الظل؟', w: { type: 'match', pairs: [['Sun in the East', 'shadow to the West'], ['Sun in the West', 'shadow to the East'], ['Sun in front of you', 'shadow behind you']] } },
      { k: 'mistake', t: 'انتبهي!', h: `<p>لا ننظر إلى الشمس مباشرة لنعرف مكانها؛ نستخدم نظارة خاصة لمشاهدة الشمس.</p>` },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Explain how shadows are formed.', 'An object blocks light travelling in straight lines, so a dark area forms behind it.') + Q('Give reason: Shadows always form opposite the Sun.', 'Light travels in straight lines and is blocked by the object.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>☀️ — 🧍 — ⬛ خط مستقيم · الظل عكس الشمس دائمًا.</p>` }
    ],
    quiz: [
      { q: 'A shadow forms on the ___ side of the light.', o: ['opposite', 'same'], a: 0 },
      { q: 'The Sun, the object and the shadow are in:', o: ['a straight line', 'a circle'], a: 0 }
    ]
  },

  '4-4': {
    goal: 'ستعرفين كيف يتغير اتجاه الظل وطوله خلال اليوم، وكيف تعمل المزولة الشمسية.',
    why: 'أجدادنا المصريون عرفوا الوقت من الظل! وسؤال «لماذا الظل قصير في الظهر؟» شبه ثابت.',
    cards: [
      { k: 'explain', t: 'الاتجاه يتغير', h: `<p>الشمس تبدو كأنها <b>تشرق من الشرق</b> ${E('East')} و<b>تغرب في الغرب</b> ${E('West')}. فيتحرك الظل في عكسها: <b>من الغرب إلى الشرق</b>.</p>` },
      { k: 'explain', t: 'الطول يتغير', h: `<div class="row"><div><span class="e">🌅</span><b>صباحًا ومساءً</b><br>الشمس <b>منخفضة</b> ← ظل <b>طويل</b></div><div><span class="e">☀️</span><b>الظهر</b><br>الشمس <b>عالية</b> ← ظل <b>قصير</b></div></div><p>${E('Sundial')} (المزولة): أداة تعرف الوقت من ظل عصا؛ لأن الظل يتحرك بانتظام.</p>` },
      { k: 'picture', t: 'كشّاف فوق رأسكِ 🔦', h: `<p>إذا أمسكتِ كشّافًا فوق قلم تمامًا، ظهر ظل قصير جدًّا. وإذا أملتِ الكشّاف إلى الجانب، صار الظل طويلًا. هكذا الشمس: عالية في الظهر، مائلة في الصباح والمساء.</p>` },
      { k: 'act', t: 'طويل أم قصير؟', w: { type: 'sort', bins: ['📏 Long shadow', '🔹 Short shadow'], items: [['early morning', 0], ['evening', 0], ['Sun is low', 0], ['noon', 1], ['Sun is high', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: A stick’s shadow is short at noon and long in the morning and evening.', 'The Sun is high at noon, and low in the morning and evening.') + Q('What happens to the shadow as the Sun moves from East to West?', 'The shadow moves from West to East.') + Q('Define the sundial.', 'A tool that tells the time using the shadow of a stick.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>☀️ شرق ← غرب · ⬛ غرب ← شرق · عالية = قصير · منخفضة = طويل · 🕰️ ${E('sundial')}.</p>` }
    ],
    quiz: [
      { q: 'The shortest shadow is at:', o: ['noon', 'early morning'], a: 0 },
      { q: 'In the morning, the Sun is in the East, so the shadow is to the:', o: ['West', 'East'], a: 0 }
    ]
  },

  '4-5': {
    goal: 'ستقارنين بين الأماكن المشمسة والمظللة في الحرارة والرطوبة، وتتعلمين استخدام الترمومتر والبوصلة.',
    why: 'لتعرفي لماذا تجلسين في الظل صيفًا، ولماذا تجف الملابس في الشمس أسرع.',
    cards: [
      { k: 'explain', t: 'المشمس والمظلل', h: `<div class="row"><div><span class="e">☀️</span><b>${E('Sunny place')}</b><br>أدفأ 🌡️⬆️ · أجفّ</div><div><span class="e">🌳</span><b>${E('Shady place')}</b><br>أبرد 🌡️⬇️ · أكثر رطوبة ${E('damp')}</div></div><p>السبب: ضوء الشمس يسقط على الأرض المشمسة فتمتص حرارته، فترتفع حرارتها مع الوقت.</p>` },
      { k: 'explain', t: 'أدوات القياس', h: `<ul><li>🌡️ ${E('Thermometer')}: ألمس الأرض بـ<b>الانتفاخ</b> ${E('bulb')}، وأحجب عنه أشعة الشمس، ولا أمسكه بأصابعي حتى لا تغيّر حرارة يدي القراءة.</li><li>🔫 ${E('Infrared thermometer')}: أوجّهه إلى السطح، وأضغط الزر، وأقرأ الحرارة دون لمس.</li><li>🧭 ${E('Compass')}: أضعه مستويًا على كفي، فتشير الإبرة الحمراء إلى <b>الشمال</b> ${E('North')}. وأبعده عن الحديد والمغناطيس والهاتف.</li></ul>` },
      { k: 'act', t: 'المشمس أم المظلل؟', w: { type: 'sort', bins: ['☀️ Sunny', '🌳 Shady'], items: [['warmer ground', 0], ['drier ground', 0], ['cooler ground', 1], ['damp ground', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: The ground in sunny places is warmer than in shady places.', 'It receives direct sunlight and absorbs its heat.') + Q('Compare sunny and shaded places (temperature – humidity).', 'Sunny: higher temperature, lower humidity. Shaded: lower temperature, higher humidity.') + Q('Explain how we use an infrared thermometer.', 'Point it at the surface, press the button and read the temperature.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>☀️ أدفأ وأجف · 🌳 أبرد وأرطب · 🌡️ احجبي الشمس عن الانتفاخ · 🧭 الأحمر = ${E('North')}.</p>` }
    ],
    quiz: [
      { q: 'The ground in the shade is:', o: ['cooler and damp', 'hotter and dry'], a: 0 },
      { q: 'The red needle of the compass points:', o: ['North', 'South'], a: 0 }
    ]
  },

  '4-E': {
    goal: 'ستعرفين كيف يستخدم عرض الصوت والضوء في الأهرام ما تعلمتِه عن الضوء والصوت.',
    why: 'لتري أن العلم الذي تدرسينه يحكي تاريخ بلدكِ أمام العالم كله!',
    cards: [
      { k: 'explain', t: 'العلم في الأهرام', h: `<ul><li>🔦 أشعة الليزر تصيب المكان المطلوب بدقة؛ لأن <b>الضوء يسير في خط مستقيم</b>.</li><li>🌈 حين ينعكس الضوء عن حجارة الأهرام تصل إلى عيوننا ألوان جميلة.</li><li>🔊 الحجارة الضخمة تعكس الصوت جيدًا، فتوضع السماعات في أماكن محسوبة.</li></ul>` },
      { k: 'summary', t: 'الخلاصة', h: `<p>➡️ ضوء مستقيم + 🪞 انعكاس + 🔊 صدى = عرض الصوت والضوء.</p>` }
    ],
    quiz: [{ q: 'Lasers hit the exact spot because light travels in:', o: ['straight lines', 'curves'], a: 0 }]
  },

  /* ================= Chapter 5: Properties of Sound ================= */
  '5-1': {
    goal: `ستعرفين أن كل صوت سببه ${E('vibration')} (الاهتزاز)، وكيف يصل الصوت إلى أذنكِ.`,
    why: 'هذه الفكرة هي مفتاح الفصل كله: لا اهتزاز = لا صوت.',
    cards: [
      { k: 'explain', t: 'الاهتزاز', h: `<p>حين يُصدر جسم صوتًا فإنه <b>يهتز</b> (يتحرك ذهابًا وإيابًا بسرعة) = ${E('vibration')}.</p><p>وحين يتوقف الاهتزاز <b>يتوقف الصوت</b>: اضربي الطبلة ثم اضغطي عليها بيدكِ!</p>` },
      { k: 'explain', t: 'رحلة الصوت إلى الأذن', h: `<div class="flow"><span>🥁 الجسم يهتز</span><em>←</em><span>🌬️ الهواء حوله يهتز</span><em>←</em><span>👂 الاهتزاز يصل إلى الأذن</span><em>←</em><span>🎵 نسمع الصوت</span></div>` },
      { k: 'act', t: 'جرّبي بنفسكِ', w: { type: 'flip', cards: [['✋ يدكِ على حلقكِ وأنتِ تتكلمين', 'تشعرين باهتزاز، ويتوقف حين تسكتين'], ['🔺 المثلث الموسيقي ثم المسيه', 'يتوقف الاهتزاز فيتوقف الصوت'], ['📏 مسطرة على حافة المكتب', 'نرى طرفها يهتز وهو يُصدر صوتًا']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Define vibration.', 'A rapid back-and-forth movement.') + Q('Give reason: We hear musical instruments when they are plucked or struck.', 'Plucking or striking makes them vibrate, and vibration makes sound.') + Q('How does sound travel from its source to the ear?', 'The vibrating source makes the air around it vibrate; the air vibrations travel to the ear, so we hear the sound.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🎵 كل صوت = ${E('vibration')} · 🥁 ← 🌬️ ← 👂 · توقف الاهتزاز = توقف الصوت.</p>` }
    ],
    quiz: [
      { q: 'When the vibration stops, the sound:', o: ['stops', 'gets louder'], a: 0 },
      { q: 'Sound reaches our ears through the vibrating:', o: ['air', 'light'], a: 0 }
    ]
  },

  '5-2': {
    goal: `ستعرفين العلاقة بين مقدار الاهتزاز و${E('volume')} (شدة الصوت): عالٍ أم منخفض.`,
    why: 'لتعرفي لماذا يكون صوت الطبلة أعلى حين تضربينها بقوة، ولماذا نحمي آذاننا من الأصوات العالية.',
    cards: [
      { k: 'explain', t: 'اهتزاز أكبر = صوت أعلى', h: `<div class="row"><div><span class="e">🔈</span><b>اهتزاز صغير</b><br>صوت منخفض ${E('soft')}</div><div><span class="e">🔊</span><b>اهتزاز كبير</b><br>صوت عالٍ ${E('loud')}</div></div><p>نقرة ضعيفة على الأستيك ← يتحرك قليلًا ← صوت ضعيف. نقرة قوية ← يتحرك كثيرًا ← صوت عالٍ.</p>` },
      { k: 'mistake', t: 'احمي أذنيكِ 👂', h: `<p>لا نُحدث أصواتًا عالية قرب الأذن، ولا نستخدم سماعات الرأس مدة طويلة؛ لأنها قد تؤذي الأذن.</p>` },
      { k: 'act', t: 'عالٍ أم منخفض؟', w: { type: 'sort', bins: ['🔊 Loud', '🔈 Soft'], items: [['hit the drum strongly', 0], ['big vibration', 0], ['pluck the band hard', 0], ['tap gently', 1], ['small vibration', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('What happens when we hit a drum strongly?', 'It vibrates more, so the sound is louder.') + Q('What happens when we gently pluck a rubber band?', 'It vibrates a short distance, so a soft (weak) sound is made.') + Q('Give reason: We must stay away from loud sounds.', 'They can damage our ears.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🔊 اهتزاز كبير = صوت عالٍ · 🔈 اهتزاز صغير = صوت منخفض · 👂 احمي أذنيكِ.</p>` }
    ],
    quiz: [
      { q: 'A big vibration makes a ___ sound.', o: ['loud', 'soft'], a: 0 },
      { q: 'Headphones for a long time can:', o: ['damage the ears', 'make ears stronger'], a: 0 }
    ]
  },

  '5-3': {
    goal: `ستعرفين أن الصوت ينتقل في الأجسام الصلبة أيضًا، مثل الخيط في ${E('string telephone')} (التليفون الخيطي).`,
    why: 'ستصنعين تليفونًا خيطيًّا بيدكِ، وتجيبين عن سؤال «ماذا يحدث لو أمسكنا الخيط من المنتصف؟».',
    cards: [
      { k: 'explain', t: 'الصوت يمرّر الاهتزاز', h: `<p>الصوت لا ينتقل في الهواء فقط، بل في الأجسام الصلبة مثل الخيط:</p><div class="flow"><span>🗣️ صوتي</span><em>←</em><span>🥤 الكوب الأول يهتز</span><em>←</em><span>🧵 الخيط يهتز</span><em>←</em><span>🥤 الكوب الثاني</span><em>←</em><span>👂 أذن صديقتي</span></div><p>كأن الاهتزاز <b>عصا</b> تنتقل من يد إلى يد في سباق التتابع 🏃‍♀️.</p>` },
      { k: 'explain', t: 'مشدود أم ممسوك؟', h: `<div class="row"><div><span class="e">✅</span><b>خيط مشدود</b><br>الاهتزاز ينتقل جيدًا ← صوت واضح قوي</div><div><span class="e">✋</span><b>خيط ممسوك من المنتصف</b><br>يتوقف الاهتزاز ← يضعف الصوت أو يتوقف</div></div>` },
      { k: 'act', t: 'رتّبي صنع التليفون', w: { type: 'order', items: ['Decorate two paper cups', 'Make a small hole in each bottom', 'Pass the string and tie a clip inside', 'Pull the string tight and talk'] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('What happens if we hold the middle of the string in a string phone?', 'The string stops vibrating, so the sound stops.') + Q('What happens when the string is stretched tightly?', 'The sound is clear and strong.') + Q('Mention two points that make the sound clearer.', 'Keep the string tight, and don’t touch or hold the string.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🧵 الصوت ينتقل في الخيط · مشدود = واضح · ممسوك = يتوقف.</p>` }
    ],
    quiz: [
      { q: 'Sound can travel through solids like:', o: ['string', 'light'], a: 0 },
      { q: 'If you pinch the string, the sound:', o: ['stops or gets weak', 'gets louder'], a: 0 }
    ]
  },

  /* ================= Chapter 6: The Force of Wind ================= */
  '6-1': {
    goal: `ستعرفين معنى ${E('force')} (القوة)، وأن الرياح الأقوى تحرك السيارة مسافة أطول.`,
    why: 'القوة موجودة في كل حركة حولكِ؛ وهذا الدرس بداية فهمها.',
    cards: [
      { k: 'explain', t: 'ما القوة؟', h: `<p>${E('Force')} = <b>دفع</b> ${E('push')} أو <b>سحب</b> ${E('pull')}. تستطيع أن:</p><ul><li>تحرّك جسمًا ساكنًا.</li><li>توقف جسمًا متحركًا.</li><li>تغيّر اتجاه حركته.</li></ul><p>وكلما كانت القوة أكبر، كان تأثيرها أكبر.</p>` },
      { k: 'explain', t: 'رياح ضعيفة ورياح قوية', h: `<div class="row"><div><span class="e">🍃</span><b>${E('Weak wind')}</b><br>قوة صغيرة ← مسافة قصيرة</div><div><span class="e">🌪️</span><b>${E('Strong wind')}</b><br>قوة كبيرة ← مسافة طويلة</div></div><p>صنع السيارة: جسم من كرتون، ومحور وعجلات من أغطية الزجاجات، وشراع من ورق سميك.</p>` },
      { k: 'act', t: 'رتّبي من الأقصر إلى الأطول', w: { type: 'order', items: ['fan on low', 'fan on medium', 'fan on high'] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: A wind-powered car travels a longer distance when the wind is strong.', 'Strong wind gives a greater force on the sail.') + Q('What happens if we increase the fan speed from low to high? Why?', 'The car moves faster and farther, because the wind force increases.') + Q('Compare strong wind and weak wind.', 'Weak wind: small force, short distance. Strong wind: large force, long distance.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('force')} = ${E('push')} أو ${E('pull')} · 🌪️ رياح أقوى = قوة أكبر = مسافة أطول.</p>` }
    ],
    quiz: [
      { q: 'A force is a push or a:', o: ['pull', 'sound'], a: 0 },
      { q: 'Stronger wind makes the car travel:', o: ['farther', 'shorter'], a: 0 }
    ]
  },

  '6-2': {
    goal: 'ستعرفين أثر حجم الشراع على المسافة، ومعنى «الاختبار العادل».',
    why: 'الاختبار العادل طريقة العلماء في التجارب، وستستخدمينها في كل تجربة بعد ذلك.',
    cards: [
      { k: 'explain', t: 'شراع أكبر = رياح أكثر', h: `<div class="row"><div><span class="e">⛵</span><b>${E('Small sail')}</b><br>يلتقط هواءً قليلًا ← قوة صغيرة ← مسافة قصيرة</div><div><span class="e">⛵⛵</span><b>${E('Large sail')}</b><br>يلتقط هواءً كثيرًا ← قوة كبيرة ← مسافة طويلة</div></div>` },
      { k: 'explain', t: 'الاختبار العادل ⚖️', h: `<p>${E('Fair test')}: أغيّر <b>شيئًا واحدًا فقط</b> (حجم الشراع)، وأُبقي الباقي <b>ثابتًا</b> (قوة الرياح نفسها). وإلا لن أعرف ما الذي غيّر النتيجة!</p>` },
      { k: 'story', t: 'سباق غير عادل', h: `<p>قالت سلمى: «سيارتي أسرع؛ لأن شراعها أكبر!». لكن ديوي 💧 لاحظ أنها وضعت المروحة على «عالٍ» وسيارة أمينة على «منخفض». قال: «هذا <b>ليس عادلًا</b>! غيّرتما شيئين معًا». فأعادتا السباق بالسرعة نفسها، وعرفتا الحقيقة.</p>` },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: A boat with a large sail moves farther than one with a small sail in the same wind.', 'A large sail catches more wind, so the force is greater.') + Q('Give reason: Nile fishing boats have large sails.', 'To catch more wind, so they move farther and faster.') + Q('What happens if we remove the sail completely?', 'The force becomes very small, so the car barely moves.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>⛵ شراع أكبر = هواء أكثر = قوة أكبر = مسافة أطول · ⚖️ أغيّر شيئًا واحدًا فقط.</p>` }
    ],
    quiz: [
      { q: 'In the same wind, a larger sail goes:', o: ['farther', 'shorter'], a: 0 },
      { q: 'In a fair test we change:', o: ['only one thing', 'everything'], a: 0 }
    ]
  },

  /* ================= Chapter 7: The Force of Rubber ================= */
  '7-1': {
    goal: 'ستعرفين أن الأستيك المشدود يحاول الرجوع إلى شكله، وأنه كلما شددناه أكثر دفع السيارة أبعد.',
    why: 'هذه القوة نفسها في المقلاع والقوس والسهم ولعب كثيرة تحبينها.',
    cards: [
      { k: 'explain', t: 'طبيعة الأستيك', h: `<p>${E('Rubber band')} إذا شددناه <b>يحاول الرجوع إلى شكله الأصلي</b>، وهذه القوة تدفع الأشياء أو تُطيرها.</p><div class="row"><div><span class="e">5 cm</span>شد قليل ← دفع ضعيف ← مسافة قصيرة</div><div><span class="e">15 cm</span>شد كبير ← دفع قوي ← مسافة طويلة</div></div>` },
      { k: 'picture', t: 'الزنبرك في يدكِ 🫳', h: `<p>شدّي أستيكًا بين إصبعيكِ قليلًا ثم كثيرًا: كلما شددتِ أكثر شعرتِ أنه «يشدّكِ» بقوة أكبر للرجوع. هذه هي القوة المخزّنة!</p>` },
      { k: 'act', t: 'رتّبي من الأقصر إلى الأطول مسافة', w: { type: 'order', items: ['stretch 5 cm', 'stretch 10 cm', 'stretch 15 cm'] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: The car rushes forward when a stretched rubber band is released.', 'The band returns to its original shape and pushes the car.') + Q('What happens to the distance when the stretch increases from 5 cm to 15 cm?', 'The distance increases (the car travels farther).') + Q('What happens to the force after the band fully returns to its shape?', 'There is no force (zero).') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🪢 الأستيك يرجع لشكله · شد أطول = قوة أكبر = مسافة أطول.</p>` }
    ],
    quiz: [
      { q: 'The longer you stretch the band, the car goes:', o: ['farther', 'shorter'], a: 0 },
      { q: 'A stretched rubber band tries to:', o: ['return to its shape', 'get longer'], a: 0 }
    ]
  },

  '7-2': {
    goal: 'ستعرفين طريقة ثانية لزيادة قوة الأستيك: زيادة عدد الأساتيك مع ثبات طول الشد.',
    why: 'لتفهمي أن القوى الصغيرة إذا اجتمعت صارت قوة كبيرة، وهي فكرة ستقابلينها في درس التماثيل أيضًا.',
    cards: [
      { k: 'explain', t: 'طريقتان لقوة أكبر', h: `<div class="row"><div><span class="e">↔️</span><b>شد أطول</b><br>(درس 7-1)</div><div><span class="e">🪢🪢🪢</span><b>أساتيك أكثر</b><br>بطول الشد نفسه (10 سم)، تتجمع قوة كل أستيك</div></div><p>وهذا اختبار عادل أيضًا: نثبّت الشد 10 سم، ونغيّر العدد فقط.</p>` },
      { k: 'act', t: 'رتّبي من الأضعف إلى الأقوى', w: { type: 'order', items: ['1 band, 10 cm', '2 bands, 10 cm', '3 bands, 10 cm'] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: Two rubber bands make the car travel farther than one (same stretch).', 'Two bands give a greater pushing force than one band.') + Q('What happens to the force when we use 3 bands instead of 1 (same stretch)?', 'The force increases (becomes greater).') },
      { k: 'summary', t: 'الخلاصة', h: `<p>💪 قوة أكبر = شد أطول ↔️ أو أساتيك أكثر 🪢🪢.</p>` }
    ],
    quiz: [
      { q: 'More rubber bands (same stretch) give:', o: ['more force', 'less force'], a: 0 }
    ]
  },

  '7-E': {
    goal: 'ستعرفين كيف استخدم المصريون قوة الرياح وقوة الشد: من الفلوكة والقوس إلى مزرعة رياح الزعفرانة.',
    why: 'لتربطي درسكِ بتاريخ مصر وحاضرها.',
    cards: [
      { k: 'explain', t: 'من الماضي إلى اليوم', h: `<ul><li>⛵ ${E('Felucca')}: مركب النيل الشراعي؛ بتغيير اتجاه الشراع يوجّهون دفع الرياح.</li><li>🏹 القوس المصري القديم: يخزّن قوة الشد ثم يطلق السهم.</li><li>🌬️ ${E('Zafarana')} على البحر الأحمر: من أكبر مزارع الرياح في العالم، تحوّل الرياح إلى <b>كهرباء</b>.</li></ul>` },
      { k: 'summary', t: 'الخلاصة', h: `<p>⛵ الفلوكة · 🏹 القوس · ⚡ الزعفرانة: رياح ← كهرباء.</p>` }
    ],
    quiz: [{ q: 'Zafarana wind farm turns wind into:', o: ['electricity', 'water'], a: 0 }]
  },

  /* ================= Chapter 8: Soil, Water and Life in Egypt ================= */
  '8-1': {
    goal: `ستعرفين لماذا يتسرب الماء بسرعة في ${E('sandy soil')} (التربة الرملية)، وببطء في ${E('clay soil')} (التربة الطينية).`,
    why: 'لتفهمي لماذا عاش المصريون حول النيل وزرعوا طميه، ولماذا تحتاج زراعة الصحراء إلى أفكار خاصة.',
    cards: [
      { k: 'explain', t: 'حجم الحبيبات هو السر', h: `<div class="row"><div><span class="e">🏜️</span><b>${E('Sandy soil')}</b> (رمل الصحراء)<br>حبيبات <b>كبيرة</b> ← مسافات <b>واسعة</b> ← الماء يتسرب <b>بسرعة</b></div><div><span class="e">🏞️</span><b>${E('Clay soil')}</b> (طمي النيل)<br>حبيبات <b>صغيرة ناعمة</b> ← مسافات <b>ضيقة</b> ← الماء يتسرب <b>ببطء</b></div></div>` },
      { k: 'picture', t: 'الكرات والبلي ⚽', h: `<p>املئي كوبًا بكرات تنس، وكوبًا آخر بحبات أرز. صبّي الماء في الاثنين: بين الكرات فراغات كبيرة فيمر الماء بسرعة، وبين حبات الأرز فراغات صغيرة فيمر ببطء. هكذا الرمل والطمي!</p>` },
      { k: 'explain', t: 'لماذا طمي النيل كنز؟', h: `<p>لأنه <b>يحتفظ بالماء والمواد الغذائية</b> مدة طويلة، فهو ممتاز للزراعة 🌾. أما في الصحراء فيضيع الماء سريعًا، فنحتاج إلى طرق حديثة لتوفيره.</p>` },
      { k: 'act', t: 'رملية أم طينية؟', w: { type: 'sort', bins: ['🏜️ Sandy soil', '🏞️ Clay soil'], items: [['large particles', 0], ['wide spaces', 0], ['water drains fast', 0], ['fine particles', 1], ['narrow spaces', 1], ['keeps water and nutrients', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: Water leaks quickly in sandy soil.', 'Its particles are large with large spaces between them.') + Q('Give reason: Nile silt is suitable for agriculture.', 'It keeps water and is rich in nutrients.') + Q('Compare sandy soil and clay soil (particles – spaces – leakage).', 'Sandy: large particles, large spaces, fast leakage. Clay: fine particles, small spaces, slow leakage.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🏜️ حبيبات كبيرة = تسرّب سريع · 🏞️ حبيبات صغيرة = تسرّب بطيء + ماء وغذاء للنبات.</p>` }
    ],
    quiz: [
      { q: 'Water drains faster through:', o: ['sandy soil', 'clay soil'], a: 0 },
      { q: 'Nile silt has ___ particles.', o: ['fine, small', 'large'], a: 0 }
    ]
  },

  '8-2': {
    goal: 'ستعرفين فكرتين ذكيتين استخدمهما المصري القديم لنقل التماثيل الضخمة: تجميع القوى، وجعل الأرض زلقة.',
    why: 'لتري كيف طبّق أجدادنا العلم قبل آلاف السنين، ولتربطي بين درس القوة ودرس التربة والماء.',
    cards: [
      { k: 'explain', t: 'الفكرة الأولى: تجميع القوى', h: `<p>تمثال ضخم يحتاج إلى قوة كبيرة جدًّا لا يقدر عليها شخص واحد. فشدّ رجال كثيرون الحبال <b>في الاتجاه نفسه</b>؛ فتجمّعت القوى الصغيرة وصارت قوة كبيرة 💪💪💪.</p>` },
      { k: 'explain', t: 'الفكرة الثانية: الأرض الزلقة', h: `<p>رجل يرش <b>الماء على الرمل</b> أمام الزلاجة! لماذا؟ لأن الرمل المبلل يصير أملس وأكثر تماسكًا، فتنزلق الزلاجة بسهولة، ونحتاج إلى <b>قوة أقل</b>.</p>` },
      { k: 'act', t: 'الفكرة ونتيجتها', w: { type: 'match', pairs: [['many people pull together', 'small forces add up'], ['water on the sand', 'less force is needed'], ['pull in the same direction', 'a large force']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: Q('Give reason: Ancient Egyptians sprayed water on the sand in front of the sledge.', 'Wet sand is smoother and firmer, so the sledge slides more easily with less force.') + Q('What happens to the force needed if the surface becomes slipperier?', 'Less force is needed.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>💪💪 قوى مجتمعة = قوة كبيرة · 💧 رمل مبلل = زلق = قوة أقل.</p>` }
    ],
    quiz: [
      { q: 'Water on the sand made moving the statue:', o: ['easier', 'harder'], a: 0 },
      { q: 'Many people pulling together:', o: ['add up their forces', 'cancel their forces'], a: 0 }
    ]
  }
  };
})();
