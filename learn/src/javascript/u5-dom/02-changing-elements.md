---
id: changing-elements
type: lesson
title: تغيير العناصر وإنشاؤها
summary: بتتحكم في كلاسات العنصر بـ classList وتغيّر ستايله بـ style وتقرا وتكتب الـ attributes والـ data-، وتنشئ عناصر جديدة بـ createElement وتضيفها وتحذفها من الصفحة، وتبني قوايم من مصفوفات.
time: 32
level: متوسط
tags: dom, classList, style, dataset, createElement, append, remove
---

## 🧭 فكرة الدرس

في الدرس اللي فات مسكنا العناصر وغيّرنا نصها. دلوقتي هنتعلم **الأربع عمليات** اللي بتعمل بيها أي واجهة تفاعلية:

1. **تغيّر الشكل**: تضيف وتشيل **كلاسات** (والـ CSS بتعمل الباقي).
2. **تغيّر الخصائص**: `disabled` و`hidden` وأي `attribute`.
3. **تخزّن بيانات** على العنصر نفسه بـ `data-*`.
4. **تنشئ عناصر جديدة وتحذف** عناصر قديمة.

> [!analogy] التشبيه
> الصفحة زي **لوحة معلومات في مطعم**: تقدر تغيّر **لون** صنف لأحمر لما يخلص (كلاس)، وتحط **ملصق مخفي** على كل صنف فيه كوده (data)، وتضيف **صنف جديد** على القايمة، أو تمسح صنف انتهى.

## 🎨 ١) classList: الطريقة الصح لتغيير الشكل

بدل ما تغيّر ألوان بإيدك من JavaScript، **اكتب الشكل في CSS كـ كلاس**، وخلّي JS بس **تضيف وتشيل الكلاس**:

```css
.card { padding: 12px; border: 1px solid #888; }
.card.active { background: gold; }
.hidden { display: none; }
```

```js
const card = document.querySelector(".card");

card.classList.add("active");
card.classList.remove("active");
card.classList.toggle("active");
console.log(card.classList.contains("active"));
```

```out
true
```

:::terms
add(name) :: بيضيف الكلاس (لو موجود ما بيتكررش). ممكن تبعت أكتر من كلاس: `add("a", "b")`.
remove(name) :: بيشيل الكلاس.
toggle(name) :: لو موجود بيشيله، ولو مش موجود بيضيفه. بيرجّع `true` لو بقى موجود.
contains(name) :: هل الكلاس موجود؟ (`true`/`false`).
replace(old, new) :: بيبدّل كلاس بكلاس.
:::

وده مثال حي: زرار ببدّل الوضع بـ `toggle`:

```html live h=170
<style>
  .card { padding: 14px; border: 2px solid #888; border-radius: 10px;
          transition: background .2s; }
  .card.active { background: #ffd54a; border-color: #b8860b; color: #222; }
</style>
<div class="card" id="card">أنا كارت</div>
<button id="btn">بدّل</button>
<script>
  const card = document.getElementById("card");
  document.getElementById("btn").onclick = function () {
    card.classList.toggle("active");
  };
</script>
```

> [!tip] ليه مش className؟
> `el.className = "x"` **بيستبدل كل الكلاسات**. أما `classList` فبتتعامل مع كل كلاس لوحده من غير ما تمسح الباقي.

## 🖌️ ٢) style: تغيير CSS مباشرة

للقيم **الديناميكية** اللي بتتحسب (عرض شريط تقدّم، لون من اختيار المستخدم) استخدم `el.style`:

```js
const bar = document.querySelector("#bar");

bar.style.width = "60%";
bar.style.backgroundColor = "tomato";
bar.style.setProperty("--color", "teal");
console.log(bar.style.width);
```

```out
60%
```

- أسماء الخصائص بـ **camelCase**: `background-color` ← `backgroundColor`، و`font-size` ← `fontSize`.
- القيمة **نص ومعاها الوحدة**: `"60%"` و`"20px"` (مش `60`).
- **`setProperty`** للـ CSS variables.
- `el.style` بتقرا بس الـ **inline styles**. لو عايز القيمة الفعلية بعد الـ CSS استخدم `getComputedStyle(el).width`.

> [!key] القاعدة
> **كلاس** للحالات (active، hidden، error)، و**style** للقيم المحسوبة بس. كده الـ CSS يفضل في ملفه والـ JS في ملفه.

## 🔧 ٣) الـ Attributes والخصائص المنطقية

```js
const input = document.querySelector("#name");
const btn = document.querySelector("#send");
const img = document.querySelector("img");

btn.disabled = true;
input.placeholder = "اكتب اسمك";
img.setAttribute("alt", "صورة المستخدم");
console.log(img.getAttribute("alt"));
img.removeAttribute("alt");
console.log(img.hasAttribute("alt"));
```

```out
صورة المستخدم
false
```

الـ attributes المنطقية (`disabled` و`hidden` و`checked` و`required`) بتتتحكم فيها كـ **properties** بقيمة `true`/`false`: `btn.disabled = true`. والمخفي: `el.hidden = true` (نفس `display: none`).

## 🏷️ ٤) data-*: بيانات مخزّنة على العنصر

محتاج تربط كل زرار أو كارت بـ **id** أو قيمة؟ استخدم attributes اللي بتبدأ بـ `data-`:

```html
<button data-id="42" data-action="delete">احذف</button>
```

```js
const btn = document.querySelector("button");

console.log(btn.dataset.id);
console.log(btn.dataset.action);
btn.dataset.count = 5;
console.log(btn.getAttribute("data-count"));
```

```out
42
delete
5
```

- **`el.dataset.name`** بتقرا `data-name`. والأسماء بالشرطة بتتحوّل camelCase: `data-user-id` ← `dataset.userId`.
- **القيمة دايماً نص**: `"42"` مش `42`. استخدم `Number(...)` لو محتاج رقم.
- هتستخدمها كتير في **تطبيق المهام**: كل زرار حذف يعرف هو لأنهي مهمة.

## 🧱 ٥) إنشاء عناصر جديدة

الخطوات التلاتة المعروفة: **أنشئ ← جهّز ← أضف**:

```js
const list = document.querySelector("#list");

const li = document.createElement("li");   // 1) أنشئ
li.textContent = "عنصر جديد";               // 2) جهّز
li.classList.add("item");
list.append(li);                            // 3) أضف
```

العنصر **ما بيظهرش** في الصفحة لحد ما تضيفه لعنصر موجود.

### أدوات الإضافة والحذف

```js
parent.append(a, b);        // في آخر الأبناء (ممكن أكتر من عنصر أو نص)
parent.prepend(a);          // في أولهم
ref.before(a);              // قبل عنصر معيّن
ref.after(a);               // بعده
el.remove();                // احذف العنصر نفسه
parent.replaceChildren();   // فضّي كل الأبناء
parent.replaceChildren(a, b); // استبدلهم بعناصر جديدة
```

وده مثال حي لإضافة وحذف:

```html live h=230
<style>
  li { margin: 4px 0; }
  li button { margin-inline-start: 8px; }
</style>
<button id="add">أضف عنصر</button>
<ul id="list"></ul>
<script>
  const list = document.getElementById("list");
  let n = 0;
  document.getElementById("add").onclick = function () {
    n++;
    const li = document.createElement("li");
    li.textContent = "عنصر " + n;

    const del = document.createElement("button");
    del.textContent = "✕";
    del.onclick = function () { li.remove(); };

    li.append(del);
    list.append(li);
  };
</script>
```

## 📋 ٦) بناء قايمة من مصفوفة

ده النمط اللي هتكرره في كل تطبيق: **بيانات في مصفوفة ← عناصر في الصفحة**:

```js
const fruits = ["تفاح", "موز", "برتقال"];
const list = document.querySelector("#list");

list.replaceChildren();
fruits.forEach(name => {
  const li = document.createElement("li");
  li.textContent = name;
  list.append(li);
});
```

### الطريقة المختصرة: innerHTML بقالب نصي

```js
const products = [
  { name: "سماعة", price: 300 },
  { name: "ماوس", price: 120 }
];

list.innerHTML = products
  .map(p => `<li>${p.name} — ${p.price} ج</li>`)
  .join("");
```

أقصر، **لكن** فيها نفس خطر XSS لو الأسماء جاية من مستخدم. القاعدة: لو البيانات **بتاعتك** (ثابتة) مفيش مشكلة، ولو **من مستخدم** استخدم `createElement` + `textContent`.

> [!warn] متنساش تفضّي الأول
> لو بتعمل رسم من جديد كل مرة (بعد إضافة أو حذف)، **فضّي الحاوية الأول** بـ `replaceChildren()` أو `innerHTML = ""`، وإلا العناصر هتتكرر.

## 🛠️ جرّب بنفسك

:::try js title="بدّل الكلاس" h=300
في الصفحة `#box` وزرار `#btn`. اربط الزرار بحيث لما يتضغط **يبدّل** (`toggle`) الكلاس `on` على `#box`. الـ CSS جاهز.
---html
<style>
  #box { width: 80px; height: 80px; background: #cbd5e1; }
  #box.on { background: #22c55e; }
</style>
<div id="box"></div>
<button id="btn">بدّل</button>
---starter
// اربط الزرار بـ classList.toggle
---tests
الأول مش on :: !$('#box').classList.contains('on')
ضغطة واحدة بتقلب الحالة :: const b = $('#box'); const was = b.classList.contains('on'); click('#btn'); return b.classList.contains('on') !== was;
الضغطة التانية بترجّعها :: const b = $('#box'); const was = b.classList.contains('on'); click('#btn'); const mid = b.classList.contains('on'); click('#btn'); return mid !== was && b.classList.contains('on') === was;
استخدمت classList.toggle :: /classList\.toggle\s*\(/.test(src.js)
---solution
const box = document.querySelector("#box");
const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  box.classList.toggle("on");
});
---hint
`btn.addEventListener("click", () => { box.classList.toggle("on"); });` (هنشرح الأحداث بالتفصيل في الدرس الجاي).
:::

:::try js title="ابني قايمة" h=340
عندك المصفوفة `colors`. أنشئ لكل لون عنصر `li` بالكلاس `color` ونصه اسم اللون، وحطها في `#list`.
---html
<ul id="list"></ul>
---starter
const colors = ["أحمر", "أخضر", "أزرق"];

// ابني li لكل لون
---tests
٣ عناصر في القايمة :: $$('#list li').length === 3
النصوص بالترتيب :: $$('#list li').map(e => e.textContent).join() === 'أحمر,أخضر,أزرق'
كل li عليه الكلاس color :: $$('#list li').every(e => e.classList.contains('color'))
استخدمت createElement :: /createElement\s*\(/.test(src.js)
---solution
const colors = ["أحمر", "أخضر", "أزرق"];
const list = document.querySelector("#list");

colors.forEach(name => {
  const li = document.createElement("li");
  li.textContent = name;
  li.classList.add("color");
  list.append(li);
});
---hint
جوا `forEach`: `createElement("li")` ثم `textContent` ثم `classList.add("color")` ثم `list.append(li)`.
:::

:::try js title="data-id والحذف" h=360
في الصفحة ٣ كروت، لكل واحد زرار `data-id`. اكتب كود يخلّي **ضغطة** أي زرار «احذف» تحذف الكارت اللي هو جواه (استخدم `closest(".card")` و`remove()`)، واطبع `id` المحذوف بـ `console.log`.
---html
<div class="card">أ <button class="del" data-id="1">احذف</button></div>
<div class="card">ب <button class="del" data-id="2">احذف</button></div>
<div class="card">ج <button class="del" data-id="3">احذف</button></div>
---starter
// اربط كل زرار .del
---tests
الأول ٣ كروت :: $$('.card').length === 3
ضغطة على الزرار ٢ بتحذف الكارت التاني :: (click('.card:nth-child(2) .del'), $$('.card').length === 2 && !$$('.card').some(c => c.textContent.includes('ب')))
اتطبع id المحذوف :: logs.length >= 1 && logs[logs.length - 1].trim() === '2'
استخدمت dataset :: /dataset\.id|getAttribute\(\s*["']data-id["']\s*\)/.test(src.js)
---solution
document.querySelectorAll(".del").forEach(btn => {
  btn.addEventListener("click", () => {
    console.log(btn.dataset.id);
    btn.closest(".card").remove();
  });
});
---hint
`querySelectorAll(".del").forEach(btn => btn.addEventListener("click", ...))` وجواها `btn.dataset.id` و`btn.closest(".card").remove()`.
:::

## 🔍 أخطاء شائعة

### ١) نقطة قبل اسم الكلاس في classList

```js bad
card.classList.add(".active");
```

```js good
card.classList.add("active");
```

النقطة بتتكتب في الـ selector بس، مش في classList.

### ٢) كتابة الرقم من غير وحدة في style

```js bad
box.style.width = 200;
```

```js good
box.style.width = "200px";
```

### ٣) أسماء CSS بالشرطة في style

```js bad
box.style.background-color = "red";
```

```js good
box.style.backgroundColor = "red";
```

### ٤) نسيان إضافة العنصر للصفحة

```js bad
const li = document.createElement("li");
li.textContent = "جديد";
```

```js good
const li = document.createElement("li");
li.textContent = "جديد";
list.append(li);
```

### ٥) تكرار العناصر لما بنرسم من جديد

```js bad
function render() {
  items.forEach(i => list.append(makeLi(i)));
}
```

```js good
function render() {
  list.replaceChildren();
  items.forEach(i => list.append(makeLi(i)));
}
```

## ✅ ملخص

+ **`classList`**: `add` و`remove` و`toggle` و`contains` لتغيير الشكل. اكتب الستايل في CSS واعمل بالكلاس.
+ **`el.style.camelCase = "قيمة بوحدة"`** للقيم الديناميكية، و`setProperty` لمتغيّرات CSS.
+ **Attributes**: `getAttribute` و`setAttribute` و`removeAttribute`، والمنطقية (`disabled`, `hidden`) كخصائص `true`/`false`.
+ **`dataset`**: `data-user-id` ← `el.dataset.userId`، والقيمة دايماً **نص**.
+ **إنشاء عنصر**: `createElement` ← جهّزه (`textContent`, `classList`) ← `append`.
+ **`append`** و**`prepend`** و**`before`** و**`after`** و**`remove`** و**`replaceChildren`** للإضافة والحذف.
+ **نمط الرسم**: فضّي الحاوية ثم ابني عنصر لكل عنصر في المصفوفة. و`textContent` للنص الجاي من مستخدم.

## quiz

### إيه اللي بيعمله السطر ده؟
```js
el.classList.toggle("open");
```
- [ ] بيمسح كل كلاسات العنصر ويحط `open`
- [x] بيضيف `open` لو مش موجود، وبيشيله لو موجود
- [ ] بيرجّع نص الكلاس
- [ ] بيحذف العنصر

`toggle` بتقلب وجود الكلاس: لو موجود تشيله، ولو مش موجود تضيفه.

### إزاي تغيّر لون الخلفية لـ `teal` من JavaScript؟
- [ ] `el.style.background-color = "teal"`
- [x] `el.style.backgroundColor = "teal"`
- [ ] `el.style("background", "teal")`
- [ ] `el.css.background = teal`

أسماء خصائص CSS في `style` بتتكتب camelCase، والقيمة نص.

### إيه ناتج الكود ده؟
```js
// <button data-user-id="7"></button>
const btn = document.querySelector("button");
console.log(typeof btn.dataset.userId);
```
- [ ] `number`
- [x] `string`
- [ ] `undefined`
- [ ] `object`

قيمة `data-*` دايماً نص، فلو محتاج رقم استخدم `Number(...)`.

### إيه اللي ناقص علشان العنصر الجديد يظهر في الصفحة؟
```js
const li = document.createElement("li");
li.textContent = "جديد";
```
- [ ] `li.show()`
- [x] إضافته لعنصر موجود، مثلاً `list.append(li)`
- [ ] `document.render(li)`
- [ ] `li.style.display = "block"`

العنصر المُنشأ بيفضل في الذاكرة لحد ما تضيفه لشجرة الصفحة.

### ليه نفضّي الحاوية قبل ما نعيد رسم القايمة؟
- [ ] لأن المتصفح بيطلب كده
- [x] علشان العناصر القديمة ما تتكررش مع الجديدة
- [ ] لأن `append` بتحذف الأصل
- [ ] لتسريع الـ CSS

لو أضفنا عناصر جديدة من غير مسح القديمة، هتتعرض القايمة مرتين أو أكتر.
