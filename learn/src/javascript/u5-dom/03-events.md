---
id: events
type: lesson
title: الأحداث (Events)
summary: بتربط الكود بأفعال المستخدم بـ addEventListener وتتعامل مع أحداث click وinput وkeydown وsubmit، وتستخدم كائن الـ event وpreventDefault، وتفهم الـ bubbling وتبني event delegation لعناصر بتتضاف بعدين.
time: 34
level: متوسط
tags: events, addEventListener, click, input, keydown, preventDefault, delegation
---

## 🧭 فكرة الدرس

الصفحة اللي بتتغيّر لوحدها مش مفيدة. القوة الحقيقية إن الصفحة **تستجيب للمستخدم**: يضغط زرار، يكتب في خانة، يضغط Enter، يمرّر الماوس. كل ده بيتسمّى **أحداث (Events)**.

الفكرة: إنت بتقول للمتصفح **«لما يحصل ده على العنصر ده، نفّذ الدالة دي»**. الدالة دي اسمها **Event Handler** (أو Listener). ده نفس مفهوم الـ **callback** اللي اتعلمناه، لكن المتصفح هو اللي بينادي عليها وقت الحدث.

> [!analogy] التشبيه
> زي **جرس الباب**: إنت مش واقف جنب الباب طول اليوم. بتركّب جرس (listener) وتقول «لو حد ضغط عليه، افتح». المتصفح هو اللي «بيسمع» وينادي عليك.

## 🔔 ١) addEventListener

```js
const btn = document.querySelector("#btn");

btn.addEventListener("click", function () {
  console.log("اتضغطت!");
});
```

الصيغة: **`element.addEventListener(نوع_الحدث, الدالة)`**. وغالباً بنكتب الدالة arrow function:

```js
btn.addEventListener("click", () => {
  console.log("اتضغطت!");
});
```

```html live h=130
<button id="btn">اضغطني</button>
<p id="out">لسه ما اتضغطتش</p>
<script>
  let clicks = 0;
  document.getElementById("btn").addEventListener("click", () => {
    clicks++;
    document.getElementById("out").textContent =
      "اتضغطت " + clicks + " مرة";
  });
</script>
```

> [!tip] ليه addEventListener مش onclick؟
> `btn.onclick = fn` بتشتغل، لكن **بتقبل handler واحد بس** (التاني بيمسح الأول). أما `addEventListener` فتقدر تضيف **أكتر من واحد** على نفس الحدث، ولها خيارات زي `{ once: true }`. هي المعتمدة في الكود الحديث.

## 📚 ٢) أنواع الأحداث الأهم

:::terms
click :: ضغطة (ماوس أو لمس أو Enter/Space على زرار).
input :: بيحصل **مع كل حرف** يتكتب في خانة إدخال.
change :: لما القيمة تتغيّر و**المستخدم يخلّص** (يسيب الخانة، أو يختار من قايمة).
submit :: إرسال الفورم (على الـ `form` مش على الزرار).
keydown / keyup :: ضغط وترك زرار في الكيبورد.
mouseover / mouseout :: دخول الماوس العنصر وخروجه.
focus / blur :: العنصر أخد التركيز أو فقده.
DOMContentLoaded :: الصفحة اتحمّلت (على `document`).
:::

## 📦 ٣) كائن الحدث (event)

المتصفح بيبعت لدالتك **كائن** فيه تفاصيل الحدث:

```js
btn.addEventListener("click", (event) => {
  console.log(event.type);
  console.log(event.target);
  console.log(event.currentTarget === btn);
});
```

```out
click
<button id="btn">
true
```

- **`event.type`** نوع الحدث.
- **`event.target`**: **العنصر اللي حصل عليه الحدث فعلاً** (الأعمق).
- **`event.currentTarget`**: العنصر اللي **عليه الـ listener**.

### أحداث الكيبورد

```js
input.addEventListener("keydown", (e) => {
  console.log(e.key);
  if (e.key === "Enter") {
    console.log("اضغطت Enter");
  }
});
```

- **`e.key`**: اسم الزرار: `"Enter"`, `"Escape"`, `"a"`, `"ArrowUp"`.
- وخصائص زي `e.ctrlKey` و`e.shiftKey` للاختصارات.

### أحداث الإدخال: input

```js
const name = document.querySelector("#name");
const preview = document.querySelector("#preview");

name.addEventListener("input", (e) => {
  preview.textContent = e.target.value;
});
```

مع كل حرف بيتكتب، **`e.target.value`** بيرجّع النص الحالي. وده المثال الحي:

```html live h=130
<input id="name" placeholder="اكتب اسمك">
<p>أهلاً <strong id="preview">...</strong></p>
<script>
  const name = document.getElementById("name");
  const preview = document.getElementById("preview");
  name.addEventListener("input", (e) => {
    preview.textContent = e.target.value || "...";
  });
</script>
```

## 🛑 ٤) preventDefault: وقف السلوك الافتراضي

بعض العناصر ليها سلوك افتراضي: الرابط بيفتح صفحة، والفورم بيعمل **تحميل من جديد للصفحة** عند الإرسال. لو عايز تتحكم إنت:

```js
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("هنتعامل مع البيانات بنفسنا");
});

link.addEventListener("click", (e) => {
  e.preventDefault();
});
```

> [!warn] أهم سطر في الفورمز
> من غير `e.preventDefault()` في حدث `submit`، الصفحة هتتحمّل من جديد وكل حاجة هتضيع. هتكتبه في كل فورم بتتعامل معاه بـ JavaScript.

## 🫧 ٥) الـ Bubbling

الحدث **مبيقفش عند العنصر**، بيطلع لفوق: لو ضغطت على زرار جوه `div` جوه `body`، الحدث بيحصل على الزرار، وبعدين على الـ `div`، وبعدين `body`... زي **فقاعة بتطلع**.

```html
<ul id="list">
  <li>أ <button>x</button></li>
</ul>
```

```js
list.addEventListener("click", (e) => {
  console.log("الأب سمع:", e.target.tagName);
});
```

لو ضغطت على `button` هيطبع `BUTTON` (target هو الأعمق)، لأن الحدث طلع للـ `ul`. ولو عايز توقفه: `e.stopPropagation()` (نادراً).

## 🎯 ٦) Event Delegation: الحل لعناصر بتتضاف بعدين

عندك قايمة فيها ١٠٠ عنصر، وكل واحد له زرار. تحط listener على كل زرار؟ ولو ضفت عناصر جديدة بعدين مش هيبقى ليها listener!

الحل: **listener واحد على الأب**، وبنستفيد من الـ bubbling:

```js
const list = document.querySelector("#list");

list.addEventListener("click", (e) => {
  const btn = e.target.closest(".del");
  if (!btn) return;

  btn.closest("li").remove();
});
```

الخطوات:

:::steps
المستخدم يضغط على زرار :: الحدث بيحصل على الزرار وبيطلع (bubbles) للـ `ul`.
الأب يسمعه :: الـ listener الوحيد على `list` بيشتغل، و`e.target` هو الزرار (أو حاجة جواه).
نتأكد إنه الزرار المقصود :: `e.target.closest(".del")` بترجّع الزرار أو `null` لو الضغطة على حاجة تانية.
نتصرف :: نحذف الـ `li` اللي الزرار فيه.
:::

والنتيجة: **listener واحد** بيخدم كل العناصر، **حتى اللي اتضافت بعد كده**. وده الأسلوب اللي هنستخدمه في تطبيق المهام.

```html live h=210
<style> li { margin: 4px 0; } </style>
<button id="add">أضف</button>
<ul id="list">
  <li>مهمة 1 <button class="del">✕</button></li>
  <li>مهمة 2 <button class="del">✕</button></li>
</ul>
<script>
  const list = document.getElementById("list");
  let n = 2;
  document.getElementById("add").addEventListener("click", () => {
    n++;
    const li = document.createElement("li");
    li.innerHTML = "مهمة " + n + ' <button class="del">✕</button>';
    list.append(li);
  });
  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".del");
    if (btn) btn.closest("li").remove();
  });
</script>
```

## 🧹 ٧) إزالة الـ listener وخيارات تانية

```js
function onClick() { console.log("مرة"); }

btn.addEventListener("click", onClick);
btn.removeEventListener("click", onClick);

btn.addEventListener("click", () => console.log("مرة واحدة بس"), { once: true });
```

لازم تبعت **نفس الدالة** (مرجع مسمّى) علشان `removeEventListener` تشتغل، فمينفعش تمسح arrow function مكتوبة في السطر.

## 🛠️ جرّب بنفسك

:::try js title="عدّاد الضغطات" h=300
في الصفحة زرار `#btn` و`span` اسمه `#count` بيبدأ بـ `0`. كل ضغطة على الزرار تزوّد الرقم واحد.
---html
<button id="btn">زوّد</button>
<p>العدد: <span id="count">0</span></p>
---starter
let count = 0;

// اربط الزرار
---tests
الأول 0 :: txt('#count') === '0'
بعد ضغطتين = 2 :: (click('#btn'), click('#btn'), txt('#count') === '2')
بعد ضغطة تالتة = 3 :: (click('#btn'), txt('#count') === '3')
استخدمت addEventListener :: /addEventListener\s*\(\s*["']click["']/.test(src.js)
---solution
let count = 0;

const btn = document.querySelector("#btn");
const out = document.querySelector("#count");

btn.addEventListener("click", () => {
  count++;
  out.textContent = count;
});
---hint
جوا الـ listener: `count++;` ثم `out.textContent = count;`
:::

:::try js title="معاينة مباشرة" h=300
اكتب كود يعرض في `#preview` **أي نص بيتكتب** في `#name` لحظة بلحظة (حدث `input`). لو الخانة فاضية اعرض `...`.
---html
<input id="name" placeholder="اسمك">
<p>أهلاً <strong id="preview">...</strong></p>
---starter
// اسمع لحدث input
---tests
بعد كتابة نور :: (type('#name', 'نور'), txt('#preview') === 'نور')
بعد كتابة علي :: (type('#name', 'علي'), txt('#preview') === 'علي')
لما الخانة تفضى بيرجع ... :: (type('#name', ''), txt('#preview') === '...')
استخدمت حدث input :: /["']input["']/.test(src.js)
---solution
const name = document.querySelector("#name");
const preview = document.querySelector("#preview");

name.addEventListener("input", (e) => {
  preview.textContent = e.target.value || "...";
});
---hint
`e.target.value || "..."` بترجّع النص أو `...` لو فاضي.
:::

:::try js title="Enter بيضيف" h=340
اكتب كود: لما المستخدم يضغط **Enter** في `#task`، يضيف `li` فيه النص لـ `#list` ويفضّي الخانة. (لو الخانة فاضية متضيفش حاجة.)
---html
<input id="task" placeholder="مهمة جديدة">
<ul id="list"></ul>
---starter
// اسمع لـ keydown على #task
---tests
Enter بيضيف مهمة :: (type('#task', 'مذاكرة'), key('#task', 'Enter'), $$('#list li').length === 1 && $$('#list li')[0].textContent.trim() === 'مذاكرة')
الخانة اتفضّت :: $('#task').value === ''
Enter على خانة فاضية مبيضيفش :: (key('#task', 'Enter'), $$('#list li').length === 1)
مفاتيح تانية مبتضيفش :: (type('#task', 'رياضة'), key('#task', 'a'), $$('#list li').length === 1)
---solution
const task = document.querySelector("#task");
const list = document.querySelector("#list");

task.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;

  const text = task.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;
  list.append(li);
  task.value = "";
});
---hint
افحص `e.key === "Enter"`، وخد `task.value.trim()`، لو مش فاضي أنشئ `li` وأضفه وفضّي الخانة.
:::

:::try js title="Event delegation" h=360
القايمة فيها مهام، اضغط على أي `li` يبدّل الكلاس `done` عليه. استخدم **listener واحد على `#list`** (delegation)، وكمان لازم يشتغل مع `li` يتضاف بعدين.
---html
<ul id="list">
  <li>مهمة 1</li>
  <li>مهمة 2</li>
</ul>
---starter
// listener واحد على #list
---tests
ضغطة على li بتضيف done :: (click('#list li:nth-child(1)'), $('#list li:nth-child(1)').classList.contains('done'))
ضغطة تانية بتشيله :: (click('#list li:nth-child(1)'), !$('#list li:nth-child(1)').classList.contains('done'))
li جديد بيشتغل برضو :: const li = document.createElement('li'); li.textContent = 'جديد'; $('#list').append(li); click('#list li:nth-child(3)'); return li.classList.contains('done');
مفيش listener على كل li :: !/querySelectorAll\s*\(\s*["'](#list\s+)?li["']/.test(src.js)
---solution
const list = document.querySelector("#list");

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  li.classList.toggle("done");
});
---hint
`list.addEventListener("click", (e) => { const li = e.target.closest("li"); ... })`
:::

## 🔍 أخطاء شائعة

### ١) استدعاء الدالة بدل تمريرها

```js bad
btn.addEventListener("click", sayHi());
```

```js good
btn.addEventListener("click", sayHi);
```

الأولى بتنفّذ `sayHi` **فوراً** وبتمرّر ناتجها. التانية بتمرّر الدالة نفسها.

### ٢) نسيان preventDefault في الفورم

```js bad
form.addEventListener("submit", (e) => {
  console.log("إرسال");
});
```

```js good
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("إرسال");
});
```

### ٣) الـ submit على الزرار

```js bad
submitBtn.addEventListener("submit", handler);
```

```js good
form.addEventListener("submit", handler);
```

### ٤) استخدام click على الخانة لقراءة القيمة

```js bad
input.addEventListener("click", () => {
  preview.textContent = input.value;
});
```

```js good
input.addEventListener("input", () => {
  preview.textContent = input.value;
});
```

### ٥) listener على كل عنصر في قايمة ديناميكية

```js bad
document.querySelectorAll(".del").forEach(b =>
  b.addEventListener("click", remove));
```

```js good
list.addEventListener("click", (e) => {
  if (e.target.closest(".del")) remove(e);
});
```

الأولى مش هتشتغل مع العناصر اللي بتتضاف بعد كده.

## ✅ ملخص

+ **`el.addEventListener("نوع", دالة)`**: تمرّر **الدالة نفسها** (من غير أقواس). تقدر تضيف أكتر من واحد.
+ **الأهم**: `click` و`input` (كل حرف) و`change` و`submit` (على الفورم) و`keydown` و`mouseover`.
+ **`event.target`** العنصر الفعلي، **`currentTarget`** صاحب الـ listener، **`e.key`** للكيبورد، **`e.target.value`** لقيمة الخانة.
+ **`e.preventDefault()`** ضرورية في `submit` وفي الروابط لو عايز تمنع سلوكها.
+ **Bubbling**: الحدث بيطلع من العنصر لأبوه.
+ **Event Delegation**: listener واحد على الأب + `e.target.closest(".selector")` = شغّال مع عناصر ديناميكية.
+ **`removeEventListener`** محتاجة نفس مرجع الدالة، و`{ once: true }` لحدث مرة واحدة.

## quiz

### إيه الغلط في الكود ده؟
```js
btn.addEventListener("click", save());
```
- [ ] نوع الحدث غلط
- [x] `save()` بتتنفّذ فوراً، المفروض نمرّر `save` من غير أقواس
- [ ] لازم نستخدم `onclick`
- [ ] مفيش غلط

الأقواس بتستدعي الدالة في نفس اللحظة، والمفروض نسيب المتصفح هو اللي ينادي عليها وقت الحدث.

### أنهي حدث بيتنفّذ مع **كل حرف** بيتكتب في خانة؟
- [ ] `change`
- [ ] `click`
- [x] `input`
- [ ] `submit`

`input` بيحصل مع كل تغيير في القيمة، أما `change` فبيستنى لحد ما المستخدم يسيب الخانة.

### ليه بنكتب `e.preventDefault()` في listener حدث `submit`؟
- [ ] علشان نسرّع الفورم
- [x] علشان نمنع الصفحة من إنها تتحمّل من جديد وقت الإرسال
- [ ] علشان نمسح الخانات
- [ ] علشان الحدث يطلع للأب

السلوك الافتراضي للفورم إنه يبعت ويعيد تحميل الصفحة، وإحنا عايزين نتحكم في الإرسال بـ JavaScript.

### إيه فايدة Event Delegation؟
- [ ] بتخلّي الـ CSS أسرع
- [x] listener واحد على الأب بيخدم كل الأبناء حتى اللي بتتضاف بعد كده
- [ ] بتمنع الـ bubbling
- [ ] بتغيّر `this`

بالاستفادة من الـ bubbling والـ `closest` بنعرف أنهي ابن اتضغط من غير ما نربط listener لكل واحد.

### إيه ناتج `e.key` لما المستخدم يضغط زرار الإدخال؟
- [ ] `"enter"`
- [ ] `13`
- [x] `"Enter"`
- [ ] `"Return"`

`e.key` بيرجّع الاسم بالشكل ده (E كبيرة). وحالة الحروف بتفرق.
