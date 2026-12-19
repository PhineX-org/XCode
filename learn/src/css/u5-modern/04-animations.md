---
id: animations
type: lesson
title: الـ Animations و @keyframes
summary: بتعمل حركات بتشتغل لوحدها وتتكرر على أكتر من خطوة: ظهور تدريجي، وسبينر، ونقط تحميل بتنط، وتتحكم في المدة والتكرار والاتجاه والتوقف.
time: 26
level: متوسط
tags: animation, keyframes, infinite, animation-delay, fill-mode, spinner, stagger
---

## 🧭 فكرة الدرس

الـ transition بيحرّك من حالة **A** لحالة **B** لما حاجة تتغيّر (hover مثلاً). لكن لو عايز حركة **بتشتغل لوحدها** أول ما الصفحة تفتح، أو **بتتكرر** للأبد (سبينر تحميل، أو نبض)، أو فيها **أكتر من محطة** (ينط لفوق وينزل ويطلع تاني)؟ هنا بنستخدم **الـ animation**.

الفكرة من جزئين:

1. **`@keyframes`**: بتكتب فيها «سيناريو» الحركة: عند البداية العنصر يبقى كده، وعند النص كده، وعند النهاية كده.
2. **`animation`**: بتقول على أنهي عنصر تشغّل السيناريو ده، ومدّته وتكراره.

> [!analogy] التشبيه
> الـ `@keyframes` زي **سيناريو فيلم** مكتوب فيه المشاهد. والـ `animation` زي **المخرج** اللي بيقول للممثل: «اشتغل السيناريو ده في ٣ ثواني، وكرّره للأبد، وابدأ بعد ثانيتين».

## 🎬 ١) السيناريو: @keyframes

```css
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

+ `fadeUp` اسم بتختاره بنفسك (من غير مسافات).
+ **`from`** هي البداية (٠٪) و**`to`** هي النهاية (١٠٠٪).
+ لو عايز محطات في النص استخدم النسب المئوية: `0%` و`50%` و`100%`:

```css
@keyframes bounce {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}
```

وبعد كده بتشغّله على أي عنصر بـ `animation`:

```css
.card {
  animation: fadeUp 0.6s ease-out;
}
```

والمتصفح بيملى الفراغ بين المحطات لوحده (زي الـ transition بالظبط).

## 🎛️ ٢) خصائص الـ animation

الـ `animation` اختصار لعدة خصائص، وكل واحدة ليها دور:

| الخاصية | وظيفتها |
|---|---|
| `animation-name` | اسم الـ keyframes |
| `animation-duration` | مدة دورة واحدة (`2s`) |
| `animation-timing-function` | منحنى السرعة (`ease`, `linear`...) |
| `animation-delay` | استنى قد إيه قبل ما تبدأ |
| `animation-iteration-count` | عدد المرات (`3`) أو `infinite` للأبد |
| `animation-direction` | `normal` أو `reverse` أو `alternate` (رايح جاي) |
| `animation-fill-mode` | إيه حال العنصر **قبل** البداية و**بعد** النهاية |
| `animation-play-state` | `running` أو `paused` |

```css
.dot {
  animation: bounce 0.6s ease-in-out 0.2s infinite alternate;
  /*         الاسم  المدة  المنحنى    تأخير  التكرار   الاتجاه */
}
```

### الـ fill-mode: إيه اللي بيحصل قبل وبعد؟

دي أكتر خاصية بتلخبط المبتدئين. الحركة بعد ما تخلص **بترجع العنصر لشكله الأصلي** (ما قبل الأنيميشن). وكمان لو فيه `delay`، العنصر بيفضل بشكله الأصلي لحد ما تبدأ.

+ **`forwards`**: بعد ما تخلص، العنصر **يفضل على آخر محطة** (١٠٠٪).
+ **`backwards`**: أثناء الـ delay، العنصر **ياخد أول محطة** (٠٪).
+ **`both`**: الاتنين.

علشان كده أي حركة «ظهور» لازم تكون بـ `both` أو `forwards`:

```css
.card { animation: fadeUp 0.6s ease-out both; }
```

من غيرها العنصر هيظهر مرة واحدة بعد ما الأنيميشن يخلص (لأنه رجع لـ `opacity: 1` الأصلي، لكن في الأول كان مخفي)، أو يبان ثانية قبل الحركة لو في `delay`.

```html live h=190
<style>
  .card { margin: 10px 0; padding: 14px 18px; border-radius: 10px;
          background: #eef2ff; color: #312e81;
          animation: fadeUp 0.7s ease-out both; }
  .card:nth-child(2) { animation-delay: 0.2s; }
  .card:nth-child(3) { animation-delay: 0.4s; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
</style>
<div class="card">الكارت الأول</div>
<div class="card">الكارت التاني بعده بـ ٠.٢ ثانية</div>
<div class="card">والتالت بعده بـ ٠.٤</div>
```

(لو الحركة خلصت قبل ما تلحق تشوفها، اعمل Refresh للمعاينة.)

## 🔁 ٣) التكرار والاتجاه

+ **`infinite`**: بتكرر للأبد (سبينر، نبض).
+ **`alternate`**: رايح بالترتيب، وراجع بالعكس. بيدّي حركة ناعمة من غير قفزة في آخر كل دورة.

```html live h=150
<style>
  .row { display: flex; gap: 40px; align-items: center; padding: 20px; }
  .spinner { width: 40px; height: 40px; border: 5px solid #e2e8f0;
             border-top-color: #4f46e5; border-radius: 50%;
             animation: spin 0.8s linear infinite; }
  .pulse { width: 40px; height: 40px; border-radius: 50%; background: #db2777;
           animation: pulse 1s ease-in-out infinite alternate; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { from { transform: scale(0.7); opacity: .6; }
                     to   { transform: scale(1.1); opacity: 1; } }
</style>
<div class="row">
  <div class="spinner"></div>
  <div class="pulse"></div>
</div>
```

لاحظ في الـ `spin` إننا كتبنا `to` بس من غير `from`: لو سبت `from` فاضي، المتصفح بياخد **الحالة الحالية** للعنصر كبداية. والـ `linear` مهمة هنا علشان اللفّة تبقى بسرعة ثابتة مش بتبطّأ وتسرّع.

## 🎞️ ٤) التتابع (Stagger) بمتغيّر

لو عندك عدة عناصر عايزهم يتحرّكوا ورا بعض (٣ نقط تحميل مثلاً)، متكتبش قاعدة لكل واحد. اعمل **متغيّر `--i`** على كل عنصر (ترتيبه) وخلّي الـ delay يتحسب منه:

```html
<div class="loader">
  <span class="dot" style="--i: 0"></span>
  <span class="dot" style="--i: 1"></span>
  <span class="dot" style="--i: 2"></span>
</div>
```

```css
.dot {
  animation: bounce 0.6s ease-in-out infinite alternate;
  animation-delay: calc(var(--i) * 0.15s);
}
```

الأول بيبدأ على ٠، والتاني بعد ٠.١٥ ثانية، والتالت بعد ٠.٣. وده شغل نظيف: لو زوّدت نقطة رابعة بتكتب `--i: 3` بس.

وتقدر توقّف الحركة لما المستخدم يعدّي بالماوس:

```css
.loader:hover .dot {
  animation-play-state: paused;
}
```

```html live h=130
<style>
  .loader { display: flex; gap: 10px; padding: 36px 20px; }
  .dot { width: 18px; height: 18px; border-radius: 50%; background: #4f46e5;
         animation: bounce 0.6s ease-in-out infinite alternate;
         animation-delay: calc(var(--i) * 0.15s); }
  .loader:hover .dot { animation-play-state: paused; }
  @keyframes bounce { to { transform: translateY(-20px); } }
</style>
<div class="loader">
  <span class="dot" style="--i: 0"></span>
  <span class="dot" style="--i: 1"></span>
  <span class="dot" style="--i: 2"></span>
</div>
```

## 🏁 ٥) نصايح أداء وسلوك

+ **حرّك `transform` و`opacity`** على قد ما تقدر (زي الـ transitions). تحريك `width` و`top` في أنيميشن بيتكرر للأبد بيستهلك بطارية.
+ **متكترش**: حركة واحدة هادية أحسن من ١٠ عناصر بتتحرك مع بعض.
+ **احترم تقليل الحركة**: الحركات اللي بتتكرر للأبد أكتر حاجة بتدوّخ الناس:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

دي من الحالات القليلة اللي `!important` فيها مقبولة، لأن تفضيل المستخدم أهم من أي ستايل.

> [!tip] الـ transition ولا الـ animation؟
> لو الحركة **بتحصل بسبب حدث** (hover، focus، class اتغيّر) ومن حالة لحالة: **transition**. لو **بتشتغل لوحدها**، أو **بتتكرر**، أو فيها **محطات كتير**: **animation**.

## 🛠️ جرّب بنفسك

:::try css title="ظهور تدريجي" h=300
اكتب الأنيميشن `fadeUp`:

1. `@keyframes fadeUp`: من `opacity: 0` و`transform: translateY(20px)` إلى `opacity: 1` و`transform: none`.
2. على `.card`: `animation: fadeUp 0.6s ease-out both`.
---html
<div class="card" id="c">أنا بظهر بنعومة</div>
---starter
.card {
  max-width: 260px;
  padding: 18px;
  border-radius: 12px;
  background: #eef2ff;
  color: #312e81;
}
---tests
اسم الأنيميشن fadeUp :: css('#c', 'animation-name') === 'fadeUp'
مدته 0.6 ثانية :: parseFloat(css('#c', 'animation-duration')) === 0.6
الـ fill-mode هو both :: css('#c', 'animation-fill-mode') === 'both'
المنحنى ease-out :: css('#c', 'animation-timing-function') === 'ease-out'
فيه @keyframes fadeUp بمحطتين :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.name === 'fadeUp' && r.cssRules.length === 2)
البداية شفافة :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.name === 'fadeUp' && [...r.cssRules].some(k => k.keyText === '0%' && k.style.opacity === '0'))
النهاية ظاهرة :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.name === 'fadeUp' && [...r.cssRules].some(k => k.keyText === '100%' && k.style.opacity === '1'))
---solution
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.card {
  max-width: 260px;
  padding: 18px;
  border-radius: 12px;
  background: #eef2ff;
  color: #312e81;
  animation: fadeUp 0.6s ease-out both;
}
---hint
`@keyframes fadeUp { from { ... } to { ... } }` وبعدين `animation: fadeUp 0.6s ease-out both` على `.card`.
:::

:::try css title="سبينر تحميل" h=280
اعمل سبينر بيلف للأبد:

1. `@keyframes spin`: `to { transform: rotate(360deg); }`.
2. على `.spinner`: `animation: spin 0.8s linear infinite`.
---html
<div class="spinner" id="s"></div>
---starter
.spinner {
  width: 40px;
  height: 40px;
  border: 5px solid #e2e8f0;
  border-top-color: #4f46e5;
  border-radius: 50%;
}
---tests
اسم الأنيميشن spin :: css('#s', 'animation-name') === 'spin'
مدة اللفّة 0.8 ثانية :: parseFloat(css('#s', 'animation-duration')) === 0.8
بسرعة ثابتة linear :: css('#s', 'animation-timing-function') === 'linear'
بتتكرر للأبد :: css('#s', 'animation-iteration-count') === 'infinite'
الـ keyframes بيلف 360 درجة :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.name === 'spin' && [...r.cssRules].some(k => /rotate\(360deg\)/.test(k.style.transform)))
---solution
@keyframes spin {
  to { transform: rotate(360deg); }
}
.spinner {
  width: 40px;
  height: 40px;
  border: 5px solid #e2e8f0;
  border-top-color: #4f46e5;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
---hint
`animation: spin 0.8s linear infinite;` ولازم `@keyframes spin` يكون موجود بنفس الاسم.
:::

:::try css title="نقط تحميل بالتتابع" h=320
٣ نقط عليهم `--i` من ٠ لـ ٢. اكتب:

1. `@keyframes bounce`: `to { transform: translateY(-14px); }`.
2. `.dot`: `animation: bounce 0.6s ease-in-out infinite alternate` و`animation-delay: calc(var(--i) * 0.15s)`.
3. `.loader:hover .dot`: `animation-play-state: paused`.
---html
<div class="loader" id="l">
  <span class="dot" style="--i: 0"></span>
  <span class="dot" style="--i: 1"></span>
  <span class="dot" style="--i: 2"></span>
</div>
---starter
.loader {
  display: flex;
  gap: 10px;
  padding: 30px 20px;
}
.dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #4f46e5;
}
---tests
الأنيميشن bounce على النقط :: $$('.dot').every(d => getComputedStyle(d).animationName === 'bounce')
الاتجاه alternate والتكرار للأبد :: $$('.dot').every(d => getComputedStyle(d).animationDirection === 'alternate' && getComputedStyle(d).animationIterationCount === 'infinite')
تأخير النقط 0 و 0.15 و 0.3 :: $$('.dot').map(d => Math.round(parseFloat(getComputedStyle(d).animationDelay) * 100)).join() === '0,15,30'
فيه keyframes bounce بيرفع 14px :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.name === 'bounce' && [...r.cssRules].some(k => /translateY\(-14px\)/.test(k.style.transform)))
الـ hover بيوقّف الحركة :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.loader:hover\s+\.dot/.test(r.selectorText || '') && r.style.animationPlayState === 'paused')
استخدمت المتغيّر --i في الـ delay :: /calc\(\s*var\(--i\)/.test(src.css)
---solution
@keyframes bounce {
  to { transform: translateY(-14px); }
}
.loader {
  display: flex;
  gap: 10px;
  padding: 30px 20px;
}
.dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #4f46e5;
  animation: bounce 0.6s ease-in-out infinite alternate;
  animation-delay: calc(var(--i) * 0.15s);
}
.loader:hover .dot {
  animation-play-state: paused;
}
---hint
الـ delay: `animation-delay: calc(var(--i) * 0.15s)`. والـ hover: `.loader:hover .dot { animation-play-state: paused; }`.
:::

## 🔍 أخطاء شائعة

### ١) اسم مختلف بين الـ keyframes والـ animation

```css bad
@keyframes fadeUp { from { opacity: 0; } }
.card { animation: fadeup 1s; }     /* حرف u صغير: مش هتشتغل */
```

الاسم حساس لحالة الحروف. اكتبه بالظبط.

### ٢) نسيان المدة

```css bad
.card { animation: fadeUp; }        /* المدة ٠ فمفيش حركة */
```

```css good
.card { animation: fadeUp 0.6s; }
```

### ٣) الحركة بترجع في الآخر

بعد ما الأنيميشن يخلص العنصر بيرجع لشكله الأصلي. لو عايزه يفضل في الآخر استخدم `animation-fill-mode: forwards` (أو `both`).

### ٤) الأنيميشن بيتحرّك بـ width وtop

بيستهلك أداء. استخدم `transform` و`opacity`.

### ٥) من غير `linear` في الدوران

السبينر بـ `ease` بيبطّأ ويسرّع في كل لفّة فشكله مش مريح. استخدم `linear`.

## ✅ ملخص

+ `@keyframes اسم { from { } to { } }` (أو بنسب مئوية) هو السيناريو.
+ `animation: اسم مدة منحنى تأخير تكرار اتجاه fill-mode`.
+ `infinite` للتكرار للأبد، و`alternate` لرايح جاي.
+ `fill-mode: both` علشان العنصر ياخد أول محطة قبل البداية وآخر محطة بعد النهاية.
+ التتابع: متغيّر `--i` مع `animation-delay: calc(var(--i) * 0.15s)`.
+ `animation-play-state: paused` للإيقاف المؤقت.
+ حرّك `transform` و`opacity`، واحترم `prefers-reduced-motion`.

## quiz

### إيه الفرق الأساسي بين transition وanimation؟
- [ ] مفيش فرق
- [x] الـ transition بيحرّك بين حالتين لما حاجة تتغيّر، والـ animation بيشتغل لوحده وممكن يتكرر وفيه محطات كتير
- [ ] الـ animation للألوان بس
- [ ] الـ transition أقوى

الـ animation بيحتاج `@keyframes`.

### إيه معنى `animation: spin 1s linear infinite`؟
- [x] شغّل keyframes اسمه spin في ثانية بسرعة ثابتة وكرّره للأبد
- [ ] شغّله مرة واحدة
- [ ] شغّله بعد ثانية
- [ ] اعمل ١ لفّة بس

الـ `infinite` معناها التكرار للأبد.

### بعد ما الأنيميشن يخلص، العنصر بيرجع لشكله الأصلي. إزاي تخليه يفضل في آخر محطة؟
- [ ] `animation-stay: end`
- [x] `animation-fill-mode: forwards`
- [ ] `animation-loop: false`
- [ ] `animation-keep: true`

الـ `forwards` بتخلي العنصر ياخد قيم آخر keyframe.

### إيه وظيفة `animation-direction: alternate`؟
- [ ] بتعكس الأنيميشن مرة واحدة بس
- [x] بتخلّي الحركة تروح وترجع بالتبادل في كل دورة
- [ ] بتسرّع الحركة
- [ ] بتوقّف الحركة

من غير قفزة في آخر كل دورة.

### إزاي تخلّي ٣ عناصر يتحرّكوا ورا بعض بتأخير متصاعد؟
- [ ] تكتب ٣ أنيميشن مختلفة
- [x] متغيّر `--i` على كل عنصر، و`animation-delay: calc(var(--i) * 0.15s)`
- [ ] تستخدم `animation-order`
- [ ] مش ممكن بـ CSS

المتغيّر بيخلّي الـ delay يتحسب من ترتيب العنصر.
