---
id: grid-basics
type: lesson
title: CSS Grid: الأساسيات
summary: بتبني شبكة أعمدة وصفوف بـ display grid و grid-template-columns ووحدة fr ودالة repeat، وتحدد المسافات بـ gap، وتخلّي عنصر ياخد أكتر من خانة بـ span، وتوسّط جوه الخانة بـ place-items.
time: 22
level: متوسط
tags: grid, grid-template-columns, fr, repeat, gap, span, place-items
---

## 🧭 فكرة الدرس

الـ Flexbox ممتاز لما بترتّب عناصر في **اتجاه واحد** (صف أو عمود). لكن لما محتاج تخطيط **ثنائي الأبعاد**: أعمدة وصفوف في نفس الوقت، زي معرض صور أو لوحة كروت أو تخطيط صفحة كامل، بتحتاج **CSS Grid**. هو نظام شبكة حقيقي: بتحدد الأعمدة والصفوف، والعناصر بتقع في الخانات.

الفرق ببساطة: في Flexbox **المحتوى** هو اللي بيحدد الشكل. وفي Grid **الشبكة** هي اللي بتحدد الشكل، والمحتوى بيتحط جواها. وغالباً أي تصميم محتاج «عمودين أو تلاتة متساويين» أو «صفوف وأعمدة منتظمة» الـ Grid بيحلّه في سطرين.

> [!analogy] التشبيه
> الـ Flexbox زي **رصّ كتب على رف**: صف واحد بتتحكم في توزيعه. الـ Grid زي **جدول الشطرنج**: صفوف وأعمدة ثابتة، وكل قطعة بتقع في خانة محددة، وممكن قطعة تاخد أكتر من خانة.

## 🏗️ ١) إنشاء الشبكة

زي Flexbox بالظبط: بتكتب `display: grid` على **الأب**، وبعدين بتعرّف الأعمدة:

```css
.grid {
  display: grid;
  grid-template-columns: 200px 200px 200px;
  gap: 12px;
}
```

كده عندنا ٣ أعمدة، كل واحد عرضه ٢٠٠ بكسل. والأبناء بيتوزّعوا على الخانات واحد ورا التاني: الأول في الخانة الأولى، وبعد التالت بينزل صف جديد تلقائي.

```html live h=210
<style>
  .grid { display: grid; grid-template-columns: 90px 90px 90px; gap: 8px; }
  .grid div { background: #818cf8; color: white; padding: 18px 0;
              text-align: center; border-radius: 8px; }
</style>
<div class="grid">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

## 📏 ٢) وحدة fr: كسور من المساحة الفاضية

الأعمدة بالـ `px` ثابتة وبتبوّظ على الموبايل. الحل وحدة **`fr`** (fraction = كسر): كل `1fr` هو «حصة» من **المساحة المتاحة**:

```css
.grid { grid-template-columns: 1fr 1fr 1fr; }   /* تلات أعمدة متساوية */
.side { grid-template-columns: 250px 1fr; }     /* ثابت + الباقي */
.mix  { grid-template-columns: 1fr 2fr; }       /* التاني ضعف الأول */
```

+ `1fr 1fr 1fr`: كل عمود ثلث العرض.
+ `250px 1fr`: العمود الأول ٢٥٠ بالظبط، والتاني ياخد **كل** الباقي.
+ `1fr 2fr`: العرض بيتقسّم لتلات حصص، الأول واحدة والتاني اتنين.

## 🔁 ٣) الدالة repeat()

بدل ما تكتب `1fr 1fr 1fr 1fr`:

```css
.grid { grid-template-columns: repeat(4, 1fr); }
.grid { grid-template-columns: repeat(3, 100px 1fr); }   /* نمط متكرر */
```

أشهر سطر في الـ Grid كله: `grid-template-columns: repeat(3, 1fr);` ثلاث أعمدة متساوية.

```html live h=210
<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .grid div { background: #34d399; padding: 22px 0; text-align: center;
              border-radius: 8px; color: #064e3b; font-weight: bold; }
</style>
<div class="grid">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

## 🧱 ٤) المسافات: gap

```css
.grid {
  gap: 16px;           /* بين الصفوف والأعمدة */
  gap: 24px 12px;      /* الصفوف 24 والأعمدة 12 */
  row-gap: 24px;
  column-gap: 12px;
}
```

الـ `gap` بيتحط **بين** الخانات بس، مش حوالين الشبكة من برّه، فمفيش مسافة زيادة.

## ↕️ ٥) الصفوف

الصفوف بتتعمل **تلقائي** لما العناصر تزيد. وتقدر تتحكم في ارتفاعها:

```css
.grid {
  grid-auto-rows: 100px;                 /* كل صف 100 بالظبط */
  grid-auto-rows: minmax(100px, auto);   /* على الأقل 100، ويكبر لو المحتوى أكبر */
  grid-template-rows: 80px 1fr 60px;     /* صفوف محددة بالاسم */
}
```

الدالة `minmax(أقل, أكبر)` بتحط حد أدنى وحد أقصى. وهي مهمة جداً في الدرس الجاي.

## 🧩 ٦) خلّي العنصر ياخد أكتر من خانة

```css
.wide  { grid-column: span 2; }   /* ياخد عمودين */
.tall  { grid-row: span 2; }      /* ياخد صفين */
.hero  { grid-column: 1 / -1; }   /* من أول خط لآخر خط: كل الأعمدة */
```

الشبكة ليها **خطوط** مرقّمة بين الأعمدة (١ من الأول لحد الآخر)، و`-1` معناها «آخر خط». فـ `grid-column: 1 / -1` معناها «امتد على كل الأعمدة»، وهي مفيدة جداً للعنوان والفوتر.

```html live h=250
<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .grid div { background: #fbbf24; padding: 16px 0; text-align: center;
              border-radius: 8px; }
  .wide { grid-column: span 2; background: #f87171 !important; }
  .all { grid-column: 1 / -1; background: #60a5fa !important; }
</style>
<div class="grid">
  <div class="wide">عمودين</div><div>1</div>
  <div>2</div><div>3</div><div>4</div>
  <div class="all">كل الأعمدة</div>
</div>
```

## 🎯 ٧) المحاذاة جوه الخانة

```css
.grid { place-items: center; }     /* توسيط كل العناصر في خاناتها */
.item { justify-self: end; }       /* عنصر واحد: أفقياً */
.item { align-self: start; }       /* عنصر واحد: رأسياً */
```

`place-items` اختصار `align-items` و`justify-items` مع بعض. وأشهر استخدام ليها: **توسيط عنصر في نص صندوق** بسطرين:

```css
.stage {
  display: grid;
  place-items: center;
  height: 200px;
}
```

(أسهل من Flexbox: من غير justify ولا align.)

## 🛠️ جرّب بنفسك

:::try css title="شبكة من ٣ أعمدة" h=330
الـ `.grid` عرضه `330px` وفيه ٦ عناصر. اكتب:

1. `.grid`: `display: grid`.
2. `grid-template-columns: repeat(3, 1fr)` علشان ٣ أعمدة متساوية.
3. `gap: 10px`.
---html
<style>
  .grid { width: 330px; }
  .grid div { background: #818cf8; height: 40px; }
</style>
<div class="grid">
  <div id="g1"></div><div id="g2"></div><div id="g3"></div>
  <div id="g4"></div><div id="g5"></div><div id="g6"></div>
</div>
---starter
/* اكتب قاعدة .grid هنا */

---tests
الحاوية grid :: css('.grid', 'display') === 'grid'
أول ٣ عناصر في صف واحد :: rect('#g1').top === rect('#g2').top && rect('#g2').top === rect('#g3').top
العنصر الرابع نزل صف جديد :: rect('#g4').top > rect('#g1').bottom
عرض كل عمود 103.33px :: Math.abs(rect('#g1').width - 103.33) < 1
المسافة بين الصفوف 10px :: Math.abs(rect('#g4').top - rect('#g1').bottom - 10) < 1
---solution
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
---hint
`330 - (2 × 10)` مسافات = ٣١٠، على ٣ أعمدة = ١٠٣.٣٣ لكل عمود. والـ `repeat(3, 1fr)` بتعمل ٣ أعمدة متساوية.
:::

:::try css title="ثابت و fr و span" h=340
الـ `.layout` عرضه `400px`. اكتب:

1. `display: grid` و`grid-template-columns: 100px 1fr 2fr` من غير gap.
2. `.title`: `grid-column: 1 / -1` (يمتد على كل الأعمدة).
---html
<style>
  .layout { width: 400px; }
  .layout div { background: #c7d2fe; height: 30px; }
</style>
<div class="layout">
  <div class="title" id="t">العنوان</div>
  <div id="a">100</div><div id="b">1fr</div><div id="c">2fr</div>
</div>
---starter
/* اكتب قواعدك هنا */

---tests
العمود الأول 100px :: rect('#a').width === 100
العمود التاني 100px (ثلث الباقي) :: Math.abs(rect('#b').width - 100) < 1
العمود التالت 200px (ثلثين الباقي) :: Math.abs(rect('#c').width - 200) < 1
العنوان ياخد العرض كله 400px :: rect('#t').width === 400
العنوان فوق والباقي تحته :: rect('#a').top >= rect('#t').bottom - 1
---solution
.layout {
  display: grid;
  grid-template-columns: 100px 1fr 2fr;
}
.title { grid-column: 1 / -1; }
---hint
بعد الـ 100px باقي 300، بيتقسم 1fr و2fr يعني 100 و200. والعنوان بيمتد من الخط 1 للخط الأخير (-1).
:::

:::try css title="توسيط بـ place-items" h=300
الـ `.stage` ارتفاعه `160px` وعرضه `300px`. اكتب:

`display: grid` و`place-items: center` علشان `.box` يبقى في النص تماماً.
---html
<style>
  .stage { width: 300px; height: 160px; background: #fef3c7; }
  .box { width: 80px; height: 40px; background: #f59e0b; }
</style>
<div class="stage"><div class="box"></div></div>
---starter
/* اكتب قاعدة .stage هنا */

---tests
الصندوق في النص أفقياً :: Math.abs((rect('.box').left + rect('.box').right) / 2 - (rect('.stage').left + rect('.stage').right) / 2) < 1
الصندوق في النص رأسياً :: Math.abs((rect('.box').top + rect('.box').bottom) / 2 - (rect('.stage').top + rect('.stage').bottom) / 2) < 1
الحاوية grid :: css('.stage', 'display') === 'grid'
---solution
.stage {
  display: grid;
  place-items: center;
}
---hint
`place-items: center` على الحاوية بتوسّط كل أبنائها في خاناتهم، وبما إن فيه خانة واحدة فهي النص.
:::

## 🔍 أخطاء شائعة

### ١) كتابة grid-template-columns من غير display: grid

```css bad
.grid { grid-template-columns: repeat(3, 1fr); }
```

```css good
.grid { display: grid; grid-template-columns: repeat(3, 1fr); }
```

من غير `display: grid` خاصيات الـ Grid كلها بتتجاهل.

### ٢) استخدام px ثابتة لكل الأعمدة

`repeat(3, 300px)` بيعمل scroll أفقي على الموبايل. استخدم `fr` علشان الأعمدة تتأقلم.

### ٣) توقّع إن fr بتحسب من الصفحة كلها

الـ `fr` بتتحسب من **المساحة الفاضية بعد الأعمدة الثابتة والـ gap**، مش من عرض الشاشة.

### ٤) الخلط بين span وخطوط الشبكة

`grid-column: span 2` معناها «خد عمودين من مكانك»، و`grid-column: 1 / 3` معناها «من الخط 1 للخط 3». الاتنين ممكن يدّوا نفس النتيجة، بس الأولى مرنة أكتر.

### ٥) استخدام margin بدل gap

`gap` أنضف وأسهل لأنه بيتحط بين الخانات بس.

## ✅ ملخص

+ `display: grid` على الأب، و`grid-template-columns` لتعريف الأعمدة.
+ `fr` حصة من المساحة الفاضية، و`repeat(3, 1fr)` ثلاث أعمدة متساوية.
+ `gap` للمسافات بين الخانات.
+ `grid-column: span 2` أو `1 / -1` علشان العنصر ياخد أكتر من خانة.
+ `place-items: center` بتوسّط جوه الخانة، وبتوسّط صندوق كامل بسطرين.
+ Flexbox لبُعد واحد، وGrid لبُعدين.

## quiz

### أنهي سطر بيعمل ٣ أعمدة متساوية؟
- [ ] `grid-columns: 3`
- [ ] `columns: 1fr 1fr 1fr`
- [x] `grid-template-columns: repeat(3, 1fr)`
- [ ] `display: columns(3)`

الـ `repeat(3, 1fr)` بتكرر عمود `1fr` تلات مرات.

### إيه معنى `grid-template-columns: 250px 1fr`؟
- [ ] عمودين متساويين
- [x] عمود ثابت 250px وعمود ياخد كل الباقي
- [ ] عمود 250 وعمود 1 بكسل
- [ ] ٢٥٠ عمود

الأول ثابت والتاني بياخد المساحة الفاضية.

### إزاي تخلّي عنصر يمتد على كل أعمدة الشبكة؟
- [ ] `grid-column: all`
- [x] `grid-column: 1 / -1`
- [ ] `width: 100vw`
- [ ] `grid-row: 1 / -1`

من أول خط لآخر خط.

### إيه اللي بيعمله `place-items: center`؟
- [ ] بيوسّط الشبكة نفسها في الصفحة
- [x] بيوسّط كل عنصر جوه خانته أفقياً ورأسياً
- [ ] بيزود المسافات
- [ ] بيخفي العناصر

اختصار `align-items` و`justify-items`.

### إمتى تفضّل Grid على Flexbox؟
- [ ] لما عايز صف واحد
- [x] لما التخطيط ثنائي الأبعاد: أعمدة وصفوف في نفس الوقت
- [ ] لما معنديش عناصر
- [ ] دايماً

الـ Grid للشبكات، والـ Flexbox للاتجاه الواحد.
