---
id: architecture
type: lesson
title: تنظيم الـ CSS: تسمية وطبقات وتوكنز
summary: بتتعلّم تنظّم ملف CSS كبير بحيث يفضل سهل التعديل: reset وتوكنز، وتسمية BEM، وطبقات @layer، وعناصر تخطيط صغيرة تتكرر.
time: 26
level: متقدم
tags: architecture, bem, layer, tokens, reset, naming, specificity
---

## 🧭 فكرة الدرس

لحد دلوقتي كل ملف CSS كتبناه كان صغير ومعاك في دماغك. لكن لما الموقع يكبر (٢٠ صفحة، ٥٠ مكوّن، وشخصين تلاتة بيشتغلوا عليه) بتحصل **مشاكل التنظيم**: محدش عارف تعديل لون الزرار هيكسر إيه تاني، وبتزوّد `!important` علشان تكسب، وفجأة الستايل بيتعدّل في مكان وبيتأثر مكان تاني. ده اسمه «**spaghetti CSS**».

والحل مش أدوات سحرية. هو **عادات بسيطة**: ترتيب ثابت للملف، وأسماء بتحكي بتعمل إيه، وقوة (specificity) منخفضة وموحّدة، وطبقات بتحدد مين بيكسب، وقيم (ألوان ومسافات) في مكان واحد. الدرس ده بيدّيك الصندوق ده.

> [!analogy] التشبيه
> ملف CSS الكبير زي **مطبخ مطعم**. لو كل حاجة مرمية في أي مكان، الطباخ بيقعد يدوّر نص ساعة على الملح. لكن لو كل حاجة ليها **رف بعنوان** (التوابل هنا، الزيوت هنا، الأطباق هنا)، أي حد يدخل يلاقي اللي عايزه، ويعرف يحط الحاجة الجديدة فين.

## 📁 ١) ترتيب الملف

رتّب الملف من **الأعم للأخص**، لأن الأخير بيكسب عند التساوي:

```css
/* 1. tokens: القيم والمتغيّرات */
/* 2. reset: تصفير المتصفح */
/* 3. base: الوسوم العادية (body, a, h1) */
/* 4. layout: الحاويات والشبكات */
/* 5. components: كارت، زرار، نافبار */
/* 6. utilities: كلاسات صغيرة بتعمل حاجة واحدة */
```

+ **tokens**: الألوان والمسافات والخطوط كمتغيّرات (`:root`).
+ **reset**: قواعد بسيطة بتلغي اختلافات المتصفحات.
+ **base**: شكل الوسوم الأساسية من غير كلاسات.
+ **layout**: الأماكن (container, grid).
+ **components**: كل مكوّن ليه قسم.
+ **utilities**: أخيراً، علشان تكسب فوق أي مكوّن (`.hidden`, `.text-center`).

ولو الموقع كبير، قسّم لملفات (`tokens.css`, `components/card.css`...) واربطهم بـ `<link>` أو بـ `@import`.

## 🧹 ٢) Reset بسيط

مش محتاج مكتبات تصفير ضخمة. ٦ قواعد تكفي لأغلب المشاريع:

```css
*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  line-height: 1.6;
}

img, svg, video {
  display: block;
  max-width: 100%;
}

input, button, textarea, select {
  font: inherit;
}

h1, h2, h3, p {
  margin-block: 0;
}
```

+ `border-box` علشان العرض يبقى سهل.
+ الصور `block` و`max-width: 100%` علشان متكسرش التخطيط.
+ عناصر الفورم `font: inherit` علشان تاخد خط الصفحة (افتراضياً بتاخد خط النظام).
+ `margin-block: 0` على العناوين والفقرات، وبعدين تتحكم في المسافات بنفسك بطريقة ثابتة (شوف الـ Stack تحت).

## 🏷️ ٣) التسمية: BEM

أكبر سبب للفوضى: **تحديد بالوسوم والتداخل** (`.page .sidebar ul li a`). ده بيعمل specificity عالية وبيتكسر لو غيّرت الـ HTML. الحل: **كلاس واحد لكل حاجة** بتسميها بنظام **BEM**:

```
.block            ← المكوّن نفسه          .card
.block__element   ← جزء منه                .card__title
.block--modifier  ← نسخة مختلفة منه        .card--featured
```

```html
<article class="card card--featured">
  <h3 class="card__title">عنوان</h3>
  <p class="card__text">وصف</p>
  <a class="card__link" href="#">المزيد</a>
</article>
```

```css
.card { padding: 16px; border: 1px solid #e2e8f0; }
.card__title { margin: 0 0 6px; }
.card--featured { border-color: #4f46e5; background: #eef2ff; }
```

+ **كل قاعدة بكلاس واحد**: specificity واحدة (`0,1,0`) في المشروع كله. فالأخيرة في الملف بتكسب، ومفيش مفاجآت.
+ اسم الكلاس **بيقولك هو فين**: `.card__title` يعني عنوان جوه كارت. مش محتاج تفتح الـ HTML.
+ الـ `--modifier` بيتكتب **مع** الأساسي (`card card--featured`) مش بدله.
+ الـ `__` (شرطتين تحتانيتين) بتفصل بين المكوّن والعنصر، والـ `--` (شرطتين) بتفصل المتغيّر. الكلمات جوه الاسم بتتفصل بـ `-` واحدة (`card__sub-title`).

> [!tip] وإيه الـ IDs؟
> متستخدمش الـ `id` للتنسيق. قوته (`1,0,0`) بتكسر أي كلاس، ومينفعش تكرّره. خلّيه للـ anchors (`#section`) ولربط الـ label بالـ input.

## 🎛️ ٤) التوكنز (Design Tokens)

بدل ما كل مكان يكتب `#4f46e5` و`16px` و`12px` بأرقام عشوائية، **اعمل سلّم قيم** مرة واحدة:

```css
:root {
  /* ألوان */
  --color-brand: #4f46e5;
  --color-text: #0f172a;
  --color-muted: #64748b;
  --color-line: #e2e8f0;

  /* مسافات: سلّم ثابت */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;

  /* أنصاف أقطار وظلال */
  --radius-sm: 8px;
  --radius-md: 14px;
  --shadow-1: 0 4px 12px rgb(15 23 42 / 0.1);
}
```

وبعدين تستخدمها في كل مكان: `padding: var(--space-4)`. الفوايد:

+ **اتساق**: كل المسافات من نفس السلّم فالتصميم متناسق.
+ **تغيير سريع**: غيّر `--color-brand` والموقع كله يتغيّر.
+ **ثيمات**: نعيد تعريف التوكنز جوه `[data-theme="dark"]`.
+ **قرار أقل**: مش بتفكّر «١٣ ولا ١٤ بكسل؟»، بتختار من السلّم.

## 🍰 ٥) الطبقات: @layer

كل ما المشروع يكبر وتدخل مكتبات برّه، بتحتاج تتحكم **مين بيكسب** من غير ما تلعب في الـ specificity. الـ **cascade layers** بتخلّيك تحدد **ترتيب الأولوية صراحةً**:

```css
@layer base, components, utilities;

@layer base {
  a { color: #4f46e5; }
}

@layer components {
  .nav a { color: #0f172a; }
}

@layer utilities {
  .text-brand { color: #4f46e5; }
}
```

+ السطر الأول **بيعلن الترتيب**: `base` أضعف، و`utilities` أقوى.
+ **الطبقة الأقوى بتكسب بغض النظر عن specificity** الداخلية! يعني `.text-brand` (قوته `0,1,0`) بيكسب على `.nav a` (قوته `0,1,1`) لأن `utilities` جاية بعد `components`.
+ والقواعد **اللي مش في أي طبقة** (unlayered) بتكسب على **كل** الطبقات. فلو دخلت مكتبة برّه حطّها في طبقة أولى (`@import url(lib.css) layer(vendor);`) وكودك الشخصي يكسب دايماً من غير `!important`.

ده بيحلّ مشكلة «اتعذّبت وأنا بكتب `.page .box .btn.primary` علشان أكسب».

```html live h=190
<style>
  @layer base, components, utilities;
  @layer base       { button { background: #e2e8f0; padding: 8px 20px; } }
  @layer components { .btn { background: #4f46e5; color: #fff; } }
  @layer utilities  { .u-danger { background: #ef4444; } }
</style>
<button>عادي (base)</button>
<button class="btn">زرار (components)</button>
<button class="btn u-danger">خطر (utilities تكسب)</button>
```

## 🧱 ٦) عناصر تخطيط صغيرة قابلة للتكرار

بدل ما تكتب `margin-top` على كل فقرة، اعمل كلاس **يتحكم في المسافة بين الأولاد**. أشهرها الـ **Stack**:

```css
.stack > * + * {
  margin-top: var(--space-4);
}

.stack--tight > * + * {
  margin-top: var(--space-2);
}
```

+ `> * + *` معناها: «أي ابن مباشر **جاي بعد** ابن تاني». يعني كل الأولاد إلا الأول.
+ النتيجة: مسافة موحّدة **بين** العناصر، من غير مسافة زايدة في الأول أو الآخر. وبتحطها على أي حاجة: كارت، فورم، مقال.
+ ولو عايز النسخة الضيّقة تضيف `stack--tight`.

وفيه تاني اسمه **Cluster** (`display: flex; flex-wrap: wrap; gap: var(--space-2)`) لصفوف الأزرار والوسوم. الفكرة: **أجزاء صغيرة بتتكرر** بدل ٥٠ قاعدة مخصوصة.

## 📏 ٧) قواعد عملية للفريق

+ **متستخدمش `!important`** (إلا في قاعدة تقليل الحركة وما شابه). لو محتاجه، اسأل نفسك ليه الـ specificity متلخبطة.
+ **متستخدمش `id` ولا وسوم عميقة**: كلاس واحد.
+ **متعشّش أكتر من ٢-٣ مستويات.**
+ **قاعدة تتكرر ٣ مرات؟** استخرجها كمكوّن أو utility.
+ **رتّب الخصائص جوه القاعدة** بترتيب ثابت يسهّل القراءة: الموضع (`position`, `top`) ثم الـ box (`display`, `width`, `padding`, `margin`) ثم الكتابة (`font`, `color`) ثم الشكل (`background`, `border`, `box-shadow`) ثم الحركة (`transition`).
+ **علّق على الأقسام** بعناوين واضحة، مش على كل سطر.

## 🛠️ جرّب بنفسك

:::try css title="تسمية BEM" h=360
اكتب تنسيق الكارت بنظام BEM، **كل قاعدة بكلاس واحد بس** (من غير وسوم ولا مسافات في المحدّد):

1. `.card`: `padding: 16px` وحدّ `1px solid #e2e8f0` وأركان `12px`.
2. `.card__title`: `margin: 0 0 6px` ولون `#0f172a`.
3. `.card__text`: `margin: 0 0 10px` ولون `#475569`.
4. `.card__link`: لون `#4f46e5`.
5. `.card--featured` (**بعد** `.card`): لون الحدّ `#4f46e5` وخلفية `#eef2ff`.
---html
<article class="card card--featured" id="c1">
  <h3 class="card__title">كارت مميّز</h3>
  <p class="card__text">وصف الكارت.</p>
  <a class="card__link" href="#">المزيد</a>
</article>
<article class="card" id="c2" style="margin-top: 12px">
  <h3 class="card__title">كارت عادي</h3>
  <p class="card__text">وصف الكارت.</p>
</article>
---starter
/* اكتب قواعد BEM هنا */

---tests
الكارت العادي: حشو وحدّ وأركان :: css('#c2', 'padding-top') === '16px' && css('#c2', 'border-top-width') === '1px' && colorIs('#c2', 'border-top-color', '#e2e8f0') && css('#c2', 'border-top-left-radius') === '12px'
عنوان الكارت ونصه :: css('#c2 .card__title', 'margin-bottom') === '6px' && colorIs('#c2 .card__title', 'color', '#0f172a') && css('#c2 .card__text', 'margin-bottom') === '10px' && colorIs('#c2 .card__text', 'color', '#475569')
رابط الكارت :: colorIs('#c1 .card__link', 'color', '#4f46e5')
الكارت المميّز حدّه نيلي وخلفيته فاتحة :: colorIs('#c1', 'border-top-color', '#4f46e5') && colorIs('#c1', 'background-color', '#eef2ff') && css('#c1', 'padding-top') === '16px'
التعديل بيتغلّب على الأساسي لأنه جاي بعده :: src.css.indexOf('.card--featured') > src.css.indexOf('.card {')
كل المحدّدات كلاس واحد بس :: const rules = [...doc.styleSheets].filter(s => !(s.ownerNode && s.ownerNode.hasAttribute('data-xf'))).flatMap(s => [...s.cssRules]).filter(r => r.selectorText); return rules.length >= 5 && rules.every(r => /^\.[a-z_-]+$/.test(r.selectorText.trim()))
---solution
.card {
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}
.card__title {
  margin: 0 0 6px;
  color: #0f172a;
}
.card__text {
  margin: 0 0 10px;
  color: #475569;
}
.card__link {
  color: #4f46e5;
}
.card--featured {
  border-color: #4f46e5;
  background: #eef2ff;
}
---hint
كل قاعدة اسمها بكلاس واحد: `.card` و`.card__title` و`.card__text` و`.card__link` و`.card--featured`. ولازم `.card--featured` تيجي بعد `.card`.
:::

:::try css title="طبقات @layer" h=320
الستايلات دي مكتوبة من غير طبقات، فالزرار بيطلع نيلي لأن `.btn` جاية بعد `.u-danger`. حطّها في طبقات تخلّي الـ utility تكسب:

1. في أول الملف: `@layer base, components, utilities;`.
2. `button { ... }` جوه `@layer base { }`.
3. `.btn { ... }` جوه `@layer components { }`.
4. `.u-danger { ... }` جوه `@layer utilities { }`.
---html
<button class="btn u-danger" id="b">حذف</button>
---starter
.u-danger { background: #ef4444; }
.btn { background: #4f46e5; color: #ffffff; }
button { background: #e2e8f0; padding: 8px 20px; }
---tests
الزرار أحمر لأن utilities أقوى طبقة :: colorIs('#b', 'background-color', '#ef4444')
النص أبيض والحشو متحفّظ بيه :: colorIs('#b', 'color', '#ffffff') && css('#b', 'padding-left') === '20px'
فيه إعلان ترتيب الطبقات :: return /@layer\s+base\s*,\s*components\s*,\s*utilities\s*;/.test(src.css)
القواعد الثلاثة كل واحدة في طبقتها :: /@layer\s+base\s*\{[^@]*button/.test(src.css) && /@layer\s+components\s*\{[^@]*\.btn/.test(src.css) && /@layer\s+utilities\s*\{[^@]*\.u-danger/.test(src.css)
---solution
@layer base, components, utilities;

@layer base {
  button { background: #e2e8f0; padding: 8px 20px; }
}
@layer components {
  .btn { background: #4f46e5; color: #ffffff; }
}
@layer utilities {
  .u-danger { background: #ef4444; }
}
---hint
السطر الأول `@layer base, components, utilities;` بيحدد الترتيب. وبعدين كل مجموعة قواعد جوه `@layer اسم { ... }` بتاعتها.
:::

:::try css title="Stack وتوكنز المسافات" h=340
اعمل نظام مسافات من توكنز وعنصر الـ Stack:

1. على `:root`: `--space-2: 0.5rem` و`--space-4: 1rem`.
2. `.stack > * + *`: `margin-top: var(--space-4)`.
3. `.stack--tight > * + *`: `margin-top: var(--space-2)` (بعد اللي قبلها).
4. صفّر `margin` على `h3` و`p` علشان المسافات كلها من الـ Stack.
---html
<div class="stack" id="s1">
  <h3>عنوان</h3>
  <p>فقرة أولى</p>
  <p>فقرة تانية</p>
</div>
<div class="stack stack--tight" id="s2">
  <h3>عنوان ضيّق</h3>
  <p>فقرة أولى</p>
  <p>فقرة تانية</p>
</div>
---starter
/* اكتب التوكنز والـ Stack هنا */

---tests
التوكنز معرّفة :: win.getComputedStyle(doc.documentElement).getPropertyValue('--space-4').trim() === '1rem' && win.getComputedStyle(doc.documentElement).getPropertyValue('--space-2').trim() === '0.5rem'
أول عنصر من غير مسافة :: css('#s1 > h3', 'margin-top') === '0px'
باقي الأولاد بمسافة 16px :: css('#s1 > p:nth-of-type(1)', 'margin-top') === '16px' && css('#s1 > p:nth-of-type(2)', 'margin-top') === '16px'
الـ Stack الضيّق بمسافة 8px :: css('#s2 > p:nth-of-type(1)', 'margin-top') === '8px' && css('#s2 > p:nth-of-type(2)', 'margin-top') === '8px'
الفقرات من غير مسافة سفلية :: css('#s1 > p', 'margin-bottom') === '0px' && css('#s1 > h3', 'margin-bottom') === '0px'
استخدمت المتغيّرات :: /var\(--space-4\)/.test(src.css) && /var\(--space-2\)/.test(src.css)
---solution
:root {
  --space-2: 0.5rem;
  --space-4: 1rem;
}
h3, p {
  margin: 0;
}
.stack > * + * {
  margin-top: var(--space-4);
}
.stack--tight > * + * {
  margin-top: var(--space-2);
}
---hint
`h3, p { margin: 0; }` ثم `.stack > * + * { margin-top: var(--space-4); }` وبعدها `.stack--tight > * + *` بقيمة أصغر.
:::

## 🔍 أخطاء شائعة

### ١) تحديد بوسوم متداخلة

```css bad
.page .main .list ul li a { color: red; }
```

```css good
.list__link { color: red; }
```

### ٢) استخدام `!important` للكسب

```css bad
.btn { background: blue !important; }
.u-danger { background: red !important; }   /* حرب !important */
```

الحل: طبقات `@layer`، أو قوة موحّدة والترتيب.

### ٣) تكرار القيم بدل التوكنز

لون `#4f46e5` مكتوب في ٣٠ مكان. غيّره مرة واحدة في `--color-brand`.

### ٤) كلاس التعديل (modifier) من غير المكوّن الأساسي

```html
<!-- غلط: card--featured لوحده من غير card -->
<article class="card--featured">...</article>
<!-- صح -->
<article class="card card--featured">...</article>
```

### ٥) تسمية بالمظهر مش بالوظيفة

`.red-box` تتكسر لما اللون يتغيّر. سمّيها بوظيفتها: `.alert`.

## ✅ ملخص

+ رتّب الملف: tokens ← reset ← base ← layout ← components ← utilities.
+ **BEM**: `block__element--modifier`، وكل قاعدة بكلاس واحد، من غير وسوم متداخلة ولا ids.
+ **التوكنز**: ألوان ومسافات وأنصاف أقطار كمتغيّرات في سلّم ثابت.
+ **`@layer`** بيحدد مين بيكسب صراحةً من غير ما تلعب في الـ specificity، والـ unlayered بيكسب على الكل.
+ **Stack** (`> * + *`) بيحل مسافات العناصر المتتالية في سطرين.
+ مفيش `!important` ولا `id` للتنسيق ولا تعشيش عميق.

## quiz

### إيه معنى `.card__title` في نظام BEM؟
- [ ] كارت اسمه title
- [x] عنصر (جزء) اسمه title جوه مكوّن اسمه card
- [ ] نسخة مختلفة من الكارت
- [ ] ID للعنوان

الشرطتين التحتانيتين `__` للعنصر، والشرطتين `--` للمتغيّر (modifier).

### ليه كلاس واحد لكل قاعدة أحسن من `.page .main ul li a`؟
- [ ] لأنه أسرع في الكتابة بس
- [x] لأن الـ specificity بتبقى منخفضة وموحّدة، فالقواعد مبتتكسرش لو غيّرت الـ HTML
- [ ] لأن المتصفح مبيفهمش التداخل
- [ ] مفيش فرق

التحديد المتداخل بيعمل قوة عالية وبيرتبط ببنية الـ HTML.

### أيّ طبقة بتكسب لو الإعلان `@layer base, components, utilities;`؟
- [ ] base
- [ ] components
- [x] utilities
- [ ] اللي بتيجي أول في الملف دايماً

الطبقة اللي بعد في الترتيب بتكسب، حتى لو specificity بتاعتها أقل.

### القواعد اللي مش جوه أي `@layer` (unlayered) بتتعامل إزاي؟
- [ ] أضعف من كل الطبقات
- [x] أقوى من كل الطبقات
- [ ] مبتتطبقش
- [ ] زي طبقة base

علشان كده كودك لو برّه الطبقات بيكسب على مكتبة محطوطة جوه طبقة.

### إيه اللي بيعمله `.stack > * + *`؟
- [ ] بيختار كل الأولاد
- [x] بيختار كل ابن مباشر جاي بعد ابن تاني، فنحط مسافة بين العناصر من غير مسافة زايدة في الأول
- [ ] بيختار الابن الأول بس
- [ ] بيختار الأحفاد

يعني كل الأولاد ما عدا الأول.
