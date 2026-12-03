/* 👩‍🏫 الشرح مع المدرّسة — ICT الصف الرابع، الترم الأول (12 درسًا)
   الشرح بالعربية الفصحى المبسّطة، والمصطلحات بالإنجليزية كما في الكتاب (المسها لتسمعها).
   كل درس: الهدف ← الشرح ← تخيّلي ← حكاية ← نشاط ← انتبهي ← جملة الامتحان ← اختبري نفسك ← الخلاصة.
   المفتاح: u{الوحدة}l{الدرس} — يُعرض في ict/index.html عبر shared/teach.js */
(function () {
  const E = t => `<i class="en">${t}</i>`;
  const X = (...l) => l.map(t => `<div class="examline">${t}</div>`).join('');
  window.ICT_TEACH = {

  /* ======================= الوحدة الأولى ======================= */
  u1l1: {
    goal: `ستتعرفين على <b>أدوات الاستكشاف العلمي</b>: أجهزة يستخدمها العلماء ليعرفوا ما تحت الأرض من ${E('treasures')} و${E('antiquities')} و${E('metals')} <b>من غير أن يحفروا عشوائيًّا</b>.`,
    why: `الحفر في المكان الخطأ يضيّع الوقت والمال، وقد يكسر الآثار! التكنولوجيا تجعل العالِم يعرف <b>المكان</b> و<b>العمق</b> قبل أن يحفر.`,
    cards: [
      { k: 'explain', t: 'مجموعتان من الأدوات', h: `<p>أدوات الاستكشاف نوعان، وهذا أهم ما في الدرس:</p>
        <div class="row"><div><span class="e">🛰️</span><b>تنظر من فوق الأرض</b><br>${E('Satellites')}<br>${E('Drones')}<br>${E('GPS')}</div><div><span class="e">⛏️</span><b>تنظر تحت الأرض</b><br>${E('Rover C4')}<br>${E('GPR')}<br>${E('Magnetometer')}</div></div>
        <p>الأدوات التي فوق الأرض <b>تصوّر وتحدد المكان</b>، والأدوات التي تحت الأرض <b>تكتشف الأشياء المدفونة</b>.</p>` },
      { k: 'explain', t: 'كل أداة وعملها', h: `<ul>
        <li>${E('Satellite')} (قمر صناعي) و${E('Drone')} (طائرة بدون طيار): <b>تلتقطان صورًا</b> للأرض من أعلى.</li>
        <li>${E('GPS')}: نظام يحدد <b>الموقع</b> باستخدام الأقمار الصناعية؛ يستخدمه سائق التاكسي والسائح ليصلا إلى المكان.</li>
        <li>${E('Rover C4')}: <b>ماسح أرضي ثلاثي الأبعاد</b> (${E('3D ground scanner')})؛ يصنع صورة ثلاثية الأبعاد لما تحت الأرض، فنعرف <b>مكان</b> الكنز و<b>عمقه</b>.</li>
        <li>${E('GPR')}: يستخدم <b>الرادار</b> (${E('radar')}) ليجد الأشياء المدفونة.</li>
        <li>${E('Magnetometer')}: يقيس <b>المجال المغناطيسي</b> فيجد <b>المعادن</b> المدفونة، مثل العملات القديمة.</li></ul>` },
      { k: 'picture', t: 'تخيّلي العمارة!', h: `<p>تخيّلي عمارة من طابقين:</p>
        <div class="box">☁️ <b>السطح (فوق الأرض):</b> قمر صناعي يطير في الفضاء 🛰️، وطائرة صغيرة 🚁، وخريطة الموبايل 📍 ${E('GPS')}.</div>
        <div class="box">🟫 <b>البدروم (تحت الأرض):</b> جهاز ${E('Rover C4')} يرسم صورة 3D 🧊، وجهاز ${E('GPR')} يرسل موجات رادار 📡، وجهاز ${E('Magnetometer')} يشبه المغناطيس 🧲 يجذب انتباهه المعدن.</div>
        <p>كلما سمعتِ اسم أداة، اسألي نفسك: <b>هل تسكن في السطح أم في البدروم؟</b></p>` },
      { k: 'story', t: 'مشمش عالم الآثار', h: `<p>ذهب مشمش 🐱 مع عالمة آثار إلى الصحراء. قالت العالمة: «لن نحفر في كل مكان!».</p>
        <p>أولًا أطلقت ${E('drone')} فصوّرت المنطقة من أعلى، ورأت شكلًا غريبًا في الرمال. ثم حددت المكان بالضبط بـ${E('GPS')}.</p>
        <p>بعد ذلك مرّرت جهاز ${E('Magnetometer')} فوق الرمال، فأصدر صوتًا: «بيب بيب! هنا معدن!». ثم استخدمت ${E('Rover C4')} فظهرت صورة ثلاثية الأبعاد لصندوق صغير على عمق مترين.</p>
        <p>حفروا مترين فقط، فوجدوا صندوقًا فيه <b>عملات ذهبية قديمة</b> 🪙! قال مشمش: «التكنولوجيا وفّرت علينا حفر الصحراء كلها!».</p>` },
      { k: 'act', t: 'صنّفي الأدوات', h: `<p>ضعي كل أداة في مكانها: هل تعمل فوق الأرض أم تحت الأرض؟</p>`,
        w: { type: 'sort', bins: ['🛰️ فوق الأرض', '⛏️ تحت الأرض'], items: [['Satellite', 0], ['Drone', 0], ['GPS', 0], ['Rover C4', 1], ['GPR', 1], ['Magnetometer', 1]] } },
      { k: 'act', t: 'ما عمل كل أداة؟', h: `<p>وصّلي كل أداة بعملها:</p>`,
        w: { type: 'match', pairs: [['GPS', 'يحدد الموقع'], ['Rover C4', 'صورة 3D لما تحت الأرض'], ['GPR', 'يستخدم الرادار'], ['Magnetometer', 'يقيس المجال المغناطيسي'], ['Drone', 'يصوّر من أعلى']] } },
      { k: 'mistake', t: 'لا تخلطي بين GPS و GPR', h: `<div class="row"><div><b>${E('GPS')}</b><br>آخره <b>S</b> مثل <b>S</b>atellite 🛰️<br>يحدد <b>المكان</b> فوق الأرض</div><div><b>${E('GPR')}</b><br>آخره <b>R</b> مثل <b>R</b>adar 📡<br>يرى <b>تحت</b> الأرض</div></div>
        <p>وتذكّري: ${E('Rover C4')} هو الذي يعطينا <b>العمق</b> لأنه يصنع صورة ثلاثية الأبعاد.</p>` },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: `<p>احفظي هذه الجمل كما هي، فهي إجابات أسئلة الكتاب:</p>${X('GPS finds the location of something using satellites.', 'Rover C4 is a 3D ground scanner that detects metals and treasures underground.', 'GPR uses radar to find objects buried underground.', 'A magnetometer measures the magnetic field to find metals.')}` },
      { k: 'summary', t: 'الخلاصة في 3 أسطر', h: `<ol><li>فوق الأرض: ${E('Satellites')} · ${E('Drones')} · ${E('GPS')} ← تصوير وتحديد المكان.</li><li>تحت الأرض: ${E('Rover C4')} · ${E('GPR')} · ${E('Magnetometer')} ← اكتشاف المدفون.</li><li>الهدف: أن نعرف <b>المكان والعمق</b> قبل الحفر.</li></ol><p>⚡ حيلة: أدوات الفوق فيها حرف <b>S</b> (${E('Satellite')}, ${E('GPS')})، وأداة الرادار فيها <b>R</b> (${E('GPR')}).</p>` }
    ],
    quiz: [
      { q: 'أي أداة تحدد الموقع باستخدام الأقمار الصناعية؟', o: ['GPS', 'GPR', 'Magnetometer'], a: 0, why: `${E('GPS')} اختصار ${E('Global Positioning System')}، ويحدد الموقع.` },
      { q: 'أي أداة تعطينا صورة ثلاثية الأبعاد فنعرف العمق؟', o: ['Drone', 'Rover C4', 'GPS'], a: 1, why: `${E('Rover C4')} ماسح أرضي ثلاثي الأبعاد.` },
      { q: 'جهاز يقيس المجال المغناطيسي ليجد المعادن:', o: ['Magnetometer', 'Satellite', 'GPR'], a: 0, why: 'المغناطيس 🧲 = Magnetometer.' },
      { q: 'الطائرة بدون طيار Drone تعمل:', o: ['تحت الأرض', 'فوق الأرض'], a: 1, why: 'تطير وتصوّر من أعلى.' }
    ]
  },

  u1l2: {
    goal: `ستعرفين ما هو ${E('computer')}، وأشكاله، و<b>أجهزة الإدخال</b> و<b>أجهزة الإخراج</b>، وكيف يعمل الكمبيوتر في ثلاث خطوات.`,
    why: `كل يوم تستخدمين أجهزة إدخال وإخراج دون أن تنتبهي: حين تلمسين شاشة الموبايل، وحين تسمعين صوتًا من السماعة. إذا فهمتِ الفكرة، ستعرفين أي جهاز من أي نوع دون حفظ.`,
    cards: [
      { k: 'explain', t: 'الكمبيوتر يعمل مثل المطبخ', h: `<p>الكمبيوتر جهاز إلكتروني <b>يخزّن البيانات ويعالجها ويسترجعها</b>. يعمل في ثلاث خطوات:</p>
        <div class="flow"><span>📥 ${E('Input')}<br><small>إدخال</small></span><em>←</em><span>⚙️ ${E('Processing')}<br><small>معالجة</small></span><em>←</em><span>📤 ${E('Output')}<br><small>إخراج</small></span></div>
        <div class="box">🍳 مثل المطبخ: تضعين <b>المكوّنات</b> (إدخال) ← تطبخها الطاهية (معالجة) ← تخرج <b>الكعكة</b> (إخراج).</div>
        <p>ما ندخله اسمه ${E('data')} (بيانات)، وما يخرج اسمه ${E('information')} (معلومات).</p>` },
      { k: 'explain', t: 'إدخال أم إخراج؟ القاعدة الذهبية', h: `<p>اسألي سؤالًا واحدًا: <b>هل الجهاز يُدخل شيئًا إلى الكمبيوتر، أم يُخرج شيئًا منه إليّ؟</b></p>
        <div class="row"><div><span class="e">📥</span><b>${E('Input devices')}</b><br>${E('keyboard')} حروف وأرقام<br>${E('mouse')} اختيار وتحريك<br>${E('camera')} صور وفيديو<br>${E('microphone')} أصوات<br>${E('scanner')} ورق ← كمبيوتر</div>
        <div><span class="e">📤</span><b>${E('Output devices')}</b><br>${E('screen')}<br>${E('speakers')} صوت<br>${E('printer')} ورق<br>${E('Braille terminal')} للمكفوفين<br>${E('speech synthesizer')} يحوّل الكتابة إلى كلام</div></div>
        <p>⭐ ${E('touch screen')} الشاشة اللمسية <b>إدخال وإخراج معًا</b>: تلمسينها (إدخال) وتعرض لك الصورة (إخراج).</p>` },
      { k: 'picture', t: 'جسمك كمبيوتر!', h: `<div class="row"><div><span class="e">👀👂</span>عيناكِ وأذناكِ تُدخلان المعلومات = <b>إدخال</b></div><div><span class="e">🧠</span>عقلكِ يفكّر = <b>معالجة</b></div><div><span class="e">👄✍️</span>فمكِ ويدكِ يتكلمان ويكتبان = <b>إخراج</b></div></div>
        <p>الـ${E('scanner')} مثل العين التي تقرأ الورقة، والـ${E('printer')} مثل اليد التي ترسم على الورقة.</p>` },
      { k: 'story', t: 'مشمش يصنع بطاقة عيد', h: `<p>أراد مشمش 🐱 أن يصنع بطاقة عيد لجدته. كتب «كل عام وأنتِ بخير» بـ${E('keyboard')}، واختار صورة وردة بـ${E('mouse')}، وسجّل صوته بـ${E('microphone')}. (كلها إدخال 📥)</p>
        <p>عالج الكمبيوتر كل ذلك في لحظة ⚙️. ثم ظهرت البطاقة على ${E('screen')}، وسمع صوته من ${E('speakers')}، وطبعها بـ${E('printer')}. (كلها إخراج 📤)</p>
        <p>وتذكّر مشمش أن أهم جزء في النظام كله هو <b>هو نفسه، المستخدم</b> 👤؛ لأن الكمبيوتر يُخرج ما نُدخله نحن. لو كتب كلامًا خطأً لطُبع خطأً!</p>` },
      { k: 'act', t: 'صنّفي الأجهزة', w: { type: 'sort', bins: ['📥 Input', '📤 Output', '🔁 الاثنان معًا'], items: [['Keyboard', 0], ['Mouse', 0], ['Microphone', 0], ['Camera', 0], ['Scanner', 0], ['Screen', 1], ['Speakers', 1], ['Printer', 1], ['Braille terminal', 1], ['Speech synthesizer', 1], ['Touch screen', 2]] } },
      { k: 'act', t: 'رتّبي خطوات عمل الكمبيوتر', w: { type: 'order', items: ['Input (data) — إدخال البيانات', 'Processing — المعالجة', 'Output (information) — إخراج المعلومات'] } },
      { k: 'mistake', t: 'أخطاء تقع فيها البنات كثيرًا', h: `<ul><li>❌ الـ${E('scanner')} جهاز إخراج لأنه «يطلع» صورة. ✅ لا! هو يُدخل الورقة <b>إلى</b> الكمبيوتر = <b>إدخال</b>.</li>
        <li>❌ الـ${E('speech synthesizer')} إدخال لأنه يتعامل مع الكلام. ✅ هو <b>يُخرج</b> كلامًا للأشخاص غير القادرين على النطق = <b>إخراج</b>.</li>
        <li>❌ البيانات والمعلومات شيء واحد. ✅ ${E('data')} تدخل، و${E('information')} تخرج بعد المعالجة.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('The computer stores, processes and restores data.', 'Input → Processing → Output', 'The keyboard is an input device. The printer is an output device.', 'A touch screen is an input and output device.', 'The most important element of the computer system is the user.') },
      { k: 'summary', t: 'الخلاصة', h: `<ol><li>الكمبيوتر: إدخال ← معالجة ← إخراج.</li><li>📥 أدخِل: keyboard, mouse, camera, microphone, scanner.</li><li>📤 أخرِج: screen, speakers, printer, Braille terminal, speech synthesizer.</li><li>🔁 touch screen = الاثنان.</li><li>👤 أهم عنصر: المستخدم.</li></ol>` }
    ],
    quiz: [
      { q: 'الـ Scanner جهاز:', o: ['Input', 'Output'], a: 0, why: 'يُدخل الورقة إلى الكمبيوتر.' },
      { q: 'جهاز إخراج يساعد المكفوفين:', o: ['Braille terminal', 'Microphone', 'Mouse'], a: 0, why: 'يعرض الكلام بحروف بارزة يقرؤونها باللمس.' },
      { q: 'ما الذي يأتي بعد الإدخال مباشرة؟', o: ['Output', 'Processing'], a: 1, why: 'إدخال ← معالجة ← إخراج.' },
      { q: 'أهم عنصر في نظام الكمبيوتر هو:', o: ['الشاشة', 'المستخدم', 'الطابعة'], a: 1, why: 'الكمبيوتر يُخرج ما يُدخله المستخدم.' }
    ]
  },

  u1l3: {
    goal: `ستفهمين الفرق بين ${E('hardware')} و${E('software')}، ودور ${E('CPU')} و${E('operating system')}، وأشهر البرامج.`,
    why: `حين يقول أحدهم «الموبايل يحتاج تحديث نظام» أو «البرنامج لا يفتح»، ستفهمين ما المقصود وأين المشكلة.`,
    cards: [
      { k: 'explain', t: 'شيء تلمسينه وشيء لا تلمسينه', h: `<div class="row"><div><span class="e">🖐️</span><b>${E('Hardware')}</b><br>المكونات المادية: أجزاء <b>تلمسينها</b> مثل الشاشة ولوحة المفاتيح و${E('CPU')}</div><div><span class="e">💿</span><b>${E('Software')}</b><br>البرمجيات: <b>برامج</b> لا تُلمس، مثل ${E('Windows')} و${E('Word')}</div></div>
        <div class="box">🎹 مثل البيانو: البيانو نفسه <b>hardware</b>، واللحن الذي يُعزف عليه <b>software</b>.</div>` },
      { k: 'explain', t: 'المخ والمدير والعمّال', h: `<ul><li>🧠 ${E('CPU')} = <b>وحدة المعالجة المركزية</b>: تعالج البيانات وتحوّلها إلى معلومات مفيدة. هي <b>مخ</b> الكمبيوتر، وهي <b>hardware</b>.</li>
        <li>👩‍💼 ${E('Operating system')} = <b>نظام التشغيل</b>: <b>المدير</b> الذي ينظّم كل الأجزاء والبرامج، ويفتح البرامج ويشغّلها. أمثلة: ${E('Windows')} (الأشهر في الكمبيوتر) و${E('Android')} (في الموبايل).</li>
        <li>🛠️ ${E('Programs / Applications')}: <b>العمّال</b>، لكلٍّ منهم وظيفة:<br>${E('MS Word')} كتابة المستندات والتقارير 📝<br>${E('MS Excel')} الجداول والرسوم البيانية 📊<br>${E('MS PowerPoint')} العروض التقديمية 🖥️</li></ul>` },
      { k: 'picture', t: 'رحلة الحرف «أ» داخل الكمبيوتر', h: `<p>عندما تكتبين حرفًا في ${E('Word')}، يحدث هذا في جزء من الثانية:</p>
        <div class="flow"><span>⌨️ تكتبين</span><em>←</em><span>👩‍💼 نظام التشغيل يرسل البيانات</span><em>←</em><span>🧠 CPU يعالجها</span><em>←</em><span>👩‍💼 يرجعها لنظام التشغيل</span><em>←</em><span>🖥️ تظهر على الشاشة</span></div>` },
      { k: 'story', t: 'مدرسة مشمش', h: `<p>في مدرسة مشمش 🏫: الناظرة 👩‍💼 (نظام التشغيل) تعرف كل فصل وكل مدرّس، وتقرر من يعمل الآن. والمدرّسون 🛠️ (البرامج): مدرّسة الكتابة Word، ومدرّس الجداول Excel، ومدرّسة العروض PowerPoint. أما المخ الذي يفكّر ويحسب كل شيء 🧠 فهو CPU.</p>
        <p>وفي يوم انقطعت الكهرباء فجأة، فضاع ما كتبه مشمش لأنه لم يحفظه! ومن يومها يضغط <b>Save</b> كل قليل 💾.</p>` },
      { k: 'act', t: 'Hardware أم Software؟', w: { type: 'sort', bins: ['🖐️ Hardware', '💿 Software'], items: [['CPU', 0], ['Keyboard', 0], ['Screen', 0], ['Mouse', 0], ['Windows', 1], ['Android', 1], ['MS Word', 1], ['MS Excel', 1], ['PowerPoint', 1]] } },
      { k: 'act', t: 'أي برنامج أستخدم؟', w: { type: 'match', pairs: [['MS Word', 'أكتب قصة أو تقريرًا'], ['MS Excel', 'أعمل جدولًا ورسمًا بيانيًّا'], ['MS PowerPoint', 'أعمل عرضًا تقديميًّا'], ['Windows', 'نظام تشغيل']] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>${E('CPU')} <b>hardware</b> (قطعة)، و${E('Windows')} <b>software</b> (برنامج). الاثنان مهمان لكن نوعهما مختلف.</li><li>${E('Windows')} ليس برنامجًا عاديًّا مثل Word؛ إنه <b>نظام التشغيل</b> الذي يشغّل البرامج.</li><li>احفظي عملك باستمرار (${E('regularly')}).</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('The CPU processes data and converts it into useful information.', 'The operating system manages hardware and software.', 'Windows is the most famous operating system for computers.', 'We use MS Word to write documents and reports.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🧠 CPU = المخ (hardware) · 👩‍💼 Windows/Android = المدير (software) · 🛠️ Word, Excel, PowerPoint = العمّال (programs) · 💾 احفظي عملك دائمًا.</p>` }
    ],
    quiz: [
      { q: 'الـ CPU يُعدّ:', o: ['Hardware', 'Software'], a: 0, why: 'قطعة داخل الكمبيوتر = مكوّن مادي.' },
      { q: 'برنامج نعمل به الجداول والرسوم البيانية:', o: ['MS Word', 'MS Excel', 'PowerPoint'], a: 1 },
      { q: 'من يدير الأجهزة والبرامج ويشغّل البرامج؟', o: ['Operating system', 'Printer', 'Mouse'], a: 0 },
      { q: 'أشهر نظام تشغيل للكمبيوتر:', o: ['Windows', 'Excel', 'GPS'], a: 0 }
    ]
  },

  u1l4: {
    goal: `ستتعرفين على ${E('assistive technology')}: تكنولوجيا خاصة تساعد ${E('people of determination')} (أصحاب الهمم) على أداء مهام صعبة عليهم.`,
    why: `قد يكون في فصلك أو عائلتك من يحتاج هذه الأدوات. حين تعرفينها تفهمين أن الاختلاف ليس عجزًا، وأن التكنولوجيا تجعل كل واحد يحقق حلمه.`,
    cards: [
      { k: 'explain', t: 'لكل حاجة أداة', h: `<div class="row"><div><span class="e">👁️</span>${E('Screen magnification software')}<br>تكبير الشاشة: يكبّر الكلام والصور لـ<b>ضعاف البصر</b></div><div><span class="e">👂</span>${E('Hearing aids')}<br>السماعات الطبية لمن <b>يصعب عليه السمع</b>، والحديثة منها تتصل بالموبايل</div></div>
        <div class="row"><div><span class="e">🗣️</span>${E('Alternative communication software')}<br>برامج التواصل البديل لمن عنده <b>صعوبة في الكلام واللغة</b>: تحوّل الكتابة إلى كلام والكلام إلى كتابة</div><div><span class="e">🧗</span>${E('Paraclimbing tools')}<br>أدوات رياضية تساعد المتسلقين الذين لديهم <b>اختلاف في الأطراف</b> على تسلق الجبال</div></div>` },
      { k: 'picture', t: 'جسم الإنسان والأداة', h: `<p>ارسمي في خيالك شخصًا، وضعي كل أداة عند العضو الذي تساعده:</p><div class="flow"><span>👁️ العين ← تكبير الشاشة</span><span>👂 الأذن ← سماعة طبية</span><span>👄 الفم ← تواصل بديل</span><span>🦵 اليد والرِّجل ← أدوات التسلق</span></div>` },
      { k: 'story', t: 'صديقة مشمش البطلة', h: `<p>لمشمش 🐱 صديقة اسمها <b>نور</b> 🐰؛ بصرها ضعيف. كانت تحزن لأنها لا تقرأ القصص على الكمبيوتر، حتى شغّلت لها المعلمة <b>برنامج تكبير الشاشة</b>، فصارت الحروف كبيرة وواضحة، وقرأت القصة كلها وحدها! 📖</p>
        <p>وصديقهما <b>سامح</b> 🐻 لا يستطيع الكلام، فاستخدم برنامج <b>التواصل البديل</b>: يكتب الجملة فيقولها الجهاز بصوت عالٍ، وألقى كلمة في الإذاعة المدرسية فصفّق له الجميع 👏.</p>` },
      { k: 'act', t: 'من يحتاج ماذا؟', w: { type: 'match', pairs: [['ضعيف البصر', 'Screen magnification'], ['صعوبة في السمع', 'Hearing aids'], ['صعوبة في الكلام', 'Alternative communication'], ['اختلاف في الأطراف ويحب التسلق', 'Paraclimbing tools']] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>${E('Screen magnification')} تكبّر <b>كل ما على الشاشة</b> (الكلام والصور) وليست نظّارة.</li><li>برامج التواصل البديل تعمل في <b>الاتجاهين</b>: كتابة ← كلام، وكلام ← كتابة.</li><li>نقول «أصحاب الهمم» ${E('people of determination')}، وهو تعبير يحترم الإنسان.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('Assistive technology helps people of determination do tasks they find difficult.', 'Screen magnification software helps people with poor vision.', 'Hearing aids help people who have trouble hearing.', 'Alternative communication software turns text into speech and speech into text.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>👁️ تكبير الشاشة · 👂 سماعات طبية · 🗣️ تواصل بديل · 🧗 أدوات التسلق — كلها ${E('assistive technology')} لأصحاب الهمم.</p>` }
    ],
    quiz: [
      { q: 'برنامج يساعد ضعاف البصر:', o: ['Screen magnification software', 'Hearing aids', 'Excel'], a: 0 },
      { q: 'السماعات الحديثة Hearing aids يمكن أن تتصل بـ:', o: ['الموبايل', 'الطابعة'], a: 0 },
      { q: 'برنامج يحوّل الكتابة إلى كلام لمن لا يستطيع النطق:', o: ['Alternative communication software', 'GPS'], a: 0 },
      { q: 'Paraclimbing tools تساعد على:', o: ['تسلق الجبال', 'الكتابة'], a: 0 }
    ]
  },

  u1l5: {
    goal: `ستتعلمين أن تكوني <b>محققة أعطال</b> 🕵️‍♀️: تعرفين المشكلات الشائعة في الأجهزة وخطوات حلها بالترتيب.`,
    why: `بدل أن تبكي حين تتجمد الشاشة أو يختفي ملفك، ستحلين المشكلة بنفسك في دقيقة، وتساعدين غيرك أيضًا!`,
    cards: [
      { k: 'explain', t: 'القاعدة الأولى: لا تقلقي', h: `<p>العطل غالبًا ${E('temporary breakdown')} <b>عطل مؤقت</b>. والمحققة الذكية تجرّب الحلول <b>من الأسهل إلى الأصعب</b>، وآخر خطوة دائمًا: <b>اسألي المعلمة أو الأسرة</b>.</p><div class="box">🔄 إعادة التشغيل ${E('Restart')} تحل مشكلات كثيرة جدًا!</div>` },
      { k: 'explain', t: 'المشكلة وحلها', h: `<ul>
        <li>📱 <b>التطبيق لا يفتح</b> ${E('An app won’t open')}: أعيدي التشغيل ← ابحثي عن تحديث ${E('software update')} ← احذفيه وثبّتيه من جديد ${E('reinstall')} ← اطلبي المساعدة.</li>
        <li>🖱️ <b>مؤشر الفأرة لا يتحرك</b>: افحصي سلك الفأرة ← أعيدي التشغيل ← استبدلي الفأرة ${E('replace')}.</li>
        <li>⌨️ <b>لوحة المفاتيح لا تكتب</b>: افحصي السلك ← أعيدي التشغيل ← استبدليها.</li>
        <li>🧊 <b>الشاشة متجمدة</b> ${E('screen freezes')}: اضغطي مع الاستمرار ${E('Ctrl + Alt + Del')} ← أعيدي التشغيل.</li>
        <li>🔍 <b>لا أجد ملفًا</b>: ابحثي في ${E('Downloads')}؛ ملفات Word في ${E('Documents')}، والصور في ${E('Pictures')}، أو اكتبي اسمه في ${E('Search Box')} بجوار زر Start.</li></ul>` },
      { k: 'picture', t: 'بيت الملفات', h: `<p>تخيّلي الكمبيوتر بيتًا فيه غرف:</p><div class="row"><div><span class="e">📥</span>${E('Downloads')}<br>غرفة كل ما نزّلتِه من الإنترنت</div><div><span class="e">📄</span>${E('Documents')}<br>غرفة ملفات Word</div><div><span class="e">🖼️</span>${E('Pictures')}<br>غرفة الصور</div></div><p>وإن لم تتذكري الغرفة، نادي على الملف باسمه في ${E('Search Box')} 🔍 فيأتيكِ!</p>` },
      { k: 'story', t: 'مشمش المحقق', h: `<p>كان مشمش 🐱 يلعب على الكمبيوتر، فتجمدت الشاشة 🧊! كاد يبكي، ثم تذكّر: «أنا محقق!».</p><p>ضغط مع الاستمرار <b>Ctrl + Alt + Del</b> ثم أعاد التشغيل، فعاد كل شيء. وبعدها لم يجد صورة القطة التي نزّلها، فبحث في <b>Downloads</b> فوجدها 🎉. وحين لم تعمل لوحة المفاتيح، وجد السلك مفصولًا؛ فأعاده فعملت!</p>` },
      { k: 'act', t: 'رتّبي خطوات حل «التطبيق لا يفتح»', w: { type: 'order', items: ['Restart your computer', 'Check for a software update', 'Uninstall and reinstall the app', 'Ask for help'] } },
      { k: 'act', t: 'المشكلة وأول حل', w: { type: 'match', pairs: [['Screen freezes', 'Ctrl + Alt + Del'], ['Can’t find a file', 'Search Box'], ['Mouse isn’t working', 'Check the mouse cable'], ['Word file lost', 'Documents folder']] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>الشاشة المتجمدة: <b>اضغطي مع الاستمرار</b> ${E('press and hold')} على المفاتيح الثلاثة معًا، لا واحدًا واحدًا.</li><li>لا تستبدلي الجهاز أولًا! الاستبدال ${E('replace')} آخر حل بعد فحص السلك وإعادة التشغيل.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('If your screen freezes, press and hold Ctrl + Alt + Del.', 'Restarting a device solves many common problems.', 'Word files are in the Documents folder.', 'Use the Search Box to find a file.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🧊 تجمّد ← Ctrl+Alt+Del · 🔍 ملف ضائع ← Downloads / Documents / Pictures / Search Box · 📱 تطبيق لا يفتح ← Restart ← Update ← Reinstall ← Help · 🖱️⌨️ ← السلك ← Restart ← Replace.</p>` }
    ],
    quiz: [
      { q: 'إذا تجمدت الشاشة نضغط:', o: ['Ctrl + Alt + Del', 'Shift + A'], a: 0 },
      { q: 'الصور غالبًا في مجلد:', o: ['Pictures', 'Documents'], a: 0 },
      { q: 'أول خطوة إذا لم يفتح التطبيق:', o: ['Restart your computer', 'Replace the computer'], a: 0 },
      { q: 'ما الذي يحل مشكلات كثيرة شائعة؟', o: ['Restarting the device', 'Turning off the light'], a: 0 }
    ]
  },

  u1l6: {
    goal: `ستتعلمين كيف يحل العلماء المشكلات بالبيانات في <b>ثلاث خطوات</b>: ${E('Collect')} ← ${E('Analyze')} ← ${E('Graph')}.`,
    why: `ستحتاجين هذا في كل مشروع مدرسي: تجمعين المعلومات من مصدر موثوق، وتفهمينها، ثم تعرضينها برسم جميل يفهمه الجميع.`,
    cards: [
      { k: 'explain', t: 'الخطوات الثلاث', h: `<div class="flow"><span>🧺 1. ${E('Collecting data')}<br><small>جمع البيانات</small></span><em>←</em><span>🔍 2. ${E('Analyzing data')}<br><small>تحليلها وفهمها</small></span><em>←</em><span>📊 3. ${E('Graphing data')}<br><small>تمثيلها بالرسم</small></span></div>
        <ul><li><b>الجمع</b> من <b>مصادر موثوقة</b> ${E('trusted sources')}: الكتب (رقمية أو مطبوعة)، و${E('records')} السجلات، و${E('surveys')} الاستبيانات (من أشهر المصادر)، و${E('experiments')} التجارب في المعامل.</li>
        <li><b>التحليل</b>: نراجع ما وجدناه ونفسّره. أفضل طريقة مع البيانات الكثيرة أن نبحث عن ${E('trends')}: <b>الأنماط التي تتكرر</b>.</li>
        <li><b>التمثيل</b>: نعرضها بوضوح، ومن أشهر الرسوم ${E('bar graph')} الرسم بالأعمدة؛ مثلًا لنقارن عدد سكان مدينتين.</li></ul>
        <p>💻 ${E('Microsoft Excel')} من أفضل البرامج لتحليل البيانات وعمل الجداول والرسوم.</p>` },
      { k: 'picture', t: 'مثل خَبز الكعكة', h: `<div class="row"><div><span class="e">🧺</span>نجمع المكونات</div><div><span class="e">🔍</span>نقرأ الوصفة ونفهمها</div><div><span class="e">🎂</span>نزيّنها ونعرضها</div></div><p>ولا نشتري المكونات من محل مجهول؛ كذلك لا نأخذ البيانات من فيديوهات التسلية أو مواقع لا نعرفها ❌.</p>` },
      { k: 'story', t: 'استبيان مشمش', h: `<p>أراد مشمش 🐱 أن يعرف <b>أكثر حيوان يحبه أصدقاؤه</b>. سأل 20 صديقًا (هذا ${E('survey')} 🧺)، فكتب: قطة 8، كلب 5، أرنب 4، سمكة 3.</p><p>لاحظ أن «القطة» تتكرر كثيرًا (هذا ${E('trend')} 🔍). ثم رسم ${E('bar graph')} 📊 في Excel: عمود القطة أطولها!</p>
        <div class="box" dir="ltr" style="font-family:monospace;line-height:1.5">🐱 ████████ 8<br>🐶 █████ 5<br>🐰 ████ 4<br>🐟 ███ 3</div>` },
      { k: 'act', t: 'رتّبي خطوات العالِم', w: { type: 'order', items: ['Collecting data', 'Analyzing data', 'Graphing data'] } },
      { k: 'act', t: 'مصدر موثوق أم لا؟', w: { type: 'sort', bins: ['✅ Trusted source', '❌ Not trusted'], items: [['Books', 0], ['Records', 0], ['Surveys', 0], ['Experiments at labs', 0], ['Entertainment videos', 1], ['Unknown websites', 1]] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>الترتيب مهم: لا نرسم قبل أن نجمع ونحلّل. تذكّري <b>C-A-G</b>.</li><li>${E('trends')} ليست رسمًا؛ إنها <b>أنماط متكررة</b> نلاحظها أثناء التحليل.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('Surveys are among the most common sources of data.', 'The best way to interpret a lot of data is to look for trends.', 'A bar graph is used to compare data.', 'Microsoft Excel is one of the best programs to analyze data.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>⚡ <b>C-A-G</b>: <b>C</b>ollect 🧺 من مصدر موثوق ← <b>A</b>nalyze 🔍 ابحثي عن trends ← <b>G</b>raph 📊 bar graph في Excel.</p>` }
    ],
    quiz: [
      { q: 'الخطوة الأولى في حل المشكلة بالبيانات:', o: ['Collecting data', 'Graphing data'], a: 0 },
      { q: 'الأنماط المتكررة في البيانات اسمها:', o: ['Trends', 'Records'], a: 0 },
      { q: 'أي مصدر غير موثوق؟', o: ['Entertainment videos', 'Books', 'Experiments'], a: 0 },
      { q: 'أفضل برنامج لتحليل البيانات وعمل الرسوم:', o: ['Microsoft Excel', 'MS Word'], a: 0 }
    ]
  },

  /* ======================= الوحدة الثانية ======================= */
  u2l1: {
    goal: `ستتعلمين كيف نتواصل عبر الإنترنت، وما المعلومات الشخصية التي لا نشاركها، وقواعد الأمان الثلاث: <b>قفي · فكّري · أخبري</b>.`,
    why: `الإنترنت مدينة كبيرة جميلة 🏙️، لكن فيها غرباء. كما تغلقين باب البيت ولا تكلّمين الغرباء في الشارع، هناك قواعد تحميكِ على الإنترنت.`,
    cards: [
      { k: 'explain', t: 'كيف نتواصل؟', h: `<p>نتواصل بالكمبيوتر والموبايل والتابلت عن طريق: ${E('instant messaging')} الرسائل الفورية، و${E('email')} البريد الإلكتروني، و${E('message forums')} المنتديات، والرسائل الخاصة.</p>` },
      { k: 'explain', t: 'كنزكِ السري: المعلومات الشخصية', h: `<p>${E('Personal information')} هي: <b>اسمكِ الكامل، وعنوانكِ، واسم مدرستكِ، وتاريخ ميلادكِ</b>. بعض الناس يحاولون سرقتها، لذلك:</p>
        <ul><li>لا تشاركيها <b>دون إذن</b> المعلمة أو الأسرة.</li><li>كوني لطيفة دائمًا، و<b>احظري</b> (${E('block')}) من يسيء التصرف.</li><li>تجاهلي ${E('spam')}: رسائل غير مرغوبة من عناوين مجهولة فيها إعلانات.</li><li>راجعي ${E('privacy settings')} إعدادات الخصوصية حتى لا يرى معلوماتكِ إلا الأصدقاء والأسرة.</li></ul>` },
      { k: 'explain', t: 'الروابط والملفات', h: `<ul><li>لا تضغطي على رابط لستِ متأكدة منه.</li><li>إذا دخلتِ ${E('unsafe website')}: <b>لا تقلقي</b>، اخرجي منه فورًا، وأخبري شخصًا كبيرًا.</li><li>فكّري قبل أن تنشري صورة أو فيديو.</li><li>بعض الملفات فيها ${E('virus')} يُتلف الجهاز ويتتبع معلوماتكِ؛ افحصي الموقع قبل التنزيل.</li><li>عندما تنزّلين ملفًا ${E('download')} يُحفظ على جهازكِ، فتفتحينه لاحقًا <b>بلا إنترنت</b>.</li></ul>` },
      { k: 'picture', t: 'إشارة المرور الإلكترونية', h: `<div class="row"><div><span class="e">🛑</span><b>STOP</b><br>قفي قبل أن تضغطي</div><div><span class="e">🤔</span><b>THINK</b><br>فكّري قبل أن تنشري</div><div><span class="e">🗣️</span><b>TELL</b><br>أخبري شخصًا كبيرًا إن شعرتِ بشيء غريب</div></div>` },
      { k: 'story', t: 'رسالة غريبة لمشمش', h: `<p>وصلت مشمش 🐱 رسالة من شخص لا يعرفه: «مبروك! ربحتَ لعبة مجانية 🎁 أرسل عنوانك واسم مدرستك واضغط الرابط!».</p><p>توقّف مشمش 🛑 وفكّر 🤔: «لا أعرفه، ويطلب معلوماتي الشخصية!». فلم يضغط الرابط، وأخبر أمه 🗣️، فحذفت الرسالة وقالت: «هذه رسالة ${E('spam')}، وأنت تصرفت كبطل!».</p>` },
      { k: 'act', t: 'هل أشاركها؟', w: { type: 'sort', bins: ['🔒 لا أشاركها', '😊 يمكن مشاركتها'], items: [['My address', 0], ['My date of birth', 0], ['My school name', 0], ['My full name', 0], ['My favourite colour', 1], ['A drawing of a cat', 1]] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>إذا دخلتِ موقعًا غير آمن فالحل <b>ليس</b> البكاء ولا إغلاق الجهاز بعنف؛ الحل: ${E('Don’t panic')} ← اخرجي من الموقع ← أخبري شخصًا كبيرًا.</li><li>${E('spam')} نتجاهلها ولا نرد عليها.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('Don’t share your personal information without asking your teacher or family.', 'Spam messages are unwanted messages from unknown email addresses.', 'If you enter an unsafe website, don’t panic, leave the site and tell an adult.', 'Check your privacy settings.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🔒 اسمكِ وعنوانكِ ومدرستكِ وميلادكِ سرّ · 🚫 تجاهلي spam واحظري المسيء · 🛑 قفي 🤔 فكّري 🗣️ أخبري.</p>` }
    ],
    quiz: [
      { q: 'أيها من المعلومات الشخصية؟', o: ['Your address', 'Your favourite food'], a: 0 },
      { q: 'رسائل غير مرغوبة من عناوين مجهولة فيها إعلانات:', o: ['Spam', 'Forums'], a: 0 },
      { q: 'دخلتِ موقعًا غير آمن، ماذا تفعلين؟', o: ['Leave the site and tell an adult', 'Share it with friends'], a: 0 },
      { q: 'عندما ننزّل ملفًا، يمكن فتحه لاحقًا:', o: ['بلا إنترنت', 'بالإنترنت فقط'], a: 0 }
    ]
  },

  u2l2: {
    goal: `ستتعلمين آداب استخدام التكنولوجيا: ${E('tagging')} بإذن، وذكر المصادر، واحترام القانون، والآثار الإيجابية والسلبية للتكنولوجيا.`,
    why: `كما أن لمائدة الطعام آدابًا 🍽️، فللإنترنت آداب. من يحترمها يحترمه الناس، ومن يكسرها قد يؤذي غيره بل قد يخالف القانون.`,
    cards: [
      { k: 'explain', t: 'ثلاث قواعد ذهبية', h: `<ol><li><b>${E('Tagging')}</b>: أن تشيري إلى شخص في منشور فيراه كل من يصل إليه. لذلك <b>استأذني أولًا</b> ${E('ask permission')} احترامًا لخصوصيته.</li><li><b>${E('Crediting others')}</b>: اذكري المصادر التي أخذتِ منها المعلومة، كما تكتبين اسم الرسام تحت لوحته.</li><li><b>${E('Respecting the law')}</b>: في مصر قانونان:<br>• قانون مكافحة جرائم تقنية المعلومات <b>رقم 175 لسنة 2018</b>: يجرّم الاختراق وسرقة البيانات ونشر الأخبار الكاذبة.<br>• قانون حماية البيانات الشخصية <b>رقم 151 لسنة 2020</b>: يحمي خصوصية الناس.</li></ol><p>ولا ندخل ${E('banned sites')} المواقع المحظورة؛ لأنها تنشر موادَّ غير دقيقة وغير أخلاقية وضارة.</p>` },
      { k: 'explain', t: 'وجهان للتكنولوجيا', h: `<div class="row"><div><span class="e">👍</span><b>${E('Positive effects')}</b><br>الوصول للمعلومات بسهولة<br>تنزيل الصور والفيديو بضغطة<br>التواصل مع الأصدقاء<br>مساعدة ذوي الإعاقة</div><div><span class="e">👎</span><b>${E('Negative effects')}</b><br>رؤية شيء يزعجكِ<br>${E('eye strain')} إجهاد العين و${E('headaches')} الصداع من طول الاستخدام<br>بعض نتائج البحث خطأ</div></div><p>الحل: استخدميها بحكمة وأخلاق، وتحركي، واعرفي متى تأخذين استراحة.</p>` },
      { k: 'picture', t: 'تذكري الرقمين', h: `<div class="row"><div><span class="e">🚔</span><b>175</b> / 2018<br>جرائم الإنترنت: اختراق، سرقة بيانات، أخبار كاذبة</div><div><span class="e">🛡️</span><b>151</b> / 2020<br>حماية البيانات الشخصية</div></div><p>حيلة: <b>2018</b> أقدم، فهو قانون <b>الجرائم</b> 🚔. و<b>2020</b> أحدث، فهو قانون <b>الحماية</b> 🛡️.</p>` },
      { k: 'story', t: 'صورة الحفلة', h: `<p>التقط مشمش 🐱 صورة مضحكة لصديقته بسبوسة 🐰 في الحفلة، وأراد أن يعمل لها <b>tag</b>. ثم تذكّر القاعدة فسألها: «هل تسمحين؟». قالت: «لا، شعري منكوش فيها 😅!». فلم ينشرها، وبقيا صديقين.</p><p>وفي البحث المدرسي كتب في آخره: «المصدر: كتاب العلوم ص 20» ✅.</p>` },
      { k: 'act', t: 'إيجابي أم سلبي؟', w: { type: 'sort', bins: ['👍 Positive', '👎 Negative'], items: [['Easy access to information', 0], ['Communicating with friends', 0], ['Helping people with disabilities', 0], ['Eye strain', 1], ['Headaches', 1], ['Some search results are wrong', 1]] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>${E('Tagging')} ليس عيبًا، لكن <b>بعد الاستئذان</b>.</li><li>لا تخلطي بين رقمي القانونين: 175 للجرائم، و151 للحماية.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('Always ask permission before you tag someone.', 'Mention the sources that gave you the information.', 'Using devices for a long time causes eye strain and headaches.', 'Don’t go on banned sites.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🙋 استأذني قبل tag · 📚 اذكري المصدر · ⚖️ القانون 175/2018 و151/2020 · 👍 معلومات وتواصل · 👎 إجهاد عين وصداع · ⏸️ خذي استراحة.</p>` }
    ],
    quiz: [
      { q: 'قبل أن تعملي tag لصديقتك:', o: ['Ask permission', 'Post it quickly'], a: 0 },
      { q: 'من الآثار السلبية لطول استخدام الأجهزة:', o: ['Eye strain', 'Easy access to information'], a: 0 },
      { q: 'قانون مكافحة جرائم تقنية المعلومات رقمه:', o: ['175 لسنة 2018', '151 لسنة 2020'], a: 0 },
      { q: 'Crediting others يعني:', o: ['ذكر مصادر المعلومات', 'حظر الأصدقاء'], a: 0 }
    ]
  },

  u2l3: {
    goal: `ستتعلمين <b>البحث الآمن</b> و<b>البحث الذكي</b> على الإنترنت، وعلامات البحث الثلاث ${E('+')} و${E('−')} و${E('“ ”')}.`,
    why: `الإنترنت مكتبة عملاقة 📚؛ من يسأل بذكاء يجد ما يريد بسرعة، ومن يسأل بلا انتباه يضيع بين ملايين النتائج.`,
    cards: [
      { k: 'explain', t: 'البحث الآمن', h: `<ul><li>اختاري ${E('browsers')} تُحذّركِ قبل موقع غير آمن أو تطبيق ضار. إذا ظهرت ${E('warning message')} <b>لا تكملي</b>، وكلّمي المعلمة أو الأسرة.</li><li>بعض المتصفحات فيها ${E('search engines for children')}: نتائج مناسبة للسن، ورقابة أبوية، ونصائح أمان.</li><li>بعض المواقع فيها ${E('filters')} تمنع الفيديوهات غير المناسبة.</li></ul>` },
      { k: 'explain', t: 'البحث الذكي', h: `<ul><li>تبحثين <b>بكتابة الكلمات</b>، أو <b>بالصور</b>: اضغطي زر الكاميرا وارفعي صورتكِ.</li><li>محركات البحث تتجاهل الكلمات الصغيرة مثل ${E('the, and, how, where')}.</li></ul>
        <div class="row"><div><span class="e">➕</span>${E('+cats')}<br>لا بد أن تظهر الكلمة</div><div><span class="e">➖</span>${E('−dogs')}<br>أبعدي هذه الكلمة</div><div><span class="e">🎯</span>${E('“Nile river”')}<br>الكلمات بالضبط وبالترتيب</div></div>` },
      { k: 'picture', t: 'جربي في خيالك', h: `<p>تريدين صور <b>قطط</b> بلا <b>كلاب</b>:</p><div class="examline">cats −dogs</div><p>وتريدين اسم أغنية بالضبط:</p><div class="examline">“we are the champions”</div><p>وتريدين حيوانات النيل بشرط أن يظهر التمساح:</p><div class="examline">Nile animals +crocodile</div>` },
      { k: 'story', t: 'مشمش يبحث عن واجبه', h: `<p>كتب مشمش 🐱: «how where the animals of the desert and the sea» فظهرت نتائج كثيرة مختلطة 😵.</p><p>تذكّر أن الكلمات الصغيرة تُتجاهل، فكتب: <b>desert animals −sea</b> فظهرت حيوانات الصحراء فقط 🐪. وحين ظهرت له رسالة تحذير، لم يكمل، ونادى أباه 🗣️. ثم أغلق الجهاز بعد نصف ساعة ليريح عينيه ويقرأ قصة 📖.</p>` },
      { k: 'act', t: 'العلامة ومعناها', w: { type: 'match', pairs: [['+', 'include the word'], ['−', 'avoid the word'], ['“ ”', 'the exact words']] } },
      { k: 'act', t: 'آمن أم غير آمن؟', w: { type: 'sort', bins: ['✅ Safe', '⚠️ Not safe'], items: [['Stop at a warning message', 0], ['Use a search engine for children', 0], ['Tell your family', 0], ['Ignore the warning and continue', 1], ['Download from unknown sites', 1]] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>العلامة توضع <b>ملاصقة</b> للكلمة: ${E('−dogs')} لا ${E('− dogs')}.</li><li>البحث بالصور يكون بزر <b>الكاميرا</b> 📷.</li><li>فترات تصفح قصيرة = عين مرتاحة، وتركيز أفضل، ووقت للقراءة والرياضة.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('Put + before a word to include it.', 'Put − before a word to avoid it.', 'Put “ ” around a phrase to search for the exact words.', 'Search engines ignore small words like the, and, how, where.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🛡️ آمن: متصفح يحذّر + محرك أطفال + فلاتر · 🧠 ذكي: كلمات أو صور · ➕ أضيفي · ➖ أبعدي · 🎯 “بالضبط” · ⏱️ فترات قصيرة.</p>` }
    ],
    quiz: [
      { q: 'لتبحثي عن عبارة بالضبط تضعينها بين:', o: ['“ ”', '+', '−'], a: 0 },
      { q: 'علامة نضعها قبل كلمة لنبعدها من النتائج:', o: ['−', '+'], a: 0 },
      { q: 'ظهرت لكِ رسالة تحذير، ماذا تفعلين؟', o: ['Don’t proceed and talk to an adult', 'Continue'], a: 0 },
      { q: 'محرك البحث يتجاهل كلمة:', o: ['the', 'crocodile'], a: 0 }
    ]
  },

  u2l4: {
    goal: `ستعرفين مشكلات الإنترنت الأربع: ${E('online bullying')} و${E('phishing')} و${E('identity theft')} و${E('identity impersonation')}، ومن يساعدكِ على حلها.`,
    why: `إذا حدث شيء سيئ على الإنترنت فلستِ وحدكِ أبدًا 💛. حين تعرفين اسم المشكلة تعرفين ماذا تفعلين ولمن تذهبين.`,
    cards: [
      { k: 'explain', t: 'أربع مشكلات بأسمائها', h: `<ul><li>😢 ${E('Online bullying')} التنمر الإلكتروني: شخص ينشر أو يرسل لكِ رسائل مؤذية <b>بشكل متكرر</b> ${E('repeatedly')}.</li><li>🎣 ${E('Phishing')} التصيّد: رسائل مزيّفة تبدو كأنها من جهة موثوقة لتخدعكِ فتعطيه <b>كلمات السر</b> أو <b>بيانات البطاقة البنكية</b>.</li><li>🦹 ${E('Identity theft')} سرقة الهوية: يسرق معلوماتكِ (البريد، الهاتف، العنوان، حساب التواصل) ويستخدمها لأغراض سيئة.</li><li>🎭 ${E('Identity impersonation')} انتحال الشخصية: يتظاهر بأنه شخص آخر أو مؤسسة معروفة ليخدعكِ فترسلي مالًا أو معلومات حساسة.</li></ul>` },
      { k: 'explain', t: 'من يساعدني؟', h: `<p>عند التنمر: <b>احظري</b> ${E('block')} الشخص ← أخبري المعلمة أو الأسرة ← أو تذهب الأسرة إلى <b>الإدارة العامة لمكافحة جرائم الإنترنت</b> ${E('General Department for Combating Internet Crimes')}.</p><p>ولتحمي نفسكِ دائمًا: احمي بياناتكِ، لا تتعاملي مع مجهولين، <b>سجّلي الخروج</b> ${E('log out')} بعد الاستخدام، واطلبي مساعدة الأسرة.</p>` },
      { k: 'picture', t: 'صور تساعدكِ على التذكر', h: `<div class="row"><div><span class="e">🎣</span><b>Phishing</b><br>صيّاد يرمي طُعمًا مزيفًا ليصطاد كلمة السر</div><div><span class="e">🦹</span><b>Identity theft</b><br>لص يسرق «بطاقتكِ» ويستخدمها</div><div><span class="e">🎭</span><b>Impersonation</b><br>قناع: يلبس شخصية غيره</div><div><span class="e">🔁😢</span><b>Bullying</b><br>أذى <b>متكرر</b></div></div>` },
      { k: 'story', t: 'مشمش لا يُصطاد', h: `<p>وصلت رسالة إلى أبي مشمش تقول إنها من البنك 🏦: «اكتب رقم بطاقتك وكلمة السر حالًا وإلا سيُغلق حسابك!». قال مشمش: «هذه ${E('phishing')} 🎣! البنك لا يطلب كلمة السر في رسالة». فاتصل الأب بالبنك مباشرة، فقالوا: «لم نرسل شيئًا!».</p><p>وحين أرسل أحد الأولاد لمشمش رسائل سخيفة كل يوم، لم يرد عليه، بل <b>حظره</b> وأخبر معلمته، فانتهت المشكلة 🛡️.</p>` },
      { k: 'act', t: 'سمّي المشكلة', w: { type: 'match', pairs: [['رسائل مؤذية كل يوم', 'Online bullying'], ['رسالة مزيفة تطلب كلمة السر', 'Phishing'], ['سرق حسابكِ واستخدمه', 'Identity theft'], ['يتظاهر بأنه شركة معروفة', 'Identity impersonation']] } },
      { k: 'act', t: 'رتّبي ما تفعلينه مع المتنمر', w: { type: 'order', items: ['Block the person', 'Tell your teacher or family', 'Report to the General Department for Combating Internet Crimes'] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>التنمر = <b>متكرر</b>. رسالة واحدة سخيفة ليست تنمرًا، لكن لا تردّي عليها.</li><li>${E('phishing')} يريد كلمة السر أو بيانات البنك، و${E('impersonation')} يلبس قناع شخص أو مؤسسة.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('Online bullying is when someone repeatedly sends you hurtful messages.', 'Phishing is fake messages that try to trick you into sharing passwords.', 'Block the person and tell your teacher or family.', 'Log out after use.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>😢 Bullying = متكرر ← <b>Block · Tell · Report</b> · 🎣 Phishing = كلمات سر مزيفة · 🦹 Identity theft = سرقة بيانات · 🎭 Impersonation = قناع.</p>` }
    ],
    quiz: [
      { q: 'رسائل مزيفة تطلب كلمة السر أو بيانات البنك:', o: ['Phishing', 'Spam only', 'Tagging'], a: 0 },
      { q: 'التنمر الإلكتروني يكون:', o: ['Repeatedly', 'Once a year'], a: 0 },
      { q: 'شخص يتظاهر بأنه مؤسسة معروفة ليأخذ مالكِ:', o: ['Identity impersonation', 'Online bullying'], a: 0 },
      { q: 'أول ما تفعلينه مع المتنمر:', o: ['Block the person', 'Send him hurtful messages'], a: 0 }
    ]
  },

  u2l5: {
    goal: `ستتعلمين صنع ${E('strong password')} كلمة سر قوية، ومعنى ${E('password manager')} و${E('antivirus software')}.`,
    why: `كلمة السر مفتاح بيتكِ الرقمي 🔑. المفتاح الضعيف يُنسخ بسهولة، والقوي يحمي ألعابكِ وصوركِ وحساباتكِ.`,
    cards: [
      { k: 'explain', t: 'وصفة كلمة السر القوية', h: `<div class="row"><div><span class="e">📏</span><b>8</b> رموز على الأقل ${E('8 characters')}</div><div><span class="e">🔤</span>حروف ${E('letters')}</div><div><span class="e">🔢</span>أرقام ${E('numbers')}</div><div><span class="e">#️⃣</span>رموز ${E('symbols')} مثل # @</div></div>
        <p>و<b>بلا</b> معلومات شخصية: ليس فيها اسمكِ ولا تاريخ ميلادكِ ولا عنوانكِ 🙅‍♀️.</p><p>مثال من الكتاب: ${E('Azm@23y#')}</p>` },
      { k: 'explain', t: 'حارسان إضافيان', h: `<ul><li>لا تستخدمي <b>كلمة السر نفسها</b> لكل الحسابات؛ فلو سُرقت مرة سُرق كل شيء.</li><li>🗝️ ${E('Password manager')}: تطبيق يصنع كلمات سر قوية ويحفظها بأمان.</li><li>🦠🛡️ ${E('Antivirus software')}: يكتشف الفيروسات والبرامج الضارة ويصلح ${E('damaged files')} الملفات التالفة. ثبّتيه على كل أجهزتكِ.</li><li>كلمات السر الضعيفة تؤدي إلى ${E('hacking')} الاختراق وسرقة الهوية.</li></ul>` },
      { k: 'picture', t: 'من جملة إلى كلمة سر', h: `<p>حيلة ممتعة: اختاري جملة تحبينها، وخذي أول حرف من كل كلمة، وأضيفي أرقامًا ورموزًا:</p><div class="box">«<b>A</b>mina <b>l</b>oves <b>c</b>ats <b>a</b>nd <b>d</b>rawing» ← <b>Alcad</b> ← <b>Alcad#47!</b> ✅</div>` },
      { k: 'story', t: 'مفتاح مشمش الضعيف', h: `<p>جعل مشمش 🐱 كلمة سر لعبته: <b>mishmish</b>. فخمّنها ابن الجيران في ثانية وأخذ كل ذهبه 😿!</p><p>فصنع كلمة جديدة: <b>Mi$h#2019q</b> (12 رمزًا: حروف وأرقام ورموز)، وثبّت ${E('antivirus')}، ولم يجرؤ أحد على دخول حسابه بعدها 🔐.</p>` },
      { k: 'act', t: 'قوية أم ضعيفة؟', w: { type: 'sort', bins: ['💪 Strong', '😟 Weak'], items: [['Azm@23y#', 0], ['K9#t!pL2', 0], ['R@in8ow7', 0], ['amina', 1], ['12345678', 1], ['amina2015', 1], ['abc', 1]] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>«12345678» فيها 8 رموز لكنها <b>ضعيفة</b>: لا حروف ولا رموز.</li><li>«amina2015» فيها اسمكِ وسنة ميلادكِ: <b>ضعيفة</b> مهما طالت.</li><li>مضاد الفيروسات <b>يكتشف ويصلح</b>، ولا يصنع كلمات السر؛ الذي يصنعها ويحفظها هو ${E('password manager')}.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('A strong password has at least 8 characters.', 'It contains letters, numbers and symbols.', 'Don’t use the same password for all accounts.', 'Antivirus software detects viruses and fixes damaged files.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🔑 قوية = 8+ · ABC · 123 · #@! · بلا اسمكِ · 🗝️ Password manager يصنع ويحفظ · 🛡️ Antivirus يكتشف ويصلح.</p>` }
    ],
    quiz: [
      { q: 'أقل عدد رموز لكلمة السر القوية:', o: ['8', '4', '2'], a: 0 },
      { q: 'أي كلمة سر أقوى؟', o: ['Azm@23y#', 'amina2015'], a: 0 },
      { q: 'برنامج يكتشف الفيروسات ويصلح الملفات التالفة:', o: ['Antivirus software', 'Password manager'], a: 0 },
      { q: 'نستخدم كلمة السر نفسها لكل الحسابات:', o: ['خطأ', 'صح'], a: 0, why: 'لو سُرقت مرة لسُرقت كل الحسابات.' }
    ]
  },

  u2l6: {
    goal: `ستتعلمين ثلاث طرق لعرض ${E('digital report')} تقرير رقمي بطريقة مبدعة: ${E('PowerPoint')} و${E('Video conference')} و${E('Advertising poster')}.`,
    why: `أنتِ تحبين الرسم 🎨؛ والعرض الجميل يجعل الناس يفهمون معلوماتكِ ويتذكرونها. هذه مهارة ستحتاجينها في كل مراحل الدراسة.`,
    cards: [
      { k: 'explain', t: 'ثلاث طرق', h: `<div class="row"><div><span class="e">🖥️</span><b>${E('PowerPoint')}</b><br>عرض تقديمي: نص وصور و${E('sound effects')} مؤثرات صوتية ممتعة، بشكل واضح وجذاب</div><div><span class="e">📹</span><b>${E('Video conference')}</b><br>تواصل <b>لحظي</b> ${E('real-time')} بالكاميرا والميكروفون لمناقشة تقريركِ؛ وفي اللابتوب والموبايل والتابلت ${E('built-in camera')} كاميرا مدمجة</div><div><span class="e">🖼️</span><b>${E('Advertising poster')}</b><br>ملصق فيه تقريركِ بألوان ورسومات وصور أو ${E('cutouts')} قصاصات</div></div>` },
      { k: 'explain', t: 'قواعد الملصق الجميل', h: `<ul><li>اختاري ألوانًا مرحة ورسومات وصورًا.</li><li>اجعلي النص <b>سهل القراءة</b> ${E('easy to read')}.</li><li>اجعلي أحجام خطوط العناوين والعناوين الفرعية <b>متناسقة</b> ${E('consistent')}.</li><li>ولا تنسي في كل الطرق: <b>اذكري مصادر</b> معلوماتكِ ${E('credit the sources')}.</li></ul>` },
      { k: 'story', t: 'مشروع مشمش عن القطط', h: `<p>كتب مشمش 🐱 تقريرًا عن «أنواع القطط». صنع <b>PowerPoint</b> فيه صور القطط وصوت «مياو» 🔊. ثم ناقشه مع جدته في <b>Video conference</b> لأنها في محافظة أخرى 📹. ثم علّق <b>ملصقًا</b> في الفصل بخط كبير واضح 🖼️، وكتب في الأسفل: «المصدر: كتاب العلوم والموسوعة».</p>` },
      { k: 'act', t: 'وصّلي الطريقة بوصفها', w: { type: 'match', pairs: [['PowerPoint', 'Presentation with sound effects'], ['Video conference', 'Real-time talk with camera'], ['Advertising poster', 'Colors, drawings and cutouts']] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>${E('Video conference')} تواصل <b>لحظي</b> (الآن)، وليس فيديو مسجّلًا.</li><li>الملصق الجميل ليس المليء بالألوان فقط؛ يجب أن يكون <b>سهل القراءة ومتناسقًا</b>.</li></ul>` },
      { k: 'exam', t: 'جمل الامتحان', h: X('PowerPoint creates presentations.', 'A video conference is real-time communication using a camera and a microphone.', 'Make sure the text is easy to read and the font sizes are consistent.', 'Always credit the sources of your information.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🖥️ PowerPoint · 📹 Video conference (لحظي) · 🖼️ Poster (سهل القراءة ومتناسق) · 📚 اذكري المصادر دائمًا.</p>` }
    ],
    quiz: [
      { q: 'برنامج نصنع به عرضًا تقديميًّا:', o: ['PowerPoint', 'Excel'], a: 0 },
      { q: 'Video conference تواصل:', o: ['Real-time', 'Recorded'], a: 0 },
      { q: 'في الملصق يجب أن تكون أحجام الخطوط:', o: ['Consistent', 'Random'], a: 0 },
      { q: 'في كل تقرير يجب أن:', o: ['Credit the sources', 'Hide the sources'], a: 0 }
    ]
  }
  };
})();
