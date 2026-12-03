/* 👩‍🏫 شرح المدرّسة — English الصف الرابع، الترم الأول (15 درسًا)
   الشرح بالعربية الفصحى المبسّطة، والأمثلة بالإنجليزية (المسيها لتسمعيها)،
   و«هكذا تكتبين في الامتحان» بالإنجليزية. المفتاح: u{الوحدة}l{الدرس} — يُعرض في english/index.html عبر shared/teach.js */
(function () {
  const E = t => `<i class="en">${t}</i>`;
  const W = (q, ...l) => `<div class="examline"><span class="q">${q}</span>${l.join('<br>')}</div>`;
  window.ENG_TEACH = {

  /* ================= Unit 1: The Five Senses ================= */
  u1l1: {
    goal: `ستعرفين الحواس الخمس ${E('five senses')}: كل عضو وفعله بالإنجليزية.`,
    why: 'هذه كلمات الوحدة الأولى كلها، وستكتبين بها جملًا عن نفسكِ: I see with my eyes.',
    cards: [
      { k: 'explain', t: 'عضو + فعل', h: `<div class="row"><div><span class="e">👀</span>${E('eyes')}<br>${E('see')}</div><div><span class="e">👂</span>${E('ears')}<br>${E('hear')}</div><div><span class="e">👃</span>${E('nose')}<br>${E('smell')}</div><div><span class="e">👅</span>${E('tongue')}<br>${E('taste')}</div><div><span class="e">✋</span>${E('hands')}<br>${E('touch')}</div></div><p>الحواس <b>تحمينا</b> ${E('keep us safe')} و<b>تعلّمنا</b> ${E('help us learn')}: إذا شممنا دخانًا عرفنا أن هناك حريقًا 🔥.</p>` },
      { k: 'picture', t: 'يدكِ هي الدرس ✋', h: `<p>خمسة أصابع = خمس حواس! المسي كل إصبع وقولي: ${E('see')}، ${E('hear')}، ${E('smell')}، ${E('taste')}، ${E('touch')}.</p>` },
      { k: 'act', t: 'وصّلي العضو بفعله', w: { type: 'match', pairs: [['eyes', 'see'], ['ears', 'hear'], ['nose', 'smell'], ['tongue', 'taste'], ['fingers', 'touch']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Complete: We ______ with our nose.', 'We smell with our nose.') + W('Why are our senses important?', 'They help us stay safe and learn.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>👀 ${E('see')} · 👂 ${E('hear')} · 👃 ${E('smell')} · 👅 ${E('taste')} · ✋ ${E('touch')}</p>` }
    ],
    quiz: [
      { q: 'We taste with our ___.', o: ['tongue', 'ears', 'eyes'], a: 0 },
      { q: 'We hear with our ___.', o: ['ears', 'nose'], a: 0 }
    ]
  },

  u1l2: {
    goal: `ستفهمين قصة ${E('Goha and the smell')}: الشخصيات، والمشكلة، والحل، والدرس المستفاد.`,
    why: 'أسئلة القصة في الامتحان تسأل: من؟ ماذا حدث؟ لماذا؟ وما الدرس؟ وهذه خطة الإجابة عنها.',
    cards: [
      { k: 'explain', t: 'القصة في أربعة أسطر', h: `<div class="flow"><span>🧔 ${E('Goha')} يشم رائحة شوربة في السوق</span><em>←</em><span>😠 ${E('the greedy owner')}: «ادفع ثمن الرائحة!»</span><em>←</em><span>🪙 جحا يهز النقود ${E('jingled his coins')}</span><em>←</em><span>😂 «خذ <b>صوت</b> النقود ثمنًا للرائحة!»</span></div><p>${E('greedy')} = طمّاع. والدرس: ${E('Be fair and share.')}</p>` },
      { k: 'act', t: 'رتّبي أحداث القصة', w: { type: 'order', items: ['Goha smelled the soup.', 'The owner asked him to pay for the smell.', 'Goha jingled his coins.', 'He paid with the sound of the coins.'] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('What did the owner want?', 'He wanted Goha to pay for the smell of the soup.') + W('How did Goha pay?', 'He paid with the sound of his coins.') + W('What do you learn from the story?', 'We should be fair and share.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>👃 رائحة · 😠 ${E('greedy owner')} · 🪙 صوت النقود · ⚖️ ${E('be fair')}.</p>` }
    ],
    quiz: [
      { q: 'The owner was ___.', o: ['greedy', 'kind'], a: 0 },
      { q: 'Goha paid with ___.', o: ['the sound of his coins', 'soup'], a: 0 }
    ]
  },

  u1l3: {
    goal: `ستتعلمين ${E('present simple')} (المضارع البسيط) للحديث عن العادات، ومتى نضيف ${E('s')} للفعل.`,
    why: 'هذه أهم قاعدة في الترم كله؛ ستستخدمينها في كل موضوع تعبير عن يومكِ وعاداتكِ.',
    cards: [
      { k: 'explain', t: 'متى نضيف s؟', h: `<div class="row"><div><span class="e">👥</span>${E('I / You / We / They')}<br>الفعل كما هو<br>${E('We wash our hands.')}</div><div><span class="e">👤</span>${E('He / She / It')}<br>الفعل + ${E('s')}<br>${E('She eats fruit.')}</div></div><ul><li>${E('brush → brushes')}، ${E('watch → watches')} (نضيف ${E('es')} بعد sh, ch, s, x, o)</li><li>${E('carry → carries')} (حرف ساكن + y ← ${E('ies')})</li><li>${E('play → plays')} (حرف متحرك + y ← s فقط)</li></ul>` },
      { k: 'explain', t: 'كلمات الترتيب', h: `<p>لنحكي عادة بالترتيب: ${E('First')} ← ${E('Then')} ← ${E('Next')} ← ${E('After that')} ← ${E('Finally')}.</p>` },
      { k: 'story', t: 'صباح مشمش 🐱', h: `<p dir="ltr" style="text-align:left">First, Mishmish <b>wakes</b> up. Then he <b>washes</b> his face. Next, he <b>eats</b> breakfast. After that, he <b>brushes</b> his teeth. Finally, he <b>goes</b> to school.</p><p>لاحظي: كل الأفعال عليها ${E('s')} أو ${E('es')} لأن الفاعل ${E('he')}.</p>` },
      { k: 'act', t: 'اختاري الصحيح', w: { type: 'sort', bins: ['✅ correct', '❌ wrong'], items: [['She plays tennis.', 0], ['They eat vegetables.', 0], ['He carries the bag.', 0], ['He play football.', 1], ['We drinks milk.', 1], ['She brushs her teeth.', 1]] } },
      { k: 'mistake', t: 'انتبهي!', h: `<ul><li>${E('He play')} ❌ ← ${E('He plays')} ✅</li><li>${E('They eats')} ❌ ← ${E('They eat')} ✅</li></ul>` },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Correct the verb: Mona (wash) her hands before meals.', 'Mona washes her hands before meals.') + W('Write three healthy habits.', 'I eat fruit and vegetables. I drink water. I sleep early.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('He / She / It')} + s/es/ies · الباقي بلا s · ${E('First, Then, Next, After that, Finally')}.</p>` }
    ],
    quiz: [
      { q: 'She ___ her teeth every day.', o: ['brushes', 'brush', 'brushs'], a: 0 },
      { q: 'They ___ to school by bus.', o: ['go', 'goes'], a: 0 },
      { q: 'He ___ the box.', o: ['carries', 'carrys'], a: 0 }
    ]
  },

  /* ================= Unit 2: My Community ================= */
  u2l1: {
    goal: `ستعرفين كلمات ${E('community')} (المجتمع)، ومعنى ${E('volunteer')} (التطوع)، وكيف نقترح حلًّا لمشكلة.`,
    why: 'ستكتبين في الامتحان عن مشكلة في حيّكِ وحلّها، وعن كيف تساعدين مجتمعكِ.',
    cards: [
      { k: 'explain', t: 'كيف نساعد مجتمعنا؟', h: `<ul><li>${E('volunteer')} = نساعد <b>بلا أجر</b>.</li><li>فريدة وحبيبة: ${E('clean trash')} و${E('plant trees')} و${E('feed cats and dogs')}.</li><li>علي: ${E('collects clothes for poor people')}.</li></ul><div class="row"><div><span class="e">🚗</span><b>${E('Problem')}</b><br>${E('traffic near schools')}</div><div><span class="e">🚌</span><b>${E('Solution')}</b><br>${E('walk, cycle, or take the school bus')}</div></div>` },
      { k: 'act', t: 'الكلمة ومعناها', w: { type: 'match', pairs: [['volunteer', 'help without money'], ['neighbor', 'a person who lives next to you'], ['trash bin', 'where we put rubbish'], ['solution', 'a way to fix a problem']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('How can you help your community?', 'I can clean the street, plant trees and collect clothes for poor people.') + W('Traffic is a problem near schools. Suggest a solution.', 'We can walk, cycle or take the school bus.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🤝 ${E('volunteer')} · 🧹 ${E('clean')} · 🌳 ${E('plant')} · 🚌 ${E('problem → solution')}.</p>` }
    ],
    quiz: [
      { q: 'A volunteer helps ___.', o: ['without money', 'for money'], a: 0 },
      { q: 'We put trash in the ___.', o: ['trash bin', 'park'], a: 0 }
    ]
  },

  u2l2: {
    goal: `ستتعلمين النفي ${E("don't / doesn't")} والسؤال ${E('Do / Does')} في المضارع البسيط، وتتعرفين على ثقافة مصر.`,
    why: 'هذا أكثر سؤال قواعد يقع فيه الطلاب في الامتحان: الـ s بعد doesn’t!',
    cards: [
      { k: 'explain', t: 'النفي والسؤال', h: `<div class="row"><div><span class="e">👥</span>${E('I / You / We / They')}<br>${E("don't play")}<br>${E('Do you play?')}</div><div><span class="e">👤</span>${E('He / She / It')}<br>${E("doesn't play")}<br>${E('Does she play?')}</div></div><p>🔑 القاعدة الذهبية: بعد ${E("doesn't")} و${E('Does')} يعود الفعل <b>بلا s</b>؛ لأن ${E('does')} أخذت الـ s!</p>` },
      { k: 'picture', t: 'الـ s تقفز 🦘', h: `<p>${E('She plays.')} ← نفي ← الـ s تقفز إلى ${E('do')} فتصير ${E('does')}: ${E("She doesn't play.")}</p>` },
      { k: 'explain', t: 'ثقافة مصر', h: `<div class="row"><div><b>${E('Upper Egypt')}</b><br>${E('galabeyas and turbans')} · ${E('sugarcane')} · ${E('pottery')} · ${E('Nubia')}</div><div><b>${E('The Delta')}</b><br>${E('rice and cotton')} · ${E('spring festivals')}</div></div>` },
      { k: 'act', t: 'صحيح أم خطأ؟', w: { type: 'sort', bins: ['✅ correct', '❌ wrong'], items: [["She doesn't like milk.", 0], ['Does he play?', 0], ["They don't swim.", 0], ["She doesn't likes milk.", 1], ['Do he play?', 1], ["He don't go.", 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Make negative: Ali eats fish.', "Ali doesn't eat fish.") + W('Make a question: They grow rice.', 'Do they grow rice?') + W('Correct: She doesn’t plays football.', "She doesn't play football.") },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E("don't / Do")} مع I, you, we, they · ${E("doesn't / Does")} مع he, she, it + فعل بلا s.</p>` }
    ],
    quiz: [
      { q: "He ___ like tea.", o: ["doesn't", "don't"], a: 0 },
      { q: '___ she live in Aswan?', o: ['Does', 'Do'], a: 0 },
      { q: "She doesn't ___ cotton.", o: ['grow', 'grows'], a: 0 }
    ]
  },

  u2l3: {
    goal: `ستتعلمين البادئات ${E('prefixes')} التي تقلب المعنى، والفرق بين صوتي ${E('/f/')} و${E('/v/')}، وكيف تكتبين يوميات ${E('diary')}.`,
    why: 'البادئة تضاعف حصيلتكِ: تعرفين كلمة فتعرفين ضدها مجانًا! والـ diary سؤال كتابة متوقع.',
    cards: [
      { k: 'explain', t: 'بادئة = عكس المعنى', h: `<ul><li>${E('dis-')}: ${E('like → dislike')}، ${E('appear → disappear')}</li><li>${E('il-')}: ${E('legal → illegal')}</li><li>${E('ir-')}: ${E('regular → irregular')}، ${E('responsible → irresponsible')}</li><li>${E('un-')}: ${E('healthy → unhealthy')}</li></ul><p>حيلة: ${E('il')} مع الكلمات التي تبدأ بـ L، و${E('ir')} مع التي تبدأ بـ R.</p>` },
      { k: 'explain', t: 'الأصوات واليوميات', h: `<div class="row"><div>${E('/f/')}<br>${E('flower, fish, father')}<br>الأسنان على الشفة بلا صوت</div><div>${E('/v/')}<br>${E('violin, vase, van')}<br>الأسنان على الشفة مع اهتزاز</div></div><p><b>${E('Diary')}</b>: ${E('Date')} ← ${E('Dear diary,')} ← ماذا حدث ← ${E('Yours truly,')} ← الاسم.</p>` },
      { k: 'act', t: 'البادئة المناسبة', w: { type: 'match', pairs: [['legal', 'illegal'], ['regular', 'irregular'], ['like', 'dislike'], ['healthy', 'unhealthy']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Write the opposite using a prefix: responsible', 'irresponsible') + W('Start a diary:', 'Monday, 3rd December', 'Dear diary,', 'Today I …', 'Yours truly, Amina') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('dis-')} · ${E('il-')} (L) · ${E('ir-')} (R) · ${E('un-')} · ${E('/f/')} ≠ ${E('/v/')}.</p>` }
    ],
    quiz: [
      { q: 'The opposite of “appear”:', o: ['disappear', 'unappear'], a: 0 },
      { q: 'The opposite of “legal”:', o: ['illegal', 'irlegal'], a: 0 }
    ]
  },

  /* ================= Unit 3: Animals in Our World ================= */
  u3l1: {
    goal: 'ستصفين الحيوانات بالإنجليزية: أشكالها وأجزاؤها، ومن يعتني بها.',
    why: 'وصف الحيوان سؤال قراءة وكتابة متكرر، وكلماته جميلة وسهلة الحفظ بالصور.',
    cards: [
      { k: 'explain', t: 'كل حيوان وما يميزه', h: `<div class="row"><div>🦒 ${E('giraffe')}<br>${E('long neck, spotted coat')}</div><div>🦓 ${E('zebra')}<br>${E('striped coat')}</div><div>🐘 ${E('elephant')}<br>${E('trunk')}</div><div>🐻 ${E('bear')}<br>${E('thick fur')}</div><div>🐒 ${E('monkey')}<br>${E('climbs trees')}</div></div><p>${E('spotted')} = منقّط · ${E('striped')} = مخطّط · ${E('vet')} = الطبيب البيطري.</p>` },
      { k: 'act', t: 'وصّلي', w: { type: 'match', pairs: [['giraffe', 'spotted coat'], ['zebra', 'striped coat'], ['elephant', 'trunk'], ['bear', 'thick fur']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Describe a giraffe.', 'A giraffe has a long neck and a spotted coat.') + W('Who takes care of sick animals?', 'A vet.') + W('What do pets need every day?', 'Food, clean water and a clean home.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🦒 ${E('spotted')} · 🦓 ${E('striped')} · 🐘 ${E('trunk')} · 🐻 ${E('fur')} · 🩺 ${E('vet')}.</p>` }
    ],
    quiz: [
      { q: 'The zebra has a ___ coat.', o: ['striped', 'spotted'], a: 0 },
      { q: 'A ___ takes care of sick animals.', o: ['vet', 'guide'], a: 0 }
    ]
  },

  u3l2: {
    goal: `ستفهمين قصة ${E('The Old Lion and the Fox')}، وتتعلمين صيغة المقارنة ${E('comparatives')}.`,
    why: 'المقارنة بين شيئين من أهم قواعد الترم، والقصة تعلّمكِ أن تتعلمي من أخطاء غيركِ.',
    cards: [
      { k: 'explain', t: 'القصة', h: `<div class="flow"><span>🦁 أسد عجوز ${E('too weak to hunt')}</span><em>←</em><span>🤒 ${E('pretended to be sick')}</span><em>←</em><span>🐾 الحيوانات تدخل ولا تخرج!</span><em>←</em><span>🦊 الثعلب رأى ${E('footprints')} كلها داخلة</span></div><p>الدرس: ${E('Learn from the mistakes of others.')}</p>` },
      { k: 'explain', t: 'المقارنة بين شيئين', h: `<ul><li>${E('tall → taller than')}، ${E('short → shorter')}، ${E('safe → safer')} (تنتهي بـ e ← r فقط)</li><li>${E('big → bigger')}، ${E('hot → hotter')}، ${E('thin → thinner')} (ساكن-متحرك-ساكن ← نضاعف الحرف الأخير)</li><li>${E('lazy → lazier')}، ${E('easy → easier')} (y ← ier)</li></ul><p>⚠️ دائمًا ${E('than')} وليس ${E('then')}!</p>` },
      { k: 'act', t: 'وصّلي', w: { type: 'match', pairs: [['big', 'bigger'], ['happy', 'happier'], ['tall', 'taller'], ['safe', 'safer']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Compare: An elephant is (big) ______ a lion.', 'An elephant is bigger than a lion.') + W('Why didn’t the fox go into the cave?', 'Because he saw the footprints going in and none coming out.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('-er than')} · ${E('big → bigger')} · ${E('easy → easier')} · 🦊 تعلّمي من أخطاء غيركِ.</p>` }
    ],
    quiz: [
      { q: 'A cheetah is ___ than a turtle.', o: ['faster', 'fast', 'fastest'], a: 0 },
      { q: 'thin →', o: ['thinner', 'thiner'], a: 0 },
      { q: 'The lion was too ___ to hunt.', o: ['weak', 'strong'], a: 0 }
    ]
  },

  u3l3: {
    goal: `ستعرفين معنى ${E('endangered animals')} (الحيوانات المهددة بالانقراض)، وأسبابه، وكيف نحميها، وكيف تكتبين تقريرًا.`,
    why: 'لأن حماية الحيوانات مسؤوليتنا، وتقرير الحيوان سؤال كتابة في الامتحان.',
    cards: [
      { k: 'explain', t: 'السبب والحل', h: `<div class="row"><div><span class="e">⚠️</span><b>${E('Causes')}</b><br>${E('cutting down trees')}<br>${E('pollution')}<br>${E('hunting')}</div><div><span class="e">🛡️</span><b>${E('We protect them by')}</b><br>${E('protecting their homes')}<br>${E('planting trees')}<br>${E('keeping the environment clean')}<br>${E('not hunting')}</div></div><p>أمثلة: ${E('Arabian Leopard')}، ${E('Red Sea Dugong')} (يأكل حشائش البحر)، ${E('giant panda')}.</p>` },
      { k: 'act', t: 'يضر أم يحمي؟', w: { type: 'sort', bins: ['⚠️ harms', '🛡️ protects'], items: [['hunting', 0], ['pollution', 0], ['cutting down trees', 0], ['planting trees', 1], ['keeping the sea clean', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('What does “endangered” mean?', 'In danger of disappearing forever.') + W('How can we protect endangered animals?', 'We can protect their homes, plant trees, keep the environment clean and stop hunting.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('endangered')} · ⚠️ ${E('trees, pollution, hunting')} · 🛡️ ${E('protect, plant, clean')}.</p>` }
    ],
    quiz: [
      { q: 'The dugong eats ___.', o: ['sea grass', 'meat'], a: 0 },
      { q: 'One cause of danger:', o: ['pollution', 'planting trees'], a: 0 }
    ]
  },

  /* ================= Unit 4: Egypt My Homeland ================= */
  u4l1: {
    goal: `ستتعرفين على أماكن سياحية في مصر، وحروف الجر الدالة على المكان ${E('prepositions')}.`,
    why: 'حروف الجر سؤال ثابت مع صورة، والأماكن تجعلكِ «مرشدة سياحية» صغيرة 🐫.',
    cards: [
      { k: 'explain', t: 'أين الشيء؟', h: `<div class="row"><div>${E('in')}<br>داخل</div><div>${E('on')}<br>فوق (ملامس)</div><div>${E('under')}<br>تحت</div><div>${E('next to')}<br>بجانب</div><div>${E('between')}<br>بين شيئين</div><div>${E('in front of')}<br>أمام</div><div>${E('behind')}<br>خلف</div></div>` },
      { k: 'explain', t: 'أماكن في مصر', h: `<ul><li>🐫 ${E('the Pyramids')}</li><li>🏛️ ${E('the Egyptian Museum')}: ${E('old treasures')}</li><li>🗼 ${E('the Cairo Tower')}: ترين القاهرة كلها من أعلاه</li><li>🛍️ ${E('Khan El Khalili Bazaar')}: الهدايا</li><li>🌊 ${E('the Nile')}: ${E('the longest river')}</li></ul>` },
      { k: 'act', t: 'وصّلي الجملة بحرف الجر', w: { type: 'match', pairs: [['The picture is ___ the wall.', 'on'], ['The cat is ___ the table.', 'under'], ['The sandwich is ___ the juice and the salad.', 'between'], ['She stands ___ the board.', 'in front of']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Look and complete: The ball is ______ the box. (📦⚽ inside)', 'The ball is in the box.') + W('What can you see from the Cairo Tower?', 'You can see all of Cairo from the top.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('in · on · under · next to · between · in front of · behind')}</p>` }
    ],
    quiz: [
      { q: 'My shoes are ___ the bed. (beside)', o: ['next to', 'on'], a: 0 },
      { q: 'We buy gifts from ___.', o: ['Khan El Khalili', 'the Cairo Tower'], a: 0 }
    ]
  },

  u4l2: {
    goal: `ستقرئين الأعداد الكبيرة بالإنجليزية (${E('thousand, million, billion')})، وتميّزين صوتي ${E('/p/')} و${E('/b/')}.`,
    why: 'هذه الكلمات تحتاجينها في الإنجليزي والرياضيات معًا، والعرب يخلطون كثيرًا بين p وb!',
    cards: [
      { k: 'explain', t: 'عدّي الأصفار', h: `<div class="row"><div>${E('thousand')}<br>1,000<br>3 أصفار</div><div>${E('million')}<br>1,000,000<br>6 أصفار</div><div>${E('billion')}<br>1,000,000,000<br>9 أصفار</div></div><p dir="ltr" style="text-align:left">120,000 = one hundred twenty thousand<br>2,500,000,000 = two billion five hundred million</p>` },
      { k: 'explain', t: 'p أم b؟', h: `<p>ضعي ورقة أمام فمكِ: مع ${E('/p/')} تتحرك الورقة (نفَس قوي) 📄💨، ومع ${E('/b/')} لا تتحرك لكن حلقكِ يهتز.</p><div class="row"><div>${E('/p/')}: ${E('pen, pan, pot, page')}</div><div>${E('/b/')}: ${E('bat, bin, box, bus')}</div></div>` },
      { k: 'act', t: 'p أم b؟', w: { type: 'sort', bins: ['/p/', '/b/'], items: [['pen', 0], ['pot', 0], ['page', 0], ['bat', 1], ['box', 1], ['bus', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Write in words: 120,000', 'one hundred twenty thousand') + W('How many zeros are in a million?', 'Six zeros.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('thousand')} 3 · ${E('million')} 6 · ${E('billion')} 9 · 📄💨 ${E('p')} ≠ ${E('b')}.</p>` }
    ],
    quiz: [
      { q: '1,000,000 =', o: ['one million', 'one billion'], a: 0 },
      { q: 'Which word starts with /b/?', o: ['bus', 'pen'], a: 0 }
    ]
  },

  u4l3: {
    goal: `ستتعرفين على سانت كاترين وواحة سيوة، وتكتبين ${E('blog')} أو ${E('leaflet')} عن رحلة.`,
    why: 'كتابة النشرة السياحية سؤال كتابة، ولها ثلاثة أسئلة تنظّم أفكاركِ.',
    cards: [
      { k: 'explain', t: 'مكانان طبيعيان', h: `<div class="row"><div>⛰️ <b>${E('St. Catherine')}</b> (${E('South Sinai')})<br>${E('climb the mountain')} · ${E('colorful rocks')} · ${E('the old monastery')}</div><div>🌴 <b>${E('Siwa Oasis')}</b><br>${E('palm trees')} · ${E('dates')} · ${E('olive oil')} · ${E('the Salt Lake')} · ${E('sunset')}</div></div><p>${E('oasis')} = مكان فيه ماء وأشجار في الصحراء.</p>` },
      { k: 'explain', t: 'خطة النشرة', h: `<ol><li>${E('Where is it?')}</li><li>${E('What is it famous for?')}</li><li>${E('How is the weather?')} (${E('light clothes in the day, a jacket at night')})</li></ol>` },
      { k: 'act', t: 'أين يوجد؟', w: { type: 'sort', bins: ['⛰️ St. Catherine', '🌴 Siwa'], items: [['monastery', 0], ['climb the mountain', 0], ['colorful rocks', 0], ['dates', 1], ['the Salt Lake', 1], ['olive oil', 1]] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Write a short leaflet about Siwa.', 'Siwa Oasis is in the Western Desert.', 'It is famous for palm trees, sweet dates, olive oil and the Salt Lake.', 'The weather is hot in the day and cold at night.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>${E('Where? · Famous for? · Weather?')} · ⛰️ ${E('monastery')} · 🌴 ${E('oasis')}.</p>` }
    ],
    quiz: [
      { q: 'An oasis is a place with ___ in the desert.', o: ['water and trees', 'snow'], a: 0 },
      { q: 'At night in Siwa you need a ___.', o: ['jacket', 'swimsuit'], a: 0 }
    ]
  },

  /* ================= Unit 5: A Day at Work ================= */
  u5l1: {
    goal: `ستعرفين أسماء المهن وأعمالها، وصيغة التفضيل ${E('superlatives')} (الأطول، الأكبر).`,
    why: 'المقارنة بين ثلاثة أشياء أو أكثر تكمّل درس المقارنة، والمهن موضوع تعبير محبوب.',
    cards: [
      { k: 'explain', t: 'من يفعل ماذا؟', h: `<ul><li>${E('A doctor treats sick people.')}</li><li>${E('A nurse cares for patients.')}</li><li>${E('An engineer designs and builds.')}</li><li>${E('A firefighter stops fires and saves people.')}</li><li>${E('A police officer keeps us safe.')}</li><li>${E('A voice-over actor makes voices for cartoons.')} 🎙️</li></ul>` },
      { k: 'explain', t: 'المقارنة والتفضيل', h: `<div class="row"><div><b>شيئان</b><br>${E('taller than')}</div><div><b>ثلاثة أو أكثر</b><br>${E('the tallest')}</div></div><p>${E('big → the biggest')} · ${E('happy → the happiest')} · ${E('nice → the nicest')}. لا تنسي ${E('the')}!</p>` },
      { k: 'act', t: 'المهنة وعملها', w: { type: 'match', pairs: [['firefighter', 'stops fires'], ['engineer', 'designs buildings'], ['nurse', 'cares for patients'], ['wildlife photographer', 'takes pictures of animals']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Complete: The giraffe is (tall) ______ animal in the zoo.', 'The giraffe is the tallest animal in the zoo.') + W('What does a firefighter do?', 'A firefighter stops fires and saves people.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>2 ← ${E('-er than')} · 3+ ← ${E('the -est')} · 👩‍⚕️👷‍♀️🧑‍🚒👮‍♀️</p>` }
    ],
    quiz: [
      { q: 'The elephant is ___ animal here.', o: ['the biggest', 'bigger'], a: 0 },
      { q: 'happy →', o: ['the happiest', 'the happyest'], a: 0 }
    ]
  },

  u5l2: {
    goal: `ستفهمين قصة ${E('The Last House')} ودرسها، وتتعرفين على أدوات الأوريجامي.`,
    why: `قيمة الإتقان (${E('integrity')}) تنفعكِ في كل عمل، حتى في واجبكِ المدرسي.`,
    cards: [
      { k: 'explain', t: 'القصة', h: `<div class="flow"><span>🪚 ${E('Seleem, a skilled carpenter')}</span><em>←</em><span>😒 بنى بيته الأخير ${E('carelessly')} بخشب ضعيف</span><em>←</em><span>🎁 الملك أهداه البيت نفسه!</span><em>←</em><span>😔 ${E('He regretted it')} فأصلحه لوحًا لوحًا</span></div><p>الدرس: ${E('Always do your best, even when no one is watching.')}</p><p>${E('carelessly')} ≠ ${E('carefully')}</p>` },
      { k: 'act', t: 'رتّبي القصة', w: { type: 'order', items: ['Seleem built houses for the king.', 'He built the last house carelessly.', 'The king gave him the house as a gift.', 'He regretted it and repaired it.'] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('How did Seleem build the last house?', 'He built it carelessly with weak wood.') + W('What is the moral of the story?', 'Always do your best.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>🪚 ${E('carpenter')} · 😒 ${E('carelessly')} · 🎁 ${E('gift')} · 🔨 ${E('repair')} · ⭐ ${E('do your best')}.</p>` }
    ],
    quiz: [
      { q: 'Seleem was a ___.', o: ['carpenter', 'doctor'], a: 0 },
      { q: 'The opposite of “carelessly”:', o: ['carefully', 'quickly'], a: 0 }
    ]
  },

  /* ================= Unit 6: The Hundred Dresses ================= */
  u6l1: {
    goal: `ستفهمين قصة ${E('The Hundred Dresses')}: الشخصيات، ومعنى التنمر ${E('bullying')}، والتعاطف ${E('empathy')}.`,
    why: 'لأنها قصة عن مشاعر حقيقية في المدرسة، وأسئلتها في الامتحان عن الشخصيات والدرس المستفاد.',
    cards: [
      { k: 'explain', t: 'الشخصيات', h: `<div class="row"><div>👗 <b>${E('Wanda')}</b><br>هادئة، تلبس الفستان الأزرق الباهت نفسه كل يوم، وتقول إن عندها مئة فستان.</div><div>😏 <b>${E('Peggy')}</b><br>${E('popular')}، تسخر من واندا.</div><div>😟 <b>${E('Maddie')}</b><br>صديقة بيغي، سكتت خوفًا من خسارة صداقتها.</div><div>👩‍🏫 <b>${E('Miss Mason')}</b><br>المعلمة.</div></div>` },
      { k: 'explain', t: 'المفاجأة والدرس', h: `<p>فازت واندا في ${E('the drawing competition')} برسم <b>مئة فستان</b> جميل، لكنها كانت قد انتقلت إلى المدينة الكبيرة. فندمت ماددي، وقررت ألّا تسكت أبدًا عن الظلم.</p><p>${E('Moral')}: ${E("Be kind, don't bully, and say sorry when you are wrong.")}</p>` },
      { k: 'act', t: 'من هي؟', w: { type: 'match', pairs: [['Wanda', 'drew one hundred dresses'], ['Peggy', 'laughed at Wanda'], ['Maddie', 'was afraid to say anything'], ['Miss Mason', 'the teacher']] } },
      { k: 'exam', t: 'هكذا تكتبين في الامتحان', h: W('Why did the girls laugh at Wanda?', 'Because she wore the same faded blue dress every day and said she had a hundred dresses.') + W('What did Wanda win?', 'She won the drawing competition.') + W('What do you learn from the story?', 'We should be kind and never bully others.') },
      { k: 'summary', t: 'الخلاصة', h: `<p>👗 ${E('Wanda')} · 😏 ${E('Peggy')} · 😟 ${E('Maddie')} · 🚫 ${E('bullying')} · 💛 ${E('empathy')}.</p>` }
    ],
    quiz: [
      { q: 'Wanda had a hundred dresses ___.', o: ['in her drawings', 'in a shop'], a: 0 },
      { q: 'Laughing at someone again and again is ___.', o: ['bullying', 'helping'], a: 0 },
      { q: 'Maddie said nothing because she was ___.', o: ['afraid', 'happy'], a: 0 }
    ]
  }
  };
})();
