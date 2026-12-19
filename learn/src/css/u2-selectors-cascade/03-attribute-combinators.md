---
id: attribute-combinators
type: lesson
title: الـ Attribute Selectors والـ Combinators
summary: بتختار العناصر حسب الـ attributes بتاعتها (type و href و data) وحسب علاقتها بإخواتها وأبنائها بـ المسافة و > و + و ~، وتتعلم تجمع بين الـ selectors من غير ما تضيف classes.
time: 18
level: مبتدئ
tags: attribute-selector, combinator, descendant, child, adjacent-sibling, general-sibling, is
---

## 🧭 فكرة الدرس

لحد دلوقتي بنشاور على العناصر بالوسم أو الـ class أو الحالة. بس فيه طريقتين تانيين أقوى بكتير بيوفّروا عليك تضيف classes في كل مكان:

1. **الـ Attribute selectors**: بتختار العنصر حسب الـ attribute اللي عليه، زي «كل `input` من النوع `email`» أو «كل لينك بيروح لملف PDF». الـ HTML أصلاً فيه المعلومة دي، فليه نكررها في class؟
2. **الـ Combinators**: كلمات ربط بتختار العنصر **حسب علاقته بحد تاني** في الشجرة: ابن، حفيد، أخ جاي بعده.

الاتنين بيخلّوا الـ CSS أذكى: بدل ما تدّي كل عنصر class وتنسّقه، بتخلّي CSS يفهم من الـ HTML الموجود.

> [!analogy] التشبيه
> تخيّل بتدوّر على حد في عيلة كبيرة. ممكن تقول «**اللي لابس نضارة**» (attribute: صفة موجودة فيه). أو «**أخو أحمد اللي جاي بعده**» (combinator: علاقة بحد تاني). الطريقتين بتوصّلك للشخص من غير ما تحتاج تعرف اسمه.

## 🔖 ١) الـ Attribute Selectors

بتتكتب بين أقواس مربّعة `[ ]`، والصور الأساسية:

| الصيغة | معناها |
|---|---|
| `[attr]` | العنصر اللي فيه الـ attribute ده (أياً كانت قيمته) |
| `[attr="v"]` | القيمة **بالظبط** `v` |
| `[attr^="v"]` | القيمة **تبدأ** بـ `v` |
| `[attr$="v"]` | القيمة **تنتهي** بـ `v` |
| `[attr*="v"]` | القيمة **فيها** `v` في أي مكان |
| `[attr~="v"]` | واحدة من الكلمات المفصولة بمسافة هي `v` |

```css
input[type="email"] { border-color: teal; }
a[href^="https"]    { color: crimson; }       /* لينكات خارجية */
a[href$=".pdf"]     { font-weight: bold; }    /* ملفات PDF */
a[href*="github"]   { text-decoration: none; }
img[alt=""]         { opacity: 0.6; }         /* صور من غير وصف */
[disabled]          { cursor: not-allowed; }  /* أي عنصر مقفول */
```

```html live h=260
<style>
  a[href^="https"] { color: crimson; }
  a[href$=".pdf"] { font-weight: bold; color: seagreen; }
  input[type="email"] { border: 2px solid teal; padding: 6px; }
  input[type="text"] { border: 2px solid orange; padding: 6px; }
</style>
<p><a href="https://example.com">لينك خارجي</a></p>
<p><a href="/about">لينك داخلي</a></p>
<p><a href="guide.pdf">دليل PDF</a></p>
<input type="email" placeholder="email"> <input type="text" placeholder="text">
```

+ لو القيمة فيها مسافات أو رموز اكتبها بين علامتي تنصيص دايماً (`"..."`).
+ تقدر تضيف `i` قبل القوس لو عايز المقارنة **من غير حساسية لحالة الحروف**: `a[href$=".PDF" i]`.
+ الـ attribute selector قوته **زي الـ class** بالظبط (هنفهم دي في درس الـ specificity).
+ مفيدة مع الـ `data-*`: `[data-status="done"] { opacity: 0.5; }`. بتخلّي الـ JavaScript يغيّر الـ attribute، والـ CSS يغيّر الشكل.

## 🔗 ٢) الـ Combinators

بتربط selector بـ selector تاني حسب مكانهم في شجرة الـ HTML. عندنا أربعة:

### الأحفاد (مسافة)

```css
.card p { color: gray; }
```

أي `p` جوه `.card` **بأي عمق** (ابن أو حفيد أو أبعد).

### الأبناء المباشرين (`>`)

```css
.card > p { color: gray; }
```

الـ `p` اللي **ابن مباشر** لـ `.card` بس. اللي جوه `section` جوه `.card` مش داخل.

### الأخ اللي بعده مباشرة (`+`)

```css
h2 + p { font-size: 1.25rem; }
```

الـ `p` اللي **جاي بعد `h2` على طول** (نفس الأب). فقرة واحدة بس. مفيد جداً في «الفقرة اللي بعد العنوان» وفي `input:checked + label`.

### كل الإخوان اللي بعده (`~`)

```css
h2 ~ p { color: gray; }
```

**كل** الـ `p` اللي جاية **بعد** `h2` في نفس المستوى (مش بس أول واحدة).

```html live h=310
<style>
  h2 + p { font-size: 1.3rem; color: crimson; }
  h2 ~ .note { background: lightyellow; }
  .box > p { color: teal; }
</style>
<h2>عنوان</h2>
<p>الفقرة اللي بعد العنوان مباشرة (+)</p>
<p class="note">ملاحظة بعده (~)</p>
<div class="box">
  <p>ابن مباشر (>)</p>
  <section><p>حفيد (مش اتلوّن)</p></section>
</div>
```

### جدول سريع

| الرمز | العلاقة | مثال |
|---|---|---|
| مسافة | حفيد (أي عمق) | `nav a` |
| `>` | ابن مباشر | `ul > li` |
| `+` | أخ جاي بعده مباشرة | `h2 + p` |
| `~` | كل الإخوان اللي بعده | `h2 ~ p` |

## 🧩 ٣) تجميع الأنواع كلها

الـ selectors بتتركّب مع بعض بحرية:

```css
nav > ul > li > a:hover { color: tomato; }
form input[type="checkbox"]:checked + label { color: seagreen; }
.card:not(:last-child) > h2::after { content: ""; }
```

اقراها من اليمين لليسار علشان تفهمها: **آخر جزء** هو العنصر اللي هيتنسّق، وكل اللي قبله شروط على مكانه.

### اختصار :is()

بدل ما تكرر الجزء المشترك:

```css
/* قبل */
header a, nav a, footer a { color: white; }

/* بعد */
:is(header, nav, footer) a { color: white; }
```

الـ `:is()` بتاخد قايمة selectors وتشتغل لو العنصر مطابق لأي واحد فيهم.

## 🛠️ جرّب بنفسك

:::try css title="اختار بالـ attributes" h=330
اكتب:

1. اللينكات اللي `href` بتاعها **بتبدأ** بـ `https` لونها `crimson`.
2. اللينكات اللي `href` بتاعها **بتنتهي** بـ `.pdf` سُمكها `bold`.
3. حقل الإيميل (`type="email"`) حده `2px solid teal`.
---html
<p><a href="https://example.com">خارجي</a></p>
<p><a href="/about">داخلي</a></p>
<p><a href="guide.pdf">دليل</a></p>
<input type="email" placeholder="email">
<input type="text" placeholder="name">
---starter
/* اكتب قواعدك هنا */

---tests
اللينك الخارجي أحمر :: css('a[href^="http"]', 'color') === rgb('crimson')
اللينك الداخلي مش أحمر :: css('a[href="/about"]', 'color') !== rgb('crimson')
اللينك بتاع الـ PDF بولد :: Number(css('a[href$=".pdf"]', 'font-weight')) >= 700
اللينك الداخلي مش بولد :: Number(css('a[href="/about"]', 'font-weight')) < 700
حقل الإيميل حده teal وسُمكه 2px :: css('input[type="email"]', 'border-top-color') === rgb('teal') && css('input[type="email"]', 'border-top-width') === '2px'
حقل النص حده مش teal :: css('input[type="text"]', 'border-top-color') !== rgb('teal')
---solution
a[href^="https"] { color: crimson; }
a[href$=".pdf"] { font-weight: bold; }
input[type="email"] { border: 2px solid teal; }
---hint
`^=` للبداية و`$=` للنهاية. وقيمة النوع بتتكتب بين علامتين تنصيص: `[type="email"]`.
:::

:::try css title="اختار بالعلاقات" h=360
اكتب:

1. `h2 + p`: حجم خطه `1.25rem` (الفقرة اللي بعد العنوان مباشرة بس).
2. `h2 ~ .note`: خلفيتها `lightyellow` (كل الملاحظات اللي بعد العنوان).
3. `.box > p`: لونها `teal` (الأبناء المباشرين، مش الأحفاد).
---html
<h2>عنوان</h2>
<p class="lead">الفقرة اللي بعد العنوان</p>
<p>فقرة عادية</p>
<p class="note">ملاحظة</p>
<div class="box">
  <p class="direct">ابن مباشر</p>
  <section><p class="deep">حفيد</p></section>
</div>
---starter
/* اكتب هنا */

---tests
الفقرة بعد العنوان مباشرة خطها 20px :: css('.lead', 'font-size') === '20px'
الفقرة العادية التانية خطها لسه 16px :: css('h2 ~ p:nth-of-type(2)', 'font-size') === '16px'
الملاحظة خلفيتها lightyellow :: css('.note', 'background-color') === rgb('lightyellow')
الابن المباشر teal :: css('.direct', 'color') === rgb('teal')
الحفيد مش teal :: css('.deep', 'color') !== rgb('teal')
---solution
h2 + p { font-size: 1.25rem; }
h2 ~ .note { background: lightyellow; }
.box > p { color: teal; }
---hint
`+` أخ جاي بعده على طول، و`~` كل الإخوان اللي بعده، و`>` ابن مباشر.
:::

## 🔍 أخطاء شائعة

### ١) نسيان علامات التنصيص

```css bad
a[href^=https://] { color: red; }
```

```css good
a[href^="https://"] { color: red; }
```

القيمة اللي فيها `:` أو `/` لازم تتحط بين علامتين تنصيص.

### ٢) الخلط بين `+` و`~`

`h2 + p` فقرة واحدة بس، و`h2 ~ p` كل الفقرات اللي بعده. الغلط الشائع إنك تقصد الكل وتكتب `+`.

### ٣) توقّع إن `+` بتختار اللي قبله

الـ combinators بتمشي في اتجاه واحد: **للأمام**. مفيش selector بيختار «الأخ اللي **قبل** العنصر ده». (فيه `:has()` لكن ده موضوع متقدم.)

### ٤) الـ selector الطويل جداً

`body div.container ul li a span` صعب القراءة والتعديل. كل ما كان أقصر وأوضح كان أحسن، وغالباً class واحدة كفاية.

### ٥) الـ attribute selector على attribute مش موجود

`[data-state="open"]` مش هيشتغل إلا لو العنصر عليه `data-state="open"` فعلاً. تأكد من الاسم والقيمة بالظبط.

## ✅ ملخص

+ `[attr]` و`[attr="v"]` و`[attr^="v"]` و`[attr$="v"]` و`[attr*="v"]` بتختار حسب الـ attributes.
+ المسافة للأحفاد، و`>` للأبناء المباشرين.
+ `+` الأخ اللي بعده على طول، و`~` كل الإخوان اللي بعده.
+ اقرا الـ selector المركّب من اليمين لليسار: آخر جزء هو العنصر المنسّق.
+ `:is()` بتختصر قوايم الـ selectors المتكررة.

## quiz

### أنهي selector بيختار اللينكات اللي بتروح لملفات PDF؟
- [ ] `a[pdf]`
- [ ] `a[href^=".pdf"]`
- [x] `a[href$=".pdf"]`
- [ ] `a.pdf`

`$=` معناها «القيمة بتنتهي بـ».

### إيه اللي بيختاره `h2 + p`؟
- [ ] كل الـ `p` جوه `h2`
- [x] الـ `p` اللي جاي بعد `h2` مباشرة (نفس المستوى)
- [ ] كل الـ `p` اللي بعد `h2`
- [ ] الـ `p` اللي قبل `h2`

الـ `+` أخ واحد بس، التالي على طول.

### إيه الفرق بين `.box p` و`.box > p`؟
- [x] الأولى بتختار كل الأحفاد، والتانية الأبناء المباشرين بس
- [ ] الأولى للأبناء والتانية للأحفاد
- [ ] مفيش فرق
- [ ] التانية أسرع

الـ `>` بيقصر الاختيار على الأبناء المباشرين.

### `input[type="checkbox"]` بتختار؟
- [ ] كل الـ `input`
- [ ] أي عنصر عليه class اسمه type
- [x] الـ `input` اللي attribute الـ type بتاعه checkbox
- [ ] الـ checkbox المعلّمة بس

بتختار حسب قيمة الـ attribute.

### لو عايز تختار كل الأخوات اللي جاية بعد عنصر معيّن، تستخدم؟
- [ ] `+`
- [ ] `>`
- [x] `~`
- [ ] مسافة

الـ `~` بتختار كل الإخوان اللي بعده.
