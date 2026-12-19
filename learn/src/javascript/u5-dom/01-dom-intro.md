---
id: dom-intro
type: lesson
title: الـ DOM واختيار العناصر
summary: بتفهم إن المتصفح بيحوّل HTML لشجرة كائنات اسمها DOM، وتختار عناصر بـ getElementById وquerySelector وquerySelectorAll، وتقرا وتغيّر النص بـ textContent وinnerHTML وتفرّق بينهم، وتقرا الخصائص.
time: 30
level: متوسط
tags: dom, querySelector, textContent, innerHTML, document
---

## 🧭 فكرة الدرس

لحد دلوقتي JavaScript اللي كتبناها بتطبع في الـ console وبتحسب. دلوقتي نوصل للجزء اللي بيخلّي الويب ويب: **تغيير الصفحة نفسها**: تغيّر نص، تخفي عنصر، تضيف كارت، وتستجيب لضغطة زرار. اللي بيخلّيك تعمل ده كله هو الـ **DOM**.

الـ **DOM** (Document Object Model) هو **تمثيل الصفحة كشجرة من الكائنات**. لما المتصفح يقرا الـ HTML بيبني الشجرة دي في الذاكرة، وبعدين JavaScript بتكلّمها: تقرا منها وتعدّل فيها، والمتصفح **يرسم الصفحة من جديد** بالتغيير.

> [!analogy] التشبيه
> الـ HTML زي **الرسمة الهندسية** لبيت (ملف ثابت). الـ DOM زي **البيت المبني فعلاً**: تقدر تدخله وتغيّر لون حيطة أو تفتح شباك. وJavaScript هي **التحكّم عن بُعد** اللي بتعدّل بيه في البيت الفعلي، مش في الرسمة.

## 🌳 ١) شجرة الـ DOM

الصفحة دي:

```html
<body>
  <h1 id="title">أهلاً</h1>
  <ul class="list">
    <li>واحد</li>
    <li>اتنين</li>
  </ul>
</body>
```

بتتحوّل لشجرة:

```text
document
└── html
    └── body
        ├── h1#title  → "أهلاً"
        └── ul.list
            ├── li → "واحد"
            └── li → "اتنين"
```

- كل وسم بيبقى **عقدة عنصر (element node)**.
- النصوص جواهم بتبقى **عقد نصية**.
- العلاقات زي الأسرة: `ul` هو **أب (parent)** للـ `li`، والـ `li`ين **إخوة (siblings)**.
- الكائن **`document`** هو **بوابة الدخول** للشجرة كلها.

## 🎯 ٢) اختيار العنصر

قبل ما تغيّر أي حاجة لازم **تمسك العنصر**. دي أدوات الاختيار:

```js
// بالـ id (واحد)
const title = document.getElementById("title");

// أي selector CSS: أول عنصر مطابق
const first = document.querySelector(".list li");
const box = document.querySelector("#title");

// كل العناصر المطابقة
const items = document.querySelectorAll(".list li");
```

:::terms
getElementById :: بيجيب عنصر بالـ `id` (من غير `#`). سريع وبسيط.
querySelector :: بياخد **أي CSS selector** (`.class`, `#id`, `div > p`) وبيرجّع **أول** مطابق، أو `null` لو مفيش.
querySelectorAll :: بيرجّع **كل** المطابقين في **NodeList** (قايمة تشبه المصفوفة).
:::

> [!key] القاعدة
> استخدم **`querySelector`** و**`querySelectorAll`** في الغالب: بتستخدم نفس selectors اللي إنت عارفها من CSS، فمش محتاج تتعلم حاجة جديدة.

### التعامل مع النتيجة

`querySelectorAll` بترجّع **NodeList**. فيها `length` و`forEach` و`for...of`، لكن **مش كل دوال المصفوفات** (مفيش `map` ولا `filter` عليها). لو احتجتهم حوّلها:

```js
const items = document.querySelectorAll(".list li");

console.log(items.length);
items.forEach(li => console.log(li.textContent));

const texts = Array.from(items).map(li => li.textContent);
const same = [...items].map(li => li.textContent);
```

```out
2
واحد
اتنين
```

### لو العنصر مش موجود؟

```js
const x = document.querySelector(".nothing");
console.log(x);
console.log(x.textContent);
```

```out
null
TypeError: Cannot read properties of null (reading 'textContent')
```

أكتر خطأ بيقابل المبتدئين: **`Cannot read properties of null`**. معناه إن الـ selector ما لقاش العنصر (غلط إملائي، أو الكود اتنفذ قبل ما العنصر يتحمّل). وفي الحالة الأخيرة الحل إنك تحط وسم `<script>` **في آخر الـ body** (أو تستخدم `defer`). وده اللي بنعمله في كل أمثلة الموقع.

> [!tip] الـ null
> لو مش متأكد إن العنصر موجود: `if (el) { ... }` أو `el?.textContent`.

## ✏️ ٣) تغيير النص: textContent

```html
<h1 id="title">أهلاً</h1>
<script>
  const title = document.getElementById("title");

  console.log(title.textContent);
  title.textContent = "أهلاً بيك في X Code";
</script>
```

- **قراءة**: `el.textContent` بيرجّع النص اللي جوه العنصر.
- **كتابة**: `el.textContent = "..."` بيستبدل المحتوى كله بنص.

جرّب بنفسك هنا:

```html live h=140
<h1 id="title">أهلاً</h1>
<button id="btn">غيّر العنوان</button>
<script>
  const title = document.getElementById("title");
  document.getElementById("btn").onclick = function () {
    title.textContent = "اتغيّر! 🎉";
  };
</script>
```

## 🧱 ٤) innerHTML: تغيير المحتوى كـ HTML

```js
const box = document.querySelector("#box");

box.innerHTML = "<strong>مهم</strong> و<em>مائل</em>";
box.textContent = "<strong>مهم</strong>";
```

- **`innerHTML`** بيعتبر النص **HTML** ويبني منه عناصر (الوسوم بتشتغل).
- **`textContent`** بيعتبره **نص خام** (الوسوم بتتعرض كحروف زي ما هي).

```html live h=130
<div id="a"></div>
<div id="b"></div>
<script>
  const s = "<strong>مهم</strong>";
  document.getElementById("a").innerHTML = s;
  document.getElementById("b").textContent = s;
</script>
```

> [!warn] خطر innerHTML (XSS)
> **متحطش نص جاي من مستخدم في `innerHTML`**. لو المستخدم كتب `<img src=x onerror="...">` الكود بتاعه هيتنفّذ في صفحتك (هجوم **XSS**). القاعدة: **`textContent` لأي نص جاي من برّا، و`innerHTML` للـ HTML اللي إنت كتبته إنت.**

## 🔎 ٥) الخصائص والقيم

العناصر بتحمل خصائصها كـ properties:

```js
const link = document.querySelector("a");
const input = document.querySelector("input");

console.log(link.href);
console.log(link.getAttribute("href"));
console.log(input.value);
console.log(input.placeholder);
console.log(link.id, link.className);
```

- **`el.id`** و**`el.className`** و**`el.href`** و**`el.src`** و**`el.value`**: خصائص مباشرة.
- **`el.getAttribute("name")`** بيقرا قيمة الـ attribute **زي ما هي مكتوبة في الـ HTML** (مثلاً `href` بيرجّع `"page.html"`، بينما `el.href` بيرجّع الرابط الكامل).
- **`el.setAttribute("name", "value")`** بيكتب.

## 🧭 ٦) التنقل بين العناصر

لو مسكت عنصر، تقدر توصل لأقاربه:

```js
const list = document.querySelector(".list");

console.log(list.children.length);
console.log(list.firstElementChild.textContent);
console.log(list.lastElementChild.textContent);
console.log(list.parentElement.tagName);

const li = list.querySelector("li");
console.log(li.nextElementSibling.textContent);
console.log(li.closest("ul").className);
```

- **`children`** الأبناء (عناصر بس). **`parentElement`** الأب.
- **`firstElementChild`** و**`lastElementChild`** و**`nextElementSibling`** و**`previousElementSibling`**.
- **`closest("selector")`** بتصعد لفوق لحد أقرب أب (أو العنصر نفسه) مطابق للـ selector، ومهمة جداً مع الأحداث.
- ممكن تدوّر **جوه عنصر** بـ `list.querySelector(...)` مش `document` بس.

## 🛠️ جرّب بنفسك

:::try js title="غيّر العنوان" h=260
في الصفحة عنصر `h1` له `id="title"`. اختاره (باستخدام `getElementById` أو `querySelector`) وغيّر نصه لـ `X Code`.
---html
<h1 id="title">عنوان قديم</h1>
<p id="info">فقرة</p>
---starter
// اختار العنصر وغيّر نصه
---tests
العنوان بقى X Code :: txt('#title') === 'X Code'
الفقرة ما اتغيّرتش :: txt('#info') === 'فقرة'
مفيش أخطاء :: errors.length === 0
استخدمت textContent :: /textContent|innerText|innerHTML/.test(src.js)
---solution
const title = document.getElementById("title");
title.textContent = "X Code";
---hint
`document.getElementById("title").textContent = "X Code";`
:::

:::try js title="كل عناصر القايمة" h=300
في الصفحة قايمة `ul` فيها `li` بالكلاس `item`. باستخدام `querySelectorAll`:

1. غيّر نص **كل** عنصر `.item` بحيث يبقى بعد النص رقمه: `1`، `2`، `3`... بالترتيب (يعني النص بقى الرقم).
2. اطبع عدد العناصر بـ `console.log`.
---html
<ul>
  <li class="item">أ</li>
  <li class="item">ب</li>
  <li class="item">ج</li>
</ul>
---starter
// اختار كل .item
---tests
النصوص بقت 1 و2 و3 :: $$('.item').map(e => e.textContent.trim()).join() === '1,2,3'
اتطبع العدد 3 :: logs.length >= 1 && logs[logs.length - 1].trim() === '3'
استخدمت querySelectorAll :: /querySelectorAll/.test(src.js)
---solution
const items = document.querySelectorAll(".item");

items.forEach((item, i) => {
  item.textContent = i + 1;
});

console.log(items.length);
---hint
`items.forEach((item, i) => { item.textContent = i + 1; });` (الـ `i` بيبدأ من صفر).
:::

:::try js title="textContent و innerHTML" h=320
عندك `div` اسمه `#safe` و`div` اسمه `#rich`، والنص `const s = "<b>مهم</b>"`. اعرض `s`:

1. في `#safe` **كنص خام** (يظهر الوسم نفسه حروف).
2. في `#rich` **كـ HTML** (الكلمة تبقى بولد، يعني فيه عنصر `b`).
---html
<div id="safe"></div>
<div id="rich"></div>
---starter
const s = "<b>مهم</b>";

// اعرضه في #safe كنص وفي #rich كـ HTML
---tests
#safe فيه النص الخام :: txt('#safe') === '<b>مهم</b>'
#safe من غير عناصر :: $('#safe').children.length === 0
#rich فيه عنصر b :: !!$('#rich b') && txt('#rich b') === 'مهم'
---solution
const s = "<b>مهم</b>";

document.querySelector("#safe").textContent = s;
document.querySelector("#rich").innerHTML = s;
---hint
`#safe` بـ `textContent = s` و`#rich` بـ `innerHTML = s`.
:::

## 🔍 أخطاء شائعة

### ١) نسيان # أو . في querySelector

```js bad
document.querySelector("title");
document.querySelector("item");
```

```js good
document.querySelector("#title");
document.querySelector(".item");
```

الأولى بتدوّر على وسم اسمه `title`، مش العنصر اللي له `id`.

### ٢) # مع getElementById

```js bad
document.getElementById("#title");
```

```js good
document.getElementById("title");
```

### ٣) استخدام map على NodeList

```js bad
document.querySelectorAll("li").map(li => li.textContent);
```

```js good
[...document.querySelectorAll("li")].map(li => li.textContent);
```

### ٤) تشغيل الكود قبل تحميل العنصر

```html bad
<script src="app.js"></script>
<h1 id="title">أهلاً</h1>
```

```html good
<h1 id="title">أهلاً</h1>
<script src="app.js"></script>
```

### ٥) innerHTML مع نص المستخدم

```js bad
box.innerHTML = userInput;
```

```js good
box.textContent = userInput;
```

## ✅ ملخص

+ **DOM** تمثيل الصفحة كشجرة كائنات، و**`document`** هو المدخل. التعديل في الـ DOM بيظهر فوراً في الصفحة.
+ **`getElementById("id")`** و**`querySelector("css")`** (أول مطابق أو `null`) و**`querySelectorAll("css")`** (NodeList).
+ NodeList فيها `forEach` و`for...of`. لـ `map`/`filter` حوّلها بـ `[...list]` أو `Array.from`.
+ **`textContent`** للنص الخام (آمن)، و**`innerHTML`** لـ HTML (خطر مع بيانات المستخدم).
+ الخصائص: `id` و`className` و`href` و`src` و`value`، و`getAttribute`/`setAttribute`.
+ التنقل: `children` و`parentElement` و`nextElementSibling` و`closest("selector")`.
+ خطأ **`Cannot read properties of null`** = الـ selector ما لقاش العنصر، فراجع الاسم وحط الـ script في آخر الـ body.

## quiz

### إيه الـ DOM؟
- [ ] لغة برمجة جديدة
- [x] تمثيل الصفحة كشجرة كائنات بيبنيها المتصفح وتقدر JavaScript تعدّل فيها
- [ ] ملف CSS خاص بالمتصفح
- [ ] مكتبة لازم تنزّلها

المتصفح بيحوّل HTML لشجرة كائنات في الذاكرة، وJavaScript بتتحكم فيها عن طريق `document`.

### أنهي سطر بيختار العنصر اللي `id` بتاعه `main`؟
- [ ] `document.querySelector("main")`
- [ ] `document.getElementById("#main")`
- [x] `document.querySelector("#main")`
- [ ] `document.querySelectorAll(".main")`

بنستخدم `#` مع `querySelector` للـ id. والأولى بتدوّر على وسم `main`، والتانية فيها `#` زيادة مع `getElementById`، والأخيرة بتدوّر على كلاس.

### إيه الفرق بين `textContent` و`innerHTML` لما نكتب فيهم `"<b>hi</b>"`؟
- [ ] مفيش فرق
- [x] `textContent` بيعرض الوسوم كنص، و`innerHTML` بيبني منها عناصر
- [ ] `innerHTML` بيعرضها كنص فقط
- [ ] `textContent` بيحذف الوسوم

`innerHTML` بيحلّل النص كـ HTML، وده السبب إنه خطر مع نص المستخدم.

### ليه ظهر الخطأ «Cannot read properties of null»؟
```js
const el = document.querySelector(".card");
el.textContent = "مرحبا";
```
- [ ] لأن `textContent` مش موجودة
- [x] لأن `querySelector` ما لقيتش عنصر بالكلاس `card` فرجّعت `null`
- [ ] لأن `.card` لازم تتكتب `card`
- [ ] لأن النص عربي

لما `querySelector` ما تلاقيش مطابق بترجّع `null`، وقراءة أي خاصية منه بتطلع الخطأ ده.

### إزاي تعمل `map` على نتيجة `querySelectorAll`؟
- [ ] مباشرة: `querySelectorAll("li").map(...)`
- [ ] مش ممكن
- [x] تحوّلها لمصفوفة الأول: `[...document.querySelectorAll("li")].map(...)`
- [ ] بـ `querySelector` بدلها

النتيجة NodeList مش مصفوفة، فبنفردها بالـ spread (أو `Array.from`) علشان نستخدم `map` و`filter`.
