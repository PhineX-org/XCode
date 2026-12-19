---
id: arrays
type: lesson
title: المصفوفات (Arrays)
summary: بتتعلّم تخزّن قايمة قيم في مصفوفة، وتوصل لعناصرها بالـ index، وتضيف وتشيل بـ push وpop وshift وunshift وsplice، وتنسخ بـ slice، وتبحث بـ includes وindexOf، وتلف عليها بـ for of.
time: 28
level: متوسط
tags: arrays, push, pop, splice, slice, includes, for-of
---

## 🧭 فكرة الدرس

لحد دلوقتي كل متغيّر كان بيشيل **قيمة واحدة**. طب لو عندك ١٠٠ طالب؟ هتعمل ١٠٠ متغيّر `student1` و`student2`...؟ مستحيل. الحل: **المصفوفة (Array)**: متغيّر واحد بيشيل **قايمة مرتّبة** من القيم. هتستخدمها في كل برنامج حقيقي: قايمة منتجات، رسايل، مهام، نتايج بحث.

> [!analogy] التشبيه
> المصفوفة زي **قطر (ترين)** فيه عربيات مرقّمة. كل عربية فيها حاجة (قيمة)، ورقمها هو مكانها في القطر. العربية الأولى رقمها **صفر** (مش واحد!). تقدر تضيف عربية في أول القطر أو آخره، أو تشيل واحدة، أو تسأل «العربية رقم ٣ فيها إيه؟».

## 📋 ١) إنشاء المصفوفة والوصول للعناصر

بنكتب العناصر بين `[ ]` مفصولة بفاصلة:

```js
const fruits = ["تفاح", "موز", "برتقال"];

console.log(fruits);
console.log(fruits.length);
console.log(fruits[0]);
console.log(fruits[2]);
console.log(fruits.at(-1));
```

```out
["تفاح","موز","برتقال"]
3
تفاح
برتقال
برتقال
```

- **`[رقم]`**: العنصر في المكان ده. **العدّ بيبدأ من صفر**: أول عنصر `[0]` وآخر عنصر `[length - 1]`.
- **`.length`**: عدد العناصر.
- **`.at(-1)`**: آخر عنصر (و`-2` قبل الأخير).
- لو الرقم برّا المدى بترجع `undefined`: `fruits[10]`.

المصفوفة ممكن تشيل **أي أنواع** مع بعض، وحتى مصفوفات تانية:

```js
const mixed = ["نور", 25, true, null];
const grid = [[1, 2], [3, 4]];
console.log(grid[1][0]);
```

```out
3
```

وتقدر **تغيّر** عنصر بالتعيين:

```js
const fruits = ["تفاح", "موز", "برتقال"];
fruits[1] = "مانجو";
console.log(fruits);
```

```out
["تفاح","مانجو","برتقال"]
```

> [!key] const مع المصفوفة
> `const` بتمنع إعادة تعيين **المتغيّر** (`fruits = []` يدّي خطأ)، لكن مش بتمنع **تعديل محتوى** المصفوفة (`fruits[1] = ...` أو `push`). المتغيّر بيشاور على نفس المصفوفة، والمصفوفة نفسها قابلة للتعديل.

## ➕ ٢) إضافة وحذف العناصر

أربع دوال أساسية:

```js
const list = ["ب", "ج"];

list.push("د");        // تضيف في آخرها
list.unshift("أ");     // تضيف في أولها
console.log(list);

list.pop();            // تشيل الأخير
list.shift();          // تشيل الأول
console.log(list);
```

```out
["أ","ب","ج","د"]
["ب","ج"]
```

- **`push(x)`** و**`pop()`**: من **آخر** المصفوفة (الأسرع).
- **`unshift(x)`** و**`shift()`**: من **أول** المصفوفة.
- `push` و`unshift` بيرجّعوا الطول الجديد، و`pop` و`shift` بيرجّعوا العنصر المحذوف.

### splice: التعديل في أي مكان

`splice(من, عدد_المحذوف, ...عناصر_جديدة)` بتحذف و/أو تضيف **في أي مكان** وبتغيّر المصفوفة الأصلية:

```js
const nums = [10, 20, 30, 40, 50];

nums.splice(2, 1);             // امسح عنصر واحد من المكان 2
console.log(nums);

nums.splice(1, 0, 15, 17);     // عند المكان 1 احذف 0 وضيف 15 و17
console.log(nums);
```

```out
[10,20,40,50]
[10,15,17,20,40,50]
```

## ✂️ ٣) slice: نسخ جزء (من غير ما تغيّر الأصل)

`slice(من, لحد)` بترجّع **مصفوفة جديدة** (الـ«لحد» مش داخل). الأصل ما بيتغيّرش:

```js
const nums = [10, 20, 30, 40, 50];

console.log(nums.slice(1, 3));
console.log(nums.slice(-2));
console.log(nums);
```

```out
[20,30]
[40,50]
[10,20,30,40,50]
```

> [!warn] خلّي بالك من الفرق
> **`slice`** بتنسخ (آمنة)، **`splice`** بتعدّل الأصل. الاسمين شبه بعض وده بيلخبط الناس. اربطها: splice = «sp**l**ice» **بتشق** المصفوفة وتغيّرها.

## 🔍 ٤) البحث

```js
const colors = ["أحمر", "أخضر", "أزرق"];

console.log(colors.includes("أخضر"));
console.log(colors.includes("أصفر"));
console.log(colors.indexOf("أزرق"));
console.log(colors.indexOf("أصفر"));
```

```out
true
false
2
-1
```

- **`includes(x)`**: هل العنصر موجود؟ (`true` أو `false`).
- **`indexOf(x)`**: مكان أول ظهور، أو **`-1`** لو مش موجود.

## 🔁 ٥) المرور على العناصر

أبسط طريقة هي `for...of` (اللي شفناها مع النصوص):

```js
const prices = [100, 250, 80];
let total = 0;

for (const price of prices) {
  total += price;
}
console.log(total);
```

```out
430
```

لو محتاج الـ **index** كمان، استخدم `for` العادية:

```js
const names = ["نور", "علي"];
for (let i = 0; i < names.length; i++) {
  console.log(`${i + 1}. ${names[i]}`);
}
```

```out
1. نور
2. علي
```

## 🧪 ٦) دوال مفيدة تانية

```js
const letters = ["ج", "أ", "ب"];

console.log(letters.join(" - "));
console.log(letters.concat(["د", "هـ"]));
console.log([..."abc"]);
console.log(Array.isArray(letters));
console.log(letters.reverse());
```

```out
ج - أ - ب
["ج","أ","ب","د","هـ"]
["a","b","c"]
true
["ب","أ","ج"]
```

- **`join(فاصل)`**: بتحوّل المصفوفة لنص.
- **`concat`**: بتدمج مصفوفات (وبترجّع جديدة).
- **`[...arr]`** (Spread): بتفرد العناصر، وبتنسخ المصفوفة: `const copy = [...original]`.
- **`Array.isArray(x)`**: لأن `typeof [] === "object"`.
- **`reverse()`**: بتقلب الترتيب (**وبتغيّر الأصل**).

### نسخ المصفوفة: المراجع

```js
const a = [1, 2, 3];
const b = a;          // مش نسخة!
b.push(4);
console.log(a);

const c = [...a];     // نسخة حقيقية
c.push(5);
console.log(a);
```

```out
[1,2,3,4]
[1,2,3,4]
```

`b = a` بتخلّي المتغيّرين **يشاوروا على نفس المصفوفة**. أما `[...a]` بتعمل نسخة جديدة.

وده مثال حي: قايمة مشتريات بـ push وpop:

```html live h=230
<input id="item" placeholder="اكتب منتج">
<button id="add">أضف</button>
<button id="del">احذف الأخير</button>
<ul id="list"></ul>
<script>
  const items = ["خبز", "لبن"];
  const ul = document.getElementById("list");
  function render() {
    ul.innerHTML = "";
    for (const it of items) {
      const li = document.createElement("li");
      li.textContent = it;
      ul.appendChild(li);
    }
  }
  document.getElementById("add").onclick = function () {
    const v = document.getElementById("item").value.trim();
    if (v) items.push(v);
    render();
  };
  document.getElementById("del").onclick = function () {
    items.pop();
    render();
  };
  render();
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="قايمة المشتريات" h=280
عندك `const list = ["خبز", "لبن"];`. باستخدام الدوال (من غير ما تعيد كتابة المصفوفة):

1. ضيف `"بيض"` في **آخرها**.
2. ضيف `"ماء"` في **أولها**.

والنتيجة المتوقّعة: `ماء خبز لبن بيض`. واطبع `list.length`.
---starter
const list = ["خبز", "لبن"];

// ضيف بيض في الآخر

// ضيف ماء في الأول

console.log(list.length);
---tests
المصفوفة بالترتيب المطلوب :: ev('list.join()') === 'ماء,خبز,لبن,بيض'
اتطبع الطول 4 :: logs.length >= 1 && logs[logs.length - 1].trim() === '4'
استخدمت push وunshift :: /\.push\s*\(/.test(src.js) && /\.unshift\s*\(/.test(src.js)
المصفوفة لسه const :: /const\s+list\s*=/.test(src.js)
---solution
const list = ["خبز", "لبن"];

list.push("بيض");

list.unshift("ماء");

console.log(list.length);
---hint
`list.push("بيض");` و`list.unshift("ماء");`
:::

:::try js title="slice وsplice" h=320
عندك `const nums = [10, 20, 30, 40, 50];`:

1. اعمل `firstThree`: **نسخة** من أول ٣ عناصر (`slice`) من غير ما تغيّر الأصل.
2. **بعد كده** احذف العنصر `30` من `nums` نفسها (`splice`).

النتيجة: `firstThree` = `10,20,30` و`nums` = `10,20,40,50`.
---starter
const nums = [10, 20, 30, 40, 50];

// firstThree بـ slice

// احذف 30 من nums بـ splice
---tests
firstThree = 10,20,30 :: ev('firstThree.join()') === '10,20,30'
nums = 10,20,40,50 :: ev('nums.join()') === '10,20,40,50'
استخدمت slice وsplice :: /\.slice\s*\(/.test(src.js) && /\.splice\s*\(/.test(src.js)
---solution
const nums = [10, 20, 30, 40, 50];

const firstThree = nums.slice(0, 3);

nums.splice(2, 1);
---hint
`nums.slice(0, 3)` ثم `nums.splice(2, 1)` (من المكان 2 احذف عنصر واحد).
:::

:::try js title="مجموع ومتوسط" h=300
عندك `const scores = [80, 95, 70];`. باستخدام `for...of`:

1. `total`: مجموع الدرجات (`245`).
2. `average`: المتوسط مقرّب لأقرب عدد صحيح (`Math.round`) = `82`.
---starter
const scores = [80, 95, 70];

let total = 0;

// اجمع بـ for...of

// average
---tests
total = 245 :: ev('total') === 245
average = 82 :: ev('average') === 82
استخدمت for...of :: /for\s*\(\s*(const|let)\s+\w+\s+of\s+scores\s*\)/.test(src.js)
المتوسط بيستخدم length :: /scores\.length/.test(src.js)
---solution
const scores = [80, 95, 70];

let total = 0;

for (const score of scores) {
  total += score;
}

const average = Math.round(total / scores.length);
---hint
`for (const score of scores) { total += score; }` ثم `const average = Math.round(total / scores.length);`
:::

## 🔍 أخطاء شائعة

### ١) العدّ من واحد

```js bad
const a = ["أ", "ب", "ج"];
console.log(a[3]);
```

```js good
const a = ["أ", "ب", "ج"];
console.log(a[a.length - 1]);
```

### ٢) الخلط بين slice و splice

```js bad
nums.slice(2, 1);      // مش بتحذف حاجة من nums
```

```js good
nums.splice(2, 1);     // بتحذف من nums
```

### ٣) افتراض إن `=` بتنسخ المصفوفة

```js bad
const backup = original;
backup.push(99);
```

```js good
const backup = [...original];
backup.push(99);
```

### ٤) استخدام `typeof` لمعرفة المصفوفة

```js bad
if (typeof x === "array") { }
```

```js good
if (Array.isArray(x)) { }
```

## ✅ ملخص

+ **المصفوفة**: قايمة مرتّبة بين `[ ]`. العدّ **من صفر**. `length` للعدد و`at(-1)` للأخير.
+ **`push`/`pop`** من الآخر، و**`unshift`/`shift`** من الأول. و**`splice(من, عدد, ...جديد)`** في أي مكان (بيغيّر الأصل).
+ **`slice(من, لحد)`** بينسخ جزء (من غير تغيير الأصل). **`[...arr]`** بينسخ كلها.
+ **`includes`** و**`indexOf`** (والـ `-1` معناها «مش موجود») للبحث. **`join`** للتحويل لنص.
+ **`for...of`** أبسط طريقة للمرور.
+ `const` بتحمي المتغيّر مش المحتوى. والتعيين `b = a` بيشارك نفس المصفوفة، مش بينسخ.

## quiz

### إيه ناتج `["أ", "ب", "ج"][1]`؟
- [ ] `أ`
- [x] `ب`
- [ ] `ج`
- [ ] `undefined`

العدّ بيبدأ من صفر، فالعنصر رقم `1` هو التاني: `ب`.

### إيه ناتج الكود ده؟
```js
const a = [1, 2, 3];
a.push(4);
a.shift();
console.log(a);
```
- [ ] `[1,2,3,4]`
- [x] `[2,3,4]`
- [ ] `[1,2,3]`
- [ ] `[2,3]`

`push(4)` ضافت `4` في الآخر، و`shift()` شالت الأول `1`.

### إيه الفرق بين `slice` و`splice`؟
- [ ] مفيش فرق
- [x] `slice` بتنسخ جزء من غير تغيير الأصل، و`splice` بتعدّل المصفوفة الأصلية
- [ ] `splice` بتنسخ و`slice` بتعدّل
- [ ] الاتنين بيرجّعوا نص

`slice` آمنة وبترجّع جديدة، و`splice` بتحذف وتضيف في الأصل.

### إيه ناتج الكود ده؟
```js
const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a.length);
```
- [ ] `3`
- [x] `4`
- [ ] `undefined`
- [ ] خطأ

`b = a` مش نسخة، الاتنين بيشاوروا على نفس المصفوفة. لو عايز نسخة: `[...a]`.

### إيه ناتج `["x", "y"].indexOf("z")`؟
- [ ] `0`
- [ ] `undefined`
- [x] `-1`
- [ ] `false`

`indexOf` بترجّع `-1` لو العنصر مش موجود.
