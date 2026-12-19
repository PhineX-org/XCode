---
id: animated-ui
type: project
title: معمل الحركة: مكوّنات متحرّكة
summary: بتبني ٧ مكوّنات واجهة متحرّكة بـ CSS لوحده في ٩ خطوات: أزرار وأكورديون وتلميح وهيكل تحميل وإشعار وشريط تقدّم وكارت بيكشف التفاصيل.
time: 70
level: متوسط
tags: css, animation, transition, keyframes, transform, accessibility
---

## about

المشروع ده **معمل** بتجرّب فيه الحركة. هتبني صفحة فيها ٧ مكوّنات واجهة بتتحرّك زي اللي بتشوفها في المواقع الكبيرة، وكلها **CSS لوحده من غير JavaScript**:

- **أزرار** بتطلع على الـ hover وبتتضغط، وزرار فيه سبينر تحميل.
- **أكورديون** بيفتح ويقفل بحركة ناعمة (بحيلة `grid-template-rows` الحديثة).
- **تلميح (Tooltip)** بيظهر فوق الزرار بنص جاي من attribute.
- **هيكل تحميل (Skeleton)** بلمعة بتتحرك على الأشكال.
- **إشعار (Toast)** بينزل ويستنى ويطلع.
- **شريط تقدّم** بخطوط متحرّكة، وعرضه من متغيّر.
- **كارت** بيكشف تفاصيله لما تعدّي عليه أو تركّز عليه بالكيبورد.

وفي الآخر هتضيف **اللمسات المحترمة**: دخول الكروت بالتتابع، وحلقات تركيز واضحة، وتقليل الحركة لمن يطلبه.

## skills

- `transition` على أكتر من خاصية، و`transform` للرفع والتكبير
- `@keyframes` ببداية ونهاية، وبنسب مئوية في النص
- أكتر من `animation` على عنصر واحد
- pseudo-elements `::before` و`::after` كسبينر وكتلميح
- `attr()` لقراءة attribute جوه `content`
- حيلة الارتفاع التلقائي بـ `grid-template-rows: 0fr` إلى `1fr`
- متغيّرات CSS مع `style` inline
- `:focus-visible` و`:focus-within` وـ `prefers-reduced-motion`
- شبكة متجاوبة بـ `repeat(auto-fit, minmax())`

## step: الصفحة والشبكة

نبدأ بالهيكل وأول كارت. اكتب في `index.html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>معمل الحركة | مكوّنات متحرّكة</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="lab">
    <header class="lab-head">
      <h1>معمل الحركة</h1>
      <p>٧ مكوّنات متحرّكة بـ CSS لوحده. عدّي عليها بالماوس أو بالكيبورد.</p>
    </header>

    <div class="demo-grid">
      <section class="demo" id="d-intro">
        <h2>إزاي تستخدم المعمل؟</h2>
        <p class="demo-note">
          عدّي بالماوس على أي مكوّن، أو اتنقّل بزرار Tab في الكيبورد.
        </p>
      </section>
    <!-- هنا هنضيف المكوّنات واحد واحد -->
    </div>
  </main>
</body>
</html>
```

وفي `style.css` اكتب أساس الصفحة وشكل الكارت (الـ `.demo`) اللي كل مكوّن هيتحط جواه:

```css
:root {
  --bg: #0f172a;
  --panel: #1e293b;
  --line: #334155;
  --text: #e2e8f0;
  --muted: #94a3b8;
  --brand: #6366f1;
  --accent: #22d3ee;
  --radius: 16px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Segoe UI", Tahoma, Arial, sans-serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
}

.lab {
  width: min(100% - 32px, 1100px);
  margin-inline: auto;
  padding-block: 32px 56px;
}

.lab-head {
  margin-bottom: 28px;
  text-align: center;
}

.lab-head h1 {
  margin: 0 0 6px;
  font-size: clamp(1.8rem, 6vw, 2.6rem);
  line-height: 1.2;
}

.lab-head p {
  margin: 0;
  color: var(--muted);
}

.demo-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
}

.demo {
  padding: 20px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

.demo h2 {
  margin: 0 0 16px;
  font-size: 1.1rem;
  color: var(--accent);
}

.demo-note {
  margin: 0;
  color: var(--muted);
}

.demo-body {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
```

- **ألوان في متغيّرات**: الصفحة داكنة، ولون `--accent` (سماوي) هو لون التمييز.
- **`.lab`**: حاوية بعرض `min(100% - 32px, 1100px)` وفي النص (`margin-inline: auto`).
- **عنوان بحجم مرن** `clamp(1.8rem, 6vw, 2.6rem)`: بيكبر بسلاسة مع الشاشة من غير media queries.
- **`.demo-grid`**: شبكة بـ `repeat(auto-fit, minmax(min(100%, 300px), 1fr))`. معناها: «حط أكبر عدد أعمدة بحيث كل عمود ما يقلش عن ٣٠٠ بكسل، ولو الشاشة ضيقة خلّي العمود ١٠٠٪». بتتأقلم مع أي شاشة من غير ولا media query. (الـ `min(100%, 300px)` بتمنع العمود من إنه يعدّي عرض الشاشة على الموبايلات الصغيرة.)
- `.demo`: الكارت الأساسي: خلفية أفتح شوية من الصفحة، وحدّ رفيع، وأركان مدوّرة.

:::tests
الملف بيبدأ بـ DOCTYPE وفيه lang و dir و viewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه link بيربط style.css وعنوان للصفحة :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && txt('title').length >= 8
فيه main.lab وهيدر فيه عنوان ووصف :: !!$('body > main.lab > header.lab-head') && txt('.lab-head > h1').length >= 5 && txt('.lab-head > p').length >= 20
فيه الشبكة وأول كارت (التعريف) :: !!$('.lab > .demo-grid > section.demo#d-intro > h2') && txt('#d-intro .demo-note').length >= 15
المتغيّرات معرّفة على root :: win.getComputedStyle(doc.documentElement).getPropertyValue('--brand').trim().toLowerCase() === '#6366f1' && (src.css.match(/--[a-z0-9-]+\s*:/g) || []).length >= 8
الـ body داكن وبدون margin :: css('body', 'margin-top') === '0px' && colorIs('body', 'background-color', '#0f172a') && colorIs('body', 'color', '#e2e8f0')
الحاوية على الموبايل 368 @400 :: Math.round(rect('.lab').width) === 368
الحاوية على الشاشة الكبيرة 1100 وفي النص @1400 :: Math.round(rect('.lab').width) === 1100 && Math.abs(rect('.lab').left - (doc.documentElement.clientWidth - rect('.lab').right)) < 1
حشو الحاوية من فوق وتحت :: css('.lab', 'padding-top') === '32px' && css('.lab', 'padding-bottom') === '56px'
العنوان على موبايل ضيق 28.8px @320 :: css('.lab-head h1', 'font-size') === '28.8px'
العنوان على شاشة 1000 يقف عند 41.6px @1000 :: css('.lab-head h1', 'font-size') === '41.6px'
الشبكة بمسافة 16px وأعمدة auto-fit :: css('.demo-grid', 'display') === 'grid' && css('.demo-grid', 'row-gap') === '16px' && /repeat\(\s*auto-fit\s*,\s*minmax\(\s*min\(100%,\s*300px\)\s*,\s*1fr\s*\)\s*\)/.test(src.css)
شكل الكارت :: colorIs('.demo', 'background-color', '#1e293b') && css('.demo', 'border-top-width') === '1px' && colorIs('.demo', 'border-top-color', '#334155') && css('.demo', 'border-top-left-radius') === '16px' && css('.demo', 'padding-top') === '20px'
عنوان الكارت ووصفه :: colorIs('.demo h2', 'color', '#22d3ee') && css('.demo h2', 'font-size') === '17.6px' && colorIs('.demo-note', 'color', '#94a3b8')
فيه قاعدة .demo-body بفلكس :: /\.demo-body\s*\{[^}]*display:\s*flex/.test(src.css)
:::
:::hint
الـ HTML: `main.lab` فيه `header.lab-head` و`div.demo-grid` وجواه `section.demo#d-intro`. والـ CSS: متغيّرات في `:root`، و`.demo-grid` بـ `grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr))`.
:::

## step: الأزرار

أول مكوّن: زرارين. الأول بيتفاعل مع الماوس، والتاني `disabled` وفيه **سبينر تحميل**. حط الكارت ده **بعد** كارت التعريف داخل `.demo-grid`:

```html
      <section class="demo" id="d-buttons">
        <h2>أزرار</h2>
        <div class="demo-body">
          <button class="btn" type="button">اضغط عليا</button>
          <button class="btn is-loading" type="button" disabled>
            جاري التحميل
          </button>
        </div>
      </section>
```

```css
.btn {
  position: relative;
  padding: 10px 22px;
  font: inherit;
  font-weight: 700;
  color: #ffffff;
  background: var(--brand);
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.2s, background-color 0.2s;
}

.btn:hover:not(:disabled) {
  background: #4f46e5;
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
  transform: translateY(-2px);
}

.btn:active:not(:disabled) {
  transform: translateY(0) scale(0.97);
}

.btn:disabled {
  cursor: progress;
  opacity: 0.85;
}

.btn.is-loading {
  padding-inline-start: 44px;
}

.btn.is-loading::before {
  content: "";
  position: absolute;
  inset-inline-start: 16px;
  top: 50%;
  width: 18px;
  height: 18px;
  margin-top: -9px;
  border: 3px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
```

- **`.btn`**: زرار بخلفية نيلية. وفيه `transition` على ٣ خصائص بمدد مختلفة (`transform` سريع ١٥٠ms للإحساس اللحظي، و`box-shadow` وـ `background-color` أبطأ شوية).
- **`.btn:hover:not(:disabled)`**: بيطلع ٢ بكسل (`translateY(-2px)`) وبيتلوّن غامق وبيتحط تحته ظل ملوّن. **لاحظ `:not(:disabled)`**: من غيرها الزرار المعطّل كمان كان هيتحرّك على الـ hover، وده يدّي إيحاء غلط إنه قابل للضغط.
- **`.btn:active`**: لما تدوس بيرجع مكانه ويصغر شوية (`scale(0.97)`) كأنه اتضغط فعلاً.
- **`.is-loading::before`**: **السبينر**. دايرة صغيرة (١٨ بكسل) حدّها شفاف إلا الجزء اللي فوق أبيض، وبتلف بـ `@keyframes spin` بسرعة ثابتة (`linear`) للأبد (`infinite`). مكانها `inset-inline-start: 16px` يعني من بداية الزرار (اليمين في العربي)، ولذلك الزرار حشوه من البداية بقى ٤٤ بكسل علشان النص مايركبش عليها. وكمان `top: 50%` مع `margin-top: -9px` (نص ارتفاعها) توسيط رأسي.
- `cursor: progress` على الزرار المعطّل بيدّي مؤشر «استنى».

:::tests
فيه كارت الأزرار وجواه زرارين والتاني disabled وتحميل :: $$('#d-buttons .demo-body > button.btn').length === 2 && $('#d-buttons .btn.is-loading').disabled && txt('#d-buttons h2').length >= 3
صف الأزرار فلكس بـ wrap ومسافة 12px :: css('.demo-body', 'display') === 'flex' && css('.demo-body', 'flex-wrap') === 'wrap' && css('.demo-body', 'column-gap') === '12px' && css('.demo-body', 'align-items') === 'center'
شكل الزرار :: colorIs('.btn', 'background-color', '#6366f1') && colorIs('.btn', 'color', '#ffffff') && Number(css('.btn', 'font-weight')) >= 700 && css('.btn', 'border-top-width') === '0px' && css('.btn', 'border-top-left-radius') === '12px' && css('.btn', 'padding-top') === '10px' && css('.btn', 'padding-left') === '22px' && css('.btn', 'cursor') === 'pointer'
الانتقالات على ٣ خصائص بمدد مختلفة :: css('.btn', 'transition-property') === 'transform, box-shadow, background-color' && css('.btn', 'transition-duration') === '0.15s, 0.2s, 0.2s'
الـ hover بيرفع الزرار 2px بظل وبيستثني المعطّل :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.btn:hover:not\(:disabled\)/.test(r.selectorText || '') && /translateY\(-2px\)/.test(r.style.transform) && r.style.boxShadow !== '')
الـ active بيصغّر الزرار :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.btn:active/.test(r.selectorText || '') && /scale\(0\.97\)/.test(r.style.transform))
الزرار المعطّل: مؤشر progress وحشو البداية 44px :: css('.btn.is-loading', 'cursor') === 'progress' && css('.btn.is-loading', 'padding-right') === '44px'
السبينر دايرة 18px بتلف للأبد :: const s = getComputedStyle($('.btn.is-loading'), '::before'); return s.content === '""' && s.width === '18px' && s.height === '18px' && s.right === '16px' && s.animationName === 'spin' && s.animationDuration === '0.7s' && s.animationTimingFunction === 'linear' && s.animationIterationCount === 'infinite' && rgb(s.borderTopColor) === rgb('#ffffff') && s.borderTopLeftRadius === '50%'
فيه keyframes spin بيلف 360 درجة :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.name === 'spin' && [...r.cssRules].some(k => /rotate\(360deg\)/.test(k.style.transform)))
:::
:::hint
السبينر هو `.btn.is-loading::before` بـ `content: ""` و`position: absolute` و`animation: spin 0.7s linear infinite`. والـ hover بيتكتب `.btn:hover:not(:disabled)`.
:::

## step: أكورديون بحركة ناعمة

مشكلة كلاسيكية: عايز عنصر **يفتح بارتفاعه التلقائي** (`auto`) بحركة، لكن الـ transition **مبيشتغلش على `height: auto`**. الحل الحديث: `grid-template-rows` بتتحرّك من `0fr` لـ `1fr`! ضيف الكارت التالت:

```html
      <section class="demo" id="d-accordion">
        <h2>أكورديون</h2>
        <div class="acc">
          <input type="checkbox" id="acc1" class="acc-input">
          <label for="acc1" class="acc-head">إيه هو الـ CSS؟</label>
          <div class="acc-body">
            <div>
              <p>لغة بتحدد شكل الصفحة: الألوان والخطوط والتخطيط والحركة.</p>
            </div>
          </div>
        </div>
        <div class="acc">
          <input type="checkbox" id="acc2" class="acc-input">
          <label for="acc2" class="acc-head">محتاج JavaScript؟</label>
          <div class="acc-body">
            <div>
              <p>لأ، المعمل ده كله CSS لوحده من غير ولا سطر JavaScript.</p>
            </div>
          </div>
        </div>
      </section>
```

```css
.acc {
  margin-bottom: 8px;
  overflow: hidden;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 12px;
}

.acc-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.acc-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  font-weight: 700;
  cursor: pointer;
}

.acc-head::after {
  content: "+";
  font-size: 1.4rem;
  line-height: 1;
  color: var(--accent);
  transition: transform 0.3s;
}

.acc-input:checked + .acc-head::after {
  transform: rotate(45deg);
}

.acc-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.acc-body > div {
  overflow: hidden;
}

.acc-body p {
  margin: 0;
  padding: 0 16px 14px;
  color: var(--muted);
}

.acc-input:checked ~ .acc-body {
  grid-template-rows: 1fr;
}
```

- **نفس حيلة التبويبات**: الـ checkbox المخفي هو الحالة، والـ `label` هو الزرار اللي بنضغط عليه، و`:checked ~ .acc-body` هو اللي بيفتح.
- **حيلة الارتفاع**: `.acc-body` شبكة فيها صف واحد. لما الصف `0fr` مفيش مساحة، ولما يبقى `1fr` ياخد حجم المحتوى كله. والمتصفح **بيحرّك** القيمتين بينهم (`transition: grid-template-rows`). والـ `div` الداخلي لازم يكون `overflow: hidden` علشان المحتوى ميبانش وهو متقلّص.
- علامة الـ `+` في `::after` بتلف ٤٥ درجة فتبقى `×` لما يتفتح. دايماً العلامة ديه بتخلّي المستخدم يفهم الحالة.
- `.acc-input` مخفي بـ `opacity: 0` (مش `display: none`) علشان الكيبورد يفضل يشتغل عليه.

:::tests
فيه كارت الأكورديون وجواه عنصرين :: $$('#d-accordion .acc').length === 2 && $$('#d-accordion .acc').every(a => !!a.querySelector('input.acc-input[type="checkbox"]') && !!a.querySelector('label.acc-head') && !!a.querySelector('.acc-body > div > p'))
الـ label مربوطة بالـ checkbox والترتيب input ثم label ثم body :: $$('#d-accordion .acc').every(a => a.querySelector('label').htmlFor === a.querySelector('input').id && !!a.querySelector('input + label + .acc-body'))
شكل العنصر :: css('.acc', 'overflow') === 'hidden' && css('.acc', 'border-top-left-radius') === '12px' && css('.acc', 'margin-bottom') === '8px' && colorIs('.acc', 'border-top-color', '#334155') && colorIs('.acc', 'background-color', '#0f172a')
الـ checkbox مخفي :: css('.acc-input', 'opacity') === '0' && css('.acc-input', 'position') === 'absolute'
الرأس فلكس بمسافة بين النص والعلامة :: css('.acc-head', 'display') === 'flex' && css('.acc-head', 'justify-content') === 'space-between' && css('.acc-head', 'cursor') === 'pointer' && css('.acc-head', 'padding-top') === '12px' && css('.acc-head', 'padding-left') === '16px'
علامة + بلون التمييز وانتقال 0.3 :: const s = getComputedStyle($('.acc-head'), '::after'); return s.content === '"+"' && rgb(s.color) === rgb('#22d3ee') && s.transitionDuration === '0.3s'
الجسم مقفول وارتفاعه صفر :: css('.acc-body', 'display') === 'grid' && Math.round(rect('.acc-body').height) === 0
الانتقال على grid-template-rows :: css('.acc-body', 'transition-property') === 'grid-template-rows' && css('.acc-body', 'transition-duration') === '0.3s'
لما نفتح الأول الجسم يتمدّد والتاني يفضل مقفول :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); check('#acc1', true); return rect('#acc1 ~ .acc-body').height > 20 && Math.round(rect('#acc2 ~ .acc-body').height) === 0
والعلامة بتلف 45 درجة :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); check('#acc1', true); return Math.abs(new DOMMatrix(getComputedStyle($('.acc-head'), '::after').transform).a - Math.SQRT1_2) < 0.01
:::
:::hint
`.acc-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.3s; }` و`.acc-input:checked ~ .acc-body { grid-template-rows: 1fr; }` والـ `div` جواه `overflow: hidden`.
:::

## step: تلميح (Tooltip)

التلميح من غير أي عنصر زيادة: النص بييجي من attribute اسمه `data-tip` عن طريق `attr()` في `content`:

```html
      <section class="demo" id="d-tooltip">
        <h2>تلميح (Tooltip)</h2>
        <div class="demo-body">
          <button class="tip" type="button" data-tip="بيتحفظ تلقائي">
            حفظ
          </button>
          <button class="tip" type="button" data-tip="مفيش رجوع!">
            حذف
          </button>
        </div>
      </section>
```

```css
.tip {
  position: relative;
  padding: 8px 18px;
  font: inherit;
  color: var(--text);
  background: transparent;
  border: 2px solid var(--line);
  border-radius: 10px;
  cursor: pointer;
}

.tip::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  padding: 6px 10px;
  font-size: 0.85rem;
  white-space: nowrap;
  color: #0f172a;
  background: var(--accent);
  border-radius: 8px;
  opacity: 0;
  visibility: hidden;
  transform: translate(-50%, 6px);
  transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
  pointer-events: none;
}

.tip:hover::after,
.tip:focus-visible::after {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}
```

- **`content: attr(data-tip)`**: بتقرا قيمة الـ attribute وتحطها كنص جوه الـ `::after`. فكل زرار له تلميحه من غير ما نكتب CSS لكل واحد.
- التلميح فوق الزرار: `bottom: calc(100% + 10px)` (١٠٠٪ من ارتفاع الزرار + ١٠ مسافة)، وفي النص بـ `left: 50%` + `translate(-50%, ...)`.
- **مخفي** بثلاث حاجات مع بعض: `opacity: 0` (للحركة) و`visibility: hidden` (علشان قارئ الشاشة والماوس يتجاهلوه فعلاً، لأن `opacity` لوحدها مش بتخفيه من الـ accessibility) و`pointer-events: none` (علشان مايمسكش الدوسات).
- لما `:hover` **أو** `:focus-visible` (مستخدم الكيبورد) بيظهر: يبقى `opacity: 1` و`visible` ويطلع ٦ بكسل لمكانه. و`visibility` بتتحرّك كمان في الـ `transition` علشان تختفي بعد ما الحركة تخلص مش قبلها.
- `white-space: nowrap` علشان النص مايتكسّرش على سطرين.

:::tests
فيه كارت التلميح وجواه زرارين بـ data-tip :: $$('#d-tooltip button.tip').length === 2 && $$('#d-tooltip .tip').every(t => (t.dataset.tip || '').length >= 5)
شكل الزرار :: css('.tip', 'position') === 'relative' && css('.tip', 'border-top-width') === '2px' && colorIs('.tip', 'border-top-color', '#334155') && css('.tip', 'border-top-left-radius') === '10px' && css('.tip', 'cursor') === 'pointer' && css('.tip', 'background-color') === 'rgba(0, 0, 0, 0)'
نص التلميح جاي من الـ attribute :: getComputedStyle($('.tip'), '::after').content === '"' + $('.tip').dataset.tip + '"'
التلميح مخفي افتراضياً :: const s = getComputedStyle($('.tip'), '::after'); return s.opacity === '0' && s.visibility === 'hidden' && s.position === 'absolute' && s.whiteSpace === 'nowrap' && s.pointerEvents === 'none'
مزاح 6 بكسل لتحت وفي النص :: const m = new DOMMatrix(getComputedStyle($('.tip'), '::after').transform); return Math.round(m.f) === 6 && m.e < 0
فوق الزرار بمسافة :: parseFloat(getComputedStyle($('.tip'), '::after').bottom) > 30
ألوان التلميح :: colorIs('.tip', 'border-top-color', '#334155') && rgb(getComputedStyle($('.tip'), '::after').backgroundColor) === rgb('#22d3ee') && rgb(getComputedStyle($('.tip'), '::after').color) === rgb('#0f172a')
الانتقال على 3 خصائص :: const s = getComputedStyle($('.tip'), '::after'); return /opacity/.test(s.transitionProperty) && /transform/.test(s.transitionProperty) && /visibility/.test(s.transitionProperty) && parseFloat(s.transitionDuration) === 0.2
الـ hover والـ focus-visible بيظهروا التلميح :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.tip:hover::after/.test(r.selectorText || '') && /\.tip:focus-visible::after/.test(r.selectorText || '') && r.style.opacity === '1' && r.style.visibility === 'visible' && /translate\(-50%,\s*0(px)?\)/.test(r.style.transform))
:::
:::hint
`content: attr(data-tip)` جوه `.tip::after`، ومخفي بـ `opacity: 0; visibility: hidden`. و`.tip:hover::after, .tip:focus-visible::after` بيظهروه.
:::

## step: هيكل التحميل (Skeleton)

قبل ما المحتوى الحقيقي يوصل، بنعرض **أشكال رمادية بتلمع** بتوحي للمستخدم إن حاجة بتتحمّل. اللمعة دي حركة تدرّج لوني:

```html
      <section class="demo" id="d-skeleton">
        <h2>هيكل التحميل (Skeleton)</h2>
        <div class="sk-card" aria-hidden="true">
          <div class="sk sk-avatar"></div>
          <div class="sk-lines">
            <div class="sk sk-line"></div>
            <div class="sk sk-line short"></div>
          </div>
        </div>
      </section>
```

```css
.sk {
  background: linear-gradient(90deg, #273449 25%, #3a4a63 37%, #273449 63%);
  background-size: 400% 100%;
  border-radius: 8px;
  animation: shimmer 1.4s ease infinite;
}

.sk-card {
  display: flex;
  gap: 14px;
  align-items: center;
}

.sk-avatar {
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 50%;
}

.sk-lines {
  flex: 1;
  display: grid;
  gap: 10px;
}

.sk-line {
  height: 14px;
}

.sk-line.short {
  width: 60%;
}

@keyframes shimmer {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0 0;
  }
}
```

- **التدرّج**: `linear-gradient` بـ ٣ ألوان رمادية: غامق ثم أفتح شوية في النص ثم غامق. اللمعة هي الجزء الفاتح.
- **السر في `background-size: 400% 100%`**: الخلفية أعرض من العنصر ٤ مرات، فاللمعة بتبان جزء صغير بس.
- الحركة: `@keyframes shimmer` بتحرّك `background-position` من `100%` لـ `0`، فاللمعة بتعدّي على العنصر من جنب لجنب. و`infinite` علشان تتكرر.
- `.sk-card`: فلكس فيه دايرة (الصورة الرمزية ٥٢ بكسل، `flex: none` علشان مايتضغطش) وعمودين خطوط (`.sk-lines` شبكة).
- **`.sk-line.short`**: الخط التاني عرضه ٦٠٪ علشان يبان زي سطر نص أقصر. وده بيتحدد بـ class مركّب (`.sk-line.short`) على نفس العنصر.
- `aria-hidden="true"` علشان قارئ الشاشة مايقراش أشكال فاضية.

:::tests
فيه كارت الهيكل وجواه 3 أشكال :: $$('#d-skeleton .sk').length === 3 && !!$('#d-skeleton .sk-card[aria-hidden="true"] > .sk-avatar') && !!$('#d-skeleton .sk-lines > .sk-line.short')
الخلفية تدرّج بحجم 400% 100% وأركان 8px :: /linear-gradient/.test(css('.sk', 'background-image')) && css('.sk', 'background-size') === '400% 100%' && css('.sk-line', 'border-top-left-radius') === '8px'
الأنيميشن shimmer للأبد :: css('.sk', 'animation-name') === 'shimmer' && parseFloat(css('.sk', 'animation-duration')) === 1.4 && css('.sk', 'animation-iteration-count') === 'infinite'
الـ keyframes بيحرّك مكان الخلفية :: const r = [...doc.styleSheets].flatMap(s => [...s.cssRules]).find(r => r.name === 'shimmer'); return !!r && r.cssRules.length === 2 && /^100%/.test(r.cssRules[0].style.backgroundPosition) && /^0/.test(r.cssRules[1].style.backgroundPosition)
الصف فلكس والدايرة 52 في 52 ومبتتضغطش :: css('.sk-card', 'display') === 'flex' && css('.sk-card', 'column-gap') === '14px' && Math.round(rect('.sk-avatar').width) === 52 && Math.round(rect('.sk-avatar').height) === 52 && css('.sk-avatar', 'border-top-left-radius') === '50%' && css('.sk-avatar', 'flex-shrink') === '0'
الخطوط في شبكة وبتاخد باقي العرض :: css('.sk-lines', 'display') === 'grid' && css('.sk-lines', 'row-gap') === '10px' && css('.sk-lines', 'flex-grow') === '1'
ارتفاع الخط 14 والقصير 60 في المية :: Math.round(rect('.sk-line').height) === 14 && Math.abs(rect('.sk-line.short').width / rect('.sk-lines').width - 0.6) < 0.02
:::
:::hint
`.sk` فيه `background: linear-gradient(...)` و`background-size: 400% 100%` و`animation: shimmer 1.4s ease infinite`. والـ keyframes بيحرّك `background-position` من `100% 0` لـ `0 0`.
:::

## step: إشعار (Toast)

الإشعار بينزل من فوق، يستنى شوية، ويطلع. ده بيحتاج **محطات في النص** (نسب مئوية في الـ keyframes):

```html
      <section class="demo" id="d-toast">
        <h2>إشعار (Toast)</h2>
        <div class="toast-stage">
          <div class="toast" role="status">✅ تم حفظ التغييرات</div>
        </div>
      </section>
```

```css
.toast-stage {
  position: relative;
  height: 70px;
  overflow: hidden;
  background: var(--bg);
  border-radius: 12px;
}

.toast {
  position: absolute;
  inset-inline: 12px;
  top: 12px;
  padding: 10px 14px;
  font-weight: 700;
  color: #052e16;
  background: #4ade80;
  border-radius: 10px;
  animation: toast 4s ease-in-out infinite;
}

@keyframes toast {
  0% {
    opacity: 0;
    transform: translateY(-120%);
  }
  10% {
    opacity: 1;
    transform: translateY(0);
  }
  85% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-120%);
  }
}
```

- `.toast-stage`: مسرح صغير (`overflow: hidden`) علشان الإشعار وهو **خارج** المسرح مايبانش.
- الإشعار `position: absolute` بـ `inset-inline: 12px` (يمين وشمال ١٢).
- **الـ keyframes بـ ٤ محطات** على دورة ٤ ثواني:
  - **٠٪**: مخفي وفوق المسرح (`translateY(-120%)`).
  - **١٠٪**: نزل مكانه وظاهر (٠.٤ ثانية للنزول).
  - **٨٥٪**: لسه في مكانه (يعني مستني حوالي ٣ ثواني).
  - **١٠٠٪**: طلع وراح.
- `ease-in-out` بيطبّق على **كل جزء بين محطتين**، فكل نزول وطلوع ناعم.
- `infinite` هنا للعرض بس. في موقع حقيقي بتشغّله مرة واحدة لما يحصل حدث.
- `role="status"` علشان قارئ الشاشة يقرا الإشعار لما يظهر.

:::tests
فيه كارت الإشعار وجواه toast بدور status :: !!$('#d-toast > .toast-stage > .toast[role="status"]') && txt('.toast').length >= 8
المسرح relative بارتفاع 70 ومقصوص :: css('.toast-stage', 'position') === 'relative' && css('.toast-stage', 'height') === '70px' && css('.toast-stage', 'overflow') === 'hidden' && css('.toast-stage', 'border-top-left-radius') === '12px'
الإشعار absolute بهوامش 12px :: css('.toast', 'position') === 'absolute' && css('.toast', 'left') === '12px' && css('.toast', 'right') === '12px' && css('.toast', 'top') === '12px'
شكل الإشعار :: colorIs('.toast', 'background-color', '#4ade80') && colorIs('.toast', 'color', '#052e16') && Number(css('.toast', 'font-weight')) >= 700 && css('.toast', 'border-top-left-radius') === '10px'
الأنيميشن toast دورته 4 ثواني للأبد :: css('.toast', 'animation-name') === 'toast' && parseFloat(css('.toast', 'animation-duration')) === 4 && css('.toast', 'animation-timing-function') === 'ease-in-out' && css('.toast', 'animation-iteration-count') === 'infinite'
الـ keyframes بـ 4 محطات 0 و10 و85 و100 :: const r = [...doc.styleSheets].flatMap(s => [...s.cssRules]).find(r => r.name === 'toast'); return !!r && [...r.cssRules].map(k => k.keyText).join() === '0%,10%,85%,100%'
المحطات: يختفي فوق، يظهر، يستنى، يطلع :: const r = [...doc.styleSheets].flatMap(s => [...s.cssRules]).find(r => r.name === 'toast'); const k = r ? [...r.cssRules] : []; return k.length === 4 && k[0].style.opacity === '0' && /-120%/.test(k[0].style.transform) && k[1].style.opacity === '1' && k[2].style.opacity === '1' && k[3].style.opacity === '0'
:::
:::hint
`@keyframes toast { 0% { ... } 10% { ... } 85% { ... } 100% { ... } }` والـ `animation: toast 4s ease-in-out infinite` على `.toast`.
:::

## step: شريط التقدّم

شريط فيه خطوط مائلة بتتحرّك، وبيتملى من الصفر لنسبته لما الصفحة تفتح. والنسبة نفسها بتيجي من **متغيّر `--p`** على الـ HTML، فتغيّر الرقم من الـ HTML بس:

```html
      <section class="demo" id="d-progress">
        <h2>شريط تقدّم</h2>
        <div class="bar" style="--p: 72%">
          <span></span>
        </div>
        <p class="bar-label">٧٢٪ من الكورس</p>
      </section>
```

```css
.bar {
  height: 14px;
  overflow: hidden;
  background: var(--bg);
  border-radius: 999px;
}

.bar span {
  display: block;
  width: var(--p);
  height: 100%;
  background: repeating-linear-gradient(
    45deg,
    var(--brand) 0 10px,
    #818cf8 10px 20px
  );
  background-size: 28px 28px;
  border-radius: inherit;
  animation: fill 1.2s ease-out both, stripes 0.8s linear infinite;
}

.bar-label {
  margin: 8px 0 0;
  font-size: 0.9rem;
  color: var(--muted);
}

@keyframes fill {
  from {
    width: 0;
  }
}

@keyframes stripes {
  to {
    background-position: 28px 0;
  }
}
```

- **`style="--p: 72%"`**: متغيّر CSS معرّف **inline** على العنصر. والـ `span` بيستخدمه: `width: var(--p)`. ده بيخلّي نفس الـ CSS يشتغل لأي نسبة.
- الخطوط المائلة بـ `repeating-linear-gradient(45deg, ...)`: بتكرر شريطين متبادلين كل ٢٠ بكسل. و`background-size: 28px 28px` علشان طول الدورة يتطابق مع الحركة.
- **أنيميشنين على نفس العنصر** مفصولين بفاصلة:
  - `fill`: من عرض صفر لـ `var(--p)` مرة واحدة (`both`). لاحظ الـ keyframes فيها `from` بس، والـ `to` المتصل بالقيمة الحالية.
  - `stripes`: بتحرّك الخلفية ٢٨ بكسل بسرعة ثابتة وللأبد، فالخطوط **بتجري**.
- `border-radius: inherit` علشان الـ `span` ياخد استدارة أبوه (الشريط).

:::tests
فيه كارت الشريط والنسبة 72% من متغيّر inline :: !!$('#d-progress > .bar > span') && $('.bar').style.getPropertyValue('--p').trim() === '72%' && txt('.bar-label').length >= 5
شكل الشريط :: css('.bar', 'height') === '14px' && css('.bar', 'overflow') === 'hidden' && colorIs('.bar', 'background-color', '#0f172a') && css('.bar', 'border-top-left-radius') === '999px'
عرض الـ span من المتغيّر :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => (r.selectorText || '').trim() === '.bar span' && r.style.width === 'var(--p)')
الخطوط المائلة وحجمها 28px :: /repeating-linear-gradient/.test(css('.bar span', 'background-image')) && css('.bar span', 'background-size') === '28px 28px' && css('.bar span', 'border-top-left-radius') === '999px'
أنيميشنين على الـ span :: css('.bar span', 'animation-name') === 'fill, stripes' && css('.bar span', 'animation-duration') === '1.2s, 0.8s' && css('.bar span', 'animation-iteration-count') === '1, infinite' && css('.bar span', 'animation-fill-mode') === 'both, none'
الـ keyframes موجودين :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return R.some(r => r.name === 'fill' && r.cssRules.length === 1) && R.some(r => r.name === 'stripes' && [...r.cssRules].some(k => /28px/.test(k.style.backgroundPosition)))
العرض النهائي 72% من الشريط :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { animation: none !important; }' })); return Math.abs(rect('.bar span').width / rect('.bar').width - 0.72) < 0.01 && Math.round(rect('.bar span').height) === 14
:::
:::hint
`.bar span { width: var(--p); animation: fill 1.2s ease-out both, stripes 0.8s linear infinite; }` و`@keyframes fill { from { width: 0; } }`.
:::

## step: كارت بيكشف التفاصيل

آخر مكوّن: كارت صورة (هنا خلفية متدرّجة وإيموجي) وفيه شريط معلومات **مستخبي تحته**، بيطلع لما تعدّي عليه، والصورة بتكبر شوية:

```html
      <section class="demo" id="d-card">
        <h2>كارت بيكشف التفاصيل</h2>
        <article class="photo" tabindex="0">
          <div class="photo-art" aria-hidden="true">🌄</div>
          <div class="photo-info">
            <h3>رحلة سيوة</h3>
            <p>٣ أيام وسط الواحة</p>
          </div>
        </article>
      </section>
```

```css
.photo {
  position: relative;
  height: 180px;
  overflow: hidden;
  border-radius: 14px;
  cursor: pointer;
}

.photo-art {
  display: grid;
  place-items: center;
  height: 100%;
  font-size: 4rem;
  background: linear-gradient(135deg, #f59e0b, #ef4444);
  transition: transform 0.5s ease;
}

.photo-info {
  position: absolute;
  inset: auto 0 0;
  padding: 14px 16px;
  background: rgba(15, 23, 42, 0.88);
  transform: translateY(100%);
  transition: transform 0.35s ease-out;
}

.photo-info h3 {
  margin: 0;
  font-size: 1rem;
}

.photo-info p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--muted);
}

.photo:hover .photo-art,
.photo:focus-within .photo-art {
  transform: scale(1.12);
}

.photo:hover .photo-info,
.photo:focus-within .photo-info {
  transform: translateY(0);
}
```

- `.photo` بـ `overflow: hidden`: أي حاجة تخرج برّه الكارت (الشريط المستخبي، والصورة وهي بتكبر) **بتتقص** عند حدوده.
- **الشريط**: `position: absolute` على قاع الكارت (`inset: auto 0 0` يعني فوق: تلقائي، وباقي الجهات صفر)، وفي الأول بيتزاح لتحت **بنسبة ١٠٠٪ من ارتفاعه** (`translateY(100%)`) فيبقى تحت الكارت بالظبط ومقصوص. واستخدمنا النسبة علشان مانحتاجش نعرف ارتفاع الشريط.
- على `:hover` يرجع `translateY(0)` والصورة `scale(1.12)`.
- **`:focus-within`** بجانب `:hover`: الكارت له `tabindex="0"` فمستخدم الكيبورد يقدر يوصل له بـ Tab، ولما يركّز عليه، نفس التأثير يحصل. من غيرها المعلومات دي محجوبة عن مستخدمي الكيبورد.
- `transition` على الاتنين بمدد مختلفة (٠.٥ للصورة و٠.٣٥ للشريط) علشان الحركة تبان طبيعية ومش متزامنة بشكل ميكانيكي.

:::tests
فيه كارت الصورة بـ tabindex وشريط المعلومات :: !!$('#d-card > article.photo[tabindex="0"]') && !!$('.photo > .photo-art[aria-hidden="true"]') && !!$('.photo > .photo-info > h3') && txt('.photo-info p').length >= 5
الكارت relative بارتفاع 180 ومقصوص :: css('.photo', 'position') === 'relative' && css('.photo', 'height') === '180px' && css('.photo', 'overflow') === 'hidden' && css('.photo', 'border-top-left-radius') === '14px' && css('.photo', 'cursor') === 'pointer'
الصورة بتملى الكارت بتدرّج وانتقال 0.5 :: Math.round(rect('.photo-art').height) === 180 && css('.photo-art', 'place-items') === 'center' && /linear-gradient/.test(css('.photo-art', 'background-image')) && css('.photo-art', 'transition-duration') === '0.5s'
الشريط absolute على القاع :: css('.photo-info', 'position') === 'absolute' && css('.photo-info', 'bottom') === '0px' && css('.photo-info', 'left') === '0px' && css('.photo-info', 'right') === '0px'
الشريط مستخبي تحت الكارت :: Math.round(rect('.photo-info').top - rect('.photo').bottom) === 0 && new DOMMatrix(css('.photo-info', 'transform')).f > 20
الشريط شبه شفاف وانتقاله 0.35 :: css('.photo-info', 'background-color') === 'rgba(15, 23, 42, 0.88)' && css('.photo-info', 'transition-duration') === '0.35s' && css('.photo-info', 'transition-timing-function') === 'ease-out'
الـ hover والـ focus-within بيكبّروا الصورة :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.photo:hover \.photo-art/.test(r.selectorText || '') && /\.photo:focus-within \.photo-art/.test(r.selectorText || '') && /scale\(1\.12\)/.test(r.style.transform))
والشريط بيطلع :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.photo:hover \.photo-info/.test(r.selectorText || '') && /\.photo:focus-within \.photo-info/.test(r.selectorText || '') && /translateY\(0/.test(r.style.transform))
:::
:::hint
الشريط `.photo-info { position: absolute; inset: auto 0 0; transform: translateY(100%); }` و`.photo:hover .photo-info, .photo:focus-within .photo-info { transform: translateY(0); }`.
:::

## step: اللمسات النهائية

آخر خطوة، الفرق بين معمل «شغّال» ومعمل «محترم»: كروت بتدخل بالتتابع، وحلقة تركيز لمستخدمي الكيبورد، وتقليل الحركة:

```css
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.demo {
  animation: rise 0.5s ease-out both;
}

.demo:nth-child(2) { animation-delay: 0.08s; }
.demo:nth-child(3) { animation-delay: 0.16s; }
.demo:nth-child(4) { animation-delay: 0.24s; }
.demo:nth-child(5) { animation-delay: 0.32s; }
.demo:nth-child(6) { animation-delay: 0.4s; }
.demo:nth-child(7) { animation-delay: 0.48s; }
.demo:nth-child(8) { animation-delay: 0.56s; }

.btn:focus-visible,
.tip:focus-visible,
.photo:focus-visible,
.acc-input:focus-visible + .acc-head {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- **الدخول بالتتابع (Stagger)**: كل `.demo` بيظهر بـ `rise` (من تحت وشفاف)، وبنزوّد `animation-delay` لكل كارت بـ `:nth-child(n)` (٠.٠٨ ثانية بين كل واحد والتاني). فالصفحة بتتفتح والكروت بتظهر ورا بعض.
- **حلقة التركيز**: لو المستخدم بيتنقل بـ Tab، لازم يشوف هو فين. بنحط `outline` واضح بلون التمييز على الأزرار والتلميحات والكارت، وعلى الـ label بتاع الأكورديون (لما الـ checkbox المخفي يتركّز).
- **تقليل الحركة**: لو المستخدم مفعّل الإعداد، كل الأنيميشن والانتقالات بتبقى فورية (٠.٠١ ملّي ثانية) ومرة واحدة بس (`iteration-count: 1`). ده بيوقف الـ spinner والـ shimmer والـ toast اللي كانوا بيلفّوا للأبد، وهي أكتر حركات بتتعب الناس.

كده خلّصت! جرّب المعمل كله: مرّر الماوس، واتنقّل بالـ Tab، وافتح الأكورديون. وده ممكن يبقى جزء من معرض أعمالك.

:::tests
الأنيميشن rise اتعرّف بمحطتين :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.name === 'rise' && r.cssRules.length === 2 && [...r.cssRules].some(k => k.keyText === '0%' && k.style.opacity === '0'))
الكروت بتظهر بـ rise بنص ثانية :: css('.demo', 'animation-name') === 'rise' && parseFloat(css('.demo', 'animation-duration')) === 0.5 && css('.demo', 'animation-fill-mode') === 'both'
تأخير الكروت متصاعد 0.08 بين كل واحد :: $$('.demo').map(d => Math.round(parseFloat(getComputedStyle(d).animationDelay) * 100)).join() === '0,8,16,24,32,40,48,56'
استخدمت nth-child لكل كارت :: (src.css.match(/\.demo:nth-child\(/g) || []).length >= 7
حلقة التركيز على الأزرار والتلميح والكارت والأكورديون :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.btn:focus-visible/.test(r.selectorText || '') && /\.tip:focus-visible/.test(r.selectorText || '') && /\.photo:focus-visible/.test(r.selectorText || '') && /\.acc-input:focus-visible \+ \.acc-head/.test(r.selectorText || '') && /outline:\s*3px solid var\(--accent\)/.test(r.cssText))
فيه قاعدة تقليل الحركة :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /prefers-reduced-motion:\s*reduce/.test(r.media.mediaText) && [...r.cssRules].some(x => x.style.animationDuration === '0.01ms' && x.style.animationIterationCount === '1' && x.style.transitionDuration === '0.01ms'))
:::
:::hint
`.demo { animation: rise 0.5s ease-out both; }` و`.demo:nth-child(2) { animation-delay: 0.08s; }` وهكذا. وفي الآخر `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { ... } }`.
:::
