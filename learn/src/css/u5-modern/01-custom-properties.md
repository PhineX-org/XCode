---
id: custom-properties
type: lesson
title: متغيّرات CSS (Custom Properties)
summary: بتعرّف قيم زي الألوان والمسافات مرة واحدة وتستخدمها في كل مكان بـ var()، وتعمل ثيم فاتح وداكن بتغيير سطر واحد.
time: 22
level: متوسط
tags: variables, custom-properties, var, theme, dark-mode, root
---

## 🧭 فكرة الدرس

تخيّل موقع فيه اللون الأساسي النيلي مكتوب `#4f46e5` في ٥٠ مكان. العميل قال: «عايزينه بنفسجي». هتفضل تدوّر وتبدّل ٥٠ مرة، وغالباً هتنسى واحد. الحل: **تكتب اللون مرة واحدة** وتسمّيه، وكل مكان يقول «هات لون البراند». ده بالظبط اللي بتعمله **متغيّرات CSS**.

المتغيّر في CSS اسمه بيبدأ بشرطتين `--`، وبتقراه بالدالة `var()`. وعلى عكس متغيّرات Sass القديمة، متغيّرات CSS **حيّة**: بتتغيّر وقت التشغيل، وبتتوارث زي أي خاصية، وممكن تتغيّر جوه media query أو بـ JavaScript. وده اللي بيخلّي عمل **ثيم داكن** كامل بتغيير سطرين.

> [!analogy] التشبيه
> المتغيّر زي **اسم الشخص في موبايلك**. بدل ما تحفظ رقم «٠١٠١٢٣٤٥٦٧٨» وتكتبه في كل مرة، بتكتب «ماما». ولو الرقم اتغيّر، بتعدّله في **مكان واحد** وكل المكالمات بتروح للرقم الجديد.

## 🧱 ١) التعريف والاستخدام

بتعرّف المتغيّر جوه أي قاعدة بأن تكتب اسمه بشرطتين في الأول، وبتستخدمه بـ `var()`:

```css
:root {
  --brand: #4f46e5;
  --radius: 12px;
  --gap: 16px;
}

.btn {
  background: var(--brand);
  border-radius: var(--radius);
}

.card {
  border: 2px solid var(--brand);
  padding: var(--gap);
}
```

+ **`:root`** هو عنصر الـ `<html>` نفسه، بس بقوة أعلى. بنعرّف عليه المتغيّرات «العامة» علشان كل الصفحة تشوفها.
+ الاسم **حساس لحالة الحروف**: `--Brand` غير `--brand`. والأفضل تلتزم بحروف صغيرة وشرطة بين الكلمات.
+ المتغيّر بياخد **أي قيمة**: لون، رقم، مسافة، حتى قيمة مركّبة زي `0 4px 12px rgba(0,0,0,.2)` أو اسم خط.

```html live h=170
<style>
  :root { --brand: #7c3aed; --radius: 14px; }
  .btn { padding: 10px 24px; border: 0; color: #fff; font: inherit;
         background: var(--brand); border-radius: var(--radius); }
  .box { margin-top: 12px; padding: 14px; border-radius: var(--radius);
         border: 2px solid var(--brand); }
</style>
<button class="btn">زرار</button>
<div class="box">صندوق بنفس اللون والأركان</div>
```

جرّب تغيّر `--brand` في السطر الأول لـ `#0ea5e9` وشوف الزرار والصندوق الاتنين بيتغيّروا مع بعض.

## 🛟 ٢) القيمة الاحتياطية (Fallback)

الدالة `var()` بتاخد **وسيط تاني** اختياري: القيمة اللي تستخدمها لو المتغيّر مش معرّف:

```css
.card {
  color: var(--text, #1e293b);
}
```

لو `--text` موجود هاخده، ولو لأ هستخدم `#1e293b`. ده مفيد في **الكومبوننتس** القابلة لإعادة الاستخدام: بتديها شكل افتراضي، ومين عايز يغيّره يعرّف المتغيّر.

> [!note] ملاحظة
> الفاصلة الأولى بس هي اللي بتفصل بين الاسم والاحتياطي. القيمة الاحتياطية نفسها ممكن تحتوي فواصل: `var(--shadow, 0 2px 4px rgba(0, 0, 0, .2))` شغّالة تمام.

## 🎯 ٣) النطاق والوراثة (Scope)

المتغيّر **بيتوارث** من الأب للأولاد، زي `color` و`font-family` بالظبط. فلو عرّفته على `:root` شفناه في كل مكان، ولو عرّفته على عنصر معيّن، شافه هو وأولاده بس.

وده بيدّيك قوة كبيرة: **تعدّل المتغيّر محلياً** من غير ما تلمس الباقي:

```css
:root   { --accent: #2563eb; }
.danger { --accent: #dc2626; }   /* جوه .danger بس */

.card {
  border-right: 6px solid var(--accent);
}
```

كل `.card` بياخد الأزرق، إلا اللي جوه (أو على) عنصر `.danger` فبياخد الأحمر. نفس قاعدة `.card` ونتيجتين مختلفين، من غير ما نكتب قاعدة تانية للأحمر.

```html live h=200
<style>
  :root { --accent: #2563eb; }
  .danger { --accent: #dc2626; }
  .ok { --accent: #16a34a; }
  .card { padding: 12px 16px; margin-bottom: 8px; background: #f8fafc;
          color: #0f172a; border-right: 6px solid var(--accent);
          border-radius: 8px; }
</style>
<div class="card">كارت عادي</div>
<div class="card danger">كارت خطر</div>
<div class="card ok">كارت نجاح</div>
```

والمتغيّر ممكن يتحدّد حتى **inline** على عنصر واحد: `style="--accent: orange"`.

## 🌗 ٤) الثيمات: فاتح وداكن

دي أشهر استخدامات المتغيّرات. بتكتب الألوان كلها كمتغيّرات، وتغيّر قيمتها لما الثيم يتغيّر:

```css
:root {
  --bg: #ffffff;
  --fg: #0f172a;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --fg: #e2e8f0;
}

body {
  background: var(--bg);
  color: var(--fg);
}
```

+ الصفحة بتبدأ فاتحة (قيم `:root`).
+ لما نحط `data-theme="dark"` على عنصر `<html>` (بـ JavaScript مثلاً)، القيمتين بيتبدّلوا و`body` **بيتلوّن لوحده**، من غير ما نلمس ولا قاعدة تانية.

```html live h=210
<style>
  :root { --bg: #ffffff; --fg: #0f172a; --card: #f1f5f9; }
  [data-theme="dark"] { --bg: #0f172a; --fg: #e2e8f0; --card: #1e293b; }
  body { margin: 0; padding: 16px; background: var(--bg); color: var(--fg); }
  .card { padding: 12px; margin-top: 10px; border-radius: 10px;
          background: var(--card); }
  button { font: inherit; padding: 6px 16px; }
</style>
<button onclick="
  var r = document.documentElement;
  r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark';
">بدّل الثيم</button>
<div class="card">الألوان كلها جاية من متغيّرات.</div>
```

وفيه طريقة تانية: لو عايز الثيم يتحدد **حسب جهاز المستخدم**، استخدم media query:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --fg: #e2e8f0;
  }
}
```

يعني لو جهازه في الوضع الداكن، الموقع يبقى داكن تلقائياً.

## 🧮 ٥) المتغيّرات مع الحسابات وـ media queries

المتغيّرات بتشتغل جوه `calc()` و`clamp()`، وبتتغيّر جوه الـ media queries:

```css
:root {
  --gap: 12px;
}

@media (min-width: 900px) {
  :root { --gap: 24px; }
}

.grid {
  display: grid;
  gap: var(--gap);
  padding: calc(var(--gap) * 2);
}
```

بدل ما تكتب كل القواعد اللي فيها مسافات جوه الـ media query، بتغيّر **متغيّر واحد** وكل الصفحة تتأقلم. ده تنظيم أنضف بكتير.

> [!warn] متغيّر مش وحدة
> `var(--size)` لو القيمة `16` من غير وحدة، مش هتنفع في `font-size`. اكتب القيمة بوحدتها `--size: 16px` أو استخدم `calc(var(--n) * 1px)`.

## 🧰 ٦) تعديل المتغيّر بـ JavaScript

لأن المتغيّرات «حيّة»، تقدر تغيّرها من JavaScript وكل الصفحة تتحدّث:

```js
const root = document.documentElement;
root.style.setProperty('--brand', '#ef4444');          // تغيير
const v = getComputedStyle(root).getPropertyValue('--brand');  // قراءة
```

ده اللي بيخلّي أدوات «اختار لون الموقع» تشتغل بتغيير سطر. هنتعلّم الـ JavaScript ده بالتفصيل في كورس JavaScript.

## 🛠️ جرّب بنفسك

:::try css title="متغيّرات الألوان والأركان" h=280
عرّف على `:root` المتغيّرين `--brand: #4f46e5` و`--radius: 12px`. وبعدين استخدمهم بـ `var()`:

1. `.btn`: خلفيته `var(--brand)` وأركانه `var(--radius)`.
2. `.box`: حدّه `2px solid var(--brand)` وأركانه `var(--radius)`.
---html
<button class="btn" id="b">اشترك</button>
<div class="box" id="x">صندوق</div>
---starter
.btn {
  padding: 10px 22px;
  border: 0;
  color: #fff;
  font: inherit;
}
.box {
  margin-top: 12px;
  padding: 14px;
}
---tests
متغيّر --brand معرّف على root :: win.getComputedStyle(doc.documentElement).getPropertyValue('--brand').trim().toLowerCase() === '#4f46e5'
متغيّر --radius معرّف على root :: win.getComputedStyle(doc.documentElement).getPropertyValue('--radius').trim() === '12px'
الزرار خلفيته لون البراند :: colorIs('#b', 'background-color', '#4f46e5')
أركان الزرار 12px :: css('#b', 'border-top-left-radius') === '12px'
حد الصندوق بلون البراند :: colorIs('#x', 'border-top-color', '#4f46e5') && css('#x', 'border-top-width') === '2px'
أركان الصندوق 12px :: css('#x', 'border-top-left-radius') === '12px'
استخدمت var مش قيم مكتوبة :: (src.css.match(/var\(--brand\)/g) || []).length >= 2 && /var\(--radius\)/.test(src.css)
---solution
:root {
  --brand: #4f46e5;
  --radius: 12px;
}
.btn {
  padding: 10px 22px;
  border: 0;
  color: #fff;
  font: inherit;
  background: var(--brand);
  border-radius: var(--radius);
}
.box {
  margin-top: 12px;
  padding: 14px;
  border: 2px solid var(--brand);
  border-radius: var(--radius);
}
---hint
عرّف المتغيّرات جوه `:root { ... }` بشرطتين في الأول، وبعدين اكتب `background: var(--brand)` وهكذا.
:::

:::try css title="النطاق والقيمة الاحتياطية" h=300
في القاعدة `.card` استخدم `border-right: 6px solid var(--accent)` ولوّن النص بـ `var(--text, #1e293b)` (المتغيّر `--text` مش معرّف، فهتشتغل القيمة الاحتياطية). وبعدين:

1. عرّف على `:root` المتغيّر `--accent: #2563eb`.
2. عرّف `.danger` بـ `--accent: #dc2626` (متغيّر محلي).
---html
<div class="card" id="a">كارت عادي</div>
<div class="card danger" id="b">كارت خطر</div>
<div class="card" id="c" style="--accent: #16a34a">كارت أخضر</div>
---starter
.card {
  padding: 12px;
  margin-bottom: 8px;
  background: #f8fafc;
}
---tests
الكارت العادي حدّه أزرق (من root) :: colorIs('#a', 'border-right-color', '#2563eb') && css('#a', 'border-right-width') === '6px'
كارت الخطر حدّه أحمر (متغيّر محلي) :: colorIs('#b', 'border-right-color', '#dc2626')
الكارت الأخضر بياخد قيمة الـ inline :: colorIs('#c', 'border-right-color', '#16a34a')
النص بياخد القيمة الاحتياطية :: colorIs('#a', 'color', '#1e293b')
المتغيّر --accent معرّف على root :: win.getComputedStyle(doc.documentElement).getPropertyValue('--accent').trim().toLowerCase() === '#2563eb'
استخدمت fallback في var :: /var\(--text\s*,\s*#1e293b\)/i.test(src.css)
---solution
:root { --accent: #2563eb; }
.danger { --accent: #dc2626; }
.card {
  padding: 12px;
  margin-bottom: 8px;
  background: #f8fafc;
  border-right: 6px solid var(--accent);
  color: var(--text, #1e293b);
}
---hint
`.danger` بتعرّف `--accent` من جديد، فكل ما جوّاها بياخد القيمة دي. والاحتياطي بيتكتب بعد فاصلة: `var(--text, #1e293b)`.
:::

:::try css title="ثيم فاتح وداكن" h=300
الصفحة جواها `.app` عليه `data-theme="dark"`. اكتب:

1. على `:root`: `--bg: #ffffff` و`--fg: #0f172a`.
2. على `[data-theme="dark"]`: `--bg: #0f172a` و`--fg: #e2e8f0`.
3. `.app`: خلفيته `var(--bg)` ولون نصه `var(--fg)`.
---html
<div class="app" id="app" data-theme="dark">
  <h2>أهلاً</h2>
  <p>الألوان جاية من المتغيّرات.</p>
</div>
---starter
.app {
  padding: 16px;
}
---tests
الثيم الداكن: الخلفية #0f172a :: colorIs('#app', 'background-color', '#0f172a')
الثيم الداكن: النص #e2e8f0 :: colorIs('#app', 'color', '#e2e8f0')
المتغيّرات الفاتحة معرّفة على root :: win.getComputedStyle(doc.documentElement).getPropertyValue('--bg').trim().toLowerCase() === '#ffffff'
لما نغيّر الثيم لـ light الخلفية تبقى بيضا والنص غامق :: $('#app').setAttribute('data-theme', 'light'); return colorIs('#app', 'background-color', '#ffffff') && colorIs('#app', 'color', '#0f172a')
---solution
:root {
  --bg: #ffffff;
  --fg: #0f172a;
}
[data-theme="dark"] {
  --bg: #0f172a;
  --fg: #e2e8f0;
}
.app {
  padding: 16px;
  background: var(--bg);
  color: var(--fg);
}
---hint
قيم الفاتح على `:root`، والداكن على `[data-theme="dark"]`. و`.app` بيقرا المتغيّرات بـ `var()`.
:::

## 🔍 أخطاء شائعة

### ١) نسيان الشرطتين

```css bad
:root { brand: #4f46e5; }
.btn { background: var(brand); }
```

```css good
:root { --brand: #4f46e5; }
.btn { background: var(--brand); }
```

### ٢) استخدام متغيّر برّه نطاقه

```css bad
.sidebar { --accent: red; }
.main { color: var(--accent); }   /* .main مش جوه .sidebar */
```

المتغيّر بيتوارث للأولاد بس. لو عايزه في كل مكان، عرّفه على `:root`.

### ٣) كتابة قيمة بدون وحدة

```css bad
:root { --size: 16; }
p { font-size: var(--size); }    /* مش هتشتغل */
```

```css good
:root { --size: 16px; }
p { font-size: var(--size); }
```

### ٤) نسيان القيمة الاحتياطية في كومبوننت

لو كومبوننت بيعتمد على متغيّر ممكن مايتعرّفش، حط له قيمة احتياطية `var(--x, قيمة)` بدل ما يتكسر.

### ٥) اللخبطة في حالة الحروف

`--Brand` و`--brand` متغيّرين مختلفين. التزم بحروف صغيرة.

## ✅ ملخص

+ المتغيّر بيتعرّف بـ `--اسم: قيمة` وبيتقرا بـ `var(--اسم)`.
+ الأماكن العامة: `:root`. وممكن تعرّفه على أي عنصر وياخده هو وأولاده.
+ `var(--x, احتياطي)` قيمة بديلة لو المتغيّر مش موجود.
+ المتغيّرات بتتوارث، فتقدر **تعدّلها محلياً** (زي `.danger`) من غير قاعدة جديدة.
+ الثيم الفاتح والداكن: نفس الأسماء بقيم مختلفة، وبنبدّل بـ `data-theme` أو `prefers-color-scheme`.
+ المتغيّرات «حيّة»: بتتغيّر في media queries وبـ JavaScript (`setProperty`).

## quiz

### إزاي بتعرّف متغيّر اسمه `brand` في CSS؟
- [ ] `$brand: red;`
- [ ] `brand: red;`
- [x] `--brand: red;`
- [ ] `@brand: red;`

أسماء المتغيّرات بتبدأ بشرطتين.

### إزاي بتستخدم المتغيّر `--brand`؟
- [ ] `brand()`
- [x] `var(--brand)`
- [ ] `$(--brand)`
- [ ] `use(--brand)`

الدالة `var()` هي اللي بتقرا القيمة.

### إيه معنى `var(--text, #333)`؟
- [x] استخدم `--text` ولو مش معرّف استخدم `#333`
- [ ] اجمع القيمتين
- [ ] استخدم `#333` دايماً
- [ ] متغيّر اسمه `--text, #333`

الوسيط التاني قيمة احتياطية.

### جوه عنصر `.danger` المتغيّر `--accent` اتعرّف بقيمة جديدة. إيه اللي بيتأثر؟
- [ ] الصفحة كلها
- [x] العنصر وأولاده بس
- [ ] العناصر اللي قبله
- [ ] مفيش حاجة

المتغيّرات بتتوارث للأولاد بس.

### أنهي حاجة بتخلّي تغيير الثيم لداكن بيتم بتغيير سطرين؟
- [ ] نكتب قاعدة منفصلة لكل عنصر
- [x] نكتب ألوان الصفحة كمتغيّرات، ونغيّر قيمها لما الثيم يتغيّر
- [ ] نستخدم `!important` في كل مكان
- [ ] نكرّر الـ CSS كله

المتغيّرات بتخلّي القيمة في مكان واحد، فتغييرها بيمشي على الصفحة كلها.
