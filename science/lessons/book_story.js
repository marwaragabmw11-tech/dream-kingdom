/* 📖 Pony — قصة لكل وحدة بنفس كلمات وجمل الإجابات، ثم سلسلة تذكّر، ثم أسئلة تُحل من القصة.
   @ رقم الوحدة | عنوان القصة | بالعربي          # مشهد | بالعربي | درس الرسمة:رقمها
   - سرد    A: أمينة    M: مشمش    X اسم: شخصية أخرى     (كل سطر: إنجليزي | عربي، و**الكلمة** = كلمة إجابة)
   * سلسلة تذكّر: en=ar > en=ar …     ? سؤال | ترجمته => إجابة ~ ترجمتها || إجابة مقبولة أخرى ~ ترجمتها
   G جملة فيها ___ | ترجمتها | الإجابة | كلمة,كلمة */
(function () {
  const T = String.raw`
@ 1 | Mishmish Looks for a Home | مشمش يبحث عن موطن
# In the schoolyard | في فناء المدرسة | 1-1:1
- Amina is in the **schoolyard** with her cat, Mishmish. | أمينة في **فناء المدرسة** مع قطها مشمش.
M: This stone does not talk to me! | هذا الحجر لا يكلمني!
A: A stone is a **non-living** thing. It does not **feed, breathe or grow**. | الحجر شيء **غير حي**. لا **يتغذى ولا يتنفس ولا ينمو**.
A: You are a **living organism**, because you **feed, breathe and grow**. | أنت **كائن حي**، لأنك **تتغذى وتتنفس وتنمو**.
M: Then I need a home! | إذن أنا أحتاج إلى بيت!
A: The place where a living organism lives is called a **habitat**. It gives it **food, water and shelter**. | المكان الذي يعيش فيه الكائن الحي يسمى **الموطن**، ويعطيه **الغذاء والماء والمأوى**.
# Under the grass and the stones | تحت العشب والأحجار | 1-1:4
- They **observe** with a **magnifying glass**. Amina writes **the date** first on her **record card**. | يلاحظان **بالعدسة المكبّرة**. تكتب أمينة **التاريخ** أولًا في **بطاقة التسجيل**.
A: Never look at the sun through it! It can **damage our eyes**. | لا تنظر إلى الشمس بها أبدًا! قد **تُتلف أعيننا**.
X Grasshopper: I live near the **grass**, because I find **food and shelter** here. | أعيش قرب **العشب**، لأنني أجد **الغذاء والمأوى** هنا.
X Pill bug: I live under **stones**, because it is **cool and damp**. | أعيش تحت **الأحجار**، لأن المكان **بارد ورطب**.
A: You have different **shapes, colours and sizes**. I will put living organisms with **similar features** in groups. This is **classification**. | لكم **أشكال وألوان وأحجام** مختلفة. سأضع الكائنات ذات **الصفات المتشابهة** في مجموعات. هذا هو **التصنيف**.
# By the Nile | عند النيل | 1-4:3
- They walk to the **Nile**. There is **plenty of water** and the soil is **moist**. | يمشيان إلى **النيل**. هناك **ماء كثير** والتربة **رطبة**.
X Frog: I live here, because I **need plenty of water**. | أعيش هنا، لأنني **أحتاج إلى ماء كثير**.
M: Come with me to the desert, Frog! | تعال معي إلى الصحراء يا ضفدع!
X Frog: No! If I go to the desert, I **will die**, because I **cannot find enough water**. | لا! لو ذهبت إلى الصحراء **سأموت**، لأنني **لن أجد ماءً كافيًا**.
# In the hot desert | في الصحراء الحارة | 1-5:1
- The desert is **dry** and very **hot**. At noon, nobody is outside! | الصحراء **جافة** و**حارة** جدًا. وقت الظهر لا أحد في الخارج!
X Fennec fox: We rest in **holes during the day**, because the **temperature is very high**. We are **active at night**. | نستريح في **الجحور نهارًا**، لأن **درجة الحرارة مرتفعة جدًا**. نحن **نشطون ليلًا**.
M: Why do you have **big ears**? | لماذا لك **أذنان كبيرتان**؟
X Fennec fox: Because they let the **heat of my body escape**. | لأنهما **تُخرجان حرارة جسمي**.
M: And why is there **thick fur** on your **soles**? | ولماذا يوجد **فرو كثيف** في **باطن قدميك**؟
X Fennec fox: Because it **protects my feet from the hot sand**. | لأنه **يحمي قدميّ من الرمل الساخن**.
# The jumper and the tree | القافز والشجرة | 1-4:5
X Jerboa: My **back legs are long**. They help me **jump** and touch the hot sand for a **shorter time**. | **أرجلي الخلفية طويلة**. تساعدني على **القفز** ولمس الرمل الساخن **وقتًا أقصر**.
X Acacia: I have **tiny leaves**, because they **do not lose much water**. My **deep roots** get water from **deep in the soil**. | أوراقي **صغيرة جدًا**، لأنها **لا تفقد ماءً كثيرًا**. و**جذوري العميقة** تأخذ الماء من **عمق التربة**.
A: This is **adaptation**: a change in **body parts or behaviour** that helps a living organism **survive** in its habitat. | هذا هو **التكيّف**: تغيّر في **أجزاء الجسم أو السلوك** يساعد الكائن الحي على **البقاء** في موطنه.
M: My ears are small and I love milk. My habitat is Amina's house! | أذناي صغيرتان وأحب اللبن. موطني هو بيت أمينة!
* Living organism=كائن حي > Habitat=موطن > Observe=نلاحظ > Classification=تصنيف > Nile: frog=النيل: ضفدع > Desert: fennec fox=الصحراء: فنك > Adaptation=تكيّف
? What is a habitat? | ما هو الموطن؟ => A habitat is the place where a living organism lives. ~ الموطن هو المكان الذي يعيش فيه الكائن الحي. || The place that gives a living organism food, water and shelter. ~ المكان الذي يعطي الكائن الحي الغذاء والماء والمأوى.
? Give reason: Frogs live near the Nile. | علّلي: يعيش الضفدع قرب النيل. => Because they need plenty of water. ~ لأنه يحتاج إلى ماء كثير. || Because they need water and moist soil. ~ لأنه يحتاج إلى الماء والتربة الرطبة.
? Give reason: The fennec fox has big ears. | علّلي: لثعلب الفنك أذنان كبيرتان. => Because they let the heat of its body escape. ~ لأنهما تُخرجان حرارة جسمه. || To keep its body cool in the hot desert. ~ لتحافظا على برودة جسمه في الصحراء الحارة.
? What happens if we take a frog to the desert? | ماذا يحدث لو أخذنا ضفدعًا إلى الصحراء؟ => It will die, because it cannot find enough water. ~ سيموت، لأنه لن يجد ماءً كافيًا. || It cannot survive, because the desert is dry. ~ لن يبقى حيًا، لأن الصحراء جافة.
? What is adaptation? | ما هو التكيّف؟ => A change in body parts or behaviour that helps a living organism survive in its habitat. ~ تغيّر في أجزاء الجسم أو السلوك يساعد الكائن الحي على البقاء في موطنه. || Changes that help a living organism survive. ~ تغيّرات تساعد الكائن الحي على البقاء.
? How does the acacia live in the desert? | كيف تعيش شجرة السنط في الصحراء؟ => It has tiny leaves that do not lose much water, and deep roots that get water from deep in the soil. ~ أوراقها الصغيرة لا تفقد ماءً كثيرًا، وجذورها العميقة تأخذ الماء من عمق التربة. || It has small leaves and deep roots. ~ لها أوراق صغيرة وجذور عميقة.
G The place where a living organism lives is called a ___. | المكان الذي يعيش فيه الكائن الحي يسمى ___. | habitat | desert,shadow
G Living organisms feed, ___ and grow. | الكائنات الحية تتغذى و___ وتنمو. | breathe | roll,bury
G Pill bugs live under stones, because it is cool and ___. | يعيش قمل الخشب تحت الأحجار لأن المكان بارد و___. | damp | hot,dry
G Putting things with similar features in groups is called ___. | وضع الأشياء ذات الصفات المتشابهة في مجموعات يسمى ___. | classification | adaptation,shelter
G Thick fur protects the feet of the fennec fox from the hot ___. | الفرو الكثيف يحمي قدمي الفنك من ___ الساخن. | sand | water,grass
G The jerboa has long back ___ that help it jump. | لليربوع ___ خلفية طويلة تساعده على القفز. | legs | ears,roots

@ 2 | The Butterfly's Secret | سر الفراشة
# A tiny egg | بيضة صغيرة جدًا | 2-1:1
- Amina and Mishmish find a tiny **egg** on the **back of a leaf**. | تجد أمينة ومشمش **بيضة** صغيرة جدًا على **ظهر ورقة**.
M: Why did the butterfly lay it here? | لماذا وضعتها الفراشة هنا؟
A: Because its **larvae eat these leaves**. | لأن **يرقاتها تأكل هذه الأوراق**.
# The hungry larva | اليرقة الجائعة | 2-1:3
- Crack! A **larva** comes out of the egg. It eats and eats. | طق! تخرج **يرقة** من البيضة. تأكل وتأكل.
X Larva: I eat a lot, because I **need food to grow**. | آكل كثيرًا، لأنني **أحتاج إلى الغذاء لأنمو**.
- One day its skin is too tight. | وفي يوم أصبح جلدها ضيقًا جدًا.
X Larva: I will **shed my skin**, because my **old skin becomes too small**. This is **molting**. | سوف **أخلع جلدي**، لأن **جلدي القديم أصبح ضيقًا عليّ**. هذا هو **الانسلاخ**.
M: And if you do not shed it? | ولو لم تخلعيه؟
X Larva: Then I **cannot grow** bigger. Please keep the leaves **moist**. It helps me shed my skin. | عندها **لن أكبر**. من فضلكما حافظا على الأوراق **رطبة**، فهذا يساعدني على خلع جلدي.
# The quiet pupa | العذراء الهادئة | 2-2:2
- Now the larva becomes a **pupa**. It **does not move** and it **does not eat**. | الآن تصبح اليرقة **عذراء**. **لا تتحرك** و**لا تأكل**.
M: Is it sleeping? I want to touch it! | هل هي نائمة؟ أريد أن ألمسها!
A: No, Mishmish! If we **disturb the pupa**, the insect inside **may be harmed**. Inside it, the body **changes into an adult**. | لا يا مشمش! لو **أزعجنا العذراء** قد **تتأذى** الحشرة التي بداخلها. في داخلها **يتغير الجسم إلى حشرة كاملة**.
# Wet wings | أجنحة مبللة | 2-2:3
- The pupa **splits**, and an **adult** butterfly comes out. | **تنشقّ** العذراء، وتخرج فراشة **كاملة**.
M: Fly! Fly! | طيري! طيري!
X Butterfly: I cannot fly at once, because my **wings are wet and wrinkled**. First they must **dry**. | لا أستطيع الطيران فورًا، لأن **أجنحتي مبللة ومجعّدة**. يجب أن **تجف** أولًا.
A: So the life cycle is **egg, larva, pupa, adult**. | إذن دورة الحياة هي **بيضة، يرقة، عذراء، حشرة كاملة**.
# Who is an insect? | من هو الحشرة؟ | 2-3:1
X Butterfly: I am an **insect**, because my body has **three parts** and **six legs**. | أنا **حشرة**، لأن جسمي **ثلاثة أجزاء** ولي **ست أرجل**.
A: The parts are the **head, thorax and abdomen**. The **legs are on the thorax**. | الأجزاء هي **الرأس والصدر والبطن**. و**الأرجل على الصدر**.
X Spider: Am I an insect too? | هل أنا أيضًا حشرة؟
A: No. You are not an insect, because you have **eight legs**. | لا. أنت لست حشرة، لأن لك **ثماني أرجل**.
X Butterfly: I use my **antennae** to **sense the environment**. I sense… a flower! Bye! | أستخدم **قرون الاستشعار** **لأستشعر البيئة**. أستشعر… زهرة! وداعًا!
* Egg=بيضة > Larva=يرقة > Molting=انسلاخ > Pupa=عذراء > Adult=حشرة كاملة > 3 parts + 6 legs=٣ أجزاء و٦ أرجل
? Give reason: The butterfly lays eggs on the back of leaves. | علّلي: تضع الفراشة البيض على ظهر الأوراق. => Because its larvae eat these leaves. ~ لأن يرقاتها تأكل هذه الأوراق. || So that the larvae find food. ~ لكي تجد اليرقات غذاءً.
? Give reason: The larva sheds its skin. | علّلي: تخلع اليرقة جلدها. => Because its old skin becomes too small. ~ لأن جلدها القديم يصبح ضيقًا عليها. || To grow larger. ~ لكي تكبر.
? What happens if the larva does not shed its skin? | ماذا يحدث لو لم تخلع اليرقة جلدها؟ => It cannot grow bigger. ~ لن تكبر. || It cannot grow, so it may die. ~ لن تنمو، فقد تموت.
? Give reason: A new butterfly cannot fly at once. | علّلي: الفراشة الجديدة لا تطير فورًا. => Because its wings are wet and wrinkled. ~ لأن أجنحتها مبللة ومجعّدة. || Because its wings must dry first. ~ لأن أجنحتها يجب أن تجف أولًا.
? Give reason: A spider is not an insect. | علّلي: العنكبوت ليس حشرة. => Because it has eight legs. ~ لأن له ثماني أرجل. || Because an insect has six legs only. ~ لأن الحشرة لها ست أرجل فقط.
? Arrange the life cycle of a butterfly. | رتّبي دورة حياة الفراشة. => Egg, larva, pupa, adult. ~ بيضة، يرقة، عذراء، حشرة كاملة.
G The butterfly lays its eggs on the back of ___. | تضع الفراشة بيضها على ظهر ___. | leaves | stones,wings
G When the larva sheds its old skin, this is called ___. | عندما تخلع اليرقة جلدها القديم يسمى هذا ___. | molting | flying,resting
G The ___ does not move and does not eat. | ___ لا تتحرك ولا تأكل. | pupa | larva,adult
G The wings of a new butterfly are wet and ___. | أجنحة الفراشة الجديدة مبللة و___. | wrinkled | dry,strong
G The three body parts of an insect are the head, thorax and ___. | أجزاء جسم الحشرة الثلاثة: الرأس والصدر و___. | abdomen | wings,skin
G An insect has ___ legs. | للحشرة ___ أرجل. | six | eight,four

@ 3 | Fofa, the Little Seed | فوفة البذرة الصغيرة
# In the hole | في الحفرة | 3-1:1
- Amina has a fava bean **seed**. She calls it Fofa. | مع أمينة **بذرة** فول. تسميها فوفة.
A: I will **sow** you in a hole about **1 cm** deep and cover you gently. | سوف **أزرعك** في حفرة عمقها حوالي **1 سم** وأغطيك برفق.
X Fofa: Do not forget the **water**! Seeds **need water to sprout**. | لا تنسي **الماء**! البذور **تحتاج إلى الماء لتنبت**.
# Good morning, sun! | صباح الخير يا شمس! | 3-2:1
- After some days, a **sprout** comes out of the soil. | بعد أيام تخرج **نبتة صغيرة** من التربة.
X Fofa: Look! My **seed leaves** come out **first**. My **true leaves** come **after** them. | انظرا! **الفلقات** تظهر **أولًا**، و**الأوراق الحقيقية** تظهر **بعدها**.
M: She is taller than my tail! | إنها أطول من ذيلي!
A: We measure her height **from the ground**, because the **roots are under the soil**. | نقيس ارتفاعها **من سطح الأرض**، لأن **الجذور تحت التربة**.
# Three helpers | ثلاثة مساعدين | 3-4:1
X Roots: We **hold the plant in the soil** and **suck up water**. | نحن **نثبّت النبات في التربة** و**نمتص الماء**.
X Stem: I **support the plant** and **carry water from the roots to the leaves**. | أنا **أدعم النبات** و**أنقل الماء من الجذور إلى الأوراق**.
X Leaves: We are **wide and flat**, because we **catch a lot of sunlight**. | نحن **عريضة ومسطّحة**، لأننا **نلتقط كثيرًا من ضوء الشمس**.
- Mishmish jumps and nearly breaks the stem! | يقفز مشمش ويكاد يكسر الساق!
A: Stop! If the stem is **damaged**, it **will not carry water** to the other parts, so the plant **will die**. | توقف! لو **تضررت** الساق **فلن تنقل الماء** إلى باقي الأجزاء، وبالتالي **سيموت** النبات.
M: Sorry, Fofa. I will water you every day. If we do not water a plant, it **will wither and die**. | آسف يا فوفة. سأسقيك كل يوم. لو لم نسقِ النبات **سيذبل ويموت**.
# From flower to fruit | من الزهرة إلى الثمرة | 3-3:1
- A small **bud** appears. It **blooms** and becomes a **flower**. | يظهر **برعم** صغير. **يتفتح** ويصبح **زهرة**.
M: Oh no! The flower **withers**! | يا خسارة! الزهرة **تذبل**!
X Fofa: Do not be sad. Now my **base swells** and becomes a **fruit**. | لا تحزن. الآن **تنتفخ قاعدتي** وتصبح **ثمرة**.
A: Flowers are important, because they **make seeds for the next generation**. | الأزهار مهمة، لأنها **تكوّن بذورًا للجيل القادم**.
# New seeds | بذور جديدة | 3-3:2
- The fruit opens. There are **new seeds** inside! They fall on the ground. | تنفتح الثمرة. في داخلها **بذور جديدة**! تسقط على الأرض.
X Fofa: Next year, **new sprouts will come out**. | في العام القادم **ستظهر نبتات جديدة**.
A: So the life cycle is **seed, sprout, leaves, bud, flower, fruit, new seeds**. | إذن دورة الحياة هي **بذرة، نبتة، أوراق، برعم، زهرة، ثمرة، بذور جديدة**.
* Seed=بذرة > Sprout=نبتة > Leaves=أوراق > Bud=برعم > Flower=زهرة > Fruit=ثمرة > New seeds=بذور جديدة
? Give reason: Leaves are wide and flat. | علّلي: الأوراق عريضة ومسطّحة. => Because they catch a lot of sunlight. ~ لأنها تلتقط كثيرًا من ضوء الشمس. || To catch more sunlight. ~ لتلتقط ضوء شمس أكثر.
? What is the importance of the stem? | ما أهمية الساق؟ => It supports the plant and carries water from the roots to the leaves. ~ تدعم النبات وتنقل الماء من الجذور إلى الأوراق. || It is the pathway of water in the plant. ~ هي ممر الماء في النبات.
? What is the importance of the roots? | ما أهمية الجذور؟ => They hold the plant in the soil and suck up water. ~ تثبّت النبات في التربة وتمتص الماء.
? What happens if the stem is damaged? | ماذا يحدث لو تضررت الساق؟ => It will not carry water to the other parts of the plant, so the plant will die. ~ لن تنقل الماء إلى باقي أجزاء النبات، وبالتالي سيموت النبات. || Water cannot reach the leaves, so the plant withers and dies. ~ لا يصل الماء إلى الأوراق، فيذبل النبات ويموت.
? Give reason: Flowers are important. | علّلي: الأزهار مهمة. => Because they make seeds for the next generation. ~ لأنها تكوّن بذورًا للجيل القادم.
? What happens after the flower withers? | ماذا يحدث بعد أن تذبل الزهرة؟ => Its base swells and becomes a fruit. ~ تنتفخ قاعدتها وتصبح ثمرة. || A fruit with new seeds forms. ~ تتكوّن ثمرة فيها بذور جديدة.
G Seeds need ___ to sprout. | تحتاج البذور إلى ___ لتنبت. | water | sand,wind
G The seed leaves come out ___. | تظهر الفلقات ___. | first | last,never
G The ___ hold the plant in the soil and suck up water. | ___ تثبّت النبات في التربة وتمتص الماء. | roots | leaves,flowers
G The stem carries water from the roots to the ___. | تنقل الساق الماء من الجذور إلى ___. | leaves | soil,sun
G The bud blooms and becomes a ___. | يتفتح البرعم ويصبح ___. | flower | seed,root
G The base of the flower swells and becomes a ___. | تنتفخ قاعدة الزهرة وتصبح ___. | fruit | leaf,stem

@ 4 | The Thief of Light | لص الضوء
# Who makes light? | من ينتج الضوء؟ | 4-1:1
- At night, Mishmish looks at the moon. | في الليل ينظر مشمش إلى القمر.
M: The moon is a big lamp! | القمر مصباح كبير!
A: No. The moon is **not a source of light**, because it **only reflects sunlight**. | لا. القمر **ليس مصدرًا للضوء**، لأنه **يعكس ضوء الشمس فقط**.
A: The **sun** is a **source of light**, because it **makes its own light**, like a **lamp** and a **candle**. | **الشمس** **مصدر للضوء**، لأنها **تنتج ضوءها بنفسها**، مثل **المصباح** و**الشمعة**.
# The mirror game | لعبة المرآة | 4-1:2
- In the morning, light comes through the window. It travels in **straight lines**. | في الصباح يدخل الضوء من النافذة. ينتقل في **خطوط مستقيمة**.
- Amina holds a **mirror**. A spot of light jumps on the wall. Mishmish runs after it! | تمسك أمينة **مرآة**. تقفز بقعة ضوء على الحائط. يجري مشمش وراءها!
A: Light hits the mirror, **bounces** and **changes its direction**. This is **reflection**. | يصطدم الضوء بالمرآة **فيرتد** و**يتغير اتجاهه**. هذا هو **الانعكاس**.
# The hot point | النقطة الساخنة | 4-2:1
- Father comes with a **magnifying glass** and a bucket of water. | يأتي الأب ومعه **عدسة مكبّرة** ودلو ماء.
X Father: It **collects sunlight** into a point. If the point is **smaller**, it is **brighter and hotter**. | إنها **تجمع ضوء الشمس** في نقطة. لو كانت النقطة **أصغر** تكون **أكثر إضاءة وسخونة**.
- He puts the point on **black paper**, because it **absorbs sunlight better**. The paper **smokes and burns**! | يضع النقطة على **ورقة سوداء**، لأنها **تمتص ضوء الشمس أفضل**. **يخرج دخان وتحترق** الورقة!
X Father: Do this only with an adult, and **never look at the sun**. | لا تفعلا هذا إلا مع شخص كبير، و**لا تنظرا إلى الشمس أبدًا**.
# The black cat on the ground | القط الأسود على الأرض | 4-4:2
M: Help! A black cat is following me! | النجدة! قط أسود يتبعني!
A: This is your **shadow**! It forms because your body **blocks the sunlight**. | هذا **ظلك**! يتكوّن لأن جسمك **يحجب ضوء الشمس**.
A: Your shadow is always on the **opposite side** of the sun. | ظلك دائمًا في **الجهة المعاكسة** للشمس.
- In the **morning** it is **long**. At **noon** it is very **short**. | في **الصباح** يكون **طويلًا**، وفي **الظهر** يكون **قصيرًا** جدًا.
M: Where did my shadow go? | أين ذهب ظلي؟
A: At noon the shadow is **shortest**, because the **sun is high** in the sky. | في الظهر يكون الظل **أقصر ما يمكن**، لأن **الشمس عالية** في السماء.
# East, West and North | الشرق والغرب والشمال | 4-4:1
A: The sun **rises in the East** and **sets in the West**. So the shadow moves from **West to East**. | **تشرق** الشمس من **الشرق** و**تغرب في الغرب**. لذلك يتحرك الظل من **الغرب إلى الشرق**.
- Mishmish sits in the sun, then in the shade. | يجلس مشمش في الشمس، ثم في الظل.
M: The sunny ground is **warmer**! | الأرض المشمسة **أدفأ**!
A: Yes, because it gets **direct sunlight**. | نعم، لأنها يصلها **ضوء الشمس المباشر**.
M: And how do we find our way home? | وكيف نعرف طريق البيت؟
A: With a **compass**. Its **red needle points to the North**. Keep **magnets** away, because they make the needle **point the wrong way**! | **بالبوصلة**. **إبرتها الحمراء تشير إلى الشمال**. أبعد **المغناطيس**، لأنه يجعل الإبرة **تشير اتجاهًا خاطئًا**!
* Source of light=مصدر ضوء > Straight lines=خطوط مستقيمة > Mirror: reflection=مرآة: انعكاس > Magnifying glass=عدسة مكبّرة > Shadow=ظل > Compass: North=بوصلة: شمال
? Give reason: The moon is not a source of light. | علّلي: القمر ليس مصدرًا للضوء. => Because it only reflects sunlight. ~ لأنه يعكس ضوء الشمس فقط. || Because it does not make its own light. ~ لأنه لا ينتج ضوءه بنفسه.
? How does a shadow form? | كيف يتكوّن الظل؟ => A shadow forms when an object blocks the light. ~ يتكوّن الظل عندما يحجب جسم الضوء. || Because the object blocks the sunlight. ~ لأن الجسم يحجب ضوء الشمس.
? Give reason: The shadow is shortest at noon. | علّلي: يكون الظل أقصر ما يمكن وقت الظهر. => Because the sun is high in the sky. ~ لأن الشمس عالية في السماء.
? What happens if light hits a mirror? | ماذا يحدث لو اصطدم الضوء بمرآة؟ => It bounces and changes its direction. ~ يرتد ويتغير اتجاهه. || The mirror reflects the light. ~ تعكس المرآة الضوء.
? What happens if we make the point of light smaller? | ماذا يحدث لو صغّرنا نقطة الضوء؟ => It becomes brighter and hotter. ~ تصبح أكثر إضاءة وسخونة.
? Give reason: Sunny ground is warmer than shady ground. | علّلي: الأرض المشمسة أدفأ من الظليلة. => Because it gets direct sunlight. ~ لأنها يصلها ضوء الشمس المباشر. || Because it absorbs the heat of the sun. ~ لأنها تمتص حرارة الشمس.
G Light travels in ___ lines. | ينتقل الضوء في خطوط ___. | straight | curved,round
G The sun makes its own light, so it is a ___ of light. | تنتج الشمس ضوءها بنفسها، فهي ___ للضوء. | source | shadow,mirror
G The bouncing of light on a mirror is called ___. | ارتداد الضوء على المرآة يسمى ___. | reflection | shadow,smoke
G The shadow is on the ___ side of the sun. | يكون الظل في الجهة ___ للشمس. | opposite | same,sunny
G The sun rises in the ___. | تشرق الشمس من ___. | East | West,North
G The red needle of a compass points to the ___. | الإبرة الحمراء في البوصلة تشير إلى ___. | North | South,sun

@ 5 | The Band of Mishmish | فرقة مشمش الموسيقية
# Boom! | بوم! | 5-1:1
- Mishmish finds a **drum**. He hits it. BOOM! | يجد مشمش **طبلة**. يضربها. بوم!
M: Who is shouting inside it? | من يصرخ بداخلها؟
A: Nobody! The drum makes a sound, because it **vibrates** when we hit it. | لا أحد! تُصدر الطبلة صوتًا، لأنها **تهتز** عندما نضربها.
A: Put your paw on your **throat** and say meow. It **vibrates** too! | ضع كفك على **حلقك** وقل مياو. إنه **يهتز** أيضًا!
# To our ears | إلى آذاننا | 5-1:2
M: How does the sound come to me? | كيف يأتي الصوت إليّ؟
A: We hear sounds, because **vibrations travel through the air to our ears**. | نسمع الأصوات، لأن **الاهتزازات تنتقل خلال الهواء إلى آذاننا**.
- Amina rings a **triangle**. Then Mishmish holds it tightly. Silence! | تنقر أمينة **المثلث** فيرن. ثم يمسكه مشمش بقوة. صمت!
A: When the **vibration stops**, the **sound stops**. | عندما **يتوقف الاهتزاز** **يتوقف الصوت**.
# Loud and weak | عالٍ وضعيف | 5-2:1
- Mishmish hits the drum **strongly**. | يضرب مشمش الطبلة **بقوة**.
A: The sound is **loud**, because the **vibration is bigger**. | الصوت **عالٍ**، لأن **الاهتزاز أكبر**.
- Then he hits it **weakly**. | ثم يضربها **بضعف**.
A: Now the vibration is **small**, so the sound is **weak**. | الآن الاهتزاز **صغير**، فيكون الصوت **ضعيفًا**.
A: Do not make loud sounds near the ears! They **can hurt** them. | لا تُصدر أصواتًا عالية قرب الأذن! **قد تؤذيها**.
# The string telephone | تليفون الخيط | 5-3:1
- They make a **string telephone** with two cups. Amina pulls the string **tight**. | يصنعان **تليفون خيط** بكوبين. تشد أمينة الخيط **بإحكام**.
A: Mishmish, I have fish! | يا مشمش، معي سمك!
M: I hear you! | أسمعك!
A: You hear me, because **sound travels through the string**. | أنت تسمعني، لأن **الصوت ينتقل خلال الخيط**.
- Mishmish walks closer. The string is **loose**. | يقترب مشمش. يصبح الخيط **مرتخيًا**.
M: Hello? Where is my fish? I **cannot hear**! | ألو؟ أين سمكتي؟ أنا **لا أسمع**!
A: We cannot hear when the string is loose, because the **vibration stops**. | لا نسمع عندما يكون الخيط مرتخيًا، لأن **الاهتزاز يتوقف**.
# The best telephone | أفضل تليفون | 5-3:3
- They try **yarn**, then **string**, then **wire**. | يجربان **خيط الصوف** ثم **الخيط** ثم **السلك**.
M: With the **wire**, your voice is **clearer**! | مع **السلك** صوتك **أوضح**!
A: Sound travels through the **air** and through **solid objects**. The best is **wire**, then string, then yarn. | ينتقل الصوت خلال **الهواء** وخلال **الأجسام الصلبة**. الأفضل **السلك** ثم الخيط ثم الصوف.
M: Great. Now… where is my fish? | رائع. والآن… أين سمكتي؟
* Hit=نضرب > Vibration=اهتزاز > Sound=صوت > Air=هواء > Ear=أذن > Big: loud=كبير: عالٍ > Tight string=خيط مشدود
? Give reason: A drum makes a sound. | علّلي: تُصدر الطبلة صوتًا. => Because it vibrates when we hit it. ~ لأنها تهتز عندما نضربها.
? How do we hear sounds? | كيف نسمع الأصوات؟ => Vibrations travel through the air to our ears. ~ تنتقل الاهتزازات خلال الهواء إلى آذاننا. || Sound travels through the air to our ears. ~ ينتقل الصوت خلال الهواء إلى آذاننا.
? What happens if we hold a ringing triangle tightly? | ماذا يحدث لو أمسكنا المثلث بقوة وهو يرن؟ => The vibration stops, so the sound stops. ~ يتوقف الاهتزاز، فيتوقف الصوت.
? Give reason: Hitting a drum strongly makes a loud sound. | علّلي: ضرب الطبلة بقوة يُصدر صوتًا عاليًا. => Because the vibration is bigger. ~ لأن الاهتزاز يكون أكبر. || Because the drum vibrates more. ~ لأن الطبلة تهتز أكثر.
? Give reason: We can hear through a string telephone. | علّلي: نسمع في تليفون الخيط. => Because sound travels through the string. ~ لأن الصوت ينتقل خلال الخيط. || Because sound travels through solid objects. ~ لأن الصوت ينتقل خلال الأجسام الصلبة.
? What happens if the string is loose? | ماذا يحدث لو كان الخيط مرتخيًا؟ => We cannot hear the voice, because the vibration stops. ~ لن نسمع الصوت، لأن الاهتزاز يتوقف.
G Sound is made when something ___. | ينشأ الصوت عندما ___ الشيء. | vibrates | stops,sleeps
G Vibrations travel through the ___ to our ears. | تنتقل الاهتزازات خلال ___ إلى آذاننا. | air | light,shadow
G When the vibration stops, the sound ___. | عندما يتوقف الاهتزاز ___ الصوت. | stops | grows,travels
G A big vibration makes a ___ sound. | الاهتزاز الكبير يصنع صوتًا ___. | loud | weak,small
G The string of the telephone must be ___. | يجب أن يكون خيط التليفون ___. | tight | loose,pinched
G The best for carrying sound is ___. | الأفضل في نقل الصوت هو ___. | wire | yarn,string

@ 6 | The Invisible Friend | الصديق غير المرئي
# Who pushed the car? | من دفع السيارة؟ | 6-1:1
- Mishmish sits in a toy car. The car is a **static object**. It does not move. | يجلس مشمش في سيارة لعبة. السيارة **جسم ساكن**. لا تتحرك.
- Suddenly… whoosh! The car moves! | فجأة… ووش! تتحرك السيارة!
M: Who pushed me? I see nobody! | من دفعني؟ لا أرى أحدًا!
X Wind: Me! I am the **wind**. You cannot see me, because I am **invisible**. | أنا! أنا **الرياح**. لا تستطيع أن تراني، لأنني **غير مرئية**.
A: Wind is a **force**, because it **can move things**. | الرياح **قوة**، لأنها **تستطيع تحريك الأشياء**.
A: A force can **move a static object**, **stop a moving object**, or **change its direction**. | القوة **تحرّك الجسم الساكن**، أو **توقف الجسم المتحرك**، أو **تغيّر اتجاهه**.
# Strong and weak wind | رياح قوية وضعيفة | 6-1:3
- They make a car with a **sail** and turn on a **fan**. | يصنعان سيارة لها **شراع** ويشغّلان **مروحة**.
X Wind: When I am **strong**, the car **moves faster and goes farther**. | عندما أكون **قوية** **تتحرك السيارة أسرع وتذهب أبعد**.
X Wind: When I am **weak**, the car **moves slower** and covers a **shorter distance**. | عندما أكون **ضعيفة** **تتحرك السيارة أبطأ** وتقطع **مسافة أقصر**.
# The big sail | الشراع الكبير | 6-2:1
- Amina's car has a **large sail**. Mishmish's car has a **small sail**. | سيارة أمينة لها **شراع كبير**، وسيارة مشمش لها **شراع صغير**.
M: You win! Why? | أنت الفائزة! لماذا؟
A: My car goes farther, because the **large sail catches more wind**. It gets **more power**. | سيارتي تذهب أبعد، لأن **الشراع الكبير يلتقط رياحًا أكثر**، فيحصل على **قوة أكبر**.
# On the Nile | على النيل | 7-E:0
- On Friday they ride a **felucca** on the Nile. The sailor opens the sail. | يوم الجمعة يركبان **فلوكة** على النيل. يفتح البحّار الشراع.
X Sailor: The boat moves, because the **sail catches the wind**. | يتحرك المركب، لأن **الشراع يلتقط الرياح**.
X Sailor: If I **turn the sail**, the boat **changes its direction**. | لو **أدرتُ الشراع** **يغيّر المركب اتجاهه**.
M: And if there is **no wind**? | ولو **لم تكن هناك رياح**؟
X Sailor: The felucca **will not move**. | **لن تتحرك** الفلوكة.
# The giants of Zafarana | عمالقة الزعفرانة | 7-E:2
- Near the Red Sea they see **giant wind turbines**. | قرب البحر الأحمر يريان **توربينات رياح عملاقة**.
M: Big fans! | مراوح كبيرة!
A: These are the turbines of **Zafarana**. They **change wind into electricity**. | هذه توربينات **الزعفرانة**. إنها **تحوّل الرياح إلى كهرباء**.
M: Thank you, my invisible friend! | شكرًا يا صديقي غير المرئي!
* Wind=رياح > Invisible=غير مرئية > Force=قوة > Sail=شراع > Large sail: farther=شراع كبير: أبعد > Felucca=فلوكة > Zafarana: electricity=الزعفرانة: كهرباء
? Give reason: Wind is a force. | علّلي: الرياح قوة. => Because it can move things. ~ لأنها تستطيع تحريك الأشياء.
? What can a force do? | ماذا تفعل القوة؟ => It can move a static object, stop a moving object, or change its direction. ~ تحرّك الجسم الساكن، أو توقف الجسم المتحرك، أو تغيّر اتجاهه.
? Give reason: A car with a large sail goes farther. | علّلي: السيارة ذات الشراع الكبير تذهب أبعد. => Because the large sail catches more wind. ~ لأن الشراع الكبير يلتقط رياحًا أكثر. || Because it gets more power from the wind. ~ لأنه يحصل على قوة أكبر من الرياح.
? What happens if the wind is strong? | ماذا يحدث لو كانت الرياح قوية؟ => The car moves faster and goes farther. ~ تتحرك السيارة أسرع وتذهب أبعد. || The car covers a longer distance. ~ تقطع السيارة مسافة أطول.
? What happens if there is no wind? | ماذا يحدث لو لم تكن هناك رياح؟ => The felucca will not move. ~ لن تتحرك الفلوكة.
? Give reason: Zafarana is important. | علّلي: الزعفرانة مهمة. => Because its turbines change wind into electricity. ~ لأن توربيناتها تحوّل الرياح إلى كهرباء.
G We cannot see the wind, because it is ___. | لا نرى الرياح لأنها ___. | invisible | small,cold
G Wind is a ___, because it can move things. | الرياح ___ لأنها تستطيع تحريك الأشياء. | force | shadow,sound
G If the wind is weak, the car covers a ___ distance. | لو كانت الرياح ضعيفة تقطع السيارة مسافة ___. | shorter | longer,bigger
G The large sail catches ___ wind. | الشراع الكبير يلتقط رياحًا ___. | more | less,no
G The ___ moves on the Nile by wind. | تتحرك ___ على النيل بالرياح. | felucca | turbine,fan
G The turbines of Zafarana change wind into ___. | تحوّل توربينات الزعفرانة الرياح إلى ___. | electricity | water,sand

@ 7 | The Great Rubber Race | سباق المطاط الكبير
# A band with a secret | شريط له سر | 7-1:1
- Mishmish plays with a **rubber band**. He **stretches** it, then he **releases** it. Snap! | يلعب مشمش **بشريط مطاطي**. **يشدّه** ثم **يتركه**. طاخ!
X Band: When you release me, I **return to my original shape**. This is **my nature**. | عندما تتركني **أعود إلى شكلي الأصلي**. هذه **طبيعتي**.
X Band: And here is my secret. When I am **stretched**, I **store energy**. | وهذا سري. عندما أكون **مشدودًا** **أخزّن طاقة**.
# The first race | السباق الأول | 7-1:3
- They make two cars with rubber bands. | يصنعان سيارتين بأشرطة مطاطية.
M: I pull it a little. | أنا أشدّ قليلًا.
A: I **stretch the band longer**. | أنا **أشدّ الشريط أطول**.
- One, two, three… **release**! Amina's car **goes faster and farther**. | واحد، اثنان، ثلاثة… **اترك**! سيارة أمينة **تذهب أسرع وأبعد**.
M: Why does the car move? | لماذا تتحرك السيارة؟
A: Because the **stored energy is released**. A **longer stretch** gives **more power**. | لأن **الطاقة المخزّنة تنطلق**. **الشدّ الأطول** يعطي **قوة أكبر**.
A: Your band was **loose**. It stores **less power**, so your car covers a **shorter distance**. | شريطك كان **مرتخيًا**، يخزّن **قوة أقل**، فتقطع سيارتك **مسافة أقصر**.
# The second race | السباق الثاني | 7-2:1
M: Now I use **two rubber bands**! | الآن أستخدم **شريطين**!
A: We must use the **same stretch**, because this makes the **test fair**. | يجب أن نستخدم **نفس طول الشدّ**، لأن هذا يجعل **التجربة عادلة**.
- Mishmish wins! | يفوز مشمش!
A: Two rubber bands move the car farther, because their **power is combined**. **More bands** make a **stronger force**. | شريطان يحرّكان السيارة أبعد، لأن **قوتهما تجتمع**. **الأشرطة الأكثر** تصنع **قوة أكبر**.
# Grandfather's bow | قوس الجد | 7-E:1
- Grandfather shows them a picture of an ancient **bow and arrow**. | يريهما الجد صورة **قوس وسهم** قديمين.
X Grandfather: The bow sends the arrow **far**, because the pulled bow **snaps back** and **pushes it**. | يرسل القوس السهم **بعيدًا**، لأن القوس المسحوب **يرتد** و**يدفعه**.
M: It is like my rubber band! It stores energy, then it releases it. | إنه مثل شريطي المطاطي! يخزّن طاقة ثم يطلقها.
* Stretch=نشدّ > Store energy=يخزّن طاقة > Release=نترك > Original shape=الشكل الأصلي > Car moves=تتحرك السيارة > More bands: stronger=أشرطة أكثر: أقوى
? What does a stretched rubber band do? | ماذا يفعل الشريط المطاطي المشدود؟ => It stores energy and tries to return to its original shape. ~ يخزّن طاقة ويحاول العودة إلى شكله الأصلي.
? Give reason: The car moves after we release the band. | علّلي: تتحرك السيارة بعد ترك الشريط. => Because the stored energy is released. ~ لأن الطاقة المخزّنة تنطلق. || Because the band returns to its original shape and pushes the car. ~ لأن الشريط يعود إلى شكله الأصلي فيدفع السيارة.
? What happens if we stretch the band longer? | ماذا يحدث لو شددنا الشريط أطول؟ => The car goes faster and farther. ~ تذهب السيارة أسرع وأبعد. || The power increases, so the car covers a longer distance. ~ تزيد القوة، فتقطع السيارة مسافة أطول.
? What happens if the band is loose? | ماذا يحدث لو كان الشريط مرتخيًا؟ => It stores less power, so the car covers a shorter distance. ~ يخزّن قوة أقل، فتقطع السيارة مسافة أقصر.
? Give reason: Two rubber bands move the car farther. | علّلي: شريطان يحرّكان السيارة أبعد. => Because their power is combined. ~ لأن قوتهما تجتمع. || Because more bands make a stronger force. ~ لأن الأشرطة الأكثر تصنع قوة أكبر.
? Give reason: The bow sends the arrow far. | علّلي: يرسل القوس السهم بعيدًا. => Because the pulled bow snaps back and pushes it. ~ لأن القوس المسحوب يرتد ويدفعه.
G A stretched rubber band stores ___. | الشريط المطاطي المشدود يخزّن ___. | energy | water,light
G When we release the band, it returns to its original ___. | عندما نترك الشريط يعود إلى ___ الأصلي. | shape | place,sound
G A longer stretch gives ___ power. | الشدّ الأطول يعطي قوة ___. | more | less,no
G If the band is loose, the car covers a ___ distance. | لو كان الشريط مرتخيًا تقطع السيارة مسافة ___. | shorter | longer,wider
G The power of two rubber bands is ___. | قوة الشريطين ___. | combined | lost,invisible
G We use the same stretch to make the test ___. | نستخدم نفس طول الشدّ لنجعل التجربة ___. | fair | loud,slow

@ 8 | Sand, Mud and the King's Statue | الرمل والطين وتمثال الملك
# Two neighbours | جاران | 8-1:1
- Amina and Mishmish have two cups. One has **sand** from the **desert**. One has **mud** from the **Nile**. | مع أمينة ومشمش كوبان. في واحد **رمل** من **الصحراء**، وفي الآخر **طين** من **النيل**.
X Sand: I am **rough and dry**. My **particles are large**, with **wide spaces** between them. | أنا **خشن وجاف**. **حُبيباتي كبيرة**، وبينها **فراغات واسعة**.
X Mud: I am **smooth and moist**. My **particles are small**, with **small spaces** between them. | أنا **ناعم ورطب**. **حُبيباتي صغيرة**، وبينها **فراغات ضيقة**.
# The water race | سباق الماء | 8-1:2
- Amina pours the same water on both. | تصبّ أمينة نفس كمية الماء على الاثنين.
X Sand: Done! Water soaks into me **fast**, because I have **large particles and wide spaces**. | انتهيت! يتسرّب الماء فيّ **بسرعة**، لأن **حُبيباتي كبيرة وفراغاتي واسعة**.
X Mud: Wait… Water soaks into me **slowly**, because I have **small particles and small spaces**. | انتظر… يتسرّب الماء فيّ **ببطء**، لأن **حُبيباتي صغيرة وفراغاتي ضيقة**.
M: Sand wins! | الرمل فاز!
A: In the race, yes. But who is better for **farming**? | في السباق نعم. لكن من الأفضل **للزراعة**؟
# The farmer's answer | إجابة الفلاح | 8-1:3
X Farmer: **Nile mud** is good for farming, because it **holds water and nutrients** for a long time. | **طين النيل** مناسب للزراعة، لأنه **يحتفظ بالماء والمواد المغذّية** وقتًا طويلًا.
M: And the desert? | والصحراء؟
X Farmer: Farming in the desert **needs special ideas**, because water soaks into sand **too fast**. | الزراعة في الصحراء **تحتاج أفكارًا خاصة**، لأن الماء يتسرّب في الرمل **بسرعة كبيرة**.
X Farmer: Without them, the water **escapes** and the plant **may die**. | من غيرها **يتسرّب** الماء وقد **يموت** النبات.
# The giant statue | التمثال العملاق | 8-2:1
- That night, Mishmish dreams of ancient Egypt. He sees a **giant stone statue** on a **sled**. | في تلك الليلة يحلم مشمش بمصر القديمة. يرى **تمثالًا حجريًا عملاقًا** على **زلّاجة**.
- One man pulls the rope. The statue **does not move**. | يسحب رجل واحد الحبل. التمثال **لا يتحرك**.
X Leader: Come, everyone! **Pull together** in the **same direction**! Our **small forces combine into a large force**. | تعالوا جميعًا! **اسحبوا معًا** في **نفس الاتجاه**! **قوانا الصغيرة تجتمع في قوة كبيرة**.
# The water trick | حيلة الماء | 8-2:2
- The sand is hard. Mishmish **sprinkles water** in front of the sled. | الرمل صعب. **يرشّ** مشمش **الماء** أمام الزلّاجة.
X Leader: Good cat! Water makes the sand **more slippery**, so we need **less force**. | قط ذكي! الماء يجعل الرمل **أكثر انزلاقًا**، فنحتاج إلى **قوة أقل**.
- The statue moves! Everyone shouts. Mishmish wakes up… his paws are wet! | يتحرك التمثال! يهتف الجميع. يستيقظ مشمش… كفوفه مبللة!
* Sand: large, fast=رمل: كبيرة، بسرعة > Mud: small, slow=طين: صغيرة، ببطء > Nile mud: farming=طين النيل: زراعة > Sled=زلّاجة > Pull together=نسحب معًا > Sprinkle water: slippery=نرشّ الماء: زلق
? Give reason: Water soaks into sand fast. | علّلي: يتسرّب الماء في الرمل بسرعة. => Because sand has large particles and wide spaces between them. ~ لأن حُبيباته كبيرة والفراغات بينها واسعة.
? Give reason: Water soaks into mud slowly. | علّلي: يتسرّب الماء في الطين ببطء. => Because mud has small particles and small spaces between them. ~ لأن حُبيباته صغيرة والفراغات بينها ضيقة.
? Give reason: Nile mud is good for farming. | علّلي: طين النيل مناسب للزراعة. => Because it holds water and nutrients for a long time. ~ لأنه يحتفظ بالماء والمواد المغذّية وقتًا طويلًا. || Because it keeps water and is rich in nutrients. ~ لأنه يحافظ على الماء وغني بالمواد المغذّية.
? What happens if we plant in desert sand without special ideas? | ماذا يحدث لو زرعنا في رمل الصحراء بدون أفكار خاصة؟ => The water escapes and the plant may die. ~ يتسرّب الماء وقد يموت النبات. || Water soaks in too fast, so the plant dries and dies. ~ يتسرّب الماء بسرعة كبيرة، فيجف النبات ويموت.
? Give reason: They sprinkled water in front of the sled. | علّلي: رشّوا الماء أمام الزلّاجة. => Because it made the sand more slippery. ~ لأنه جعل الرمل أكثر انزلاقًا. || To reduce the force needed to move the statue. ~ لتقليل القوة اللازمة لتحريك التمثال.
? Give reason: Many people pulled in the same direction. | علّلي: سحب أشخاص كثيرون في نفس الاتجاه. => Because their small forces combined into a large force. ~ لأن قواهم الصغيرة اجتمعت في قوة كبيرة.
G Sand has ___ particles. | للرمل حُبيبات ___. | large | small,smooth
G Mud is smooth and ___. | الطين ناعم و___. | moist | dry,rough
G Water soaks into sand ___. | يتسرّب الماء في الرمل ___. | fast | slowly,never
G Nile mud holds water and ___. | يحتفظ طين النيل بالماء و___. | nutrients | stones,statues
G The statue was on a ___. | كان التمثال على ___. | sled | boat,car
G Water makes the sand more ___. | الماء يجعل الرمل أكثر ___. | slippery | dry,rough
`;
  const cut = (s, d) => s.split(d).map(x => x.trim()), pr = s => cut(s, '|');
  let L = null;
  T.split('\n').forEach(r => {
    r = r.trim(); if (!r) return; const k = r[0], t = r.slice(1).trim();
    if (k === '@') { const [n, en, ar] = pr(t); L = { id: n + '-T', t: `Chapter ${n} Story`, ar: 'قصة الوحدة', p: '', b: [['h', '📖 ' + en, ar], ['stb']], q: [] }; L.n = +n; L.sc = 0; L.ask = 0;
      const c = PONY.ch.find(x => x.n === +n); if (c) { const i = c.lessons.findIndex(x => /-S$/.test(x.id)); c.lessons.splice(i < 0 ? c.lessons.length : i, 0, L); } }
    else if (k === '#') { const [en, ar, p] = pr(t), [id, i] = p.split(':'); L.b.push(['ssc', ++L.sc, en, ar, id, +i]); }
    else if (k === '-') { const [en, ar] = pr(t); L.b.push(['ss', '', '', en, ar]); }
    else if (/^[AM]:/.test(r)) { const [en, ar] = pr(r.slice(2)); L.b.push(['ss', k === 'A' ? '👧' : '🐱', k === 'A' ? 'Amina' : 'Mishmish', en, ar]); }
    else if (k === 'X') { const i = t.indexOf(':'), [en, ar] = pr(t.slice(i + 1)); L.b.push(['ss', 0, t.slice(0, i), en, ar]); }
    else if (k === '*') { L.b.push(['h', '🔗 The story in one line', 'القصة في سطر واحد (احفظي السلسلة)'], ['sch', cut(t, '>').map(x => { const i = x.lastIndexOf('='); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; })]); }
    else if (k === '?') { if (!L.ask++) L.b.push(['h', '✍️ Answer with the words of the story', 'أجيبي بكلمات القصة']); const [q, a] = cut(t, '=>'), [en, ar] = pr(q); L.b.push(['gr', en, ar, cut(a, '||').map(x => cut(x, '~'))]); }
    else if (k === 'G') { const [en, ar, a, w] = pr(t); L.q.push(['gap', en, ar, a, cut(w, ',')]); }
  });
})();
