---
id: todo-app
type: project
title: قائمة المهام (To-do)
summary: تطبيق مهام كامل في ١٢ خطوة: إضافة وإنجاز وحذف، عدّاد بالعربي الصح، تصفية الكل والمتبقية والمنجزة، مسح المنجز، وحفظ في المتصفح بـ localStorage مع حماية من البيانات التالفة.
time: 100
level: متوسط
tags: javascript, dom, state, events, delegation, localstorage, accessibility
---

## about

هتبني **قائمة المهام (To-do)**: التطبيق اللي كل مبرمج بيبنيه مرة في حياته، لأنه بيعلّمك **الفكرة الأساسية في تطبيقات الويب**: بيانات في مصفوفة، ودالة `render()` بترسمها، وأحداث بتغيّر البيانات وبتنادي `render()` تاني.

هيكون فيه:

- إضافة مهمة (بـ Enter أو الزرار) مع تجاهل المسافات الفاضية.
- **checkbox مخصّص** بشكل حلو، وإنجاز المهمة بيشطبها.
- حذف مهمة، ومسح كل المنجز مرة واحدة.
- **عدّاد بالعربي الصح**: «مهمة واحدة» و«مهمتين» و«٣ مهام» و«١١ مهمة».
- تصفية: الكل / المتبقية / المنجزة.
- **حفظ تلقائي في المتصفح**: تقفل الصفحة وترجع تلاقي مهامك.
- إتاحة كاملة: كل حاجة بتتحرك بالكيبورد، وقارئ الشاشة بيعرف الأزرار.

الفرق بينه وبين مشروع كروت النكت إن هنا **المستخدم هو اللي بيعدّل البيانات** (يضيف ويحذف)، فمحتاجين نتعامل مع **تغيير الحالة** بحرص.

## skills

- نمط **البيانات ← render ← أحداث** المستخدم في أي تطبيق
- بناء عناصر القايمة بـ `createElement` و`textContent` (آمن من XSS)
- **Event Delegation** لأحداث `change` و`click` على عناصر بتتبني من جديد
- `filter` و`find` و`some` و`Math.max` على مصفوفة كائنات
- صيغ الجمع والمثنى في العربي بدالة صغيرة
- نقل التركيز (`focus`) بعد إعادة الرسم لمستخدمي الكيبورد
- `localStorage` مع `JSON.stringify` و`JSON.parse` و`try/catch`
- تصميم checkbox مخصّص بـ `appearance: none` و`::after`

## step: هيكل الصفحة

نبدأ بـ HTML. اكتب الهيكل الكامل: عنوان، وفورم الإضافة، وقايمة فيها **مهمتين كمثال** علشان نشوف شكلها ونظبطه بالـ CSS. (هنمسح الأمثلة دي لما JavaScript تبني القايمة):

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>قائمة المهام | X Code</title>
</head>
<body>
  <main class="todo">
    <h1 class="todo__title">✅ قائمة المهام</h1>

    <form class="todo__form" id="task-form">
      <label class="sr-only" for="task-input">مهمة جديدة</label>
      <input class="todo__input" id="task-input" type="text"
             placeholder="هتعمل إيه النهاردة؟" maxlength="80"
             autocomplete="off">
      <button class="btn btn--primary" type="submit">إضافة</button>
    </form>

    <ul class="todo__list" id="task-list">
      <li class="task is-done" data-id="1">
        <label class="task__label">
          <input class="task__check" type="checkbox" checked>
          <span class="task__text">أذاكر JavaScript</span>
        </label>
        <button class="task__delete" aria-label="حذف المهمة">✕</button>
      </li>
      <li class="task" data-id="2">
        <label class="task__label">
          <input class="task__check" type="checkbox">
          <span class="task__text">أراجع الـ DOM</span>
        </label>
        <button class="task__delete" aria-label="حذف المهمة">✕</button>
      </li>
    </ul>
  </main>
</body>
</html>
```

- **`label.sr-only`** مربوطة بالحقل بـ `for`: قارئ الشاشة لازم يعرف الحقل ده بيطلب إيه. هنخفيها بصرياً بـ CSS (بدل `placeholder` لوحده، لأنه بيختفي أول ما تكتب).
- **`maxlength="80"`** بيمنع مهام طويلة بشكل مبالغ. و`autocomplete="off"` بيمنع اقتراحات المتصفح.
- **`type="submit"`** على الزرار: الإرسال بـ Enter هيشتغل تلقائي من غير كود.
- كل مهمة **`li.task`** فيها `label` بتلف الـ **checkbox** والنص (الضغط على النص بيفعّل الـ checkbox)، وزرار **حذف** بـ `aria-label` لأنه شكله مجرد ✕.
- **`data-id`** على كل `li`: هنعرف بيه أنهي مهمة اتضغط عليها.
- العنصر المنجز عليه كلاس **`is-done`** وفيه `checked`.

:::tests
الملف HTML كامل: DOCTYPE وlang وdir وviewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان للصفحة :: txt('title').length >= 3
العنوان h1 جوه main.todo :: !!$('main.todo > h1.todo__title') && txt('.todo__title').length >= 4
الفورم فيه label مخفي مربوط بالحقل وزرار إرسال :: !!$('form#task-form > label.sr-only[for="task-input"]') && !!$('form#task-form > input#task-input.todo__input[type="text"]') && !!$('form#task-form > button.btn.btn--primary[type="submit"]') && txt('form#task-form button').length >= 3
الحقل فيه placeholder وحد أقصى للطول :: ($('#task-input').placeholder || '').length >= 5 && Number($('#task-input').getAttribute('maxlength')) >= 40
القايمة ul فيها عنصرين مثال على الأقل :: $$('ul#task-list.todo__list > li.task').length >= 2
كل عنصر فيه label وcheckbox ونص وزرار حذف بـ aria-label :: $$('#task-list > li.task').every(li => !!li.querySelector('label.task__label > input.task__check[type="checkbox"]') && !!li.querySelector('label.task__label > span.task__text') && !!li.querySelector('button.task__delete[aria-label]'))
فيه عنصر منجز (is-done وcheckbox مفعّل) وعنصر غير منجز :: $$('#task-list > li.is-done input:checked').length >= 1 && $$('#task-list > li.task:not(.is-done)').length >= 1
:::
:::hint
`main.todo` فيها `h1.todo__title` و`form#task-form` (فيه `label.sr-only` و`input#task-input` و`button`) و`ul#task-list.todo__list` وجواها `li.task` فيها `label.task__label` (فيه `input.task__check` و`span.task__text`) و`button.task__delete`.
:::

## step: ربط CSS وتنسيق الكارت والفورم

أضف رابط `style.css` في الـ `head`:

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css` نظّم الصفحة والكارت والفورم:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 0;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  background: #f1f5f9;
  color: #0f172a;
  line-height: 1.6;
}

.todo {
  width: min(92vw, 520px);
  margin: 0 auto;
  padding: 28px 24px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgb(15 23 42 / 0.1);
}

.todo__title {
  margin: 0 0 20px;
  font-size: 1.6rem;
  text-align: center;
}

.todo__form {
  display: flex;
  gap: 10px;
}

.todo__input {
  flex: 1;
  min-width: 0;
  height: 48px;
  padding: 0 14px;
  border: 2px solid #cbd5e1;
  border-radius: 12px;
  font: inherit;
}

.todo__input:focus {
  border-color: #4f46e5;
  outline: 3px solid rgb(79 70 229 / 0.25);
}

.btn {
  height: 48px;
  padding: 0 20px;
  border: 0;
  border-radius: 12px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.btn:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}

.btn--primary {
  background: #4f46e5;
  color: #fff;
}

.btn--primary:hover {
  background: #4338ca;
}

.sr-only {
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
```

- **`.todo`**: كارت أبيض بعرض `min(92vw, 520px)` ومتوسّط، من غير media queries.
- **`.todo__form`** فيها `display: flex`: الحقل بـ `flex: 1` ياخد المساحة، والزرار بحجمه. و**`min-width: 0`** على الحقل مهمة: من غيرها الحقل (اللي له عرض افتراضي) ممكن يرفض يصغّر على الشاشات الضيقة ويدفع الزرار بره الكارت.
- **`font: inherit`** على الحقل والزرار: عناصر الفورم مبتورّثش الخط تلقائياً.
- **`.todo__input:focus`**: لون إطار وحلقة حوالين الحقل لما تكتب فيه.
- **`.sr-only`**: النمط المعروف لإخفاء عنصر بصرياً (حجم ١px ومقصوص) من غير `display: none` اللي بيخفيه عن قارئ الشاشة كمان.

:::tests
ملف style.css مربوط في الـ head :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && [...doc.styleSheets].length >= 1
الكارت أبيض ومتوسّط وعرضه لحد 520px :: colorIs('.todo', 'background-color', '#ffffff') && rect('.todo').width <= 520 && rect('.todo').width >= 400 && Math.abs((rect('.todo').left + rect('.todo').right) / 2 - win.innerWidth / 2) < 2
خلفية الصفحة رمادي فاتح والكارت مدوّر وبظل :: colorIs('body', 'background-color', '#f1f5f9') && parseFloat(css('.todo', 'border-radius')) >= 16 && css('.todo', 'box-shadow') !== 'none'
الفورم صف: الحقل ياخد المساحة والزرار جنبه بنفس الارتفاع :: css('.todo__form', 'display') === 'flex' && rect('#task-input').width > rect('.todo__form button').width * 2 && Math.abs(rect('#task-input').top - rect('.todo__form button').top) < 1 && rect('#task-input').height >= 44
الحقل بيورث الخط وإطاره ٢px ومدوّر :: css('#task-input', 'font-family') === css('body', 'font-family') && parseFloat(css('#task-input', 'border-radius')) >= 8 && css('#task-input', 'border-top-width') === '2px'
زرار الإضافة بنفسجي ونصه أبيض :: colorIs('.btn--primary', 'background-color', '#4f46e5') && colorIs('.btn--primary', 'color', '#ffffff')
فيه حالات focus للحقل وhover وfocus-visible للزرار :: /\.todo__input:focus/.test(src.css) && /\.btn--primary:hover/.test(src.css) && /\.btn:focus-visible/.test(src.css)
الـ label مخفية بصرياً وموجودة لقارئ الشاشة :: rect('label.sr-only').width <= 1 && rect('label.sr-only').height <= 1 && css('label.sr-only', 'position') === 'absolute' && css('label.sr-only', 'display') !== 'none'
مفيش تمرير أفقي على الموبايل @320 :: doc.documentElement.scrollWidth <= 320 && rect('.todo').right <= 320 && rect('.todo').left >= 0
:::
:::hint
`.todo { width: min(92vw, 520px); margin: 0 auto; background: #fff; border-radius: 20px; }` و`.todo__form { display: flex; gap: 10px; }` و`.todo__input { flex: 1; min-width: 0; height: 48px; font: inherit; }` وخلفية `body` هي `#f1f5f9`.
:::

## step: تنسيق القايمة والـ checkbox

دلوقتي نخلّي عناصر القايمة حلوة، وأهم حاجة: **checkbox مخصّص** بدل الشكل الافتراضي:

```css
.todo__list {
  display: grid;
  gap: 8px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

.task {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-block: 4px;
  padding-inline: 14px 4px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.task__label {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  cursor: pointer;
}

.task__text {
  overflow-wrap: anywhere;
}

.task.is-done .task__text {
  color: #64748b;
  text-decoration: line-through;
}

.task__check {
  display: grid;
  flex: none;
  place-content: center;
  width: 24px;
  height: 24px;
  margin: 0;
  border: 2px solid #94a3b8;
  border-radius: 8px;
  background: #fff;
  appearance: none;
  cursor: pointer;
}

.task__check::after {
  content: "";
  width: 12px;
  height: 7px;
  margin-top: -2px;
  border: solid #fff;
  border-width: 0 0 3px 3px;
  transform: rotate(-45deg) scale(0);
  transition: transform 0.15s;
}

.task__check:checked {
  border-color: #4f46e5;
  background: #4f46e5;
}

.task__check:checked::after {
  transform: rotate(-45deg) scale(1);
}

.task__check:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}

.task__delete {
  flex: none;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #64748b;
  font-size: 1rem;
  cursor: pointer;
}

.task__delete:hover {
  background: #fee2e2;
  color: #b91c1c;
}

.task__delete:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}
```

- **`appearance: none`** بتشيل شكل المتصفح للـ checkbox، فنرسمه إحنا: مربع مدوّر ٢٤px. مع ذلك هو لسه **checkbox حقيقي**: بيتفعّل بالمسطرة والكيبورد وقارئ الشاشة بيقراه.
- **علامة الصح** مرسومة بـ **`::after`**: مربع صغير ليه حدّين (تحت وشمال) متلف ٤٥ـ درجة = شكل ✓. بتبدأ بـ `scale(0)` (مخفية) وبتتحوّل لـ `scale(1)` لما يبقى **`:checked`**، بحركة ناعمة.
- **`.task__label`** هو اللي بياخد المساحة (`flex: 1`) وارتفاعه ٤٤px على الأقل: الصف كله منطقة ضغط واحدة.
- **`.task.is-done .task__text`**: المهمة المنجزة بنشطب نصها ونرمّدّه.
- **`padding-inline: 14px 4px`**: خاصية منطقية (بداية ونهاية)، فبتشتغل مظبوطة في العربي والإنجليزي.
- **`.task__delete:hover`**: لون أحمر فاتح يحذّر إن الزرار بيحذف.

:::tests
القايمة grid من غير نقط وبمسافات :: css('#task-list', 'list-style-type') === 'none' && css('#task-list', 'display') === 'grid' && parseFloat(css('#task-list', 'row-gap')) >= 6
العنصر صف بإطار مدوّر :: css('.task', 'display') === 'flex' && css('.task', 'align-items') === 'center' && parseFloat(css('.task', 'border-radius')) >= 10 && css('.task', 'border-top-width') === '1px'
الـ label ياخد المساحة والـ checkbox والنص على نفس الخط :: rect('.task__label').width > rect('.task__delete').width * 3 && Math.abs((rect('.task__check').top + rect('.task__check').bottom) / 2 - (rect('.task__text').top + rect('.task__text').bottom) / 2) < 6
زرار الحذف في آخر الصف :: rect('.task__delete').left < rect('.task__label').left
الصف مريح للضغط (٤٤px) ومؤشر اليد :: rect('.task__label').height >= 44 && css('.task__label', 'cursor') === 'pointer'
الـ checkbox مخصّص: بدون مظهر المتصفح ومربع ٢٤px مدوّر :: css('.task__check', 'appearance') === 'none' && Math.round(rect('.task__check').width) === 24 && Math.round(rect('.task__check').height) === 24 && parseFloat(css('.task__check', 'border-radius')) >= 6
الـ checkbox المفعّل بنفسجي وفيه علامة صح :: const a = win.getComputedStyle($('.task__check:checked'), '::after'); return colorIs('.task__check:checked', 'background-color', '#4f46e5') && a.content !== 'none' && a.content !== 'normal' && parseFloat(a.width) >= 8 && parseFloat((a.transform.match(/matrix\(([^,]+)/) || [0, 0])[1]) > 0.5;
المهمة المنجزة نصها مشطوب ورمادي وغيرها لأ :: css('.task.is-done .task__text', 'text-decoration-line') === 'line-through' && colorIs('.task.is-done .task__text', 'color', '#64748b') && css('.task:not(.is-done) .task__text', 'text-decoration-line') === 'none'
زرار الحذف دايرة ٤٤px بمؤشر اليد وله حالة hover :: Math.round(rect('.task__delete').width) === 44 && Math.round(rect('.task__delete').height) === 44 && css('.task__delete', 'cursor') === 'pointer' && parseFloat(css('.task__delete', 'border-radius')) >= 20 && /\.task__delete:hover/.test(src.css)
فيه focus-visible للـ checkbox والزرار :: /\.task__check:focus-visible/.test(src.css) && /\.task__delete:focus-visible/.test(src.css)
:::
:::hint
`.task { display: flex; align-items: center; border: 1px solid #e2e8f0; border-radius: 12px; }` و`.task__check { appearance: none; width: 24px; height: 24px; border: 2px solid #94a3b8; border-radius: 8px; }` و`.task__check::after` للعلامة، و`.task__check:checked { background: #4f46e5; }`.
:::

## step: عرض المهام من البيانات

دلوقتي JavaScript، وده **أهم قرار في المشروع**: المهام **مش** في الـ HTML، المهام **بيانات** في مصفوفة، والـ HTML بيتبني منها. أولاً **امسح الـ `li`ين المثال** من `index.html` (خلّي الـ `ul` فاضية)، واربط `script.js` في آخر الـ body:

```html
  <script src="script.js"></script>
```

وفي `script.js` اكتب الحالة ودالة `render` اللي بتبني القايمة كلها:

```js
// ===== العناصر =====
const formEl = document.querySelector("#task-form");
const inputEl = document.querySelector("#task-input");
const listEl = document.querySelector("#task-list");

// ===== الحالة =====
let tasks = [
  { id: 1, text: "أذاكر JavaScript", done: true },
  { id: 2, text: "أراجع الـ DOM", done: false },
  { id: 3, text: "أبني تطبيق المهام", done: false },
];

// ===== الدوال =====

function render() {
  listEl.replaceChildren();

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task";
    li.dataset.id = task.id;

    const label = document.createElement("label");
    label.className = "task__label";

    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "task__check";
    check.checked = task.done;

    const text = document.createElement("span");
    text.className = "task__text";
    text.textContent = task.text;

    label.append(check, text);

    const del = document.createElement("button");
    del.className = "task__delete";
    del.textContent = "✕";
    del.setAttribute("aria-label", "حذف المهمة");

    li.append(label, del);
    listEl.append(li);
  });
}

// ===== البداية =====
render();
```

- **`tasks`** هي مصدر الحقيقة: كل مهمة كائن `{ id, text, done }`. الـ `id` فريد بنستخدمه لتحديد المهمة (مش مكانها في المصفوفة، لأنه بيتغيّر مع الحذف).
- **`render()`** بتفضّي القايمة (`replaceChildren`) وبتبنيها من جديد من `tasks`. ده بسيط ومضمون: **القايمة دايماً بتعكس البيانات بالظبط**، من غير تتبّع لإيه اتغيّر.
- **`textContent`** (مش `innerHTML`) لنص المهمة: لو المستخدم كتب `<img onerror=...>` هيظهر كنص ومش هيتنفّذ.
- **`check.checked = task.done`**: حالة الـ checkbox جاية من البيانات. الاستدعاء `render()` في آخر الملف بيرسم أول مرة.
- اللي بيحصل جوه الـ `forEach` هو بالظبط نفس هيكل الـ `li` اللي كتبناه في HTML (label ثم checkbox ونص ثم زرار الحذف).

:::tests
script.js مربوط في آخر الـ body :: /<script[^>]+src=["']script\.js["'][^>]*>\s*<\/script>\s*<\/body>/i.test(src.main)
مفيش أخطاء في الـ console :: errors.length === 0
الـ HTML مفيهوش li ثابتة والمهام بتتبني بالـ JavaScript :: (src.main.match(/<li\b/g) || []).length === 0 && $$('#task-list > li.task').length >= 3
tasks مصفوفة ٣ مهام على الأقل شكل كل واحدة id ونص وdone :: ev('Array.isArray(tasks) && tasks.length >= 3 && tasks.every(t => Number.isFinite(t.id) && typeof t.text === "string" && t.text.length > 2 && typeof t.done === "boolean")')
الـ id مش مكرر :: ev('new Set(tasks.map(t => t.id)).size') === ev('tasks.length')
عدد الـ li بيساوي عدد المهام :: $$('#task-list > li.task').length === ev('tasks.length')
كل li بتعرض مهمتها: data-id والنص وحالة الـ checkbox :: const ts = ev('tasks'); const lis = $$('#task-list > li.task'); return ts.every((t, i) => !!lis[i] && lis[i].dataset.id === String(t.id) && lis[i].querySelector('.task__text').textContent === t.text && lis[i].querySelector('input.task__check[type="checkbox"]').checked === t.done);
بنية الـ li زي ما صمّمناها :: $$('#task-list > li.task').every(li => !!li.querySelector('label.task__label > input.task__check + span.task__text') && (li.querySelector('button.task__delete').getAttribute('aria-label') || '').length > 2)
render بتبدّل القايمة مش بتزوّد عليها :: ev('render(); render()'); return $$('#task-list > li').length === ev('tasks.length');
النص بيتعرض كنص مش HTML :: ev('tasks = [{ id: 1, text: "<b>مهم</b>", done: false }]; render()'); return $('.task__text').textContent === '<b>مهم</b>' && !$('.task__text b');
:::
:::hint
`let tasks = [{ id: 1, text: "...", done: true }, ...]` ثم `function render() { listEl.replaceChildren(); tasks.forEach((task) => { const li = document.createElement("li"); ... listEl.append(li); }); }` واستدعاء `render();` في الآخر.
:::

## step: إضافة مهمة

الفورم دلوقتي ملوش أي تأثير. نسمع لحدث `submit` ونضيف المهمة للبيانات ونرسم من جديد. ضيف في آخر الملف (قبل `render()` الأخيرة):

```js
// ===== الأحداث =====
formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = inputEl.value.trim();
  if (text === "") return;

  const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
  tasks.push({ id, text, done: false });

  inputEl.value = "";
  inputEl.focus();
  render();
});
```

- **`e.preventDefault()`**: من غيرها الصفحة تتحمّل من جديد وكل حاجة تضيع. ده أول سطر في أي handler لفورم.
- **`.trim()`** بتشيل المسافات من الأطراف، فمهمة `"   "` تتعامل كفاضية وبنتجاهلها (`return` بدري = **early return**).
- **الـ id الجديد**: `Math.max(0, ...tasks.map((t) => t.id)) + 1`. الـ `map` بتجيب كل الـ ids، والـ spread `...` بتفردهم كمعاملات لـ `Math.max`، والـ `0` بتخلّي النتيجة صحيحة لو القايمة فاضية (بدونها `Math.max()` من غير معاملات بترجّع `-Infinity`).
- بعد الإضافة: بنفضّي الحقل ونرجّع التركيز عليه (`focus`) علشان المستخدم يكتب اللي بعدها على طول، وفي الآخر **`render()`**.
- لاحظ: إحنا **غيّرنا البيانات بس** (`push`)، ودالة `render` هي اللي حدّثت الصفحة.

:::tests
كتابة مهمة وإرسال الفورم بيضيفوها للبيانات والصفحة :: ev('tasks = []; render()'); type('#task-input', 'أشتري خبز'); submit('#task-form'); return ev('tasks.length') === 1 && ev('tasks[0].text') === 'أشتري خبز' && ev('tasks[0].done') === false && $$('#task-list > li').length === 1 && txt('#task-list .task__text') === 'أشتري خبز';
الحقل بيتفضّى والتركيز بيرجع عليه :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this); return orig.apply(this, arguments); }; try { ev('tasks = []; render()'); type('#task-input', 'مهمة'); submit('#task-form'); return $('#task-input').value === '' && calls.includes($('#task-input')); } finally { win.HTMLElement.prototype.focus = orig; }
المسافات من الأطراف بتتشال :: ev('tasks = []; render()'); type('#task-input', '   مهمة بمسافات   '); submit('#task-form'); return ev('tasks[0].text') === 'مهمة بمسافات';
المسافات الفاضية بتتتجاهل :: ev('tasks = []; render()'); type('#task-input', '    '); submit('#task-form'); type('#task-input', ''); submit('#task-form'); return ev('tasks.length') === 0 && $$('#task-list > li').length === 0;
كل مهمة جديدة ليها id فريد حتى بعد التعديل في المصفوفة :: ev('tasks = [{ id: 5, text: "أ", done: false }, { id: 9, text: "ب", done: false }]; render()'); type('#task-input', 'ج'); submit('#task-form'); type('#task-input', 'د'); submit('#task-form'); const ids = ev('tasks.map(t => t.id)'); return new Set(ids).size === 4 && Math.min(...ids.slice(2)) > 9;
الإرسال بيتمنع من التحميل الافتراضي :: const e = new Event('submit', { cancelable: true }); $('#task-form').dispatchEvent(e); return e.defaultPrevented === true;
النص الجديد بيتعرض كنص مش HTML :: ev('tasks = []; render()'); type('#task-input', '<img src=x>'); submit('#task-form'); return $$('#task-list img').length === 0 && txt('#task-list .task__text') === '<img src=x>';
:::
:::hint
جوا الـ handler: `e.preventDefault();` ثم `const text = inputEl.value.trim(); if (text === "") return;` ثم `tasks.push({ id, text, done: false });` ثم فضّي الحقل و`render()`.
:::

## step: إنجاز المهمة

لما المستخدم يفعّل الـ checkbox المهمة تتشطب. هنسمع لحدث **`change`** على القايمة كلها (**Event Delegation**: مش على كل checkbox، لأن العناصر بتتبني من جديد مع كل `render`).

أولاً في `render`، ضيف الكلاس `is-done` حسب حالة المهمة (بعد `li.className`):

```js
    li.classList.toggle("is-done", task.done);
```

وبعدين الـ handler (في الأحداث):

```js
listEl.addEventListener("change", (e) => {
  if (!e.target.matches(".task__check")) return;

  const id = Number(e.target.closest("li").dataset.id);
  const task = tasks.find((t) => t.id === id);
  task.done = e.target.checked;
  render();

  listEl.querySelector(`[data-id="${id}"] .task__check`)?.focus();
});
```

- **`e.target.matches(".task__check")`** بتفحص إن العنصر اللي حصل عليه الحدث هو الـ checkbox (مش الزرار أو النص). أي حاجة تانية: `return`.
- بنجيب الـ `id` من `closest("li").dataset.id` وبنحوّله `Number(...)` (الـ dataset نص دايماً)، وبعدين `find` بتجيب كائن المهمة.
- **`task.done = e.target.checked`**: غيّرنا **البيانات**، وبعدين `render()` تحدّث الصفحة (والكلاس `is-done` بيتحط من `render`، فمفيش حاجة بنعملها يدوي).
- **السطر الأخير** مهم لمستخدم الكيبورد: `render()` بتبني `li` جديدة وبتمسح القديمة، فالـ checkbox اللي كان عليه التركيز بيضيع! بنرجّع التركيز للـ checkbox الجديد بنفس الـ id. و`?.` بتحمينا لو العنصر مش موجود.

:::tests
تفعيل الـ checkbox بيغيّر done في البيانات ويحط is-done :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: false }, { id: 3, text: "ج", done: false }]; render()'); click('#task-list > li:nth-child(2) .task__check'); return ev('tasks[1].done') === true && $('#task-list > li:nth-child(2)').classList.contains('is-done') && $('#task-list > li:nth-child(2) .task__check').checked === true;
تفعيل تاني بيلغي الإنجاز :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: true }]; render()'); click('#task-list > li:nth-child(2) .task__check'); return ev('tasks[1].done') === false && !$('#task-list > li:nth-child(2)').classList.contains('is-done');
باقي المهام ما بتتأثرش :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: false }, { id: 3, text: "ج", done: false }]; render()'); click('#task-list > li:nth-child(2) .task__check'); return ev('tasks.map(t => t.done).join()') === 'false,true,false' && $$('#task-list > li.is-done').length === 1;
المهمة المنجزة نصها مشطوب :: ev('tasks = [{ id: 1, text: "أ", done: true }]; render()'); return css('#task-list .task__text', 'text-decoration-line') === 'line-through';
الـ checkbox بيشتغل مع مهمة اتضافت بعد كده (delegation) :: ev('tasks = []; render()'); type('#task-input', 'جديدة'); submit('#task-form'); click('#task-list > li:nth-child(1) .task__check'); return ev('tasks[0].done') === true && $('#task-list > li').classList.contains('is-done');
التركيز بيرجع للـ checkbox بعد إعادة الرسم :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this); return orig.apply(this, arguments); }; try { ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: false }]; render()'); click('#task-list > li:nth-child(2) .task__check'); return calls.some(el => el.classList && el.classList.contains('task__check') && el.closest('li').dataset.id === '2' && el.isConnected); } finally { win.HTMLElement.prototype.focus = orig; }
مفيش أخطاء :: errors.length === 0
:::
:::hint
في `render` ضيف `li.classList.toggle("is-done", task.done);`. في الـ handler على `change`: `if (!e.target.matches(".task__check")) return;` ثم هات الـ id وابحث بـ `find` وغيّر `task.done` وادعي `render()`.
:::

## step: حذف المهمة

زرار ✕ لازم يحذف مهمته. نفس الفكرة: **delegation** على `click` في القايمة:

```js
listEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".task__delete");
  if (!btn) return;

  const id = Number(btn.closest("li").dataset.id);
  tasks = tasks.filter((t) => t.id !== id);
  render();
});
```

- **`e.target.closest(".task__delete")`**: لو الضغطة على الزرار أو أي حاجة جواه تلاقي الزرار، ولو على حاجة تانية ترجّع `null` فنخرج بـ `return`.
- **`tasks = tasks.filter((t) => t.id !== id)`**: بدل ما نعدّل المصفوفة (`splice`) بنعمل مصفوفة **جديدة من غير المهمة دي**. ده أبسط وأقل أخطاء. وعلشان كده عرّفنا `tasks` بـ `let` مش `const`.
- ودايماً بعد تغيير البيانات: **`render()`**.
- **ليه مش حاطين listener على كل زرار؟** لأن الأزرار بتتبني من جديد مع كل `render`، والـ listeners القديمة بتضيع معاها. الـ delegation بيحل ده: listener واحد على القايمة (اللي مبتتمسحش) بيخدم أي زرار حالي أو مستقبلي.

:::tests
زرار ✕ بيحذف مهمته بس :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: false }, { id: 3, text: "ج", done: false }]; render()'); click('#task-list > li:nth-child(2) .task__delete'); return ev('tasks.map(t => t.id).join()') === '1,3' && $$('#task-list > li').length === 2 && $$('#task-list .task__text').map(e => e.textContent).join() === 'أ,ج';
حذف أول مهمة وآخر مهمة :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: false }, { id: 3, text: "ج", done: false }]; render()'); click('#task-list > li:nth-child(1) .task__delete'); click('#task-list > li:nth-child(2) .task__delete'); return ev('tasks.map(t => t.id).join()') === '2' && $$('#task-list > li').length === 1;
حذف كل المهام بيفضّي القايمة :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: true }]; render()'); click('#task-list > li:nth-child(1) .task__delete'); click('#task-list > li:nth-child(1) .task__delete'); return ev('tasks.length') === 0 && $$('#task-list > li').length === 0;
الحذف بيشتغل مع مهمة اتضافت بعد كده :: ev('tasks = []; render()'); type('#task-input', 'جديدة'); submit('#task-form'); click('#task-list > li:nth-child(1) .task__delete'); return ev('tasks.length') === 0 && $$('#task-list > li').length === 0;
الضغط على نص المهمة مبيحذفش حاجة :: ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); click('#task-list .task__text'); return ev('tasks.length') === 1;
الإنجاز لسه شغّال :: ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); click('#task-list .task__check'); return ev('tasks[0].done') === true;
استخدمت closest وfilter :: /\.closest\s*\(\s*["']\.task__delete["']\s*\)/.test(src.js) && /\.filter\s*\(/.test(src.js)
:::
:::hint
`listEl.addEventListener("click", (e) => { const btn = e.target.closest(".task__delete"); if (!btn) return; ... tasks = tasks.filter((t) => t.id !== id); render(); });`
:::

## step: العدّاد والحالة الفاضية

نضيف تحت القايمة **شريط حالة**: عدّاد «باقي كام مهمة»، ورسالة بتظهر لما مفيش مهام. في HTML (بعد `</ul>`):

```html
    <p class="todo__empty" id="empty" hidden>
      مفيش مهام لسه. ضيف أول مهمة! ✨
    </p>

    <footer class="todo__footer">
      <p class="todo__count" id="counter" aria-live="polite"></p>
    </footer>
```

والتنسيق:

```css
.todo__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
}

.todo__count {
  margin: 0;
  color: #475569;
  font-weight: 600;
}

.todo__empty {
  margin: 20px 0 0;
  padding: 24px 12px;
  border-radius: 12px;
  background: #f8fafc;
  color: #475569;
  text-align: center;
}
```

والـ JavaScript. أولاً العناصر:

```js
const counterEl = document.querySelector("#counter");
const emptyEl = document.querySelector("#empty");
```

بعدين دالة بتختار الجملة الصح (العربي له **حالات جمع** مختلفة):

```js
function countText(n) {
  if (n === 0) return "مفيش مهام باقية";
  if (n === 1) return "باقي مهمة واحدة";
  if (n === 2) return "باقي مهمتين";
  if (n <= 10) return `باقي ${n} مهام`;
  return `باقي ${n} مهمة`;
}
```

وفي آخر `render` (بعد الـ `forEach`):

```js
  const remaining = tasks.filter((t) => !t.done).length;
  counterEl.textContent = countText(remaining);
  emptyEl.hidden = tasks.length > 0;
```

- **العدد في العربي**: ١ «مهمة واحدة»، ٢ «مهمتين» (مثنى)، من ٣ لـ ١٠ «مهام» (جمع)، وأكتر من ١٠ «مهمة» (مفرد تمييز). الدالة `countText` بتغطّي ده كله، وهي **دالة نقية** (بتاخد رقم وبترجّع نص) فسهل نختبرها.
- **`!t.done`**: بنعدّ **المتبقية** بس. وبنحسب العدد من `tasks` كلها.
- **`aria-live="polite"`** على العدّاد: قارئ الشاشة بيعلن التغيير لما تضيف أو تنجز من غير ما يقاطعك.
- **`emptyEl.hidden = tasks.length > 0`**: الخاصية `hidden` بتخفي لما القيمة `true`. (ومتحطش `display` على `.todo__empty` في CSS، لأنه بيلغي تأثير `hidden`).

:::tests
شريط الحالة: عدّاد aria-live ورسالة فراغ جوه footer :: !!$('.todo__footer > p#counter.todo__count[aria-live]') && !!$('p#empty.todo__empty') && txt('#empty').length > 8
صيغ العدد بالعربي ٠ و١ و٢ :: const set = (r) => { const a = []; for (let i = 0; i < r; i++) a.push({ id: i + 1, text: 'م' + i, done: false }); ev('tasks = ' + JSON.stringify(a) + '; render()'); }; const out = []; [0, 1, 2].forEach((n) => { set(n); out.push(txt('#counter')); }); return out.join('|') === 'مفيش مهام باقية|باقي مهمة واحدة|باقي مهمتين';
صيغ العدد من ٣ لـ ١٠ :: const set = (r) => { const a = []; for (let i = 0; i < r; i++) a.push({ id: i + 1, text: 'م' + i, done: false }); ev('tasks = ' + JSON.stringify(a) + '; render()'); }; const out = []; [3, 7, 10].forEach((n) => { set(n); out.push(txt('#counter')); }); return out.join('|') === 'باقي 3 مهام|باقي 7 مهام|باقي 10 مهام';
صيغة ١١ وأكتر :: const set = (r) => { const a = []; for (let i = 0; i < r; i++) a.push({ id: i + 1, text: 'م' + i, done: false }); ev('tasks = ' + JSON.stringify(a) + '; render()'); }; const out = []; [11, 25].forEach((n) => { set(n); out.push(txt('#counter')); }); return out.join('|') === 'باقي 11 مهمة|باقي 25 مهمة';
العدّاد بيحسب غير المنجز بس :: ev('tasks = [{ id: 1, text: "أ", done: true }, { id: 2, text: "ب", done: false }, { id: 3, text: "ج", done: false }, { id: 4, text: "د", done: true }]; render()'); return txt('#counter') === 'باقي مهمتين';
العدّاد بيتحدّث مع الإضافة والإنجاز والحذف :: ev('tasks = []; render()'); type('#task-input', 'أ'); submit('#task-form'); const a = txt('#counter'); type('#task-input', 'ب'); submit('#task-form'); const b = txt('#counter'); click('#task-list > li:nth-child(1) .task__check'); const c = txt('#counter'); click('#task-list > li:nth-child(1) .task__delete'); const d = txt('#counter'); return a + '|' + b + '|' + c + '|' + d === 'باقي مهمة واحدة|باقي مهمتين|باقي مهمة واحدة|باقي مهمة واحدة';
رسالة الفراغ بتظهر لما مفيش مهام وتختفي لما فيه :: ev('tasks = []; render()'); const empty = $('#empty').hidden === false; ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); return empty && $('#empty').hidden === true;
شكل الشريط: صف بين العدّاد وطرف الشريط وخط فاصل :: css('.todo__footer', 'display') === 'flex' && css('.todo__footer', 'justify-content') === 'space-between' && css('.todo__footer', 'border-top-width') === '1px' && colorIs('.todo__count', 'color', '#475569')
:::
:::hint
`countText(n)` بترجّع النص حسب `n` (`0` و`1` و`2` و`<= 10` والباقي). و`remaining = tasks.filter((t) => !t.done).length` ثم `counterEl.textContent = countText(remaining)` و`emptyEl.hidden = tasks.length > 0`.
:::

## step: أزرار التصفية (HTML وCSS)

قبل المنطق نجهّز الشكل. صف أزرار «الكل / المتبقية / المنجزة». ضيفه في HTML بين الفورم والقايمة:

```html
    <div class="filters" role="group" aria-label="تصفية المهام">
      <button class="filter is-active" data-filter="all"
              aria-pressed="true">الكل</button>
      <button class="filter" data-filter="active"
              aria-pressed="false">المتبقية</button>
      <button class="filter" data-filter="done"
              aria-pressed="false">المنجزة</button>
    </div>
```

وفي CSS:

```css
.filters {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.filter {
  flex: 1;
  min-height: 44px;
  padding: 0 12px;
  border: 2px solid #e2e8f0;
  border-radius: 999px;
  background: #fff;
  color: #334155;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.filter:hover {
  background: #f1f5f9;
}

.filter:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}

.filter.is-active {
  border-color: #4f46e5;
  background: #4f46e5;
  color: #fff;
}
```

- **`data-filter`** بيحمل قيمة الفلتر (`all` و`active` و`done`)، وده اللي JavaScript هتقراه.
- **`aria-pressed`** بيقول لقارئ الشاشة مين المفعّل. و**`is-active`** بيحدد الشكل. الاتنين لازم يتغيّروا مع بعض.
- **`role="group"` و`aria-label`**: بيعرّفوا الأزرار كمجموعة واحدة ليها اسم.
- **`flex: 1`** على كل زرار: التلاتة بياخدوا نفس العرض ويملوا الصف. و`min-height: 44px` لسهولة اللمس.

:::tests
صف الفلاتر فوق القايمة وله role وaria-label :: !!$('div.filters[role="group"][aria-label]') && !!($('.filters').compareDocumentPosition($('#task-list')) & 4)
٣ أزرار بالترتيب الكل والمتبقية والمنجزة :: $$('.filters > button.filter').map(b => b.dataset.filter).join() === 'all,active,done' && $$('.filter').map(b => b.textContent.trim()).join() === 'الكل,المتبقية,المنجزة'
الأول مفعّل والباقي لأ :: $$('.filter').map(b => b.classList.contains('is-active') + ':' + b.getAttribute('aria-pressed')).join() === 'true:true,false:false,false:false'
الأزرار بتتقسّم العرض بالتساوي في صف :: css('.filters', 'display') === 'flex' && Math.abs(rect('.filter:nth-child(1)').width - rect('.filter:nth-child(3)').width) < 2 && Math.abs(rect('.filter:nth-child(1)').top - rect('.filter:nth-child(3)').top) < 1
أزرار كبسولة والمفعّل بنفسجي ونصه أبيض :: parseFloat(css('.filter', 'border-radius')) >= 20 && colorIs('.filter.is-active', 'background-color', '#4f46e5') && colorIs('.filter.is-active', 'color', '#ffffff') && colorIs('.filter:not(.is-active)', 'background-color', '#ffffff')
أزرار مريحة للمس (٤٤px) ومفيش تمرير أفقي @320 :: $$('.filter').every(b => b.getBoundingClientRect().height >= 44) && doc.documentElement.scrollWidth <= 320
:::
:::hint
`div.filters[role="group"][aria-label="تصفية المهام"]` وجواه ٣ أزرار `button.filter` بـ `data-filter` و`aria-pressed`، والأول عليه `is-active`.
:::

## step: تفعيل التصفية

دلوقتي نخلّي الفلاتر تشتغل. فكرة مهمة: **الفلتر حالة جديدة** (`currentFilter`)، و**`tasks` بتفضل كاملة**. الفلتر بيأثر على اللي بنرسمه بس، مش على البيانات.

أولاً العناصر والحالة:

```js
const filtersEl = document.querySelector(".filters");
let currentFilter = "all";
```

ودالة بتقرر هل المهمة تظهر:

```js
function matchesFilter(task) {
  if (currentFilter === "active") return !task.done;
  if (currentFilter === "done") return task.done;
  return true;
}
```

في `render`، بدل ما نلف على `tasks` كلها نلف على **`visible`** بس (النسخة اللي بتعدّي الفلتر):

```js
  const visible = tasks.filter(matchesFilter);
  visible.forEach((task) => {
```

(الباقي جوه الـ `forEach` زي ما هو.) والرسالة الفاضية بقت بتفرّق بين «مفيش مهام أصلاً» و«مفيش مهام في القسم ده»:

```js
  emptyEl.hidden = visible.length > 0;
  emptyEl.textContent =
    tasks.length === 0
      ? "مفيش مهام لسه. ضيف أول مهمة! ✨"
      : "مفيش مهام في القسم ده.";
```

وأخيراً الـ handler على الأزرار:

```js
filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;

  currentFilter = btn.dataset.filter;

  filtersEl.querySelectorAll(".filter").forEach((b) => {
    const isActive = b === btn;
    b.classList.toggle("is-active", isActive);
    b.setAttribute("aria-pressed", isActive);
  });

  render();
});
```

- **`tasks.filter(matchesFilter)`**: بنمرّر الدالة نفسها كـ callback. `visible` مصفوفة جديدة، و`tasks` ما اتغيّرتش.
- **العدّاد لسه بيحسب من `tasks`** (مش `visible`): «باقي ٣ مهام» حقيقة عن كل المهام حتى لو إنت بتتفرج على المنجزة بس.
- **مفيش `?.focus()` هتفشل**: لو فعّلت مهمة وإنت على فلتر «المتبقية» هتختفي من القايمة، فالـ checkbox ده مبقاش موجود وعلامة `?.` بتحمينا من الخطأ (ده السبب إننا استخدمناها).
- نفس نمط **chips** اللي استخدمناه في كروت النكت: delegation، و`dataset`، وتحديث `is-active` و`aria-pressed` على **كل** الأزرار.

:::tests
فلتر «المتبقية» بيعرض غير المنجز بس :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: true }, { id: 3, text: "ج", done: false }]; render()'); click('.filter[data-filter="active"]'); return $$('#task-list > li').map(li => li.dataset.id).join() === '1,3';
فلتر «المنجزة» بيعرض المنجز بس :: click('.filter[data-filter="done"]'); return $$('#task-list > li').map(li => li.dataset.id).join() === '2';
«الكل» بيرجّع كل المهام بترتيبها :: click('.filter[data-filter="all"]'); return $$('#task-list > li').map(li => li.dataset.id).join() === '1,2,3';
الفلتر مبيمسحش البيانات :: click('.filter[data-filter="done"]'); const n = ev('tasks.length'); click('.filter[data-filter="all"]'); return n === 3;
العدّاد بيحسب كل المهام مش اللي ظاهر :: click('.filter[data-filter="done"]'); const t = txt('#counter'); click('.filter[data-filter="all"]'); return t === 'باقي مهمتين';
الزرار المختار هو بس المفعّل (is-active وaria-pressed) :: click('.filter[data-filter="active"]'); const s = $$('.filter').map(b => b.classList.contains('is-active') + ':' + b.getAttribute('aria-pressed')).join(); click('.filter[data-filter="all"]'); return s === 'false:false,true:true,false:false';
إنجاز مهمة وإنت على «المتبقية» بيخفيها من غير أخطاء :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: false }]; render()'); click('.filter[data-filter="active"]'); click('#task-list > li:nth-child(1) .task__check'); const left = $$('#task-list > li').length; click('.filter[data-filter="all"]'); return left === 1 && errors.length === 0;
الرسالة الفاضية بتفرّق بين الحالتين :: ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); click('.filter[data-filter="done"]'); const a = $('#empty').hidden === false && txt('#empty') === 'مفيش مهام في القسم ده.'; click('.filter[data-filter="all"]'); ev('tasks = []; render()'); const b = $('#empty').hidden === false && txt('#empty') === 'مفيش مهام لسه. ضيف أول مهمة! ✨'; ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); return a && b && $('#empty').hidden === true;
مهمة جديدة بتتضاف للبيانات حتى لو مش ظاهرة في الفلتر :: ev('tasks = []; render()'); click('.filter[data-filter="done"]'); type('#task-input', 'جديدة'); submit('#task-form'); const n = ev('tasks.length'); const shown = $$('#task-list > li').length; click('.filter[data-filter="all"]'); return n === 1 && shown === 0 && $$('#task-list > li').length === 1;
:::
:::hint
`currentFilter` بتبدأ بـ `"all"`. `matchesFilter(task)` بترجّع `!task.done` لـ `"active"` و`task.done` لـ `"done"` و`true` غير كده. في `render`: `const visible = tasks.filter(matchesFilter);` ولف على `visible`.
:::

## step: مسح المنجز

زرار بيمسح **كل المهام المنجزة مرة واحدة**، ويتعطّل لو مفيش منجز. في HTML جوه الـ `footer` (بعد العدّاد):

```html
      <button class="btn btn--ghost" id="clear-done">مسح المنجزة</button>
```

وفي CSS:

```css
.btn--ghost {
  height: 44px;
  background: #eef2ff;
  color: #3730a3;
}

.btn--ghost:hover {
  background: #e0e7ff;
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
```

وفي JavaScript:

```js
const clearBtn = document.querySelector("#clear-done");
```

```js
  clearBtn.disabled = !tasks.some((t) => t.done);
```

```js
clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  render();
});
```

(الأول مع العناصر، والتاني في آخر `render`، والتالت في الأحداث.)

- **`tasks.some((t) => t.done)`** بترجّع `true` لو **على الأقل** مهمة منجزة. والزرار `disabled` لو لأ.
- **`disabled`** بيمنع الضغط والـ Tab، وقارئ الشاشة بيقول «معطّل»، فمفيش غموض. وبنظهره بصرياً بـ `.btn:disabled` (شفافية أقل ومؤشر «ممنوع»).
- **الحذف الجماعي**: نفس فكرة الحذف الفردي، لكن بنحتفظ بغير المنجز: `tasks.filter((t) => !t.done)`.
- التحديث بيتم داخل **`render`** علشان الزرار يتفعّل ويتعطّل لوحده عند الإنجاز والإلغاء والحذف والإضافة، من غير ما نفتكر نحدّثه في كل handler. **`render` هي المكان الوحيد اللي بيعرض الحالة.**

:::tests
الزرار في الفوتر بعد العدّاد :: !!$('.todo__footer > p#counter + button.btn.btn--ghost#clear-done') && txt('#clear-done') === 'مسح المنجزة'
مسح المنجز بيحتفظ بغير المنجز بترتيبه :: ev('tasks = [{ id: 1, text: "أ", done: true }, { id: 2, text: "ب", done: false }, { id: 3, text: "ج", done: true }, { id: 4, text: "د", done: false }]; render()'); click('#clear-done'); return ev('tasks.map(t => t.id).join()') === '2,4' && $$('#task-list > li').map(li => li.dataset.id).join() === '2,4';
الزرار معطّل لو مفيش مهام منجزة :: ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); return $('#clear-done').disabled === true;
الزرار بيتفعّل لما مهمة تتنجز ويتعطّل لما تتلغي :: ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); click('#task-list .task__check'); const on = $('#clear-done').disabled === false; click('#task-list .task__check'); return on && $('#clear-done').disabled === true;
بعد المسح الزرار بيتعطّل :: ev('tasks = [{ id: 1, text: "أ", done: true }, { id: 2, text: "ب", done: false }]; render()'); click('#clear-done'); return $('#clear-done').disabled === true && ev('tasks.length') === 1;
المسح بيشتغل وإنت على فلتر :: ev('tasks = [{ id: 1, text: "أ", done: true }, { id: 2, text: "ب", done: false }]; render()'); click('.filter[data-filter="active"]'); click('#clear-done'); const n = ev('tasks.length'); click('.filter[data-filter="all"]'); return n === 1 && $$('#task-list > li').length === 1;
العدّاد لسه بيشتغل بعد المسح :: ev('tasks = [{ id: 1, text: "أ", done: true }, { id: 2, text: "ب", done: false }, { id: 3, text: "ج", done: false }]; render()'); click('#clear-done'); return txt('#counter') === 'باقي مهمتين';
شكل الزرار: خلفية فاتحة وحالة disabled واضحة :: ev('tasks = [{ id: 1, text: "أ", done: false }]; render()'); return colorIs('#clear-done', 'background-color', '#eef2ff') && parseFloat(css('#clear-done', 'opacity')) < 0.6 && css('#clear-done', 'cursor') === 'not-allowed' && rect('#clear-done').height >= 44;
:::
:::hint
في `render`: `clearBtn.disabled = !tasks.some((t) => t.done);`. وفي الـ handler: `tasks = tasks.filter((t) => !t.done); render();`.
:::

## step: الحفظ في المتصفح

مشكلة: لو قفلت الصفحة، كل مهامك بتضيع! المتصفح بيوفّر **`localStorage`**: مخزن بسيط بيحتفظ بنصوص (مفتاح ← قيمة) حتى بعد إغلاق الصفحة. ومعاك `JSON` اللي اتعلمتها: بنحوّل المصفوفة لنص عند الحفظ، ونرجّعها لمصفوفة عند القراءة.

أولاً مفتاح التخزين (فوق، قبل الحالة):

```js
// ===== التخزين =====
const STORAGE_KEY = "xcode-todo-v1";
```

ودلوقتي `tasks` بتبدأ من **المخزّن** لو فيه، وإلا من المهام التجريبية (بدّل تعريفها القديم):

```js
let tasks = loadTasks() ?? [
  { id: 1, text: "أذاكر JavaScript", done: true },
  { id: 2, text: "أراجع الـ DOM", done: false },
  { id: 3, text: "أبني تطبيق المهام", done: false },
];
```

ودالتين: قراءة وحفظ (في قسم الدوال):

```js
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : null;
  } catch (error) {
    return null;
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn("مقدرتش أحفظ المهام", error);
  }
}
```

وفي **آخر `render`** (علشان كل تغيير في المهام يتحفظ):

```js
  saveTasks();
```

- **`localStorage.setItem(مفتاح, نص)`** و**`getItem(مفتاح)`**: النصوص بس، فبنستخدم `JSON.stringify` و`JSON.parse`.
- **حماية من البيانات التالفة**: `JSON.parse` بترمي خطأ لو النص مش JSON صالح (حد عدّل التخزين، أو إصدار قديم). `try/catch` بيمسك الخطأ، وبنرجّع `null` فالتطبيق يبدأ بالمهام التجريبية بدل ما ينهار. و`Array.isArray` بتتأكد إن اللي اتخزّن مصفوفة فعلاً.
- **`??`**: لو `loadTasks()` رجّعت `null` ناخد المهام التجريبية. (مصفوفة فاضية `[]` مش `null`، فلو حذفت كل مهامك هتفضل فاضية.)
- **`saveTasks` برضو جواها `try/catch`**: التخزين ممكن يفشل (وضع التصفح الخاص، أو المساحة امتلت)، والتطبيق لازم يكمّل شغل.
- المفتاح فيه **رقم إصدار** (`v1`): لو غيّرنا شكل البيانات بعدين نغيّره لـ `v2` ومنقراش بيانات قديمة بشكل غلط.
- **تنبيه**: `localStorage` مش مكان للبيانات الحساسة (أي سكريبت في نفس الموقع يقراها)، وبتتخزّن في **المتصفح ده بس** على الجهاز ده. هنتعمّق فيه في وحدة المتصفح.

:::tests
مفتاح التخزين اسمه xcode-todo-v1 :: ev('STORAGE_KEY') === 'xcode-todo-v1'
إضافة مهمة بتتحفظ :: win.localStorage.removeItem('xcode-todo-v1'); ev('tasks = []; render()'); type('#task-input', 'محفوظة'); submit('#task-form'); const s = JSON.parse(win.localStorage.getItem('xcode-todo-v1')); return Array.isArray(s) && s.length === 1 && s[0].text === 'محفوظة' && s[0].done === false;
الإنجاز والحذف بيتحفظوا :: ev('tasks = [{ id: 1, text: "أ", done: false }, { id: 2, text: "ب", done: false }]; render()'); click('#task-list > li:nth-child(1) .task__check'); const a = JSON.parse(win.localStorage.getItem('xcode-todo-v1')); click('#task-list > li:nth-child(2) .task__delete'); const b = JSON.parse(win.localStorage.getItem('xcode-todo-v1')); return a[0].done === true && a.length === 2 && b.length === 1 && b[0].id === 1;
loadTasks بترجّع المهام المحفوظة :: win.localStorage.setItem('xcode-todo-v1', JSON.stringify([{ id: 7, text: 'مخزّنة', done: true }])); const t = ev('loadTasks()'); return Array.isArray(t) && t.length === 1 && t[0].id === 7 && t[0].text === 'مخزّنة';
مفيش تخزين بترجّع null :: win.localStorage.removeItem('xcode-todo-v1'); return ev('loadTasks()') === null;
JSON تالف بيرجّع null من غير ما التطبيق ينهار :: win.localStorage.setItem('xcode-todo-v1', '{مش json'); const a = ev('loadTasks()') === null; win.localStorage.setItem('xcode-todo-v1', '{"a":1}'); return a && ev('loadTasks()') === null;
بعد استرجاع المحفوظ بتتعرض المهام :: win.localStorage.setItem('xcode-todo-v1', JSON.stringify([{ id: 4, text: 'أولى', done: false }, { id: 8, text: 'تانية', done: true }])); ev('tasks = loadTasks() ?? []; render()'); return $$('#task-list .task__text').map(e => e.textContent).join() === 'أولى,تانية' && $$('#task-list > li.is-done').length === 1 && txt('#counter') === 'باقي مهمة واحدة';
فشل التخزين مبيكسرش التطبيق :: const proto = win.Storage.prototype; const orig = proto.setItem; proto.setItem = () => { throw new Error('quota'); }; try { ev('tasks = []; render()'); type('#task-input', 'رغم الفشل'); submit('#task-form'); return $$('#task-list > li').length === 1 && errors.length === 0; } finally { proto.setItem = orig; }
استخدمت JSON وlocalStorage وtry :: /JSON\.stringify/.test(src.js) && /JSON\.parse/.test(src.js) && /localStorage/.test(src.js) && /try\s*\{/.test(src.js) && /catch/.test(src.js)
:::
:::hint
`let tasks = loadTasks() ?? [...المهام التجريبية]`. `loadTasks` تعمل `JSON.parse(localStorage.getItem(STORAGE_KEY))` جوا `try` وترجّع المصفوفة لو `Array.isArray`، وإلا `null`. و`saveTasks` تعمل `localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))` جوا `try`، وتنادي عليها في آخر `render`.
:::
