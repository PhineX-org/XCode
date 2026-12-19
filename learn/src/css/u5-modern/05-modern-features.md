---
id: modern-features
type: lesson
title: ميزات CSS الحديثة
summary: بتتعلّم التعشيش (nesting) و :is و :has و aspect-ratio والخصائص المنطقية و color-mix و scroll-snap، وتستخدمهم بأمان مع @supports.
time: 26
level: متوسط
tags: nesting, has, is, where, aspect-ratio, logical-properties, color-mix, scroll-snap, supports
---

## 🧭 فكرة الدرس

CSS اتغيّرت كتير في آخر ٣ سنين. حاجات كنا بنحتاج لها JavaScript أو Sass أو حيل غريبة بقت **سطر واحد**: تعشيش القواعد جوه بعض، واختيار الأب بناءً على أولاده، وتثبيت نسبة العرض للارتفاع، وخلط الألوان. كلها بتشتغل في كل المتصفحات الحديثة دلوقتي (كروم وسفاري وفايرفوكس وإيدج).

الدرس ده جولة سريعة على أهم الميزات دي، مع تمارين تثبّت كل واحدة، وفي الآخر هنعرف إزاي نستخدم ميزة **جديدة** من غير ما نكسر متصفح قديم.

> [!analogy] التشبيه
> زي ما الموبايل الجديد جاله ميزات (بصمة، كاميرا بتقرا النص)، CSS كمان اتحدّثت. ومش لازم تستخدمهم كلهم على طول، لكن لازم تعرف إنهم موجودين علشان متكتبش كود طويل لحاجة بقت سطر.

## 🪆 ١) التعشيش (Nesting)

زمان كنت بتكرر اسم الكلاس في كل قاعدة:

```css
.card { padding: 16px; }
.card h3 { margin: 0; }
.card .more { color: #4f46e5; }
.card:hover { box-shadow: 0 8px 20px rgba(0, 0, 0, .15); }
```

دلوقتي بتكتب القواعد **جوه** بعض:

```css
.card {
  padding: 16px;

  h3 { margin: 0; }
  .more { color: #4f46e5; }

  &:hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, .15);
  }
}
```

+ القاعدة اللي جوه `.card` بتتطبّق على العناصر اللي جوه `.card` بس (زي `.card h3`).
+ علامة **`&`** معناها «العنصر الأب نفسه». بنستخدمها لما نعدّل على الأب نفسه: `&:hover` و`&.active` و`&::before`.
+ بتقلّل التكرار وبتجمّع كل ما يخص الكومبوننت في مكان واحد. وتقدر تعشّش `@media` كمان جوه القاعدة:

```css
.card {
  padding: 12px;

  @media (min-width: 700px) {
    padding: 24px;
  }
}
```

> [!tip] متعشّش كتير
> أكتر من ٢-٣ مستويات بيخلّي الكود صعب في القراءة وبيزوّد الـ specificity. عشّش للكومبوننت الواحد بس.

## 🎯 ٢) :is() و :where()

بتجمّع مجموعة محدّدات في واحد، من غير تكرار:

```css
/* من غير */
.article h1, .article h2, .article h3 { color: #312e81; }

/* مع :is */
.article :is(h1, h2, h3) { color: #312e81; }
```

الفرق بين الاتنين في **قوة الـ specificity**:

+ **`:is()`** بياخد قوة **أقوى** محدّد جواه.
+ **`:where()`** قوته **صفر دايماً**. ممتازة للـ reset وللأساسيات اللي عايز أي حد يقدر يعدّلها بسهولة من غير ما يحتاج `!important`.

```css
:where(ul, ol) { padding-inline-start: 1.25rem; }   /* سهل تتجاوزه */
```

## 🔍 ٣) :has(): اختار الأب من أولاده

دي أكبر إضافة في السنين الأخيرة. كان مستحيل تقول «اختار الكارت **اللي فيه** صورة». دلوقتي:

```css
.post:has(img) {
  display: grid;
  grid-template-columns: 80px 1fr;
}
```

يعني `.post` اللي جواه `img` بياخد شكل عمودين، والتاني من غير صورة يفضل عادي. وبتركّب حالات بتخلّيك تستغنى عن JavaScript:

```css
.field:has(input:invalid) {            /* الخانة اللي فيها خطأ */
  border-color: #ef4444;
}

form:has(input:checked) .hint {         /* فيه حاجة متعلّمة */
  display: none;
}

.card:has(:focus-visible) {             /* لو أي حاجة جواه في focus */
  outline: 3px solid #a5b4fc;
}
```

وفيه كمان **`:focus-within`**: العنصر اللي أي ابن جواه في الـ focus. مناسب لإبراز خانة البحث كلها لما تكتب فيها.

```html live h=200
<style>
  .field { margin: 8px 0; padding: 8px 12px; border: 2px solid #e2e8f0;
           border-radius: 10px; transition: border-color .2s; }
  .field:focus-within { border-color: #6366f1; }
  .field:has(input:invalid) { border-color: #ef4444; }
  label { display: block; font: 13px sans-serif; color: #475569; }
  input { width: 100%; border: 0; outline: 0; font: 16px sans-serif;
          background: transparent; }
</style>
<div class="field">
  <label>الاسم (إجباري)</label>
  <input required placeholder="اكتب اسمك">
</div>
<div class="field">
  <label>الإيميل</label>
  <input type="email" value="ahmed@example.com">
</div>
```

اكتب في الخانة الأولى وامسحها وشوف الإطار الأحمر والنيلي.

## 📐 ٤) aspect-ratio: نسبة العرض للارتفاع

زمان كان بيتعمل بحيلة `padding-top: 56.25%` الغريبة. دلوقتي:

```css
.video { aspect-ratio: 16 / 9; width: 100%; }
.avatar { aspect-ratio: 1; width: 64px; }   /* مربع */
.thumb { aspect-ratio: 4 / 3; object-fit: cover; }
```

العنصر بيحافظ على النسبة مهما تغيّر عرضه. مفيدة جداً للصور والفيديوهات في الصفحات المتجاوبة، وبتمنع «قفزة» الصفحة لما الصورة تتحمّل.

## ↔️ ٥) الخصائص المنطقية (Logical Properties)

موقعنا عربي (RTL)، وفيه مواقع بتتعرض بالعربي والإنجليزي. لو كتبت `margin-left` و`padding-right`، لازم تعكسهم يدوي في الاتجاه التاني. الحل: خصائص **منطقية** بتتبع اتجاه الكتابة:

| الفيزيائية | المنطقية |
|---|---|
| `margin-left` / `margin-right` | `margin-inline-start` / `margin-inline-end` |
| `padding-top` / `padding-bottom` | `padding-block-start` / `padding-block-end` |
| `margin-left` + `right` معاً | `margin-inline` |
| `border-left` | `border-inline-start` |
| `top` + `bottom` + `left` + `right` | `inset` |
| `width` / `height` | `inline-size` / `block-size` |

```css
.note {
  /* ع اليمين في العربي، وع الشمال في الإنجليزي */
  border-inline-start: 4px solid #4f46e5;
  padding-inline: 14px;   /* يمين وشمال */
  margin-block: 12px;     /* فوق وتحت */
}
```

في الصفحة العربية `inline-start` هو **اليمين**. وفي صفحة إنجليزي هو الشمال، من غير ما تغيّر سطر.

## 🎨 ٦) color-mix() و accent-color

### color-mix: اخلط لونين

```css
.chip {
  background: color-mix(in srgb, #4f46e5 50%, white);
}
.btn:hover {
  background: color-mix(in srgb, var(--brand) 85%, black);
}
```

بتخلط النسبة اللي تحددها من اللون الأول مع التاني. مع المتغيّرات بتعمل درجات (أفتح وأغمق) من لون واحد من غير ما تحسبها بإيدك.

### accent-color: لون عناصر الفورم

```css
input[type="checkbox"], input[type="radio"] {
  accent-color: #4f46e5;
}
```

سطر واحد يلوّن الـ checkbox والـ radio والـ range بلون البراند، من غير ما تعمل custom checkbox.

## 🧲 ٧) scroll-snap و text-wrap

### scroll-snap: سكرول بيثبت على العناصر

شريط صور أفقي بيقف عند كل صورة، زي سلايدر من غير JavaScript:

```css
.slider {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.slider > * {
  flex: 0 0 80%;
  scroll-snap-align: center;
}
```

```html live h=140
<style>
  .slider { display: flex; gap: 10px; overflow-x: auto; direction: ltr;
            scroll-snap-type: x mandatory; padding: 4px; }
  .slide { flex: 0 0 70%; height: 90px; display: grid; place-items: center;
           border-radius: 12px; color: #fff; font: 700 20px sans-serif;
           scroll-snap-align: center; }
</style>
<div class="slider">
  <div class="slide" style="background:#4f46e5">١</div>
  <div class="slide" style="background:#db2777">٢</div>
  <div class="slide" style="background:#0d9488">٣</div>
  <div class="slide" style="background:#f59e0b">٤</div>
</div>
```

### text-wrap: balance

```css
h1, h2 { text-wrap: balance; }
```

بتوزّع كلام العنوان على السطور بالتساوي بدل ما يطلع سطر طويل وكلمة وحيدة في التاني.

## 🛡️ ٨) @supports: استخدم الجديد بأمان

لو ميزة جديدة جدًا، اكتب الأساس **للجميع** وبعدين الجديد جوه `@supports`:

```css
.post {
  display: block;                       /* للجميع */
}

@supports selector(:has(img)) {
  .post:has(img) {                      /* للي بيفهم :has */
    display: grid;
  }
}

@supports (aspect-ratio: 16 / 9) {
  .video { aspect-ratio: 16 / 9; }
}
```

والمتصفح اللي مش بيفهم الميزة بيتجاهل الجزء ده ويفضل على الأساس. ده اسمه **Progressive Enhancement**: الأساس يشتغل عند الكل، والتحسينات للي يقدر.

> [!note] الدعم
> كل ميزات الدرس ده مدعومة في كل المتصفحات الحديثة. لو شاكك في حاجة معيّنة، ابحث عنها في موقع **Can I use** قبل ما تعتمد عليها.

## 🛠️ جرّب بنفسك

:::try css title="التعشيش" h=320
حوّل القواعد لقاعدة `.card` واحدة بتعشيش جواها:

1. `h3`: `margin: 0 0 6px` ولون `#312e81`.
2. `p`: `margin: 0 0 10px` ولون `#475569`.
3. `.more`: لون `#4f46e5` وخط سميك `700`.
4. `&:hover`: ظل `0 8px 20px rgba(0, 0, 0, 0.15)`.
---html
<article class="card" id="c">
  <h3>عنوان الكارت</h3>
  <p>وصف قصير.</p>
  <a class="more" href="#">اقرأ</a>
</article>
---starter
.card {
  max-width: 280px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}
---tests
عنوان الكارت h3 :: css('#c h3', 'margin-bottom') === '6px' && css('#c h3', 'margin-top') === '0px' && colorIs('#c h3', 'color', '#312e81')
فقرة الكارت :: css('#c p', 'margin-bottom') === '10px' && colorIs('#c p', 'color', '#475569')
رابط اقرأ :: colorIs('#c .more', 'color', '#4f46e5') && Number(css('#c .more', 'font-weight')) === 700
فيه قاعدة hover بالظل :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /^\.card/.test(r.selectorText || '') && [...(r.cssRules || [])].some(n => /&:hover|:hover/.test(n.selectorText || '') && n.style.boxShadow !== ''))
استخدمت التعشيش بعلامة & :: /&\s*:hover/.test(src.css)
كل القواعد جوه قاعدة .card واحدة :: (src.css.match(/\.card\b/g) || []).length === 1
---solution
.card {
  max-width: 280px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;

  h3 {
    margin: 0 0 6px;
    color: #312e81;
  }
  p {
    margin: 0 0 10px;
    color: #475569;
  }
  .more {
    color: #4f46e5;
    font-weight: 700;
  }
  &:hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
}
---hint
القواعد اللي جوه `.card { ... }` مش محتاجة تكتب `.card` قبلها. وللـ hover على الأب نفسه استخدم `&:hover`.
:::

:::try css title=":has() و :focus-within" h=360
الفورم فيه خانتين (الأولى إجباري وفاضية فمش صحيحة). والمقالات فيها مقال بصورة ومقال من غير. اكتب:

1. `.field:has(input:invalid)`: لون الحدّ `#ef4444`.
2. `.field:focus-within`: لون الحدّ `#6366f1` (اكتبها **قبل** قاعدة `:has` علشان الخطأ يكسب).
3. `.post:has(img)`: `display: grid` و`grid-template-columns: 80px 1fr` و`gap: 12px`.
---html
<div class="field" id="f1"><input id="i1" required placeholder="الاسم"></div>
<div class="field" id="f2"><input id="i2" type="email" value="a@b.com"></div>
<article class="post" id="p1">
  <img alt="" width="80" height="60" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='60'%3E%3Crect width='80' height='60' fill='%23818cf8'/%3E%3C/svg%3E">
  <p>مقال فيه صورة</p>
</article>
<article class="post" id="p2"><p>مقال من غير صورة</p></article>
---starter
.field {
  margin: 8px 0;
  padding: 6px 10px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
}
.post {
  margin-top: 10px;
}
---tests
الخانة غير الصحيحة حدّها أحمر :: colorIs('#f1', 'border-top-color', '#ef4444')
الخانة الصحيحة حدّها لسه رمادي :: colorIs('#f2', 'border-top-color', '#e2e8f0')
المقال اللي فيه صورة grid :: css('#p1', 'display') === 'grid'
المقال بعمودين 80px وباقي :: css('#p1', 'grid-template-columns').split(' ')[0] === '80px'
المقال من غير صورة لسه block :: css('#p2', 'display') === 'block'
فيه focus-within :: /\.field:focus-within/.test(src.css)
لما الخانة تتصلّح الحدّ يرجع رمادي :: $('#i1').value = 'أحمد'; return colorIs('#f1', 'border-top-color', '#e2e8f0')
---solution
.field {
  margin: 8px 0;
  padding: 6px 10px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
}
.field:focus-within {
  border-color: #6366f1;
}
.field:has(input:invalid) {
  border-color: #ef4444;
}
.post {
  margin-top: 10px;
}
.post:has(img) {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 12px;
}
---hint
`.field:has(input:invalid) { border-color: #ef4444; }` و`.post:has(img) { display: grid; ... }`.
:::

:::try css title="aspect-ratio وخصائص منطقية وألوان" h=380
اكتب:

1. `.video`: عرضه `320px` ونسبته `aspect-ratio: 16 / 9`.
2. `.note`: `border-inline-start: 4px solid #4f46e5` و`padding-inline: 14px` و`margin-block: 12px`.
3. `.chip`: خلفية `color-mix(in srgb, #4f46e5 50%, white)`.
4. `#ck`: `accent-color: #4f46e5`.
---html
<div class="video" id="v">فيديو</div>
<p class="note" id="n">ملاحظة</p>
<span class="chip" id="chip">وسم</span>
<input type="checkbox" id="ck" checked>
---starter
.video {
  background: #0f172a;
  color: #fff;
  display: grid;
  place-items: center;
}
.chip {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
}
---tests
نسبة الفيديو 16:9 يعني الارتفاع 180 :: Math.round(rect('#v').width) === 320 && Math.round(rect('#v').height) === 180
الملاحظة: خط على بداية السطر (اليمين في العربي) :: css('#n', 'border-right-width') === '4px' && colorIs('#n', 'border-right-color', '#4f46e5')
الملاحظة: حشو يمين وشمال 14px :: css('#n', 'padding-left') === '14px' && css('#n', 'padding-right') === '14px'
الملاحظة: مسافة فوق وتحت 12px :: css('#n', 'margin-top') === '12px' && css('#n', 'margin-bottom') === '12px'
الوسم بلون ممزوج :: colorIs('#chip', 'background-color', '#a7a3f2')
استخدمت color-mix :: /color-mix\(/.test(src.css)
لون الـ checkbox :: colorIs('#ck', 'accent-color', '#4f46e5')
---solution
.video {
  width: 320px;
  aspect-ratio: 16 / 9;
  background: #0f172a;
  color: #fff;
  display: grid;
  place-items: center;
}
.note {
  border-inline-start: 4px solid #4f46e5;
  padding-inline: 14px;
  margin-block: 12px;
}
.chip {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: color-mix(in srgb, #4f46e5 50%, white);
}
#ck {
  accent-color: #4f46e5;
}
---hint
`color-mix(in srgb, #4f46e5 50%, white)` بتخلط نص اللون النيلي مع الأبيض. و`aspect-ratio: 16 / 9` من غير ما تكتب الارتفاع.
:::

## 🔍 أخطاء شائعة

### ١) نسيان & في التعشيش عند الـ hover

```css bad
.card {
  :hover { color: red; }     /* معناها: أي ابن في hover */
}
```

```css good
.card {
  &:hover { color: red; }
}
```

### ٢) تعشيش عميق

أكتر من ٣ مستويات بيعمل كود صعب القراءة وقوة specificity عالية بدون داعي.

### ٣) :has() ثقيلة لو بتغطّي الصفحة كلها

استخدمها على كومبوننتس محدّدة (`.field:has(...)`) مش `body:has(...)` في كل حاجة.

### ٤) اللخبطة بين margin-left والمنطقية

لو الصفحة عربية والمطلوب «مسافة بعد الأيقونة»، استخدم `margin-inline-start`، وتشتغل صح في الاتجاهين.

### ٥) الاعتماد على ميزة جديدة من غير بديل

استخدم `@supports` وخلّي الأساس شغّال لكل المتصفحات.

## ✅ ملخص

+ **التعشيش**: القواعد جوه بعض، و`&` معناها الأب نفسه (`&:hover`).
+ **`:is()`** بتجمّع محدّدات، و**`:where()`** نفسها بس بقوة صفر.
+ **`:has()`** بتختار الأب بناءً على أولاده (`.post:has(img)`). و**`:focus-within`** لما أي ابن في focus.
+ **`aspect-ratio: 16 / 9`** بتثبّت النسبة.
+ **الخصائص المنطقية** (`margin-inline`, `padding-block`, `inset`) بتتبع اتجاه الكتابة.
+ **`color-mix()`** و**`accent-color`** للألوان وعناصر الفورم.
+ **`scroll-snap`** لسلايدر من غير JS، و**`text-wrap: balance`** لعناوين متوازنة.
+ **`@supports`** علشان تستخدم الجديد بأمان.

## quiz

### إيه معنى `&` في `.card { &:hover { ... } }`؟
- [ ] أي عنصر في الصفحة
- [x] العنصر الأب نفسه (`.card`)
- [ ] «و» بين محدّدين
- [ ] ابن العنصر

علشان كده `&:hover` معناها `.card:hover`.

### إيه الفرق بين `:is()` و`:where()`؟
- [ ] مفيش فرق
- [x] `:where()` قوة الـ specificity بتاعتها صفر، و`:is()` بتاخد أقوى محدّد جواها
- [ ] `:is()` للألوان بس
- [ ] `:where()` أقدم

`:where()` ممتازة للأساسيات القابلة للتعديل بسهولة.

### إيه اللي بيعمله `.post:has(img)`؟
- [ ] بيختار الصورة جوه المقال
- [x] بيختار المقال اللي جواه صورة
- [ ] بيمنع الصور
- [ ] بيختار المقال اللي قبل الصورة

الـ `:has()` هي «محدّد الأب».

### أنهي سطر بيثبّت نسبة العنصر على 16:9؟
- [ ] `ratio: 16/9`
- [x] `aspect-ratio: 16 / 9`
- [ ] `width: 16 / 9`
- [ ] `scale: 16 / 9`

والارتفاع بيتحسب لوحده من العرض.

### ليه `margin-inline-start` أحسن من `margin-right` في موقع بيتعرض بلغتين؟
- [ ] لأنه أسرع
- [x] لأنه بيتبع اتجاه الكتابة، فبيشتغل صح في العربي والإنجليزي من غير تعديل
- [ ] لأنه أقصر
- [ ] لأنه بيشتغل على الموبايل بس

في العربي بداية السطر هي اليمين، وفي الإنجليزي الشمال.
