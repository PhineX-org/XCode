---
id: grid-advanced
type: lesson
title: CSS Grid: المتقدّم
summary: بتعمل تخطيط صفحة كامل بالأسماء بـ grid-template-areas، وشبكة متجاوبة من غير media queries بـ auto-fit و minmax، وتتحكم في الصفوف والحجم الأدنى، وتعرف إمتى تستخدم Flexbox وإمتى Grid.
time: 24
level: متوسط
tags: grid, grid-template-areas, auto-fit, auto-fill, minmax, grid-auto-flow, responsive
---

## 🧭 فكرة الدرس

الـ Grid الأساسي بيعمل شبكة منتظمة. لكن قوته الحقيقية في حاجتين مدهشتين:

1. **تخطيط الصفحة بالأسماء**: بترسم شكل الصفحة بحروف (header و sidebar و main و footer) كأنك بترسم كروكي، والمتصفح يترجمه. أسهل بكتير من أي طريقة قديمة.
2. **شبكة متجاوبة بسطر واحد**: كروت بتتوزّع لوحدها: تلات أعمدة على الشاشة الكبيرة، اتنين على التابلت، واحد على الموبايل، من غير ولا media query.

ودول بالظبط اللي بيخلّوا الـ Grid هو الاختيار الأول لتخطيط الصفحات في المواقع الحديثة. الدرس ده بيعلّمك الاتنين.

> [!analogy] التشبيه
> الـ `grid-template-areas` زي **خريطة معمارية** بتكتب عليها «هنا الصالة، هنا المطبخ، هنا الحمّام»، وبعدين كل أوضة بتروح مكانها. والـ `auto-fit` زي **ترابيزة مرنة**: بتحط عليها أكبر عدد ممكن من الأطباق بالحجم المناسب، ولو الترابيزة صغرت بتنقص طبق وبتكبّر الباقي.

## 🗺️ ١) grid-template-areas: تخطيط بالأسماء

بتسمّي كل منطقة بـ `grid-area` على العنصر، وبترسم الشبكة بنص:

```css
.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  min-height: 100vh;
}
header { grid-area: header; }
aside  { grid-area: sidebar; }
main   { grid-area: main; }
footer { grid-area: footer; }
```

+ كل سطر نصي بيمثّل **صف**، وكل كلمة جواه **عمود**.
+ تكرار الاسم (`header header`) معناه إن المنطقة **بتمتد** على الخانتين.
+ النقطة `.` بتمثّل خانة فاضية.
+ لازم المناطق تكون **مستطيلة** (مينفعش شكل L).

```html live h=300
<style>
  .page {
    display: grid; gap: 6px; height: 260px;
    grid-template-columns: 90px 1fr;
    grid-template-rows: 40px 1fr 36px;
    grid-template-areas:
      "header header"
      "side   main"
      "footer footer";
  }
  .page > * { padding: 8px; border-radius: 6px; }
  header { grid-area: header; background: #818cf8; color: white; }
  aside  { grid-area: side;   background: #fde68a; }
  main   { grid-area: main;   background: #bbf7d0; }
  footer { grid-area: footer; background: #94a3b8; color: white; }
</style>
<div class="page">
  <header>Header</header>
  <aside>Side</aside>
  <main>Main</main>
  <footer>Footer</footer>
</div>
```

الجمال: لو عايز تعيد ترتيب الصفحة على الموبايل، بتغيّر نص `grid-template-areas` بس (هنعمله في درس الـ media queries) من غير ما تلمس الـ HTML.

## 🔄 ٢) شبكة متجاوبة: auto-fit و minmax

أهم تكنيك في الـ Grid الحديث:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
```

اقرأه كده: «**اعمل أكبر عدد أعمدة ممكن، كل عمود على الأقل ٢٠٠ بكسل وعلى الأكتر ياخد حصة متساوية من الباقي**».

+ **`minmax(200px, 1fr)`**: العمود مينزلش عن ٢٠٠ ولا يتمدّد لو في مساحة.
+ **`auto-fit`**: المتصفح بيحسب كام عمود بيتحمّل في العرض الحالي، وبيعمل العدد ده.
+ لما الشاشة تضيق بيقل عدد الأعمدة (٣ ← ٢ ← ١) **من غير media queries**.

```html live h=300
<style>
  .cards { display: grid; gap: 10px;
           grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); }
  .cards div { background: #f9a8d4; padding: 22px 0; text-align: center;
               border-radius: 8px; font-weight: bold; }
</style>
<div class="cards">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
<p>غيّر عرض النافذة أو اتفرّج على النتيجة في عرض الصفحة</p>
```

### auto-fit ضد auto-fill

الاتنين بيعملوا أعمدة بحسب المساحة. الفرق لما **العناصر قليلة**:

+ **`auto-fit`**: لو فيه عمودين بس من ٣ ممكنين، العمودين **بيتمدّدوا** ياخدوا كل العرض. (الأشهر.)
+ **`auto-fill`**: بيحتفظ **بالأعمدة الفاضية** فالعناصر القليلة بتفضل بحجمها.

## ↕️ ٣) تحكم أدق في الصفوف

```css
.cards {
  grid-auto-rows: minmax(120px, auto);  /* على الأقل 120 ويكبر مع المحتوى */
}
.feed {
  grid-auto-flow: dense;                 /* ملّا الفراغات بالعناصر الأصغر */
}
```

+ **`minmax(120px, auto)`** على الصفوف: حد أدنى لارتفاع الكارت من غير ما يقص المحتوى الطويل.
+ **`grid-auto-flow: dense`**: لو عنصر كبير (`span 2`) سابا فراغ، يملّاه بعنصر أصغر جاي بعده.

### الكروت المتساوية الارتفاع

ميزة مجانية في الـ Grid: **كل الكروت في الصف الواحد بياخدوا نفس الارتفاع** (أطول واحد) من غير ما تعمل حاجة. وده كان مشكلة في الطرق القديمة.

## 🧱 ٤) شبكة جوه شبكة

أي عنصر في الشبكة ممكن يبقى هو نفسه `display: grid` (أو flex) علشان ينظّم محتواه:

```css
.card {
  display: grid;
  gap: 8px;
  grid-template-rows: auto 1fr auto;   /* عنوان، محتوى بيتمدّد، زرار */
}
```

الكارت ده الزرار بتاعه دايماً في آخر الكارت حتى لو النصوص بأطوال مختلفة. (الـ Grid للتخطيط الكبير، والـ Flexbox داخل المكوّنات الصغيرة.)

## ⚖️ ٥) Flexbox ولا Grid؟

| الحالة | الأنسب |
|---|---|
| شريط تنقل، صف أزرار، توسيط عنصر | **Flexbox** |
| صف أو عمود واحد والمحتوى هو اللي بيحدد الحجم | **Flexbox** |
| تخطيط صفحة كامل (header, sidebar, main) | **Grid** |
| معرض كروت أو صور بأعمدة منتظمة | **Grid** |
| عايز محاذاة في الاتجاهين مع بعض | **Grid** |

مش لازم تختار واحد: الاتنين بيتكاملوا. الأغلب صفحة بـ Grid للتخطيط العام، وجوّاها مكوّنات بـ Flexbox.

## 🛠️ جرّب بنفسك

:::try css title="تخطيط الصفحة بالأسماء" h=360
اكتب على `.page`: `display: grid`، وعمودين `100px 1fr`، وتخطيط بالأسماء (header فوق على العرضين، side و main تحته جنب بعض، footer تحت على العرضين)، وربط كل عنصر بـ `grid-area`.
---html
<style>
  .page { width: 400px; }
  .page > * { height: 40px; }
</style>
<div class="page">
  <header>Header</header>
  <aside>Side</aside>
  <main>Main</main>
  <footer>Footer</footer>
</div>
---starter
/* اكتب قواعدك هنا */

---tests
الـ header على العرض كله :: rect('header').width === 400
الـ side عرضه 100px :: rect('aside').width === 100
الـ main ياخد الباقي 300px :: rect('main').width === 300
الـ side و main جنب بعض :: rect('aside').top === rect('main').top
الـ header فوق والفوتر تحت :: rect('header').bottom <= rect('aside').top + 1 && rect('footer').top >= rect('aside').bottom - 1
الـ footer على العرض كله :: rect('footer').width === 400
---solution
.page {
  display: grid;
  grid-template-columns: 100px 1fr;
  grid-template-areas:
    "header header"
    "side main"
    "footer footer";
}
header { grid-area: header; }
aside { grid-area: side; }
main { grid-area: main; }
footer { grid-area: footer; }
---hint
اسم المنطقة في `grid-template-areas` لازم يطابق اسم `grid-area` على العنصر. وتكرار الاسم (`header header`) بيمدّه على العمودين.
:::

:::try css title="شبكة متجاوبة" h=340
الـ `.cards` عرضه `640px` وفيه ٤ كروت. اكتب:

`display: grid` و`grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` و`gap: 10px`. المفروض يطلعوا ٣ أعمدة، والكارت الرابع ينزل صف جديد.
---html
<style>
  .cards { width: 640px; }
  .cards div { background: #f9a8d4; height: 50px; }
</style>
<div class="cards">
  <div id="k1"></div><div id="k2"></div>
  <div id="k3"></div><div id="k4"></div>
</div>
---starter
/* اكتب قاعدة .cards هنا */

---tests
الحاوية grid :: css('.cards', 'display') === 'grid'
أول ٣ كروت في صف :: rect('#k1').top === rect('#k3').top
الكارت الرابع نزل صف جديد :: rect('#k4').top > rect('#k1').bottom
الأعمدة بتتمدّد (مش 200) :: rect('#k1').width > 200
عرض الكارت = (640 - 20) / 3 :: Math.abs(rect('#k1').width - 206.67) < 1
---solution
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
}
---hint
في ٦٤٠ بكسل بيتحمّل ٣ أعمدة على الأقل ٢٠٠ كل واحد (٦٠٠ + ٢٠ gap). والـ `1fr` بيوزّع الباقي.
:::

## 🔍 أخطاء شائعة

### ١) اسم المنطقة غلط أو ناقص

```css bad
.page { grid-template-areas: "header header" "sidebar main"; }
aside { grid-area: side; }   /* مش موجودة: الاسم sidebar */
```

الأسماء لازم تتطابق بالظبط (حروفاً)، وإلا العنصر ميتحطش.

### ٢) مناطق مش مستطيلة

```css bad
grid-template-areas:
  "a a"
  "a b";   /* a على شكل L: ممنوع */
```

المنطقة لازم تكون مستطيل كامل.

### ٣) auto-fit مع عرض أدنى كبير

`minmax(300px, 1fr)` على موبايل ٣٢٠ بكسل ممكن يعمل scroll أفقي بسبب الـ padding. استخدم `minmax(min(100%, 250px), 1fr)` أو قلّل الرقم.

### ٤) نسيان عدد الصفوف في الـ areas

كل سطر لازم فيه **نفس عدد الأعمدة**، وإلا الكود مش بيشتغل.

### ٥) استخدام Grid لكل حاجة

مش كل شريط أو صف أزرار محتاج Grid. لو بُعد واحد، Flexbox أبسط.

## ✅ ملخص

+ `grid-template-areas` بترسم الصفحة بالأسماء، وبتربطها بـ `grid-area` على العناصر.
+ `repeat(auto-fit, minmax(200px, 1fr))` شبكة متجاوبة من غير media queries.
+ `auto-fit` بيمدّد العناصر، و`auto-fill` بيحتفظ بالأعمدة الفاضية.
+ `grid-auto-rows: minmax(120px, auto)` حد أدنى للارتفاع من غير قص المحتوى.
+ كروت الصف الواحد بتتساوى في الارتفاع تلقائياً.
+ Grid للتخطيط الكبير، وFlexbox للمكوّنات الصغيرة، وبيتكاملوا.

## quiz

### إيه اللي بيعمله تكرار الاسم في `"header header"`؟
- [ ] خطأ في الكود
- [x] بيمدّ المنطقة على العمودين
- [ ] بيخفي المنطقة
- [ ] بيعمل المنطقة مرتين

الاسم المكرر بيعمل منطقة بتمتد على أكتر من خانة.

### أنهي سطر بيعمل شبكة متجاوبة من غير media queries؟
- [ ] `grid-template-columns: 1fr 1fr 1fr`
- [x] `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`
- [ ] `grid-template-columns: auto`
- [ ] `display: responsive-grid`

بيحسب عدد الأعمدة حسب المساحة المتاحة.

### إيه اللي بيعمله `minmax(200px, 1fr)`؟
- [ ] بيثبّت العمود على 200px
- [x] العمود مينزلش عن 200px ويتمدّد لحد حصة 1fr
- [ ] بيخلّي العمود 1 بكسل
- [ ] بيمنع التمدّد

حد أدنى ٢٠٠ وأقصى `1fr`.

### إيه الفرق بين `auto-fit` و`auto-fill`؟
- [ ] مفيش فرق
- [x] `auto-fit` بيمدّد العناصر تملّا الصف لما تكون قليلة، و`auto-fill` بيحتفظ بالأعمدة الفاضية
- [ ] `auto-fit` للصفوف و`auto-fill` للأعمدة
- [ ] `auto-fill` أحدث

بيفرق لما عدد العناصر أقل من عدد الأعمدة الممكنة.

### مين الأنسب لشريط تنقل بسيط؟
- [x] Flexbox
- [ ] Grid ضروري
- [ ] float
- [ ] position: absolute

صف واحد (بُعد واحد) يناسب Flexbox.
