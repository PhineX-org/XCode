---
id: counter-app
type: project
title: تطبيق عدّاد
summary: أول مشروع JavaScript: عدّاد بأزرار زيادة ونقصان وتصفير، بيغيّر لونه حسب الإشارة، وبخطوة تختارها. بتتدرّب على حالة البرنامج (state) ودالة render والأحداث وclassList.
time: 45
level: مبتدئ
tags: javascript, dom, events, state, classList
---

## about

ده **أول تطبيق حقيقي** ليك بـ JavaScript. عدّاد بسيط في الشكل، لكن فيه **الفكرة الأهم في كل تطبيق ويب**: إن البرنامج عنده **حالة (state)** محفوظة في متغيّر، والصفحة مجرد **انعكاس** للحالة دي.

الدورة في أي تطبيق بتبقى كده:

1. **المستخدم يعمل حاجة** (يضغط زرار) ← حدث.
2. **الكود يغيّر الحالة** (`count++`).
3. **دالة `render()` تحدّث الصفحة** بالحالة الجديدة.

هتبني الصفحة من الصفر بـ HTML وCSS، وبعدين تضيف JavaScript على خطوات صغيرة. كل خطوة بتتفحص في **متصفح حقيقي**.

## skills

- حالة البرنامج (state) في متغيّر و`render()` تحدّث الصفحة منه
- اختيار العناصر بـ `querySelector` وتغيير النص بـ `textContent`
- `addEventListener` وحدث `click`
- `classList.toggle(name, condition)` لتغيير الشكل حسب الحالة
- قراءة قيمة `select` وتحويلها لعدد باستخدام `Number`
- تنسيق كارت وأزرار بـ CSS (grid وflex وtransition وfocus-visible)

## step: هيكل الصفحة

نبدأ بالـ HTML. اكتب في `index.html` الهيكل الكامل: عنوان، الرقم، وتلات أزرار:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدّاد X Code</title>
</head>
<body>
  <main class="counter">
    <h1 class="counter__title">العدّاد</h1>
    <p class="counter__value" id="value">0</p>

    <div class="counter__buttons">
      <button class="btn btn--dec" id="dec">−</button>
      <button class="btn btn--reset" id="reset">صفر</button>
      <button class="btn btn--inc" id="inc">+</button>
    </div>
  </main>
</body>
</html>
```

- **`main.counter`**: حاوية التطبيق كله.
- **`p#value`**: الرقم اللي هنغيّره بـ JavaScript. له `id` علشان نمسكه بسهولة.
- **تلات أزرار** بالترتيب `dec` (ناقص) و`reset` (صفر) و`inc` (زائد). كل واحد له `id` علشان JavaScript تربط بيه، وكلاس `btn--...` علشان CSS تلوّنه.
- كلاسات بتسمية **BEM**: `counter__value` يعني «الرقم الخاص بمكوّن counter».

:::tests
الملف HTML كامل: DOCTYPE وlang وdir وviewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان للصفحة :: txt('title').length >= 3
جوه main.counter عنوان h1 والرقم الابتدائي 0 :: !!$('main.counter > h1.counter__title') && txt('main.counter > h1').length >= 3 && txt('p#value.counter__value') === '0'
تلات أزرار بالترتيب dec وreset وinc جوه counter__buttons :: $$('.counter__buttons > button.btn').map(b => b.id).join() === 'dec,reset,inc'
كل زرار له كلاس btn-- الخاص بيه ونص :: ['dec', 'reset', 'inc'].every(id => $('#' + id).classList.contains('btn--' + id) && txt('#' + id).length >= 1)
:::
:::hint
الجسم: `main.counter` فيه `h1.counter__title` و`p.counter__value#value` (النص `0`) و`div.counter__buttons` وجواه `button.btn.btn--dec#dec` و`button.btn.btn--reset#reset` و`button.btn.btn--inc#inc`.
:::

## step: ربط CSS وتنسيق الكارت

أضف رابط `style.css` في الـ `head`:

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css` نظّم الصفحة والكارت والرقم الكبير:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  background: linear-gradient(135deg, #1e1b4b, #0f172a);
  color: #f8fafc;
}

.counter {
  width: min(92vw, 360px);
  padding: 32px 24px;
  text-align: center;
  background: #1e293b;
  border-radius: 24px;
  box-shadow: 0 20px 50px rgb(0 0 0 / 0.4);
}

.counter__title {
  margin: 0 0 8px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #94a3b8;
}

.counter__value {
  margin: 0 0 24px;
  font-size: 5rem;
  font-weight: 800;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
```

- **`box-sizing: border-box`** على كل العناصر: العرض يشمل الـ padding.
- **`display: grid; place-items: center`** على الـ `body`: أسهل طريقة لتوسيط الكارت أفقياً ورأسياً.
- **`width: min(92vw, 360px)`**: الكارت بعرض ٣٦٠ على الشاشات الكبيرة، وبيصغّر لـ ٩٢٪ من الشاشة على الموبايل، من غير media queries.
- **`font-variant-numeric: tabular-nums`**: كل الأرقام بنفس العرض، فالرقم مش بيرتعش لما يتغيّر.

:::tests
ملف style.css مربوط في الـ head :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && [...doc.styleSheets].length >= 1
الـ body grid والكارت في نص الصفحة أفقياً :: css('body', 'display') === 'grid' && Math.abs((rect('.counter').left + rect('.counter').right) / 2 - win.innerWidth / 2) < 2
عرض الكارت لا يزيد عن 360px :: rect('.counter').width <= 360 && rect('.counter').width >= 300
الكارت ما بيخرجش بره الشاشة الصغيرة @320 :: rect('.counter').left >= 0 && rect('.counter').right <= 320 && rect('.counter').width > 250
الكارت حواف مدوّرة وظل :: parseFloat(css('.counter', 'border-radius')) >= 16 && css('.counter', 'box-shadow') !== 'none'
الرقم كبير (٦٤px على الأقل) والمحتوى في النص :: parseFloat(css('#value', 'font-size')) >= 64 && css('.counter', 'text-align') === 'center'
مقاسات border-box :: css('.counter', 'box-sizing') === 'border-box'
نص الصفحة فاتح على خلفية داكنة :: colorIs('body', 'color', '#f8fafc') && colorIs('.counter', 'background-color', '#1e293b')
:::
:::hint
`body` فيه `display: grid` و`place-items: center` و`min-height: 100vh`. و`.counter` فيها `width: min(92vw, 360px)` و`border-radius: 24px` و`box-shadow` و`background: #1e293b`.
:::

## step: تنسيق الأزرار

الأزرار دلوقتي شكلها افتراضي. نلوّنها ونحط ليها تأثيرات:

```css
.counter__buttons {
  display: flex;
  gap: 12px;
  direction: ltr;
}

.btn {
  flex: 1;
  padding: 14px 0;
  border: 0;
  border-radius: 14px;
  font: inherit;
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
  transition: transform 0.1s, filter 0.2s;
}

.btn:hover {
  filter: brightness(1.15);
}

.btn:active {
  transform: scale(0.94);
}

.btn:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

.btn--inc { background: #15803d; }
.btn--dec { background: #dc2626; }
.btn--reset { background: #475569; font-size: 1rem; }
```

- **`direction: ltr`** على صف الأزرار: الصفحة RTL، لكن في الرياضيات «ناقص» على الشمال و«زائد» على اليمين، فبنثبّت الترتيب البصري.
- **`flex: 1`**: التلات أزرار بيقسموا العرض بالتساوي.
- **`padding: 14px 0`** مع الخط الكبير = ارتفاع أكبر من ٤٤px، وهو أصغر مقاس مريح للمس.
- **`:hover`** و**`:active`** و**`:focus-visible`**: ردّ فعل للماوس والضغط والكيبورد. الأخير مهم لمستخدمي Tab.
- **`transition`**: التغيير بيحصل بنعومة.

:::tests
الأزرار في صف واحد بـ flex :: css('.counter__buttons', 'display') === 'flex' && new Set($$('.btn').map(b => Math.round(b.getBoundingClientRect().top))).size === 1
الترتيب المرئي: ناقص على الشمال وزائد على اليمين :: rect('#dec').left < rect('#reset').left && rect('#reset').left < rect('#inc').left
ألوان الأزرار: أحمر للناقص ورمادي للصفر وأخضر للزائد :: colorIs('#dec', 'background-color', '#dc2626') && colorIs('#reset', 'background-color', '#475569') && colorIs('#inc', 'background-color', '#15803d')
الأزرار كبيرة (٤٤px على الأقل) ومدوّرة :: $$('.btn').every(b => b.getBoundingClientRect().height >= 44) && parseFloat(css('.btn', 'border-radius')) >= 10
من غير إطار والنص أبيض :: css('.btn', 'border-top-width') === '0px' && colorIs('.btn', 'color', '#ffffff')
مؤشر اليد وحالات hover وfocus-visible :: css('.btn', 'cursor') === 'pointer' && /\.btn:hover/.test(src.css) && /\.btn:focus-visible/.test(src.css)
:::
:::hint
`.counter__buttons { display: flex; gap: 12px; direction: ltr; }` و`.btn { flex: 1; padding: 14px 0; border: 0; border-radius: 14px; color: #fff; cursor: pointer; }` وألوان الخلفية: `#dc2626` و`#475569` و`#15803d`.
:::

## step: الحالة ودالة render

دلوقتي نبدأ JavaScript. اربط `script.js` في **آخر الـ body** (علشان العناصر تكون اتحمّلت):

```html
  <script src="script.js"></script>
```

وفي `script.js` اكتب **قلب التطبيق**: الحالة ودالة بتعرضها:

```js
const valueEl = document.querySelector("#value");

let count = 0;

function render() {
  valueEl.textContent = count;
}

render();
```

- **`let count = 0`** هي **الحالة (state)**: مصدر الحقيقة الوحيد للرقم. الصفحة مش هي اللي بتحتفظ بالرقم، المتغيّر هو اللي بيحتفظ بيه.
- **`render()`** وظيفتها واحدة: **تعرض الحالة في الصفحة**. هننادي عليها كل ما الحالة تتغيّر.
- بننادي `render()` مرة في الآخر علشان الصفحة تتزامن مع الحالة من أول لحظة.

:::tests
script.js مربوط في آخر الـ body :: /<script[^>]+src=["']script\.js["'][^>]*>\s*<\/script>\s*<\/body>/i.test(src.main)
مفيش أخطاء في الـ console :: errors.length === 0
الحالة متخزّنة في متغيّر count رقم ابتدائي 0 :: ev('typeof count') === 'number' && ev('count') === 0
دالة render موجودة :: ev('typeof render') === 'function'
render بتعرض قيمة count في الصفحة :: ev('count = 7; render()'); const shown = txt('#value') === '7'; ev('count = 0; render()'); return shown && txt('#value') === '0';
:::
:::hint
`let count = 0;` ثم `function render() { valueEl.textContent = count; }` وبعدها استدعاء `render();`.
:::

## step: زرار الزيادة والنقصان

اربط زرارين الزيادة والنقصان بالأحداث. كل ضغطة: **غيّر الحالة ثم نادِ render**:

```js
const incBtn = document.querySelector("#inc");
const decBtn = document.querySelector("#dec");

incBtn.addEventListener("click", () => {
  count++;
  render();
});

decBtn.addEventListener("click", () => {
  count--;
  render();
});
```

حط تعريف `incBtn` و`decBtn` مع `valueEl` في أول الملف، والـ listeners في آخره.

- لاحظ الترتيب في كل handler: **`count++`** (غيّر الحالة) **ثم `render()`** (اعرضها). متغيّرش النص مباشرة من الـ handler.
- العدّاد **بينزل تحت الصفر** عادي: `0` ثم `-1` ثم `-2`.

:::tests
ضغطة + بتزوّد واحد في الحالة والصفحة :: const b = ev('count'); click('#inc'); return ev('count') === b + 1 && txt('#value') === String(b + 1);
ضغطة − بتنقّص واحد في الحالة والصفحة :: const b = ev('count'); click('#dec'); return ev('count') === b - 1 && txt('#value') === String(b - 1);
العدّاد بينزل تحت الصفر :: ev('count = 0; render()'); click('#dec'); click('#dec'); return txt('#value') === '-2';
خمس ضغطات على + :: ev('count = 0; render()'); for (let i = 0; i < 5; i++) click('#inc'); return txt('#value') === '5';
استخدمت addEventListener للزرارين :: (src.js.match(/addEventListener\s*\(/g) || []).length >= 2
كل handler بينادي render :: (src.js.match(/render\s*\(\s*\)/g) || []).length >= 4
:::
:::hint
`incBtn.addEventListener("click", () => { count++; render(); });` وللنقصان `count--`.
:::

## step: التصفير وألوان الإشارة

الزرار الثالث بيرجّع العدّاد لصفر. وكمان هنخلّي الرقم **أخضر لو موجب وأحمر لو سالب**، من غير ما نلمس الـ style مباشرة، بالكلاسات:

```js
const resetBtn = document.querySelector("#reset");

resetBtn.addEventListener("click", () => {
  count = 0;
  render();
});
```

وبنزوّد في `render()` سطرين:

```js
function render() {
  valueEl.textContent = count;
  valueEl.classList.toggle("positive", count > 0);
  valueEl.classList.toggle("negative", count < 0);
}
```

والـ CSS:

```css
.counter__value.positive { color: #4ade80; }
.counter__value.negative { color: #f87171; }
```

- **`classList.toggle(اسم, شرط)`**: لو الشرط `true` بيضيف الكلاس، ولو `false` بيشيله. سطر واحد بدل `if/else`.
- الـ JavaScript بتقرر **الحالة** (موجب/سالب)، والـ CSS بتقرر **الشكل**. كل واحد في ملفه.
- لو الرقم `0` الكلاسين بيتشالوا والرقم بياخد اللون العادي.

:::tests
زرار صفر بيرجّع الحالة والصفحة لـ 0 :: ev('count = 9; render()'); click('#reset'); return ev('count') === 0 && txt('#value') === '0';
الرقم الموجب عليه positive بس :: ev('count = 0; render()'); click('#inc'); const el = $('#value'); return el.classList.contains('positive') && !el.classList.contains('negative');
الرقم السالب عليه negative بس :: ev('count = 0; render()'); click('#dec'); const el = $('#value'); return el.classList.contains('negative') && !el.classList.contains('positive');
الصفر من غير أي كلاس إشارة :: ev('count = 3; render()'); click('#reset'); const el = $('#value'); return !el.classList.contains('positive') && !el.classList.contains('negative');
الألوان الثلاثة مختلفة :: ev('count = 1; render()'); const p = css('#value', 'color'); ev('count = -1; render()'); const n = css('#value', 'color'); ev('count = 0; render()'); const z = css('#value', 'color'); return p !== n && p !== z && n !== z;
الموجب أخضر والسالب أحمر :: ev('count = 2; render()'); const g = colorIs('#value', 'color', '#4ade80'); ev('count = -2; render()'); const r = colorIs('#value', 'color', '#f87171'); ev('count = 0; render()'); return g && r;
:::
:::hint
في `render`: `valueEl.classList.toggle("positive", count > 0);` و`valueEl.classList.toggle("negative", count < 0);`. وفي CSS: `.counter__value.positive { color: #4ade80; }` و`.counter__value.negative { color: #f87171; }`.
:::

## step: اختيار حجم الخطوة

آخر ميزة: المستخدم يختار الزيادة تبقى **١ أو ٥ أو ١٠**. أضف `select` تحت الأزرار:

```html
    <label class="counter__step">
      الخطوة
      <select id="step">
        <option value="1">1</option>
        <option value="5">5</option>
        <option value="10">10</option>
      </select>
    </label>
```

ونسّقه:

```css
.counter__step {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
  color: #94a3b8;
}

.counter__step select {
  padding: 6px 10px;
  border: 1px solid #475569;
  border-radius: 8px;
  background: #0f172a;
  color: inherit;
  font: inherit;
}
```

وفي JavaScript اختار العنصر، وخلّي الزيادة والنقصان بقيمته:

```js
const stepEl = document.querySelector("#step");

incBtn.addEventListener("click", () => {
  count += Number(stepEl.value);
  render();
});

decBtn.addEventListener("click", () => {
  count -= Number(stepEl.value);
  render();
});
```

- **`stepEl.value` نص**: `"5"`. لو كتبت `count += stepEl.value` هتبقى دمج نصوص (`0` ثم `"05"`)! لازم **`Number(...)`**.
- بنقرا القيمة **وقت الضغطة** مش وقت تحميل الصفحة، علشان نشوف اختيار المستخدم الحالي.
- مش محتاجين حدث `change` على الـ select، لأن القيمة بتتقرا لحظة ما نحتاجها.

:::tests
فيه select خياراته 1 و5 و10 جوه label :: $$('#step option').map(o => o.value).join() === '1,5,10' && !!$('label.counter__step #step')
الخطوة الافتراضية 1 :: ev('count = 0; render()'); click('#inc'); return $('#step').value === '1' && ev('count') === 1;
الزيادة بخطوة 5 :: ev('count = 0; render()'); $('#step').value = '5'; click('#inc'); click('#inc'); return txt('#value') === '10';
النقصان بخطوة 10 :: ev('count = 0; render()'); $('#step').value = '10'; click('#dec'); return txt('#value') === '-10';
العدّاد لسه رقم مش نص :: ev('count = 0; render()'); $('#step').value = '5'; click('#inc'); return ev('typeof count') === 'number' && ev('count') === 5;
التصفير لسه شغّال :: ev('count = 4; render()'); click('#reset'); return ev('count') === 0 && txt('#value') === '0';
الـ label متنسّقة بـ flex :: css('.counter__step', 'display') === 'flex'
:::
:::hint
`count += Number(stepEl.value);` في زرار الزيادة، و`count -= Number(stepEl.value);` في النقصان. الـ `select` بـ `id="step"` وخياراته `1` و`5` و`10`.
:::
