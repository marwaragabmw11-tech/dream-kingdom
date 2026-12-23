/* 📝 ملخص كل وحدة + كلمات الكويزات (الأسبوعية والشهرية) اللي مش موجودة في الشرح. يُعرض آخر صفحة الوحدة عبر shared/unitsum.js */
window.MATH_SUM = {
u1: {
  facts: [
    ['We put a comma every **3 digits** from the right: **Ones**, then **Thousands**, then **Millions**.', 'نضع فاصلة كل **3 أرقام** من اليمين: **الآحاد** ثم **الآلاف** ثم **الملايين**.'],
    ['Inside each period: **H T O** (hundreds, tens, ones).', 'داخل كل مجموعة: **مئات، عشرات، آحاد**.'],
    ['**Value** of a digit = the digit × its place. In 13,**7**05,862 the 7 is in the hundred thousands, so its value is **700,000**.', '**قيمة** الرقم = الرقم × خانته. في 13,**7**05,862 الرقم 7 في خانة مئات الآلاف، فقيمته **700,000**.'],
    ['**Standard form:** 5,022,170 · **Expanded form:** 5,000,000 + 20,000 + 2,000 + 100 + 70 · **Word form:** five million, twenty-two thousand, one hundred seventy.', '**الصيغة القياسية:** 5,022,170 · **الصيغة الممتدة:** 5,000,000 + 20,000 + 2,000 + 100 + 70 · **الصيغة اللفظية:** بالكلمات.'],
    ['**10 times** a number: every digit moves one place to the left, and we add a 0: 7,348 × 10 = **73,480**.', '**10 أمثال** العدد: كل رقم ينتقل خانة لليسار ونضيف صفرًا: 7,348 × 10 = **73,480**.'],
    ['**Ascending** = smallest → greatest ⬆ · **Descending** = greatest → smallest ⬇', '**تصاعدي** = من الأصغر للأكبر ⬆ · **تنازلي** = من الأكبر للأصغر ⬇'],
    ['1 **billion** (milliard) = 1,000,000,000.', '1 **مليار** = 1,000,000,000.']],
  ifs: [
    ['**If** one number has more digits, **then** it is the greater number.', '**إذا** كان أحد العددين أرقامه أكثر، **فهو** الأكبر.'],
    ['**If** the numbers have the same number of digits, compare from the **left**. The first different digit decides.', '**إذا** تساوى عدد الأرقام نقارن من **اليسار**، وأول رقم مختلف يحدد الأكبر.'],
    ['**If** the digit on the right of the rounding place is **5 or more**, add 1. **If** it is **less than 5**, keep the digit. The digits after it become zeros.', '**إذا** كان الرقم على يمين خانة التقريب **5 أو أكثر** نزيد 1، و**إذا** كان **أقل من 5** نتركه، وما بعده يصبح أصفارًا.'],
    ['**If** there is a **0** in the number, it has no part in the expanded form: 3,506,124 = 3,000,000 + 500,000 + 6,000 + 100 + 20 + 4.', '**إذا** وُجد **صفر** في العدد فلا نكتب له جزءًا في الصيغة الممتدة.']],
  tips: [
    ['Do not forget the zeros: 5,000,000 + 22,000 + 170 = **5,022,170** (not 522,170).', 'لا تنسي الأصفار: 5,000,000 + 22,000 + 170 = **5,022,170** وليس 522,170.'],
    ['Smallest number from 6, 0, 5, 1, 8, 7 is **105,678** — a number cannot start with 0.', 'أصغر عدد من الأرقام 6, 0, 5, 1, 8, 7 هو **105,678**، فالعدد لا يبدأ بصفر.']],
  words: [['Decompose', 'فكّكي العدد (حلّليه)'], ['Compose', 'كوّني عددًا'], ['Determine', 'حدّدي'], ['Lies in', 'يقع في'], ['Billion / milliard', 'مليار'], ['Thirty / thirty-four', 'ثلاثون / أربعة وثلاثون'], ['Eighty', 'ثمانون'], ['Ninety-nine', 'تسعة وتسعون'], ['Twenty-six', 'ستة وعشرون'], ['Fifteen', 'خمسة عشر'], ['State', 'اذكري'], ['Create', 'كوّني / ارسمي']], exam: true },
u2: {
  facts: [
    ['Add and subtract from the **right** (Ones first).', 'نجمع ونطرح من **اليمين** (الآحاد أولًا).'],
    ['**Commutative:** 34 + 66 = 66 + 34 · **Associative:** (8 + 2) + 6 = 8 + (2 + 6) · **Additive identity:** 24,700 + 0 = 24,700', '**الإبدال:** 34 + 66 = 66 + 34 · **التجميع:** (8 + 2) + 6 = 8 + (2 + 6) · **المحايد الجمعي:** 24,700 + 0 = 24,700'],
    ['**Estimation:** round each number to the nearest thousand, then add or subtract. 56,253 + 22,462 ≈ 56,000 + 22,000 = **78,000**.', '**التقدير:** نقرّب كل عدد لأقرب ألف ثم نجمع أو نطرح. 56,253 + 22,462 ≈ 56,000 + 22,000 = **78,000**.'],
    ['**Bar model:** the long bar is the **whole**, the small bars are the **parts**.', '**نموذج الشريط:** الشريط الطويل هو **الكل**، والقطع الصغيرة هي **الأجزاء**.']],
  why: [
    ['85 + 12 + 15 = (85 + 15) + 12 = 112 **because** 85 + 15 = 100 is easy to add (commutative and associative).', 'نجمع 85 + 15 أولًا **لأن** ناتجهما 100 وهذا أسهل (خاصيتا الإبدال والتجميع).']],
  ifs: [
    ['**If** the sum of a place is **10 or more**, write the ones and **carry 1** to the next place.', '**إذا** كان مجموع الخانة **10 أو أكثر** نكتب الآحاد و**نحمل 1** للخانة التالية.'],
    ['**If** the top digit is **smaller**, **borrow 10** from the next place (it becomes 1 less).', '**إذا** كان الرقم العلوي **أصغر** **نستلف 10** من الخانة التالية (فتنقص 1).'],
    ['**If** X is the **whole**, we **add** the parts. **If** X is a **part**, we **subtract**: whole − other part.', '**إذا** كان X هو **الكل** **نجمع** الأجزاء، و**إذا** كان X **جزءًا** **نطرح**: الكل − الجزء الآخر.'],
    ['**If** a + 125 = 300, **then** a = 300 − 125 = **175**.', '**إذا** a + 125 = 300 **فإن** a = 300 − 125 = **175**.']],
  tips: [['Check subtraction with addition: answer + the number we took away = the big number.', 'تأكدي من الطرح بالجمع: الناتج + العدد المطروح = العدد الكبير.']],
  words: [['Result', 'الناتج'], ['Amount', 'المبلغ'], ['Bought', 'اشترى'], ['Paid', 'دفع'], ['Sell / sold', 'يبيع / باع'], ['Bakery', 'مخبز'], ['Zalabia', 'زلابية'], ['Fridge', 'ثلاجة'], ['Washing machine', 'غسّالة'], ['TV', 'تلفزيون'], ['Bedroom', 'غرفة نوم'], ['Living room', 'غرفة معيشة'], ['Colony / colonies', 'مستعمرة النمل'], ['Bridge', 'جسر'], ['Consists of', 'يتكوّن من'], ['Female / male', 'أنثى / ذكر'], ['Became', 'أصبح']], exam: true },
u3: {
  facts: [
    ['1 km = 1,000 m · 1 m = 100 cm · 1 cm = 10 mm', '1 كم = 1,000 م · 1 م = 100 سم · 1 سم = 10 مم'],
    ['1 kg = 1,000 g · 1 ton = 1,000 kg · 1 L = 1,000 mL', '1 كجم = 1,000 جم · 1 طن = 1,000 كجم · 1 لتر = 1,000 مل'],
    ['1 hour = 60 minutes · 1 minute = 60 seconds · 1 day = 24 hours', '1 ساعة = 60 دقيقة · 1 دقيقة = 60 ثانية · 1 يوم = 24 ساعة'],
    ['12 m 75 cm = 1,200 + 75 = **1,275 cm**.', '12 م و75 سم = 1,200 + 75 = **1,275 سم**.'],
    ['**Elapsed time** = end time − start time. 7:30 → 8:45 = **1 hour 15 minutes**.', '**المدة** = وقت النهاية − وقت البداية. من 7:30 إلى 8:45 = **ساعة و15 دقيقة**.']],
  ifs: [
    ['**If** we change a **big unit to a small unit**, we **multiply** (the number gets bigger): 66 km = 66 × 1,000 = **66,000 m**.', '**إذا** حوّلنا من **وحدة كبيرة لصغيرة** **نضرب** (العدد يكبر): 66 كم = **66,000 م**.'],
    ['**If** we change a **small unit to a big unit**, we **divide** (the number gets smaller): 300 minutes = 300 ÷ 60 = **5 hours**.', '**إذا** حوّلنا من **وحدة صغيرة لكبيرة** **نقسم** (العدد يصغر): 300 دقيقة = **5 ساعات**.'],
    ['**If** the units are different, change them to the **same unit** first: 5 kg − 200 g = 5,000 − 200 = **4,800 g**.', '**إذا** اختلفت الوحدات نحوّلها لـ**نفس الوحدة** أولًا: 5 كجم − 200 جم = **4,800 جم**.']],
  tips: [['The best unit for the length of the Nile is the **kilometre**; for a pencil, the **centimetre**.', 'أنسب وحدة لطول نهر النيل **الكيلومتر**، ولطول القلم **السنتيمتر**.']],
  words: [['Height', 'ارتفاع'], ['Depth', 'عمق'], ['Capacity', 'سعة'], ['Mass', 'كتلة'], ['Centimeters / millimeter', 'سنتيمترات / مليمتر'], ['Kilometres', 'كيلومترات'], ['Liters / milliliters', 'لترات / ملّيلترات'], ['Ton / tons', 'طن / أطنان'], ['Mineral water', 'مياه معدنية'], ['Watermelon', 'بطيخة'], ['Fish tank', 'حوض سمك'], ['Best unit', 'أنسب وحدة'], ['Convert', 'حوّلي'], ['Returned', 'رجع'], ['Searching for food', 'يبحث عن الطعام'], ['Spend', 'يقضي (وقتًا)'], ['Workers', 'العاملات (النمل العامل)']], exam: true },
u4: {
  facts: [
    ['**Perimeter** = the length around the shape (a fence 🧱). Unit: **cm, m**.', '**المحيط** = طول السور حول الشكل 🧱. الوحدة: **سم، م**.'],
    ['Rectangle: P = (length + width) × 2 · Square: P = side × 4', 'المستطيل: المحيط = (الطول + العرض) × 2 · المربع: المحيط = الضلع × 4'],
    ['**Area** = the space inside (a carpet 🧶). Unit: **cm², m²**.', '**المساحة** = ما يغطي الشكل من الداخل 🧶. الوحدة: **سم²، م²**.'],
    ['Rectangle: A = length × width · Square: A = side × side', 'المستطيل: المساحة = الطول × العرض · المربع: المساحة = الضلع × الضلع'],
    ['**Composite figure:** split it into rectangles, find each area, then add.', '**الشكل المركّب:** نقسمه إلى مستطيلات، نحسب مساحة كل جزء ثم نجمع.']],
  ifs: [
    ['**If** we know the **perimeter of a square**, side = perimeter ÷ 4: 24 ÷ 4 = **6 cm**.', '**إذا** عرفنا **محيط المربع** فالضلع = المحيط ÷ 4: 24 ÷ 4 = **6 سم**.'],
    ['**If** we know the **area of a square**, side = the number that × itself gives the area: 49 → **7 cm**.', '**إذا** عرفنا **مساحة المربع** فالضلع هو العدد الذي إذا ضُرب في نفسه أعطى المساحة: 49 ← **7 سم**.'],
    ['**If** we know the **area and the length** of a rectangle, width = area ÷ length: 36 ÷ 9 = **4 cm**.', '**إذا** عرفنا **مساحة المستطيل وطوله** فالعرض = المساحة ÷ الطول: 36 ÷ 9 = **4 سم**.'],
    ['**If** we know the **perimeter and the length** of a rectangle, width = perimeter ÷ 2 − length: 28 ÷ 2 − 10 = **4 m**.', '**إذا** عرفنا **محيط المستطيل وطوله** فالعرض = المحيط ÷ 2 − الطول: 28 ÷ 2 − 10 = **4 م**.']],
  tips: [['Perimeter units have no ² (cm). Area units always have ² (cm²).', 'وحدة المحيط بدون ² (سم)، ووحدة المساحة دائمًا معها ² (سم²).']],
  words: [['Figure', 'شكل'], ['Dimensions', 'الأبعاد (الطول والعرض)'], ['Rectangular', 'على شكل مستطيل'], ['Frame', 'إطار (برواز)'], ['Swimming pool', 'حمّام سباحة'], ['Window', 'نافذة'], ['Garden', 'حديقة'], ['Side length', 'طول الضلع']], exam: true },
u5: {
  facts: [
    ['**Multiplicative comparison:** 36 = **4** × 9 means 36 is 4 times as many as 9.', '**المقارنة بالضرب:** 36 = **4** × 9 يعني 36 تساوي 4 أمثال 9.'],
    ['**Commutative:** 5 × 7 = 7 × 5 · **Associative:** (2 × 5) × 7 = 2 × (5 × 7)', '**الإبدال:** 5 × 7 = 7 × 5 · **التجميع:** (2 × 5) × 7 = 2 × (5 × 7)'],
    ['Any number × **1** = the same number. Any number × **0** = **0**.', 'أي عدد × **1** = نفس العدد، وأي عدد × **0** = **0**.'],
    ['Multiples of 10: remove the zeros, multiply, then put the zeros back: 7 × 500 = 7 × 5 = 35 → **3,500**.', 'مضاعفات العشرة: نشيل الأصفار، نضرب، ثم نرجع الأصفار: 7 × 500 ← **3,500**.']],
  why: [
    ['In 5 × 4 × 7, we can start with 5 × 4 = 20 **because** multiplying by 20 is easy: 20 × 7 = **140**.', 'في 5 × 4 × 7 نبدأ بـ 5 × 4 = 20 **لأن** الضرب في 20 سهل: 20 × 7 = **140**.']],
  ifs: [
    ['**If** the question says "… **times as many**", we **multiply**: 6 times as many as 8 = 6 × 8 = **48**.', '**إذا** قال السؤال «… **أمثال**» **نضرب**: 6 أمثال 8 = **48**.'],
    ['**If** the question asks "**how many times**…?", we **divide** the big number by the small one: 18 ÷ 2 = **9** times.', '**إذا** سأل «**كم مرة**…؟» **نقسم** الكبير على الصغير: 18 ÷ 2 = **9** مرات.'],
    ['**If** b × 8 = 24, **then** b = 24 ÷ 8 = **3**.', '**إذا** b × 8 = 24 **فإن** b = 24 ÷ 8 = **3**.']],
  words: [['Equation', 'معادلة'], ['Form an equation', 'كوّني معادلة'], ['Decomposing', 'التحليل (التفكيك)'], ['Contains', 'يحتوي على'], ['Pages', 'صفحات'], ['Apples / oranges', 'تفاح / برتقال'], ['Brother', 'أخ'], ['Price', 'سعر'], ['Bar chart', 'رسم بالأعمدة'], ['Multiplication fact', 'حقيقة ضرب (من جدول الضرب)'], ['Seats', 'مقاعد'], ['Tens', 'عشرات']], exam: true },
u6: {
  facts: [
    ['A **factor** divides a number with **no remainder**. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.', '**العامل** يقسم العدد **بدون باقٍ**. عوامل 24: 1, 2, 3, 4, 6, 8, 12, 24.'],
    ['**Multiples** are the times table: multiples of 6 → 6, 12, 18, 24, …', '**المضاعفات** هي جدول الضرب: مضاعفات 6 ← 6, 12, 18, 24, …'],
    ['**Common multiple** = in both tables: 4 and 8 → 8, 16, 24. **Common factor** = divides both: 14 and 21 → 1, 7.', '**المضاعف المشترك** موجود في الجدولين، و**العامل المشترك** يقسم العددين.'],
    ['**GCF** = the greatest common factor: GCF of 12 and 20 = **4**.', '**العامل المشترك الأكبر**: للعددين 12 و20 هو **4**.']],
  why: [
    ['13 is a **prime** number **because** it has only two factors: 1 and 13.', '13 عدد **أولي** **لأن** له عاملين فقط: 1 و13.'],
    ['15 is a **composite** number **because** it has more than two factors: 1, 3, 5, 15.', '15 عدد **مركّب** **لأن** له أكثر من عاملين: 1, 3, 5, 15.'],
    ['1 is **neither prime nor composite** **because** it has only one factor.', 'العدد 1 **ليس أوليًّا ولا مركّبًا** **لأن** له عاملًا واحدًا فقط.'],
    ['6 is a factor of 72 **because** 72 ÷ 6 = 12 with no remainder.', '6 عامل من عوامل 72 **لأن** 72 ÷ 6 = 12 بدون باقٍ.']],
  ifs: [
    ['**If** the big number is in the small number\'s table (like 8 and 4), **then** all multiples of the big number are common multiples.', '**إذا** كان العدد الكبير في جدول الصغير (مثل 8 و4) **فكل** مضاعفات الكبير مشتركة.'],
    ['**If** the question says "**between** 5 and 40", we do **not** write 5 or 40.', '**إذا** قال السؤال «**بين** 5 و40» **لا** نكتب 5 ولا 40.']],
  tips: [['**2** is the only **even** prime number.', 'العدد **2** هو العدد الأولي **الزوجي** الوحيد.']],
  words: [['Relationship', 'علاقة'], ['GCF', 'العامل المشترك الأكبر'], ['Strategy', 'طريقة (استراتيجية)'], ['Factor Rainbow', 'قوس قزح العوامل'], ['Separated by commas', 'مفصولة بفواصل'], ['Whether', 'ما إذا كان'], ['Mathematical sentences', 'جمل رياضية'], ['Represents', 'يمثّل'], ['Type', 'نوع']], exam: true },
u7: {
  facts: [
    ['**Area model:** 36 × 7 → (30 × 7) + (6 × 7) = 210 + 42 = **252**.', '**نموذج المساحة:** 36 × 7 ← (30 × 7) + (6 × 7) = 210 + 42 = **252**.'],
    ['**Distributive property / partial products:** 375 × 4 = 1,200 + 280 + 20 = **1,500**.', '**خاصية التوزيع / النواتج الجزئية:** 375 × 4 = 1,200 + 280 + 20 = **1,500**.'],
    ['**Estimating products:** round to the place of the first digit on the left, then multiply: 673 × 4 ≈ 700 × 4 = **2,800**.', '**تقدير حاصل الضرب:** نقرّب لخانة أول رقم من اليسار ثم نضرب: 673 × 4 ≈ 700 × 4 = **2,800**.'],
    ['**Division** with partial quotients: 784 ÷ 7 = (700 ÷ 7) + (84 ÷ 7) = 100 + 12 = **112**.', '**القسمة** بالنواتج الجزئية: 784 ÷ 7 = 100 + 12 = **112**.'],
    ['The **remainder** is always **less than** the divisor: 29 ÷ 4 = 7 **R 1**.', '**الباقي** دائمًا **أصغر من** المقسوم عليه: 29 ÷ 4 = 7 والباقي 1.']],
  ifs: [
    ['**If** we multiply a number with zeros, we multiply the digits and **put the zeros back**: 60 × 60 = 36 → **3,600**.', '**إذا** ضربنا أعدادًا فيها أصفار نضرب الأرقام و**نُرجع الأصفار**: 60 × 60 ← **3,600**.'],
    ['**If** we want to check a division, we **multiply**: 112 × 7 = 784 ✔', '**إذا** أردنا التأكد من القسمة **نضرب**: 112 × 7 = 784 ✔'],
    ['**If** some people are left after dividing, we need **one more** car or bus.', '**إذا** تبقّى أشخاص بعد القسمة نحتاج عربية أو أتوبيس **زيادة**.']],
  tips: [['The estimate is not the real answer: 673 × 4 ≈ 2,800, but 673 × 4 = 2,692.', 'التقدير ليس الإجابة الحقيقية: 673 × 4 ≈ 2,800، لكن الناتج الحقيقي 2,692.'], ['Round, don\'t just cut: 875 → **900** (not 800), because the next digit 7 is 5 or more.', 'قرّبي ولا تقطعي: 875 ← **900** وليس 800، لأن الرقم التالي 7 أكبر من 5.']],
  words: [['Distributive property', 'خاصية التوزيع'], ['Partial products', 'النواتج الجزئية'], ['Price', 'سعر'], ['Earn', 'يكسب'], ['Painting(s)', 'لوحة / لوحات'], ['Tires', 'إطارات العربية'], ['Garage', 'جراج'], ['Hotel', 'فندق'], ['Floors', 'أدوار'], ['Rooms', 'غرف'], ['Train', 'قطار'], ['Carriage(s)', 'عربة القطار'], ['Seats', 'مقاعد'], ['Distributed equally', 'موزعة بالتساوي'], ['Contains', 'يحتوي على']], exam: true },
u8: {
  facts: [
    ['**Order of operations:** 1️⃣ brackets ( ) → 2️⃣ × and ÷ from left to right → 3️⃣ + and − from left to right.', '**ترتيب العمليات:** 1️⃣ الأقواس ← 2️⃣ الضرب والقسمة من اليسار لليمين ← 3️⃣ الجمع والطرح من اليسار لليمين.'],
    ['2 + 4 × 6 = 2 + 24 = **26** (not 36).', '2 + 4 × 6 = 2 + 24 = **26** وليس 36.'],
    ['**Story problems:** write each step alone, then the answer with its unit.', '**المسائل اللفظية:** اكتبي كل خطوة وحدها، ثم الإجابة بالوحدة.']],
  ifs: [
    ['**If** there are brackets, we solve them **first**: (6 + 4) × 5 − 8 = 50 − 8 = **42**.', '**إذا** وُجدت أقواس نحلها **أولًا**: (6 + 4) × 5 − 8 = **42**.'],
    ['**If** the problem says "**each / equally**", we multiply or divide. **If** it says "**left / rest**", we subtract.', '**إذا** قالت المسألة «**كل / بالتساوي**» نضرب أو نقسم، و**إذا** قالت «**المتبقي / الباقي**» نطرح.'],
    ['**If** 834 ÷ 3: 3 × 200 = 600 and 3 × 300 = 900, **so** the quotient is **between 200 and 300**.', '**إذا** قسمنا 834 ÷ 3: 3 × 200 = 600 و3 × 300 = 900، **إذن** الناتج **بين 200 و300**.']],
  words: [['Stamps', 'طوابع بريد'], ['Distributes', 'يوزّع'], ['Keeps', 'يحتفظ بـ'], ['Concert', 'حفلة موسيقية'], ['Microbuses', 'ميكروباصات'], ['Quotient', 'خارج القسمة'], ['Walked', 'مشى'], ['The rest', 'الباقي']], exam: true }
};
