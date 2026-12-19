---
id: expense-tracker
type: project
title: مصاريفي (متتبّع المصاريف)
summary: تطبيق مصاريف كامل في ١٢ خطوة: Classes وحقول خاصة، تنسيق الفلوس والتواريخ بـ Intl، إضافة وحذف وتصفية، إجماليات حسب الفئة، حفظ في المتصفح وميزانية بتنبّهك.
time: 150
level: متقدم
tags: javascript, classes, intl, localstorage, immutability, dom, reduce
---

## about

هتبني **مصاريفي**: تطبيق بتسجّل فيه كل مصروف (وصف ومبلغ وفئة وتاريخ)، وهو يحسبلك الإجمالي، ويوريك فلوسك بتروح في إيه، وينبّهك لو عدّيت ميزانيتك. ودي مشروع الختام لكل اللي اتعلمته في JavaScript.

هيكون فيه:

- **Classes**: `Expense` للمصروف الواحد، و`ExpenseStore` اللي بيدير القايمة وبيخبّي بياناته في حقل خاص `#items`.
- **بيانات غير متغيّرة**: الإضافة والحذف بيعملوا مصفوفة جديدة (`spread` و`filter`) بدل ما يعدّلوا القديمة.
- **تنسيق احترافي** للفلوس والتواريخ بـ `Intl`.
- **فورم بتحقق** من المدخلات ورسايل خطأ واضحة.
- **إجماليات حسب الفئة** بـ `reduce` و`Object.entries` وأشرطة نسب.
- **تصفية** بالفئة، وعدّاد بالعربي الصح.
- **حفظ في المتصفح** مع حماية من البيانات التالفة.
- **ميزانية شهرية** بشريط بيحمرّ لما تعدّيها.

بعد المشروع ده هتعرف تبني أي تطبيق بيانات: **نموذج (Model)** يدير البيانات، و**دوال رسم (render)** بتحوّلها لواجهة، و**أحداث** بتربط المستخدم بالاتنين.

## skills

- تصميم **Classes** بحقول خاصة `#` وgetters ودوال `add` و`remove`
- تحديث البيانات من غير تعديلها: `spread` و`filter` و`toSorted`
- `reduce` و`Object.entries` لتجميع الفلوس حسب الفئة
- `Intl.NumberFormat` و`Intl.DateTimeFormat` لتنسيق العرض
- بناء الواجهة من البيانات بـ `createElement` و`textContent` (من غير `innerHTML`)
- التحقق من الفورم، و**Event Delegation** مع إدارة التركيز بعد الحذف
- `localStorage` مع `JSON` و`toJSON` والتحقق من البيانات المخزّنة

## step: هيكل الصفحة

نبدأ بالـ HTML. هنكتب الصفحة كلها بـ **مصروف واحد «مثال»** في القايمة علشان نشوفه وننسّقه بالـ CSS، وبعدين JavaScript هو اللي هيبني القايمة من البيانات:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مصاريفي | X Code</title>
</head>
<body>
  <main class="app">
    <header class="app__head">
      <h1 class="app__title">💸 مصاريفي</h1>
      <p class="app__sub">سجّل مصاريفك وشوف فلوسك بتروح فين</p>
    </header>

    <section class="total" aria-live="polite">
      <p class="total__label" id="total-label">إجمالي المصاريف</p>
      <p class="total__value" id="total">EGP 0.00</p>
      <p class="total__count" id="count">مفيش مصاريف</p>
    </section>

    <form class="form" id="form" novalidate>
      <h2 class="form__title">إضافة مصروف</h2>

      <div class="field">
        <label for="title">الوصف</label>
        <input id="title" type="text" maxlength="60"
               placeholder="مثال: غدا" autocomplete="off">
      </div>

      <div class="form__row">
        <div class="field">
          <label for="amount">المبلغ</label>
          <input id="amount" type="number" min="0" step="0.01"
                 inputmode="decimal" placeholder="0.00">
        </div>
        <div class="field">
          <label for="category">الفئة</label>
          <select id="category">
            <option>أكل</option>
            <option>مواصلات</option>
            <option>فواتير</option>
            <option>ترفيه</option>
            <option>أخرى</option>
          </select>
        </div>
      </div>

      <div class="field">
        <label for="date">التاريخ</label>
        <input id="date" type="date">
      </div>

      <p class="form__error" id="form-error" role="alert" hidden></p>
      <button class="btn" type="submit">إضافة المصروف</button>
    </form>

    <section class="list">
      <div class="list__head">
        <h2 class="list__title">المصاريف</h2>
      </div>

      <ul class="items" id="list">
        <li class="item">
          <span class="item__icon" aria-hidden="true">🍔</span>
          <div class="item__body">
            <p class="item__title">غدا</p>
            <p class="item__meta">أكل · <bdi>5 Mar 2026</bdi></p>
          </div>
          <span class="item__amount">EGP 50.00</span>
          <button class="item__delete" type="button"
                  data-action="delete" aria-label="حذف غدا">✕</button>
        </li>
      </ul>
      <p class="empty" id="empty" hidden>
        مفيش مصاريف لسه. ضيف أول مصروف من الفورم فوق.
      </p>
    </section>
  </main>
</body>
</html>
```

- **`section.total`** فيها الإجمالي والعدّاد، و`aria-live="polite"` بتخلّي قارئ الشاشة ينطق الإجمالي الجديد لما يتغيّر.
- كل حقل ليه **`label` مربوط بـ `for`** بالـ `id` بتاعه: ده بيخلّي الضغط على الكلمة يفتح الحقل، وقارئ الشاشة يعرف اسمه.
- **`novalidate`** على الفورم: هنعمل التحقق بنفسنا برسايل عربية (مش رسايل المتصفح).
- **`type="number"`** مع `step="0.01"` للمبلغ (قروش)، و**`type="date"`** للتاريخ (بيدّيك منتقي تاريخ جاهز).
- **`p#form-error`** بـ `role="alert"` و`hidden`: رسالة الخطأ هتظهر لما نحتاجها، وقارئ الشاشة هينطقها فوراً.
- **`p#empty`** كمان `hidden`: رسالة «مفيش مصاريف» هنظهرها من JavaScript.
- الـ `li` الأول **مثال مؤقت** هنشيله لما نبني القايمة من البيانات. وكل زرار فيه `data-action="delete"` و`aria-label` يوضّح هو بيحذف إيه.

:::tests
الملف HTML كامل: DOCTYPE وlang وdir وviewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان للصفحة :: txt('title').length >= 3
العنوان h1 جوه الهيدر :: !!$('main.app > header.app__head > h1.app__title') && txt('.app__title').length >= 4
كارت الإجمالي: label وقيمة وعدّاد :: !!$('main.app > section.total > p.total__label#total-label') && /EGP/.test(txt('#total')) && txt('#count').length >= 3 && !!$('.total__value#total') && !!$('.total__count#count')
الإجمالي بيتنطق لقارئ الشاشة :: $('section.total').getAttribute('aria-live') === 'polite'
الفورم: عنوان وnovalidate :: !!$('main.app > form.form#form') && $('#form').hasAttribute('novalidate') && !!$('#form > h2.form__title')
كل حقل ليه label مربوط بيه :: ['title', 'amount', 'category', 'date'].every(id => !!$('label[for="' + id + '"]') && !!$('#' + id))
أنواع الحقول صح :: $('#title').type === 'text' && $('#amount').type === 'number' && $('#amount').getAttribute('step') === '0.01' && $('#date').type === 'date' && $('#category').tagName === 'SELECT'
الفئات الخمسة :: $$('#category option').map(o => o.textContent.trim()).join() === 'أكل,مواصلات,فواتير,ترفيه,أخرى'
رسالة الخطأ مخفية ومعاها role=alert :: !!$('#form > p.form__error#form-error') && $('#form-error').hidden === true && $('#form-error').getAttribute('role') === 'alert'
زرار الإضافة من نوع submit :: !!$('#form > button.btn[type="submit"]') && txt('#form > button.btn').length >= 5
القايمة: عنوان وـ ul :: !!$('main.app > section.list > .list__head > h2.list__title') && !!$('section.list > ul.items#list')
المصروف المثال بكل أجزائه :: !!$('#list > li.item > .item__icon') && !!$('#list > li.item > .item__body > .item__title') && !!$('#list > li.item > .item__body > .item__meta') && !!$('#list > li.item > .item__amount')
زرار الحذف زرار حقيقي وواضح :: !!$('#list > li.item > button.item__delete[type="button"]') && $('#list .item__delete').dataset.action === 'delete' && $('#list .item__delete').getAttribute('aria-label').length >= 4
رسالة الحالة الفاضية مخفية :: !!$('section.list > p.empty#empty') && $('#empty').hidden === true && txt('#empty').length >= 10
:::
:::hint
`main.app` فيها: `header.app__head` (فيه `h1` و`p`)، و`section.total` (فيها ٣ `p` بـ ids: `total-label` و`total` و`count`)، و`form#form` (حقول `title` و`amount` و`category` و`date`، وبعدها `p#form-error` وزرار submit)، و`section.list` (فيها `div.list__head` و`ul#list` ومعاه `li.item` مثال، وبعده `p#empty`).
:::

## step: ربط CSS والأساسيات

اربط `style.css` في الـ `head`:

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css` اكتب الأساسيات: الخلفية الغامقة، الحاوية في النص، الهيدر، وكارت الإجمالي بتدرّج أخضر:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  padding: 24px 0 48px;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  background: #0b1220;
  color: #e2e8f0;
  line-height: 1.6;
}

.app {
  width: min(92vw, 640px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.app__head {
  text-align: center;
}

.app__title {
  margin: 0;
  font-size: 1.8rem;
}

.app__sub {
  margin: 4px 0 0;
  color: #94a3b8;
}

.total {
  padding: 22px;
  text-align: center;
  background: linear-gradient(135deg, #064e3b, #065f46);
  border-radius: 20px;
}

.total__label {
  margin: 0;
  color: #a7f3d0;
  font-size: 0.95rem;
}

.total__value {
  margin: 4px 0;
  font-size: clamp(1.6rem, 9vw, 2.4rem);
  font-weight: 800;
  direction: ltr;
  overflow-wrap: anywhere;
}

.total__count {
  margin: 0;
  color: #d1fae5;
}
```

- **`width: min(92vw, 640px)`**: عرض مرن: ٩٢% من الشاشة بحد أقصى ٦٤٠ بكسل. على الموبايل بياخد الشاشة تقريباً، وعلى الكمبيوتر بيقف عند ٦٤٠. وبـ `margin: 0 auto` بيتوسّط.
- **`display: grid; gap: 16px`** على `.app`: كل الأقسام فوق بعض بمسافات ثابتة من غير `margin` على كل واحد.
- **`direction: ltr`** على الإجمالي: الأرقام والرموز (`EGP 1,234.50`) لازم تتقرا من الشمال لليمين، وإلا ممكن ترتيب الأجزاء يتلخبط جوه صفحة عربية (RTL).
- **`linear-gradient(135deg, ...)`**: تدرّج لون بزاوية، شغّال كـ `background` (مش `background-color`).
- **`grid-template-columns: minmax(0, 1fr)`**: من غيرها العمود الوحيد في الـ grid بياخد عرض **أعرض محتوى** جواه، فمبلغ طويل جداً يوسّع الصفحة كلها برّه الشاشة. بـ `minmax(0, 1fr)` العمود بيفضل في حدود الحاوية، و`overflow-wrap: anywhere` بتسمح للرقم الطويل يلف على سطرين بدل ما يخرج برّه.
- **`clamp(1.6rem, 9vw, 2.4rem)`**: حجم خط مرن: بيصغر على الموبايل ويقف عند ٢.٤rem على الشاشات الكبيرة.

:::tests
ملف CSS مربوط في الـ head :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && [...doc.styleSheets].length >= 1
الخلفية غامقة والنص فاتح :: colorIs('body', 'background-color', '#0b1220') && colorIs('body', 'color', '#e2e8f0') && css('body', 'margin') === '0px'
الحاوية عرضها ٦٤٠ ومتوسّطة :: Math.abs(rect('.app').width - 640) <= 1 && Math.abs(rect('.app').left - (win.innerWidth - rect('.app').right)) <= 2
الأقسام فوق بعض في grid :: css('.app', 'display') === 'grid' && parseFloat(css('.app', 'row-gap')) >= 12
الهيدر متوسّط :: css('.app__head', 'text-align') === 'center' && parseFloat(css('.app__title', 'font-size')) >= 26
كارت الإجمالي: تدرّج وحواف مدوّرة :: /linear-gradient/.test(css('.total', 'background-image')) && parseFloat(css('.total', 'border-top-left-radius')) >= 16 && parseFloat(css('.total', 'padding-top')) >= 16 && css('.total', 'text-align') === 'center'
قيمة الإجمالي كبيرة وتتقرا من الشمال :: parseFloat(css('#total', 'font-size')) >= 32 && Number(css('#total', 'font-weight')) >= 700 && css('#total', 'direction') === 'ltr'
مفيش تمرير أفقي على الموبايل @320 :: doc.documentElement.scrollWidth <= 320 && rect('.app').right <= 320 && rect('.app').left >= 0
مبلغ طويل جداً مبيكسرش الكارت على الموبايل @320 :: $('#total').textContent = 'EGP 123,456,789.50'; return doc.documentElement.scrollWidth <= 320 && rect('.total').right <= 320 && rect('.total').left >= 0;
:::
:::hint
`body` بخلفية `#0b1220` ولون `#e2e8f0` و`margin: 0`. و`.app` بـ `width: min(92vw, 640px)` و`margin: 0 auto` و`display: grid` و`grid-template-columns: minmax(0, 1fr)` و`gap: 16px`. وكارت `.total` بـ `background: linear-gradient(135deg, #064e3b, #065f46)` و`border-radius: 20px` و`text-align: center`. و`.total__value` بـ `font-size: clamp(1.6rem, 9vw, 2.4rem)` و`font-weight: 800` و`direction: ltr` و`overflow-wrap: anywhere`.
:::

## step: تنسيق الفورم والقايمة

دلوقتي نكمّل `style.css`: الفورم والحقول والزرار، وبعدها القايمة وعناصرها، والحالة الفاضية، والموبايل:

```css
.form,
.list {
  padding: 20px;
  background: #111a2e;
  border-radius: 18px;
}

.form {
  display: grid;
  gap: 12px;
}

.form__title,
.list__title {
  margin: 0;
  font-size: 1.1rem;
}

.form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.field {
  display: grid;
  gap: 4px;
}

.field label {
  font-size: 0.9rem;
  color: #94a3b8;
}

.field input,
.field select {
  width: 100%;
  padding: 10px 12px;
  font: inherit;
  color: #e2e8f0;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
}

.field input:focus,
.field select:focus {
  outline: 2px solid #22c55e;
  outline-offset: 1px;
  border-color: transparent;
}

.form__error {
  margin: 0;
  padding: 8px 12px;
  color: #fecaca;
  background: #7f1d1d;
  border-radius: 10px;
}

.btn {
  padding: 12px 18px;
  font: inherit;
  font-weight: 700;
  color: #052e16;
  background: #22c55e;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
}

.btn:hover {
  background: #4ade80;
}

.btn:active {
  transform: translateY(1px);
}

.btn:focus-visible {
  outline: 3px solid #bbf7d0;
  outline-offset: 2px;
}

.list__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.items {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  grid-template-areas: "icon body amount delete";
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #0b1220;
  border: 1px solid #1e293b;
  border-radius: 14px;
}

.item__icon {
  grid-area: icon;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  font-size: 1.3rem;
  background: #1e293b;
  border-radius: 12px;
}

.item__body {
  grid-area: body;
  min-width: 0;
}

.item__title {
  margin: 0;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.item__meta {
  margin: 0;
  font-size: 0.85rem;
  color: #94a3b8;
}

.item__amount {
  grid-area: amount;
  font-weight: 800;
  color: #fca5a5;
  direction: ltr;
  white-space: nowrap;
}

.item__delete {
  grid-area: delete;
  width: 36px;
  height: 36px;
  font: inherit;
  color: #94a3b8;
  background: transparent;
  border: 1px solid #334155;
  border-radius: 10px;
  cursor: pointer;
}

.item__delete:hover,
.item__delete:focus-visible {
  color: #fecaca;
  background: #7f1d1d;
  border-color: #ef4444;
}

.empty {
  margin: 0;
  padding: 24px 0;
  text-align: center;
  color: #94a3b8;
}

@media (max-width: 480px) {
  .form__row {
    grid-template-columns: 1fr;
  }

  .item {
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas:
      "icon body delete"
      "icon amount delete";
  }

  .item__amount {
    white-space: normal;
    overflow-wrap: anywhere;
  }
}
```

- **الحقول**: `width: 100%` و`padding` مريح و`font: inherit` (علشان `input` و`select` مش بيرثوا الخط تلقائياً)، وحلقة تركيز خضرا `:focus` واضحة.
- **`.item` بـ grid areas**: `"icon body amount delete"` بتحدد مكان كل جزء بالاسم. على الشاشات الصغيرة بنغيّر الترتيب لسطرين: المبلغ تحت الوصف، من غير ما نلمس الـ HTML.
- **`min-width: 0`** على `.item__body`: من غيرها وصف طويل جداً مش بيتكسر وبيوسّع الكارت برّه الشاشة (عنصر الـ grid افتراضياً مبيصغرش عن محتواه). مع `overflow-wrap: anywhere` النص بيلف.
- **`.btn:focus-visible`**: حلقة التركيز بتظهر لمستخدم الكيبورد بس، مش مع الضغط بالماوس.
- **`minmax(0, 1fr)`** بدل `1fr` وحدها: العمود المرن بيقدر يصغر عن محتواه، فمبلغ كبير جداً مبيوسّعش العنصر برّه الكارت.
- **`@media (max-width: 480px)`**: حقل المبلغ والفئة بيبقوا تحت بعض، وعنصر القايمة بيبقى سطرين، والمبلغ يلف لو طويل (`overflow-wrap: anywhere`).

:::tests
كارت الفورم والقايمة :: colorIs('.form', 'background-color', '#111a2e') && colorIs('.list', 'background-color', '#111a2e') && parseFloat(css('.form', 'border-top-left-radius')) >= 14 && css('.form', 'display') === 'grid'
المبلغ والفئة جنب بعض على الشاشة الكبيرة :: css('.form__row', 'display') === 'grid' && Math.abs(rect('.form__row .field:nth-child(1)').top - rect('.form__row .field:nth-child(2)').top) < 2
الحقول بخلفية غامقة وحواف وبعرض كامل :: colorIs('#title', 'background-color', '#0b1220') && parseFloat(css('#title', 'border-top-left-radius')) >= 8 && rect('#title').width >= rect('.field').width - 2
عناوين الحقول رمادية :: colorIs('.field label', 'color', '#94a3b8')
الزرار أخضر وبمؤشر إصبع :: colorIs('.btn', 'background-color', '#22c55e') && css('.btn', 'cursor') === 'pointer' && Number(css('.btn', 'font-weight')) >= 700 && parseFloat(css('.btn', 'border-top-left-radius')) >= 8
القايمة من غير نقط وبمسافات :: css('.items', 'list-style-type') === 'none' && css('.items', 'display') === 'grid' && css('.list__head', 'display') === 'flex'
عنصر القايمة: grid وبخلفية غامقة :: css('.item', 'display') === 'grid' && colorIs('.item', 'background-color', '#0b1220') && parseFloat(css('.item', 'border-top-left-radius')) >= 10
ترتيب الأجزاء: الأيقونة يمين والحذف شمال :: rect('.item__icon').left > rect('.item__body').left && rect('.item__body').left > rect('.item__amount').left && rect('.item__amount').left > rect('.item__delete').left
الأيقونة مربع ٤٢ وزرار الحذف ٣٦ :: Math.round(rect('.item__icon').width) === 42 && Math.round(rect('.item__icon').height) === 42 && Math.round(rect('.item__delete').width) === 36 && css('.item__delete', 'cursor') === 'pointer'
المبلغ بلون أحمر فاتح ويتقرا من الشمال :: colorIs('.item__amount', 'color', '#fca5a5') && css('.item__amount', 'direction') === 'ltr' && Number(css('.item__amount', 'font-weight')) >= 700
الحالة الفاضية متوسّطة ورمادية :: css('#empty', 'text-align') === 'center' && colorIs('#empty', 'color', '#94a3b8')
رسالة الخطأ بخلفية حمرا :: colorIs('.form__error', 'background-color', '#7f1d1d') && colorIs('.form__error', 'color', '#fecaca')
المبلغ والفئة تحت بعض على الموبايل @320 :: rect('.form__row .field:nth-child(2)').top > rect('.form__row .field:nth-child(1)').top + 20
المبلغ تحت الوصف على الموبايل @320 :: rect('.item__amount').top > rect('.item__body').bottom - 2 && rect('.item__delete').left >= 0
مفيش تمرير أفقي على الموبايل @320 :: doc.documentElement.scrollWidth <= 320 && rect('.form').right <= 320 && rect('.list').right <= 320
مبلغ طويل جداً مبيطلّعش العنصر برّه الكارت @320 :: $('.item__amount').textContent = 'EGP 123,456,789.50'; return doc.documentElement.scrollWidth <= 320 && rect('.item').left >= rect('.list').left && rect('.item').right <= rect('.list').right + 1;
:::
:::hint
`.form, .list` بخلفية `#111a2e` و`padding: 20px` و`border-radius: 18px`. `.form__row` فيها `display: grid` و`grid-template-columns: 1fr 1fr`. و`.item` فيها `grid-template-areas: "icon body amount delete"` وكل جزء بـ `grid-area` بنفس الاسم. وفي `@media (max-width: 480px)` غيّر الـ areas لـ `"icon body delete" "icon amount delete"` و`.form__row` لعمود واحد. وللأعمدة المرنة استخدم `minmax(0, 1fr)`.
:::

## step: الـ Classes: Expense وExpenseStore

دلوقتي نبدأ **JavaScript**. اربط الملف في الـ HTML (قبل `</body>`):

```html
  <script src="script.js"></script>
```

وفي `script.js` ابني **نموذج البيانات** (Model): مصروف واحد، ومخزن بيدير القايمة:

```js
// ===== النماذج (Classes) =====
const round2 = (n) => Math.round(n * 100) / 100;

class Expense {
  constructor({ id, title, amount, category, date }) {
    this.id = id;
    this.title = title;
    this.amount = amount;
    this.category = category;
    this.date = date;
  }
}

class ExpenseStore {
  #items;

  constructor(items = []) {
    this.#items = items.map((item) => new Expense(item));
  }

  get items() {
    return [...this.#items];
  }

  get total() {
    return round2(this.#items.reduce((sum, e) => sum + e.amount, 0));
  }

  add(data) {
    const id = Math.max(0, ...this.#items.map((e) => e.id)) + 1;
    this.#items = [...this.#items, new Expense({ ...data, id })];
  }

  remove(id) {
    this.#items = this.#items.filter((e) => e.id !== id);
  }
}

let store = new ExpenseStore();
```

- **`Expense`**: قالب بسيط، الـ constructor بياخد كائن واحد ويفكّه بالـ destructuring `({ id, title, ... })`.
- **`ExpenseStore`** هو العقل: فيه **حقل خاص `#items`** محدش يقدر يوصله من برّه الـ class. كل التعامل بيتم عن طريق `add` و`remove` والـ getters.
- **`get items()`** بترجّع **نسخة** `[...this.#items]`: لو حد غيّر المصفوفة اللي رجعتله (`push` مثلاً) مبيأثّرش على بيانات المخزن.
- **`add`** و**`remove`** بيعملوا **مصفوفة جديدة** (`[...old, new]` و`filter`) بدل التعديل في المكان. ده نفس أسلوب «عدم التغيّر» اللي اتعلمناه.
- **الـ id الجديد**: `Math.max(0, ...ids) + 1`. الصفر بيحمي لو القايمة فاضية.
- **`round2`**: جمع الأرقام العشرية في JavaScript بيطلّع أخطاء (`0.1 + 0.2` = `0.30000000000000004`)، فبنقرّب لأقرب قرش.
- مفيش حاجة بتظهر في الصفحة لسه: ده **منطق بس**. وده جمال الفصل: نقدر نختبره من غير أي واجهة.

:::tests
ملف script.js مربوط :: /<script\b[^>]*\bsrc\s*=\s*["']?(?:\.\/)?script\.js/i.test(src.main)
الـ classes موجودة :: typeof ev('Expense') === 'function' && typeof ev('ExpenseStore') === 'function' && /class\s+Expense\b/.test(src.js) && /class\s+ExpenseStore\b/.test(src.js)
Expense بيحمل الحقول :: const e = ev('new Expense({ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" })'); return e.id === 1 && e.title === 'غدا' && e.amount === 50 && e.category === 'أكل' && e.date === '2026-03-05';
المخزن بيبدأ فاضي :: ev('new ExpenseStore().items.length') === 0 && ev('new ExpenseStore().total') === 0
الإضافة بتدّي id جديد وبتجمع :: const s = ev('new ExpenseStore()'); s.add({ title: 'أ', amount: 10, category: 'أكل', date: '2026-03-05' }); s.add({ title: 'ب', amount: 5.5, category: 'أكل', date: '2026-03-05' }); return s.items.length === 2 && s.items[0].id === 1 && s.items[1].id === 2 && s.total === 15.5 && s.items[0] instanceof ev('Expense');
الحذف بالـ id :: const s = ev('new ExpenseStore([{ id: 1, title: "أ", amount: 1, category: "أكل", date: "2026-03-05" }, { id: 2, title: "ب", amount: 2, category: "أكل", date: "2026-03-05" }])'); s.remove(1); return s.items.length === 1 && s.items[0].id === 2 && s.total === 2;
الـ id الجديد أكبر من أكبر id موجود :: const s = ev('new ExpenseStore([{ id: 1, title: "أ", amount: 1, category: "أكل", date: "2026-03-05" }, { id: 5, title: "ب", amount: 2, category: "أكل", date: "2026-03-05" }])'); s.add({ title: 'ج', amount: 3, category: 'أكل', date: '2026-03-05' }); return s.items[2].id === 6;
البيانات محمية: تعديل النسخة مبيأثّرش :: const s = ev('new ExpenseStore()'); s.add({ title: 'أ', amount: 1, category: 'أكل', date: '2026-03-05' }); s.items.push({ id: 99 }); s.items.length = 0; return s.items.length === 1 && Object.keys(s).length === 0 && /#items/.test(src.js);
الجمع العشري مقرّب لأقرب قرش :: const s = ev('new ExpenseStore()'); s.add({ title: 'أ', amount: 0.1, category: 'أكل', date: '2026-03-05' }); s.add({ title: 'ب', amount: 0.2, category: 'أكل', date: '2026-03-05' }); return s.total === 0.3;
فيه مخزن جاهز اسمه store :: ev('store instanceof ExpenseStore') === true
مفيش أخطاء :: errors.length === 0
:::
:::hint
`class ExpenseStore { #items; constructor(items = []) { this.#items = items.map((i) => new Expense(i)); } get items() { return [...this.#items]; } ... }`. و`add(data)` بتحسب `id` وتعمل `this.#items = [...this.#items, new Expense({ ...data, id })]`. و`remove(id)` بـ `filter`. وفي الآخر `let store = new ExpenseStore();`.
:::

## step: عرض المصاريف من البيانات

نربط البيانات بالصفحة: نجيب العناصر، ونجهّز دوال التنسيق بـ `Intl`، وبعدين نبني كل `li` من بيانات المصروف. أولاً العناصر ودوال التنسيق (تحت `let store`):

```js
// ===== العناصر =====
const listEl = document.querySelector("#list");
const emptyEl = document.querySelector("#empty");
// ===== التنسيق =====
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EGP",
});

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const ICONS = {
  "أكل": "🍔",
  "مواصلات": "🚌",
  "فواتير": "💡",
  "ترفيه": "🎮",
  "أخرى": "📦",
};

function formatMoney(amount) {
  return money.format(amount);
}

function formatDate(iso) {
  return dateFmt.format(new Date(iso));
}
```

بعدها `visibleItems` (دلوقتي بترجّع كل المصاريف، وبعدين هتبقى بتراعي التصفية):

```js
function visibleItems() {
  return store.items;
}
```

وأهم جزء: **دوال الرسم**. `createItem` بتبني عنصر واحد، و`renderList` بترسم القايمة كلها:

```js
// ===== الرسم =====
function createItem(expense) {
  const li = document.createElement("li");
  li.className = "item";
  li.dataset.id = expense.id;

  const icon = document.createElement("span");
  icon.className = "item__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = ICONS[expense.category] ?? "📦";

  const body = document.createElement("div");
  body.className = "item__body";

  const title = document.createElement("p");
  title.className = "item__title";
  title.textContent = expense.title;

  const meta = document.createElement("p");
  meta.className = "item__meta";

  const date = document.createElement("bdi");
  date.textContent = formatDate(expense.date);
  meta.append(expense.category + " · ", date);

  body.append(title, meta);

  const amount = document.createElement("span");
  amount.className = "item__amount";
  amount.textContent = formatMoney(expense.amount);

  const del = document.createElement("button");
  del.className = "item__delete";
  del.type = "button";
  del.dataset.action = "delete";
  del.setAttribute("aria-label", "حذف " + expense.title);
  del.textContent = "✕";

  li.append(icon, body, amount, del);
  return li;
}

function renderList() {
  const items = visibleItems().toSorted(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  );

  listEl.replaceChildren(...items.map(createItem));
  emptyEl.hidden = items.length > 0;
}
```

وفي الآخر دالة `render` الرئيسية (دلوقتي بترسم القايمة بس) واستدعاؤها:

```js
function render() {
  renderList();
}

render();
```

- **`Intl.NumberFormat`** بيتعمل **مرة واحدة** برّه الدالة، لأن إنشاءه أبطأ من استخدامه.
- **`timeZone: "UTC"`** في تنسيق التاريخ: `new Date("2026-03-05")` بيتفسّر كمنتصف الليل UTC، وبدون كده ممكن يظهر **اليوم اللي قبله** في منطقة زمنية متأخرة عن UTC.
- **عنصر `bdi` حوالين التاريخ**: التاريخ إنجليزي جوه جملة عربية، والمتصفح ساعات بيلخبط ترتيب الأجزاء (الرقم ينفصل عن اسم الشهر). `bdi` بيعزل النص ده ويكتبه بالاتجاه الصح لوحده.
- **`createItem` بتستخدم `textContent` مش `innerHTML`**: وصف المصروف بيكتبه المستخدم، فلو كتب `<img onerror=...>` يتعرض كنص عادي بدل ما يتنفّذ. ده أهم قاعدة أمان في الـ DOM.
- **`.toSorted(...)`**: بترتّب **نسخة** (من غير ما تغيّر بيانات المخزن): الأحدث تاريخاً الأول، ولو التاريخ متساوي الأحدث إضافة (`id` أكبر). و`localeCompare` على نصوص `YYYY-MM-DD` بترتّبهم صح.
- **`replaceChildren(...items.map(createItem))`**: بتمسح القايمة القديمة وتحط الجديدة مرة واحدة. و`emptyEl.hidden` بيظهر الرسالة لما القايمة فاضية.
- **`render()` بتتنادى عند التحميل**، فالمثال المؤقت اللي في الـ HTML بيختفي (القايمة بتبدأ فاضية دلوقتي).

:::tests
formatMoney بتنسّق الجنيه :: ev('formatMoney(1234.5)').replace(/\s/g, ' ') === 'EGP 1,234.50' && ev('formatMoney(7)').replace(/\s/g, ' ') === 'EGP 7.00'
formatDate بتنسّق التاريخ :: ev('formatDate("2026-03-05")') === '5 Mar 2026'
الـ formatters بتتعمل مرة واحدة :: /Intl\.NumberFormat/.test(src.js) && /Intl\.DateTimeFormat/.test(src.js) && src.js.indexOf('Intl.NumberFormat') < src.js.indexOf('function formatMoney')
render بترسم عنصر لكل مصروف :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); return $$('#list > li.item').length === 3 && $('#empty').hidden === true;
الترتيب: الأحدث تاريخاً الأول :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); return $$('#list .item__title').map(e => e.textContent).join() === 'مترو,عشا,غدا';
بيانات المخزن ترتيبها ما اتغيّرش :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); render()'); return ev('store.items.map(e => e.id).join()') === '1,2';
محتوى العنصر: أيقونة ومبلغ وفئة وتاريخ :: ev('store = new ExpenseStore([{ id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); render()'); const li = $('#list > li:nth-child(1)'); const norm = s => s.replace(/\s/g, ' '); return li.dataset.id === '2' && li.querySelector('.item__icon').textContent === '🚌' && norm(li.querySelector('.item__amount').textContent) === 'EGP 20.00' && norm(li.querySelector('.item__meta').textContent) === 'مواصلات · 7 Mar 2026';
زرار الحذف واضح لقارئ الشاشة :: ev('store = new ExpenseStore([{ id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); render()'); const b = $('#list .item__delete'); return b.getAttribute('aria-label') === 'حذف مترو' && b.dataset.action === 'delete' && b.type === 'button';
الحالة الفاضية بتظهر :: ev('store = new ExpenseStore(); render()'); return $$('#list > li').length === 0 && $('#empty').hidden === false;
الرسم أكتر من مرة مبيكرّرش العناصر :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render(); render(); render()'); return $$('#list > li').length === 1;
الوصف بيتعرض كنص مش HTML :: ev('store = new ExpenseStore([{ id: 1, title: "<img src=x>", amount: 5, category: "أكل", date: "2026-03-05" }]); render()'); return $$('#list img').length === 0 && txt('#list .item__title') === '<img src=x>' && !/innerHTML/.test(src.js);
مفيش أخطاء :: errors.length === 0
:::
:::hint
الرسم: `const items = visibleItems().toSorted((a, b) => b.date.localeCompare(a.date) || b.id - a.id);` ثم `listEl.replaceChildren(...items.map(createItem));` و`emptyEl.hidden = items.length > 0;`. و`createItem` بتعمل `li` وجواه `span.item__icon` و`div.item__body` (فيه `p.item__title` و`p.item__meta`) و`span.item__amount` و`button.item__delete`، وكل النصوص بـ `textContent`.
:::

## step: إضافة مصروف من الفورم

الفورم لسه ملهاش أي تأثير. نربطها: نجيب الحقول، ونقرأ القيم ونتحقق منها، ونضيف المصروف ونرسم من جديد. أولاً الحقول:

```js
const formEl = document.querySelector("#form");
const titleEl = document.querySelector("#title");
const amountEl = document.querySelector("#amount");
const categoryEl = document.querySelector("#category");
const dateEl = document.querySelector("#date");
const errorEl = document.querySelector("#form-error");
```

وبعدها الأحداث كلها (ضيفها قبل `render();` الأخيرة):

```js
// ===== الأحداث =====
function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = message === "";
}

function readForm() {
  const title = titleEl.value.trim();
  const amount = round2(Number(amountEl.value));

  if (title === "") return { error: "اكتب وصف المصروف" };
  if (!Number.isFinite(amount) || amount <= 0) {
    return { error: "المبلغ لازم يكون أكبر من صفر" };
  }

  const category = categoryEl.value;
  const date = dateEl.value || todayISO();
  return { data: { title, amount, category, date } };
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const { data, error } = readForm();
  showError(error ?? "");
  if (error) return;

  store.add(data);
  formEl.reset();
  dateEl.value = todayISO();
  titleEl.focus();
  render();
});

dateEl.value = todayISO();
```

- **`readForm`** دالة تقرا وتتحقق وترجّع **إما `{ data }` أو `{ error }`**. فصل القراية عن الحدث بيخلّي الكود أنضف وأسهل في الاختبار.
- **التحقق بترتيب**: الوصف الأول (`trim()` بتشيل المسافات من الأطراف، فوصف من مسافات بس يتعامل كفاضي)، وبعدها المبلغ: `Number("")` بتديك `0` فبيترفض مع كل المبالغ الصفر والسالبة. و`Number.isFinite` بتحمي من `NaN`.
- **`??`** في `error ?? ""`: لو مفيش خطأ نمسح الرسالة القديمة.
- **`round2`** على المبلغ: لو كتب `10.456` يتخزّن `10.46`.
- **`todayISO`**: `toISOString()` بترجّع تاريخ **UTC**، وده ممكن يبقى اليوم اللي فات بعد منتصف الليل بتوقيتنا. فبنطرح فرق التوقيت (`getTimezoneOffset`) الأول علشان نحصل على **تاريخ جهازك**.
- **بعد الإضافة**: `reset()` بتفضّي الفورم كلها، ونرجّع التاريخ، ونحط التركيز على الوصف علشان تكتب اللي بعده على طول، ثم `render()`.
- **`e.preventDefault()`** أول سطر في أي handler لفورم: من غيرها الصفحة بتتحمّل من جديد وكل حاجة بتضيع.

:::tests
التاريخ الافتراضي هو النهارده بتوقيت الجهاز :: const d = new Date(); const p = n => String(n).padStart(2, '0'); const today = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); return ev('todayISO()') === today && $('#date').value === ev('todayISO()');
إضافة مصروف من الفورم :: ev('store = new ExpenseStore(); render()'); type('#title', 'غدا'); type('#amount', '45.5'); $('#category').value = 'مواصلات'; submit('#form'); const items = ev('store.items'); return items.length === 1 && items[0].title === 'غدا' && items[0].amount === 45.5 && items[0].category === 'مواصلات' && /^\d{4}-\d{2}-\d{2}$/.test(items[0].date) && $$('#list > li').length === 1 && txt('#list .item__title') === 'غدا';
الفورم بتتفضّى والتركيز بيرجع للوصف :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this); return orig.apply(this, arguments); }; try { ev('store = new ExpenseStore(); render()'); type('#title', 'أ'); type('#amount', '10'); submit('#form'); return $('#title').value === '' && $('#amount').value === '' && /^\d{4}-\d{2}-\d{2}$/.test($('#date').value) && calls.includes($('#title')); } finally { win.HTMLElement.prototype.focus = orig; }
الوصف بيتقصّ من المسافات :: ev('store = new ExpenseStore(); render()'); type('#title', '   مترو   '); type('#amount', '5'); submit('#form'); return ev('store.items[0].title') === 'مترو';
وصف فاضي بيطلّع رسالة خطأ :: ev('store = new ExpenseStore(); render()'); type('#title', '    '); type('#amount', '10'); submit('#form'); return ev('store.items.length') === 0 && $('#form-error').hidden === false && txt('#form-error') === 'اكتب وصف المصروف';
مبلغ صفر أو سالب أو فاضي بيطلّع خطأ :: ev('store = new ExpenseStore(); render()'); const msgs = []; for (const v of ['0', '-5', '']) { type('#title', 'أ'); type('#amount', v); submit('#form'); msgs.push(txt('#form-error')); } return ev('store.items.length') === 0 && msgs.every(m => m === 'المبلغ لازم يكون أكبر من صفر') && $('#form-error').hidden === false;
الخطأ بيختفي بعد إضافة صح :: ev('store = new ExpenseStore(); render()'); type('#title', ''); type('#amount', '5'); submit('#form'); const shown = $('#form-error').hidden === false; type('#title', 'ب'); type('#amount', '5'); submit('#form'); return shown && $('#form-error').hidden === true && ev('store.items.length') === 1;
المبلغ بيتقرّب لأقرب قرش :: ev('store = new ExpenseStore(); render()'); type('#title', 'أ'); type('#amount', '10.456'); submit('#form'); return ev('store.items[0].amount') === 10.46;
أكتر من مصروف بـ ids مختلفة :: ev('store = new ExpenseStore(); render()'); for (const t of ['أ', 'ب', 'ج']) { type('#title', t); type('#amount', '10'); submit('#form'); } return ev('store.items.map(e => e.id).join()') === '1,2,3' && $$('#list > li').length === 3;
الإرسال بيتمنع من التحميل الافتراضي :: const e = new Event('submit', { cancelable: true }); $('#form').dispatchEvent(e); return e.defaultPrevented === true;
مفيش أخطاء :: errors.length === 0
:::
:::hint
جوه الـ handler: `e.preventDefault();` ثم `const { data, error } = readForm(); showError(error ?? ""); if (error) return;` ثم `store.add(data);` ثم `formEl.reset(); dateEl.value = todayISO(); titleEl.focus(); render();`. و`readForm` بترجّع `{ error: "..." }` عند أي مشكلة، وإلا `{ data: { title, amount, category, date } }`.
:::

## step: حذف مصروف

زراير الحذف بتتبني من جديد مع كل `render`، فمنينفعش نربط حدث على كل زرار. نستخدم **Event Delegation**: مستمع واحد على القايمة كلها (ضيفه بعد مستمع الفورم):

```js
listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']");
  if (!btn) return;

  const item = btn.closest(".item");
  const index = [...listEl.children].indexOf(item);

  store.remove(Number(item.dataset.id));
  render();

  const buttons = listEl.querySelectorAll(".item__delete");
  const next = buttons[Math.min(index, buttons.length - 1)];
  (next ?? titleEl).focus();
});
```

- **`e.target.closest("[data-action='delete']")`**: لو الضغطة جت من زرار الحذف (أو من حاجة جواه) بترجّع الزرار، وإلا `null` فنعمل `return`. أي ضغطة تانية في القايمة بتتجاهل.
- بنجيب الـ `id` من `item.dataset.id` وبنحوّله `Number(...)` لأن الـ `dataset` نصوص دايماً، و`store.remove` بتقارن بأرقام.
- **إدارة التركيز**: بعد `render()` الزرار اللي ضغطته اتمسح من الصفحة، ومستخدم الكيبورد يفقد مكانه. فبنحفظ ترتيب العنصر (`index`)، وبعد الرسم بنركّز على زرار الحذف اللي مكانه نفس الترتيب (أو آخر واحد لو حذفنا الأخير). ولو القايمة فضيت، التركيز يروح لحقل الوصف.
- **`Math.min(index, buttons.length - 1)`** بتمنع الخروج برّه المصفوفة لو حذفنا آخر عنصر.

:::tests
ضغط الحذف بيشيل المصروف من البيانات والصفحة :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); click('#list > li:nth-child(1) .item__delete'); return ev('store.items.map(e => e.id).join()') === '1,3' && $$('#list > li').length === 2;
باقي المصاريف بتفضل زي ما هي :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); click('#list > li:nth-child(2) .item__delete'); return $$('#list .item__title').map(e => e.textContent).join() === 'مترو,غدا';
الحذف بيشتغل على مصروف اتضاف بعد كده :: ev('store = new ExpenseStore(); render()'); type('#title', 'جديد'); type('#amount', '9'); submit('#form'); click('#list > li:nth-child(1) .item__delete'); return ev('store.items.length') === 0 && $$('#list > li').length === 0 && $('#empty').hidden === false;
الضغط في مكان تاني في العنصر مبيحذفش :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); click('#list .item__title'); click('#list .item__amount'); click('#list'); return ev('store.items.length') === 1 && $$('#list > li').length === 1;
التركيز بيروح لزرار الحذف اللي مكان المحذوف :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this); return orig.apply(this, arguments); }; try { ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); click('#list > li:nth-child(1) .item__delete'); return calls.some(el => el.classList.contains('item__delete') && el.getAttribute('aria-label') === 'حذف عشا' && el.isConnected); } finally { win.HTMLElement.prototype.focus = orig; }
حذف آخر عنصر بيركّز على اللي قبله :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this); return orig.apply(this, arguments); }; try { ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); render()'); click('#list > li:nth-child(2) .item__delete'); return calls.some(el => el.classList.contains('item__delete') && el.getAttribute('aria-label') === 'حذف مترو'); } finally { win.HTMLElement.prototype.focus = orig; }
حذف آخر مصروف بيركّز على حقل الوصف :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this); return orig.apply(this, arguments); }; try { ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); click('#list .item__delete'); return calls.includes($('#title')) && ev('store.items.length') === 0; } finally { win.HTMLElement.prototype.focus = orig; }
مفيش أخطاء :: errors.length === 0
:::
:::hint
`listEl.addEventListener("click", (e) => { const btn = e.target.closest("[data-action='delete']"); if (!btn) return; const item = btn.closest(".item"); const index = [...listEl.children].indexOf(item); store.remove(Number(item.dataset.id)); render(); ... });` وبعد `render()` ركّز على `buttons[Math.min(index, buttons.length - 1)] ?? titleEl`.
:::

## step: الإجمالي والعدّاد

كارت الإجمالي لسه بيعرض `EGP 0.00`. نحسبه من المخزن ونعرضه مع عدّاد بالعربي الصح. أولاً العناصر ودالة `countText` (جنب دوال التنسيق):

```js
const totalEl = document.querySelector("#total");
const countEl = document.querySelector("#count");
function countText(n) {
  if (n === 0) return "مفيش مصاريف";
  if (n === 1) return "مصروف واحد";
  if (n === 2) return "مصروفين";
  if (n <= 10) return n + " مصاريف";
  return n + " مصروف";
}
```

وبعدها دالة الرسم، ونناديها من جوه `render`:

```js
function renderTotal() {
  totalEl.textContent = formatMoney(store.total);
  countEl.textContent = countText(store.items.length);
}
```

```js
  renderTotal();
```

- **`countText`**: العربي مش زي الإنجليزي: بيفرّق بين **واحد** و**اتنين** و**٣ لـ ١٠** (جمع قلّة: «٣ مصاريف») و**١١ فما فوق** («١١ مصروف»). `if` متتالية بـ `return` بدري (**early return**) هي أنضف طريقة.
- **`store.total`** (getter) بيجمع بـ `reduce` وبيقرّب، فمفيش أي حساب في الواجهة: الواجهة **بتعرض** بس.
- **`render` هي المكان الوحيد** اللي بيحدّث الشاشة. لما نضيف أجزاء جديدة (إجماليات حسب الفئة، ميزانية) هنضيف سطر هنا بس، وكل حاجة بتتحدّث بعد الإضافة والحذف تلقائياً.
- لاحظ إننا **ملمسناش** معالجات الإضافة والحذف: هما بينادوا `render()` أصلاً.

:::tests
الإجمالي والعدّاد بيتحسبوا من البيانات :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); return $('#total').textContent.replace(/\s/g, ' ') === 'EGP 100.00' && txt('#count') === '3 مصاريف';
countText بتفرّق بين الأعداد :: const r = [0, 1, 2, 3, 10, 11, 25].map(n => ev('countText(' + n + ')')); return r.join(',') === 'مفيش مصاريف,مصروف واحد,مصروفين,3 مصاريف,10 مصاريف,11 مصروف,25 مصروف';
قايمة فاضية :: ev('store = new ExpenseStore(); render()'); return $('#total').textContent.replace(/\s/g, ' ') === 'EGP 0.00' && txt('#count') === 'مفيش مصاريف';
الإجمالي بيتحدّث مع الإضافة :: ev('store = new ExpenseStore(); render()'); type('#title', 'أ'); type('#amount', '12.5'); submit('#form'); const a = $('#total').textContent.replace(/\s/g, ' '); type('#title', 'ب'); type('#amount', '7.5'); submit('#form'); return a === 'EGP 12.50' && $('#total').textContent.replace(/\s/g, ' ') === 'EGP 20.00' && txt('#count') === 'مصروفين';
الإجمالي بيتحدّث مع الحذف :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); render()'); click('#list > li:nth-child(1) .item__delete'); return $('#total').textContent.replace(/\s/g, ' ') === 'EGP 50.00' && txt('#count') === 'مصروف واحد';
الجمع العشري صح :: ev('store = new ExpenseStore([{ id: 1, title: "أ", amount: 0.1, category: "أكل", date: "2026-03-05" }, { id: 2, title: "ب", amount: 0.2, category: "أكل", date: "2026-03-05" }]); render()'); return $('#total').textContent.replace(/\s/g, ' ') === 'EGP 0.30';
مبلغ كبير بيتنسّق بفواصل :: ev('store = new ExpenseStore([{ id: 1, title: "سيارة", amount: 1234567.8, category: "أخرى", date: "2026-03-05" }]); render()'); return $('#total').textContent.replace(/\s/g, ' ') === 'EGP 1,234,567.80';
مبلغ كبير مبيكسرش الكارت على الموبايل @320 :: ev('store = new ExpenseStore([{ id: 1, title: "سيارة", amount: 123456789.5, category: "أخرى", date: "2026-03-05" }]); render()'); return doc.documentElement.scrollWidth <= 320 && rect('#total').right <= 320;
مفيش أخطاء :: errors.length === 0
:::
:::hint
`function renderTotal() { totalEl.textContent = formatMoney(store.total); countEl.textContent = countText(store.items.length); }` وفي `render()` ضيف `renderTotal();` بعد `renderList();`. و`countText(n)`: `if (n === 0) return ...; if (n === 1) ...; if (n === 2) ...; if (n <= 10) return n + " مصاريف"; return n + " مصروف";`
:::

## step: الإجماليات حسب الفئة

دلوقتي أهم ميزة في التطبيق: **فلوسك بتروح فين؟** هنجمّع المصاريف حسب الفئة ونعرضها بأشرطة نسب. أولاً قسم جديد في الـ HTML (بعد الفورم وقبل قسم المصاريف):

```html
    <section class="breakdown" id="breakdown-box" hidden>
      <h2 class="breakdown__title">حسب الفئة</h2>
      <ul class="cats" id="breakdown"></ul>
    </section>
```

وشوية CSS للأشرطة:

```css
.breakdown {
  padding: 20px;
  background: #111a2e;
  border-radius: 18px;
}

.breakdown__title {
  margin: 0 0 12px;
  font-size: 1.1rem;
}

.cats {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 14px;
}

.cat__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 8px;
  margin-bottom: 6px;
}

.cat__value {
  color: #94a3b8;
  direction: ltr;
}

.cat__track {
  height: 8px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
}

.cat__fill {
  height: 100%;
  background: #22c55e;
  border-radius: inherit;
  transition: width 0.4s ease;
}
```

وفي `script.js`: **getter جديد جوه الـ class** (بعد `get total()` أو قبل `add`):

```js
  get totals() {
    const sums = this.#items.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] ?? 0) + e.amount;
      return acc;
    }, {});

    return Object.entries(sums)
      .map(([category, total]) => ({ category, total: round2(total) }))
      .sort((a, b) => b.total - a.total);
  }
```

وعناصر الصفحة:

```js
const breakdownBoxEl = document.querySelector("#breakdown-box");
const breakdownEl = document.querySelector("#breakdown");
```

ودوال الرسم:

```js
function createCat({ category, total }, all) {
  const pct = Math.round((total / all) * 100);

  const li = document.createElement("li");
  li.className = "cat";
  li.dataset.category = category;

  const row = document.createElement("div");
  row.className = "cat__row";

  const name = document.createElement("span");
  name.textContent = (ICONS[category] ?? "📦") + " " + category;

  const value = document.createElement("span");
  value.className = "cat__value";
  value.textContent = formatMoney(total) + " · " + pct + "%";

  row.append(name, value);

  const track = document.createElement("div");
  track.className = "cat__track";

  const fill = document.createElement("div");
  fill.className = "cat__fill";
  fill.style.width = pct + "%";

  track.append(fill);
  li.append(row, track);
  return li;
}

function renderBreakdown() {
  const totals = store.totals;
  const all = store.total;

  breakdownBoxEl.hidden = totals.length === 0;
  breakdownEl.replaceChildren(...totals.map((t) => createCat(t, all)));
}
```

وناديها من `render`:

```js
  renderBreakdown();
```

- **`reduce`** بتبني كائن `{ "أكل": 80, "مواصلات": 20 }`: لكل مصروف بنزوّد مجموع فئته، و`?? 0` بتديه بداية صفر لأول مرة. ده نفس نمط درس الأنماط الحديثة.
- **`Object.entries`** بتحوّل الكائن لأزواج، و`map` بتحوّلهم لكائنات `{ category, total }`، و`sort` بترتّب من الأكبر.
- **النسبة** `Math.round((total / all) * 100)`. عرض الشريط `fill.style.width = pct + "%"`: ده القيمة الديناميكية الوحيدة اللي بنحطها في `style`، وباقي الشكل في الـ CSS.
- **القسم كله مخفي** (`hidden`) لو مفيش مصاريف: مفيش معنى لشريط فاضي.
- **`direction: ltr`** على القيمة علشان `EGP 80.00 · 80%` تتقرا صح.
- **`transition`** على عرض الشريط بتخلّيه يتمدّد بنعومة، ومعاه `prefers-reduced-motion` (هنضيفها في آخر خطوة) لمن يفضّل من غير حركة.

:::tests
المخزن بيرجّع الإجماليات مرتّبة من الأكبر :: const s = ev('new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }])'); const t = s.totals; return t.length === 2 && t[0].category === 'أكل' && t[0].total === 80 && t[1].category === 'مواصلات' && t[1].total === 20;
الإجماليات مقرّبة وبتتجمع عشري صح :: const s = ev('new ExpenseStore([{ id: 1, title: "أ", amount: 0.1, category: "أكل", date: "2026-03-05" }, { id: 2, title: "ب", amount: 0.2, category: "أكل", date: "2026-03-05" }])'); return s.totals[0].total === 0.3;
فاضي بيرجّع مصفوفة فاضية :: const t = ev('new ExpenseStore().totals'); return Array.isArray(t) && t.length === 0;
القسم مخفي لما مفيش مصاريف ويظهر بعدها :: ev('store = new ExpenseStore(); render()'); const hidden = $('#breakdown-box').hidden === true; ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); return hidden && $('#breakdown-box').hidden === false;
صف لكل فئة بالأيقونة والمبلغ والنسبة :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); const rows = $$('#breakdown > li.cat'); const t = rows[0].textContent.replace(/\s/g, ' '); return rows.length === 2 && t.includes('🍔') && t.includes('أكل') && t.includes('EGP 80.00') && t.includes('80%') && rows[1].textContent.includes('20%');
عرض الشريط بنسبة الفئة :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); return $('#breakdown > li:nth-child(1) .cat__fill').style.width === '80%' && $('#breakdown > li:nth-child(2) .cat__fill').style.width === '20%';
بيتحدّث مع الإضافة والحذف :: ev('store = new ExpenseStore(); render()'); type('#title', 'أ'); type('#amount', '10'); $('#category').value = 'ترفيه'; submit('#form'); const a = $$('#breakdown > li').length === 1 && $('#breakdown .cat__fill').style.width === '100%'; click('#list .item__delete'); return a && $$('#breakdown > li').length === 0 && $('#breakdown-box').hidden === true;
استخدمت reduce وObject.entries :: /\.reduce\s*\(/.test(src.js) && /Object\.entries/.test(src.js) && !/innerHTML/.test(src.js)
شكل الشريط: مسار رمادي وتعبئة خضرا :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); return colorIs('.cat__track', 'background-color', '#1e293b') && css('.cat__track', 'overflow') === 'hidden' && Math.round(rect('.cat__track').height) === 8 && colorIs('.cat__fill', 'background-color', '#22c55e') && css('.cat__value', 'direction') === 'ltr'
قسم الفئات ككارت :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); return colorIs('.breakdown', 'background-color', '#111a2e') && parseFloat(css('.breakdown', 'border-top-left-radius')) >= 14 && css('.cats', 'list-style-type') === 'none';
مبلغ كبير مبيكسرش الصفحة على الموبايل @320 :: ev('store = new ExpenseStore([{ id: 1, title: "سيارة", amount: 123456789.5, category: "أخرى", date: "2026-03-05" }]); render()'); return doc.documentElement.scrollWidth <= 320 && rect('.breakdown').right <= 320;
مفيش أخطاء :: errors.length === 0
:::
:::hint
في الـ class: `get totals() { const sums = this.#items.reduce((acc, e) => { acc[e.category] = (acc[e.category] ?? 0) + e.amount; return acc; }, {}); return Object.entries(sums).map(([category, total]) => ({ category, total: round2(total) })).sort((a, b) => b.total - a.total); }`. وفي `renderBreakdown`: `breakdownBoxEl.hidden = totals.length === 0;` و`breakdownEl.replaceChildren(...totals.map((t) => createCat(t, all)));`.
:::

## step: تصفية بالفئة

هنخلّي المستخدم يشوف فئة واحدة بس. أولاً قايمة منسدلة في رأس القسم (جنب العنوان):

```html
        <label class="visually-hidden" for="filter">تصفية بالفئة</label>
        <select class="filter" id="filter">
          <option value="">كل الفئات</option>
          <option>أكل</option>
          <option>مواصلات</option>
          <option>فواتير</option>
          <option>ترفيه</option>
          <option>أخرى</option>
        </select>
```

وCSS للقايمة (و`visually-hidden` لإخفاء الـ label بصرياً مع إبقائه لقارئ الشاشة):

```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.filter {
  padding: 6px 10px;
  font: inherit;
  color: #e2e8f0;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
}

.filter:focus-visible {
  outline: 2px solid #22c55e;
  outline-offset: 1px;
}
```

وفي `script.js`، عنصرين جداد:

```js
const totalLabelEl = document.querySelector("#total-label");
const filterEl = document.querySelector("#filter");
```

متغيّر الحالة `filter` و`visibleItems` الجديدة (**شيل** النسخة القديمة اللي كانت بترجّع كل المصاريف):

```js
// ===== التصفية =====
let filter = "";

function visibleItems() {
  if (filter === "") return store.items;
  return store.items.filter((e) => e.category === filter);
}
```

رسالة الحالة الفاضية بتختلف (ضيفها في آخر `renderList`):

```js
  emptyEl.textContent =
    filter === ""
      ? "مفيش مصاريف لسه. ضيف أول مصروف من الفورم فوق."
      : "مفيش مصاريف في الفئة دي.";
```

والإجمالي والعدّاد بيعرضوا **المصاريف الظاهرة** بس (**استبدل** `renderTotal`):

```js
function renderTotal() {
  const items = visibleItems();
  const sum = round2(items.reduce((s, e) => s + e.amount, 0));

  totalEl.textContent = formatMoney(sum);
  countEl.textContent = countText(items.length);
  totalLabelEl.textContent =
    filter === "" ? "إجمالي المصاريف" : "إجمالي " + filter;
}
```

والحدث:

```js
filterEl.addEventListener("change", () => {
  filter = filterEl.value;
  render();
});
```

- **`filter`** حالة (state) جديدة: `""` يعني «كل الفئات»، وغير كده اسم الفئة. و`visibleItems()` هي **المصدر الوحيد** للمصاريف الظاهرة: القايمة والإجمالي والعدّاد كلهم بيسألوها.
- **الإجمالات حسب الفئة** (`store.totals`) فضلت على **كل** المصاريف: الغرض منها نظرة عامة على إنفاقك، مش اللي متصفّى.
- **عنوان الإجمالي** بيتغيّر: «إجمالي مواصلات». وده من غير ما نلمس الـ HTML، `textContent` بس.
- **الـ label المخفي**: مينفعش نشيل الـ label (قارئ الشاشة محتاجه)، فبنخبّيه بصرياً بنمط `visually-hidden` (موضع مطلق وحجم ١ بكسل وقص).
- لو المستخدم أضاف مصروف وهو على تصفية فئة تانية، التصفية بتفضل والمصروف بيتحسب (مش ظاهر بس) في الإجماليات.

:::tests
قايمة التصفية بـ ٦ خيارات وأولها «كل الفئات» :: $$('#filter option').length === 6 && $('#filter option').value === '' && $$('#filter option').slice(1).map(o => o.textContent.trim()).join() === 'أكل,مواصلات,فواتير,ترفيه,أخرى' && !!$('label[for="filter"]')
اختيار فئة بيظهر مصاريفها بس :: ev('filter = ""; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); type('#filter', 'أكل'); const r = $$('#list .item__title').map(e => e.textContent).join(); type('#filter', ''); return r === 'عشا,غدا' && $$('#list > li').length === 3;
الإجمالي والعدّاد والعنوان بيتغيّروا :: ev('filter = ""; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); type('#filter', 'مواصلات'); const a = [$('#total').textContent.replace(/\s/g, ' '), txt('#count'), txt('#total-label')]; type('#filter', ''); const b = [$('#total').textContent.replace(/\s/g, ' '), txt('#count'), txt('#total-label')]; return a.join('|') === 'EGP 20.00|مصروف واحد|إجمالي مواصلات' && b.join('|') === 'EGP 100.00|3 مصاريف|إجمالي المصاريف';
فئة مفيهاش مصاريف بتظهر رسالة مخصوصة :: ev('filter = ""; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); type('#filter', 'ترفيه'); const a = $$('#list > li').length === 0 && $('#empty').hidden === false && txt('#empty') === 'مفيش مصاريف في الفئة دي.'; type('#filter', ''); return a && $('#empty').hidden === true;
مفيش مصاريف خالص بتظهر الرسالة الأصلية :: ev('filter = ""; store = new ExpenseStore(); render()'); return $('#empty').hidden === false && /ضيف أول مصروف/.test(txt('#empty'));
الإجماليات حسب الفئة مبتتصفّاش :: ev('filter = ""; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); render()'); type('#filter', 'أكل'); const n = $$('#breakdown > li').length; type('#filter', ''); return n === 2;
الإضافة مع تصفية شغّالة :: ev('filter = ""; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); type('#filter', 'أكل'); type('#title', 'مترو'); type('#amount', '20'); $('#category').value = 'مواصلات'; submit('#form'); const hiddenNew = $$('#list > li').length === 1 && ev('store.items.length') === 2; type('#filter', ''); return hiddenNew && $$('#list > li').length === 2;
visibleItems بتراعي الفلتر :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); filter = "مواصلات"'); const a = ev('visibleItems().length'); ev('filter = ""; render()'); return a === 1 && ev('visibleItems().length') === 2;
شكل القايمة المنسدلة والـ label المخفي :: colorIs('#filter', 'background-color', '#0b1220') && parseFloat(css('#filter', 'border-top-left-radius')) >= 8 && rect('label[for="filter"]').width <= 1 && css('label[for="filter"]', 'position') === 'absolute'
القايمة المنسدلة جوه الشاشة على الموبايل @320 :: rect('#filter').right <= 320 && rect('#filter').left >= 0 && doc.documentElement.scrollWidth <= 320
مفيش أخطاء :: errors.length === 0
:::
:::hint
`let filter = "";` و`function visibleItems() { if (filter === "") return store.items; return store.items.filter((e) => e.category === filter); }`. والحدث: `filterEl.addEventListener("change", () => { filter = filterEl.value; render(); });`. و`renderTotal` تحسب من `visibleItems()`: `const sum = round2(items.reduce((s, e) => s + e.amount, 0));`.
:::

## step: الحفظ في المتصفح

لو قفلت الصفحة كل مصاريفك بتضيع! نحفظها في **`localStorage`**. أولاً الـ class يعرف يتحوّل لـ JSON (جوه `ExpenseStore`):

```js
  toJSON() {
    return this.#items;
  }
```

وبعدها دوال القراية والكتابة (بعد الـ classes):

```js
// ===== التخزين =====
const STORAGE_KEY = "xcode-expenses";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidExpense(e) {
  return (
    e !== null &&
    typeof e === "object" &&
    Number.isInteger(e.id) &&
    typeof e.title === "string" &&
    Number.isFinite(e.amount) &&
    e.amount > 0 &&
    typeof e.category === "string" &&
    DATE_RE.test(e.date)
  );
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? "[]";
    const list = JSON.parse(raw);
    return new ExpenseStore(
      Array.isArray(list) ? list.filter(isValidExpense) : []
    );
  } catch {
    return new ExpenseStore();
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // التخزين مش متاح (مساحة ممتلئة مثلاً): التطبيق يكمّل من غير حفظ
  }
}
```

ونبدّل سطر `let store` بإنه **يقرا من التخزين**:

```js
let store = loadStore();
```

وبعد كل إضافة وحذف نحفظ (في معالج الفورم، وبرضو في معالج الحذف، قبل `render()`):

```js
  saveStore();
```

- **`toJSON()`**: لما `JSON.stringify(store)` بتشوف الدالة دي بتناديها وبتستخدم اللي رجّعته. من غيرها الحقل الخاص `#items` مش هيتخزّن (الحقول الخاصة مش بتظهر في `JSON`) وهتحصل على `{}`.
- **`isValidExpense`**: أي حد (أو نسخة قديمة من التطبيق) ممكن يغيّر المخزّن. بنتحقق من **شكل كل مصروف** قبل ما نصدّقه. ومهم بالذات التاريخ: `Intl.DateTimeFormat` **بترمي خطأ** لو التاريخ غلط، فبيانات تالفة كانت هتوقّف الصفحة كلها.
- **`try/catch`** في القراية: `JSON.parse` بترمي لو النص مش JSON. و`catch` من غير متغيّر (`catch {`) صيغة حديثة لو مش محتاجين الخطأ. وفي الحفظ: التخزين ممكن يفشل (وضع التصفح الخاص أو المساحة امتلت) والتطبيق لازم يكمّل.
- **`?? "[]"`**: لو مفيش حاجة مخزّنة (`null`) نبدأ بمصفوفة فاضية.
- **`filter(isValidExpense)`**: بنشيل العناصر التالفة ونحتفظ بالسليم، بدل ما نرفض كل حاجة.
- **تنبيه**: `localStorage` مخزن **على المتصفح ده بس**، ومش مكان للبيانات الحساسة (أي سكريبت على نفس الموقع يقراه).

:::tests
مفتاح التخزين :: ev('STORAGE_KEY') === 'xcode-expenses'
store بيتحوّل لـ JSON من غير ما يتأثر بالحقل الخاص :: const list = [{ id: 1, title: 'غدا', amount: 50, category: 'أكل', date: '2026-03-05' }]; const s = ev('new ExpenseStore(' + JSON.stringify(list) + ')'); return JSON.stringify(s) === JSON.stringify(list);
إضافة مصروف بتتحفظ :: win.localStorage.removeItem('xcode-expenses'); ev('store = new ExpenseStore(); render()'); type('#title', 'محفوظ'); type('#amount', '12'); submit('#form'); const s = JSON.parse(win.localStorage.getItem('xcode-expenses')); return Array.isArray(s) && s.length === 1 && s[0].title === 'محفوظ' && s[0].amount === 12 && s[0].id === 1;
الحذف بيتحفظ :: ev('store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }]); render()'); click('#list > li:nth-child(1) .item__delete'); const s = JSON.parse(win.localStorage.getItem('xcode-expenses')); return s.length === 1 && s[0].id === 1;
loadStore بترجّع المحفوظ :: win.localStorage.setItem('xcode-expenses', JSON.stringify([{ id: 1, title: 'غدا', amount: 50, category: 'أكل', date: '2026-03-05' }, { id: 2, title: 'مترو', amount: 20, category: 'مواصلات', date: '2026-03-07' }])); const s = ev('loadStore()'); return s instanceof ev('ExpenseStore') && s.items.length === 2 && s.total === 70;
مفيش تخزين بيرجّع مخزن فاضي :: win.localStorage.removeItem('xcode-expenses'); const s = ev('loadStore()'); return s instanceof ev('ExpenseStore') && s.items.length === 0;
JSON تالف أو شكل غلط مبيكسرش التطبيق :: const bad = ['{مش json', '{"a":1}', '"نص"', 'null', '42']; return bad.every(v => { win.localStorage.setItem('xcode-expenses', v); const s = ev('loadStore()'); return s.items.length === 0; });
العناصر التالفة بتتشال والسليمة بتفضل :: win.localStorage.setItem('xcode-expenses', JSON.stringify([{ id: 1, title: 'سليم', amount: 5, category: 'أكل', date: '2026-03-05' }, null, { id: 2, title: 'تاريخ غلط', amount: 5, category: 'أكل', date: 'garbage' }, { id: 3, title: 'مبلغ نص', amount: '5', category: 'أكل', date: '2026-03-05' }, { id: 4, title: 'مبلغ سالب', amount: -5, category: 'أكل', date: '2026-03-05' }, { id: 'x', title: 'id نص', amount: 5, category: 'أكل', date: '2026-03-05' }, { id: 6 }])); const s = ev('loadStore()'); return s.items.length === 1 && s.items[0].title === 'سليم';
بعد الاسترجاع بتتعرض المصاريف :: win.localStorage.setItem('xcode-expenses', JSON.stringify([{ id: 4, title: 'أولى', amount: 10, category: 'أكل', date: '2026-03-01' }, { id: 8, title: 'تانية', amount: 5, category: 'ترفيه', date: '2026-03-02' }])); ev('filter = ""; store = loadStore(); render()'); return $$('#list .item__title').map(e => e.textContent).join() === 'تانية,أولى' && $('#total').textContent.replace(/\s/g, ' ') === 'EGP 15.00';
فشل الحفظ مبيكسرش التطبيق :: const ls = win.localStorage; const orig = ls.setItem; ls.setItem = () => { throw new Error('quota'); }; try { ev('store = new ExpenseStore(); render()'); type('#title', 'رغم الفشل'); type('#amount', '3'); submit('#form'); return $$('#list > li').length === 1 && errors.length === 0; } finally { ls.setItem = orig; }
فشل القراية مبيكسرش التطبيق :: const ls = win.localStorage; const orig = ls.getItem; ls.getItem = () => { throw new Error('denied'); }; try { const s = ev('loadStore()'); return s.items.length === 0; } finally { ls.getItem = orig; }
المخزن بيتحمّل من التخزين عند بدء التشغيل :: /let\s+store\s*=\s*loadStore\s*\(\s*\)/.test(src.js) && /toJSON/.test(src.js) && /JSON\.parse/.test(src.js) && /try\s*\{/.test(src.js)
مفيش أخطاء :: errors.length === 0
:::
:::hint
`toJSON() { return this.#items; }` جوه الـ class. و`loadStore`: `try { const list = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"); return new ExpenseStore(Array.isArray(list) ? list.filter(isValidExpense) : []); } catch { return new ExpenseStore(); }`. و`saveStore`: `try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}`. وناديها بعد `store.add(data)` وبعد `store.remove(...)`.
:::

## step: الميزانية والتنبيه

آخر ميزة: **ميزانية شهرية**. المستخدم يكتب حدّه، وشريط بيوريه استهلك كام، وبيحمرّ لو عدّاه. أولاً الـ HTML (بعد كارت الإجمالي):

```html
    <section class="budget" id="budget-box">
      <label class="budget__label" for="budget">
        ميزانية الشهر (EGP)
      </label>
      <input class="budget__input" id="budget" type="number" min="0"
             step="1" inputmode="decimal" placeholder="مثال: 5000">
      <div class="budget__track" aria-hidden="true">
        <div class="budget__fill" id="budget-fill"></div>
      </div>
      <p class="budget__msg" id="budget-msg" role="status"></p>
    </section>
```

والـ CSS (فيه حالة `is-over` وتقليل الحركة لمن يفضّل):

```css
.budget {
  display: grid;
  gap: 8px;
  padding: 20px;
  background: #111a2e;
  border-radius: 18px;
}

.budget__label {
  font-size: 0.9rem;
  color: #94a3b8;
}

.budget__input {
  width: 100%;
  padding: 10px 12px;
  font: inherit;
  color: #e2e8f0;
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 10px;
}

.budget__input:focus {
  outline: 2px solid #22c55e;
  outline-offset: 1px;
  border-color: transparent;
}

.budget__track {
  height: 10px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
}

.budget__fill {
  width: 0;
  height: 100%;
  background: #22c55e;
  border-radius: inherit;
  transition: width 0.4s ease, background-color 0.3s;
}

.budget__msg {
  margin: 0;
  font-size: 0.95rem;
  overflow-wrap: anywhere;
}

.budget.is-over .budget__fill {
  background: #ef4444;
}

.budget.is-over .budget__msg {
  color: #fca5a5;
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .cat__fill,
  .budget__fill {
    transition: none;
  }
}
```

وفي `script.js`: العناصر:

```js
const budgetEl = document.querySelector("#budget");
const budgetBoxEl = document.querySelector("#budget-box");
const budgetFillEl = document.querySelector("#budget-fill");
const budgetMsgEl = document.querySelector("#budget-msg");
```

منطق الميزانية (تخزين وقراية ورسم):

```js
// ===== الميزانية =====
const BUDGET_KEY = "xcode-expenses-budget";

function parseBudget(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function loadBudget() {
  try {
    return parseBudget(localStorage.getItem(BUDGET_KEY));
  } catch {
    return 0;
  }
}

function saveBudget() {
  try {
    localStorage.setItem(BUDGET_KEY, String(budget));
  } catch {
    // مش متاح: نكمّل من غير حفظ
  }
}

let budget = loadBudget();

function renderBudget() {
  const spent = store.total;
  const left = round2(budget - spent);
  const ratio = budget > 0 ? spent / budget : 0;

  budgetFillEl.style.width = Math.min(100, Math.round(ratio * 100)) + "%";
  budgetBoxEl.classList.toggle("is-over", budget > 0 && left < 0);

  if (budget === 0) {
    budgetMsgEl.textContent = "حدّد ميزانية علشان تتابع إنفاقك.";
  } else if (left >= 0) {
    budgetMsgEl.textContent =
      "فاضل " + formatMoney(left) + " من " + formatMoney(budget);
  } else {
    budgetMsgEl.textContent = "عدّيت الميزانية بـ " + formatMoney(-left);
  }
}
```

نادي الرسم من `render`، وسجّل الحدث:

```js
  renderBudget();
```

```js
budgetEl.addEventListener("input", () => {
  budget = parseBudget(budgetEl.value);
  saveBudget();
  renderBudget();
});

budgetEl.value = budget > 0 ? budget : "";
```

- **`parseBudget`** دالة واحدة بتنضّف القيمة: أي حاجة مش رقم موجب (فاضي أو سالب أو نص) بتبقى `0` يعني «مفيش ميزانية». بنستخدمها في القراية من التخزين وفي حدث الكتابة.
- **`classList.toggle("is-over", شرط)`**: بتضيف الكلاس لو الشرط صح وتشيله لو غلط، في سطر واحد، والألوان كلها في الـ CSS.
- **`Math.min(100, ...)`**: لو عدّيت الميزانية الشريط يقف عند ١٠٠% (متخرجش برّه الكارت).
- **`budgetEl.value = ...`** عند البدء بيرجّع الرقم المحفوظ في الحقل.
- الميزانية بتتحسب على **كل** المصاريف (`store.total`) مش المتصفّاة.
- **`prefers-reduced-motion: reduce`**: لو المستخدم مفعّل «تقليل الحركة» في جهازه، بنوقف الـ transitions. ده جزء من إتاحة الوصول (accessibility).

> [!key] مبروك!
> بنيت تطبيق بيانات كامل بنفس البنية اللي بتستخدمها المشاريع الحقيقية: **Model** (الـ classes)، و**View** (دوال `render` و`createItem`)، و**أحداث** بتربط بينهم، و**تخزين** بيحافظ على الحالة. وللتكملة: زرار تعديل المصروف، فلتر بالشهر، تصدير CSV، أو تقسيم `script.js` لملفات modules (`store.js` و`format.js` و`ui.js`) وتشغيله من سيرفر محلي.

:::tests
حقل الميزانية والشريط والرسالة موجودين :: !!$('label[for="budget"]') && $('#budget').type === 'number' && !!$('#budget-box #budget-fill') && $('#budget-msg').getAttribute('role') === 'status'
من غير ميزانية بتظهر رسالة التشجيع :: ev('budget = 0; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }]); render()'); return txt('#budget-msg') === 'حدّد ميزانية علشان تتابع إنفاقك.' && $('#budget-fill').style.width === '0%' && !$('#budget-box').classList.contains('is-over');
ميزانية أكبر من المصاريف: المتبقي والنسبة :: ev('budget = 0; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); type('#budget', '200'); return $('#budget-msg').textContent.replace(/\s/g, ' ') === 'فاضل EGP 100.00 من EGP 200.00' && $('#budget-fill').style.width === '50%' && !$('#budget-box').classList.contains('is-over');
تعدّي الميزانية بيحمرّ الشريط :: ev('budget = 0; store = new ExpenseStore([{ id: 1, title: "غدا", amount: 50, category: "أكل", date: "2026-03-05" }, { id: 2, title: "مترو", amount: 20, category: "مواصلات", date: "2026-03-07" }, { id: 3, title: "عشا", amount: 30, category: "أكل", date: "2026-03-06" }]); render()'); type('#budget', '80'); const st = doc.createElement('style'); st.textContent = '*,*::before,*::after{transition:none !important;}'; doc.head.appendChild(st); return $('#budget-msg').textContent.replace(/\s/g, ' ') === 'عدّيت الميزانية بـ EGP 20.00' && $('#budget-fill').style.width === '100%' && $('#budget-box').classList.contains('is-over') && colorIs('.budget__fill', 'background-color', '#ef4444');
الشريط أخضر لما الميزانية سليمة :: ev('budget = 0; store = new ExpenseStore(); render()'); type('#budget', '1000'); const st = doc.createElement('style'); st.textContent = '*,*::before,*::after{transition:none !important;}'; doc.head.appendChild(st); return colorIs('.budget__fill', 'background-color', '#22c55e') && $('#budget-msg').textContent.replace(/\s/g, ' ') === 'فاضل EGP 1,000.00 من EGP 1,000.00';
الميزانية بتتحفظ :: win.localStorage.removeItem('xcode-expenses-budget'); ev('budget = 0; render()'); type('#budget', '300'); return win.localStorage.getItem('xcode-expenses-budget') === '300' && ev('budget') === 300;
loadBudget بتقرا وبتنضّف :: const ls = win.localStorage; ls.setItem('xcode-expenses-budget', '300'); const a = ev('loadBudget()'); ls.setItem('xcode-expenses-budget', 'abc'); const b = ev('loadBudget()'); ls.setItem('xcode-expenses-budget', '-5'); const c = ev('loadBudget()'); ls.removeItem('xcode-expenses-budget'); const d = ev('loadBudget()'); return a === 300 && b === 0 && c === 0 && d === 0;
مسح الحقل بيلغي الميزانية :: ev('budget = 0; store = new ExpenseStore(); render()'); type('#budget', '500'); type('#budget', ''); return ev('budget') === 0 && txt('#budget-msg') === 'حدّد ميزانية علشان تتابع إنفاقك.';
الميزانية بتتحدّث مع إضافة وحذف مصروف :: ev('budget = 0; store = new ExpenseStore(); render()'); type('#budget', '100'); type('#title', 'أ'); type('#amount', '30'); submit('#form'); const a = $('#budget-fill').style.width === '30%'; click('#list .item__delete'); return a && $('#budget-fill').style.width === '0%' && /فاضل/.test(txt('#budget-msg'));
فشل حفظ الميزانية مبيكسرش التطبيق :: const ls = win.localStorage; const orig = ls.setItem; ls.setItem = () => { throw new Error('quota'); }; try { ev('budget = 0; render()'); type('#budget', '700'); return ev('budget') === 700 && errors.length === 0; } finally { ls.setItem = orig; }
شكل كارت الميزانية :: colorIs('.budget', 'background-color', '#111a2e') && parseFloat(css('.budget', 'border-top-left-radius')) >= 14 && colorIs('.budget__track', 'background-color', '#1e293b') && css('.budget__track', 'overflow') === 'hidden'
مراعاة تقليل الحركة :: /prefers-reduced-motion/.test(src.css) && /transition/.test(src.css)
كارت الميزانية جوه الشاشة على الموبايل @320 :: ev('budget = 0; store = new ExpenseStore([{ id: 1, title: "سيارة", amount: 123456789.5, category: "أخرى", date: "2026-03-05" }]); render()'); type('#budget', '99999999'); return doc.documentElement.scrollWidth <= 320 && rect('.budget').right <= 320 && rect('#budget').right <= 320;
مفيش أخطاء :: errors.length === 0
:::
:::hint
`function parseBudget(value) { const n = Number(value); return Number.isFinite(n) && n > 0 ? n : 0; }`. ورسم: `budgetBoxEl.classList.toggle("is-over", budget > 0 && left < 0);` وعرض الشريط `Math.min(100, Math.round(ratio * 100)) + "%"`. وحدث `input` على الحقل: `budget = parseBudget(budgetEl.value); saveBudget(); renderBudget();`.
:::
