---
id: fluid-modern-units
type: lesson
title: الوحدات المرنة والدوال الحديثة
summary: بتستخدم clamp و min و max و calc علشان خطوط ومسافات وعروض بتتأقلم لوحدها من غير media queries، وتعرف وحدات dvh و ch، وتتعرّف على الـ Container Queries اللي بتخلّي المكوّن يستجيب لحجم أبوه.
time: 22
level: متوسط
tags: clamp, min, max, calc, vw, dvh, ch, container-queries, fluid-typography
---

## 🧭 فكرة الدرس

الـ media queries ممتازة، لكنها بتحط **قفزات**: الخط ١٦ بكسل لحد عرض معيّن وفجأة يبقى ٢٠. كل ما تضيف breakpoints الكود بيطول. فيه طريقة أنعم: **قيم بتتغيّر بسلاسة** مع حجم الشاشة، بحد أدنى وحد أقصى، في سطر واحد من غير ولا media query.

الدوال الحديثة `clamp()` و`min()` و`max()` و`calc()` هي اللي بتعمل كده. وبعدين هنتعرّف على أداة ثورية: **Container Queries**: بدل ما المكوّن (كارت مثلاً) يسأل «الشاشة كلها عرضها كام؟»، بيسأل «**أبويا** عرضه كام؟» فيتصرف صح في أي مكان تحطه فيه.

> [!analogy] التشبيه
> الـ media query زي **ترموستات الشقة**: بيقيس حرارة الشقة كلها. الـ `clamp()` زي **سخان بمنظّم**: بيرفع الحرارة بالتدريج بس مبيعدّيش حد أدنى ولا أقصى. والـ container query زي **سخان لكل أوضة**: كل أوضة بتتصرف حسب حجمها.

## 🧮 ١) calc(): حسابات بوحدات مختلفة

بتحسب بين وحدات مختلفة (حاجة مستحيلة في CSS العادي):

```css
.main  { width: calc(100% - 240px); }      /* الباقي بعد sidebar */
.hero  { height: calc(100vh - 64px); }     /* شاشة كاملة ناقص الهيدر */
.box   { padding: calc(1rem + 2vw); }
```

+ المسافات حوالين `+` و`-` **إجبارية**: `calc(100% - 20px)` صح، و`calc(100%-20px)` غلط.
+ `*` و`/` من غير مسافات إجبارية، لكن واحد منهم لازم يكون رقم من غير وحدة.

## 📉 ٢) min() و max()

+ **`min(أ, ب)`**: يختار **الأصغر** (يعني «أقصى حد»).
+ **`max(أ, ب)`**: يختار **الأكبر** (يعني «أدنى حد»).

```css
.container {
  width: min(100% - 32px, 960px);   /* ياخد العرض كله ناقص ٣٢ لحد ٩٦٠ بالكتير */
  margin-inline: auto;
}
.text { font-size: max(1rem, 2.5vw); }   /* مينزلش عن ١rem */
```

مثال الـ `container` ده بيستبدل `max-width` وحشو جانبي في سطر واحد. على شاشة ٥٠٠ بياخد ٤٦٨، وعلى شاشة ١٥٠٠ بيتوقف عند ٩٦٠.

## 🎚️ ٣) clamp(): حد أدنى، مفضّل، وحد أقصى

أقوى دالة. ٣ قيم: `clamp(الأدنى, المفضّل, الأقصى)`:

```css
h1 {
  font-size: clamp(1.75rem, 5vw, 3rem);
}
```

المتصفح بيحسب `5vw` (٥٪ من عرض الشاشة) لكن **مبينزلش عن ١.٧٥rem ولا بيعدّي ٣rem**. يعني:

+ شاشة ٣٢٠: `5vw` = ١٦ بكسل، أقل من الأدنى ← الخط **٢٨** (١.٧٥rem).
+ شاشة ٦٠٠: `5vw` = ٣٠ ← الخط **٣٠** (بين الحدين).
+ شاشة ١٢٠٠: `5vw` = ٦٠، أكبر من الأقصى ← الخط **٤٨** (٣rem).

يعني خط **بيكبر بسلاسة** مع الشاشة وبيتوقف عند حدّين، وكل ده من غير media queries. اسمه **Fluid Typography** (خطوط مرنة).

```html live h=190
<style>
  h1 { font-size: clamp(1.25rem, 6vw, 2.5rem); margin: 0; }
  p { font-size: clamp(0.95rem, 2.2vw, 1.15rem); }
</style>
<h1>عنوان بيكبر بسلاسة</h1>
<p>وفقرة بتتحرك بلطف بين حدّين، من غير media query.</p>
```

ونفس الفكرة تنفع للمسافات:

```css
.section { padding: clamp(24px, 6vw, 80px) 16px; }
.cards   { gap: clamp(12px, 2vw, 32px); }
```

> [!tip] دايماً استخدم rem في الأدنى والأقصى
> لو كتبت `clamp(24px, 5vw, 48px)` وعدّل المستخدم حجم الخط في متصفحه، الخط مش هيتأثر. وبـ `rem` بيحترم تفضيله. والـ `vw` لوحده في المنتصف مش بيحترم، علشان كده بنخلّي الحدّين بـ rem.

## 📐 ٤) وحدات الشاشة والخط

| الوحدة | معناها |
|---|---|
| `vw` / `vh` | ١٪ من عرض / ارتفاع الشاشة |
| `dvh` | ١٪ من ارتفاع الشاشة **الفعلي** (على الموبايل بيتأقلم مع شريط العنوان اللي بيظهر ويختفي) |
| `svh` / `lvh` | أصغر / أكبر ارتفاع ممكن للشاشة |
| `ch` | عرض حرف `0` في الخط الحالي |
| `rem` / `em` | نسبة لحجم الخط (اتعلمناها) |

+ **`100vh` على الموبايل** كانت مشكلة: بتتجاهل شريط عنوان المتصفح فبتبقى أكبر من الشاشة المرئية. استخدم **`100dvh`** (أو `min-height: 100svh`) لصفحة بحجم الشاشة.
+ **`ch`** مفيدة جداً لعرض النص: `max-width: 65ch` بتحدد عرض فقرة بنحو ٦٥ حرف، وده أنسب عرض للقراءة المريحة.

```css
.article p {
  max-width: 65ch;
}
.hero {
  min-height: 100dvh;
}
```

## 📦 ٥) Container Queries

الـ media query بتسأل عن **الشاشة**. لكن كارت ممكن يتحط في عمود جانبي ضيق أو في منطقة واسعة، والشاشة نفسها عرضها واحد! الـ **container query** بتخلّي المكوّن يسأل **أبوه**:

```css
.card-wrap {
  container-type: inline-size;   /* ده حاوية بتتقاس */
}

.card {
  display: grid;                 /* الأساس: عمود واحد */
  gap: 12px;
}

@container (min-width: 400px) {
  .card {
    grid-template-columns: 120px 1fr;   /* لو الحاوية 400 أو أكتر: عمودين */
  }
}
```

+ علّم الأب بـ `container-type: inline-size`.
+ اكتب `@container (min-width: ...)` زي الـ media query بالظبط، بس الشرط على **عرض الأب** مش الشاشة.
+ النتيجة: نفس الكارت بيتحوّل لصف أفقي لو في مكان واسع، ولعمود لو في مكان ضيق، **في أي صفحة**، من غير ما تعرف الشاشة.

```html live h=300
<style>
  .wrap { container-type: inline-size; border: 2px dashed #94a3b8;
          margin-bottom: 12px; padding: 8px; }
  .card { display: grid; gap: 8px; }
  .card .img { height: 50px; background: #818cf8; border-radius: 8px; }
  @container (min-width: 300px) {
    .card { grid-template-columns: 90px 1fr; align-items: center; }
  }
</style>
<div class="wrap" style="width: 380px">
  <div class="card"><div class="img"></div><div>مكان واسع: أفقي</div></div>
</div>
<div class="wrap" style="width: 200px">
  <div class="card"><div class="img"></div><div>مكان ضيق: عمودي</div></div>
</div>
```

نفس الكود، والنتيجتين مختلفين حسب عرض كل حاوية. ده بيخلّي المكوّنات **قابلة لإعادة الاستخدام** فعلاً.

## 🛠️ جرّب بنفسك

:::try css title="خط مرن بـ clamp" h=300
اكتب على `h1` حجم خط بـ `clamp(1.5rem, 5vw, 3rem)` (من ٢٤ لـ ٤٨ بكسل، مفضّل ٥٪ من العرض).
---html
<h1>عنوان مرن</h1>
---starter
h1 { margin: 0; }

---tests
على موبايل ضيق (320) الخط في الحد الأدنى 24px @320 :: css('h1', 'font-size') === '24px'
على شاشة 600 الخط 5vw يعني 30px @600 :: css('h1', 'font-size') === '30px'
على شاشة 800 الخط 40px @800 :: css('h1', 'font-size') === '40px'
على شاشة عريضة (1400) الخط في الحد الأقصى 48px @1400 :: css('h1', 'font-size') === '48px'
---solution
h1 {
  margin: 0;
  font-size: clamp(1.5rem, 5vw, 3rem);
}
---hint
الـ clamp بتاخد ٣ قيم مفصولة بفاصلة: الأدنى والمفضّل والأقصى. والـ `vw` في النص.
:::

:::try css title="عرض بـ min و calc" h=340
اكتب:

1. `.container`: عرضه `min(100% - 32px, 960px)` وفي نص الصفحة (`margin-inline: auto`).
2. `.main` عرضه `calc(100% - 240px)` (جوه أب عرضه 600).
---html
<style>
  body { margin: 0; }
</style>
<div class="container" id="c">حاوية</div>
<div style="width: 600px">
  <div class="main" id="m">الرئيسي</div>
</div>
---starter
/* اكتب قواعدك هنا */

---tests
على شاشة 500 الحاوية ٣٢ أقل من العرض @500 :: rect('#c').width === 468
على شاشة 1400 الحاوية بتتوقف عند 960 @1400 :: rect('#c').width === 960
الحاوية في النص @1400 :: Math.abs(rect('#c').left - (doc.documentElement.clientWidth - rect('#c').right)) < 1
الـ main عرضه 360 يعني 600 ناقص 240 :: rect('#m').width === 360
---solution
.container {
  width: min(100% - 32px, 960px);
  margin-inline: auto;
}
.main { width: calc(100% - 240px); }
---hint
الـ `min()` بتاخد الأصغر بين `100% - 32px` و`960px`. وفي الـ `calc` لازم مسافات حوالين `-`.
:::

:::try css title="Container Query" h=360
الكارت `.card` جوه حاوية عرضها `500px`. اكتب:

1. `.wrap`: `container-type: inline-size`.
2. الأساس: `.card` يبقى `display: grid` و`gap: 10px` (عمود واحد).
3. `@container (min-width: 400px)`: `.card` يبقى عمودين `120px 1fr`.
---html
<div class="wrap" style="width: 500px">
  <div class="card">
    <div class="img" id="i" style="height: 40px; background: #818cf8"></div>
    <div class="txt" id="t">النص</div>
  </div>
</div>
---starter
/* اكتب قواعدك هنا */

---tests
الحاوية معلّمة كـ container :: css('.wrap', 'container-type') === 'inline-size'
الصورة والنص جنب بعض (الحاوية 500 أكبر من 400) :: rect('#i').top === rect('#t').top
عرض عمود الصورة 120px :: rect('#i').width === 120
فيه container query :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /^@container/.test(r.cssText))
---solution
.wrap { container-type: inline-size; }
.card {
  display: grid;
  gap: 10px;
}
@container (min-width: 400px) {
  .card { grid-template-columns: 120px 1fr; }
}
---hint
الـ `.wrap` لازم تتعلّم `container-type: inline-size` علشان تتقاس. وبعدها `@container (min-width: 400px)` بتسأل عن عرضها.
:::

## 🔍 أخطاء شائعة

### ١) مسافات ناقصة في calc

```css bad
.box { width: calc(100%-20px); }
```

```css good
.box { width: calc(100% - 20px); }
```

### ٢) clamp بالـ px فقط

الخط بـ `px` في الأدنى والأقصى مبيحترمش تكبير الخط في المتصفح. استخدم `rem`.

### ٣) تغيير ترتيب الحدود في clamp

```css bad
font-size: clamp(3rem, 5vw, 1.5rem);   /* الأدنى أكبر من الأقصى */
```

الترتيب: أدنى ← مفضّل ← أقصى.

### ٤) 100vh على موبايل

بتعدّي الشاشة المرئية بسبب شريط العنوان. استخدم `100dvh`.

### ٥) نسيان container-type

`@container` مبيشتغلش من غير ما أب العنصر يتعلّم `container-type: inline-size`.

## ✅ ملخص

+ `calc()` بتحسب بين وحدات مختلفة (مسافات حوالين `+` و`-`).
+ `min()` أقصى حد، و`max()` أدنى حد، و`clamp(أدنى, مفضّل, أقصى)` الاتنين مع بعض.
+ `font-size: clamp(1.5rem, 5vw, 3rem)` خط مرن من غير media queries.
+ `min(100% - 32px, 960px)` حاوية بحد أقصى وهوامش من سطر واحد.
+ `dvh` للشاشة الكاملة على الموبايل، و`ch` لعرض النص المريح.
+ Container Queries: المكوّن بيتصرف حسب عرض أبوه مش الشاشة.

## quiz

### إيه اللي بيعمله `clamp(1rem, 4vw, 2rem)`؟
- [ ] بيثبّت الخط على 4vw
- [x] بيخلّي الخط 4vw بس مينزلش عن 1rem ولا يعدّي 2rem
- [ ] بيجمع الأرقام
- [ ] بيعمل الخط 3 أحجام

الأدنى والمفضّل والأقصى.

### أنهي سطر صح؟
- [ ] `width: calc(100%-20px)`
- [x] `width: calc(100% - 20px)`
- [ ] `width: calc 100% - 20px`
- [ ] `width: (100% - 20px)`

المسافات حوالين `-` إجبارية.

### `min(100% - 32px, 960px)` على شاشة عرضها 1500 بتساوي؟
- [ ] 1468
- [x] 960px
- [ ] 32px
- [ ] 1500

بياخد الأصغر، و٩٦٠ أصغر من ١٤٦٨.

### ليه `100dvh` أحسن من `100vh` على الموبايل؟
- [ ] لأنه أسرع
- [x] لأنه بيراعي شريط العنوان المتغيّر فمبيعدّيش الشاشة المرئية
- [ ] لأنه بيشتغل على الديسكتوب بس
- [ ] لأنه أكبر

الـ `dvh` هو ارتفاع الشاشة الفعلي المتاح.

### الفرق بين container query وmedia query؟
- [ ] مفيش فرق
- [x] الأولى بتقيس عرض الأب (الحاوية)، والتانية بتقيس الشاشة
- [ ] الأولى للطباعة
- [ ] الأولى أقدم

بتخلّي المكوّن مستقل عن حجم الشاشة.
