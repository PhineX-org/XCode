---
id: sets-maps
type: lesson
title: Set وMap
summary: بتتعلم Set لقيم من غير تكرار وMap لمفاتيح من أي نوع، وتحذف التكرار من المصفوفات وتعدّ التكرارات وتجمّع البيانات، وتعرف إمتى تختار Set أو Map بدل المصفوفة أو الكائن.
time: 24
level: متوسط
tags: set, map, unique, counting, grouping
---

## 🧭 فكرة الدرس

المصفوفة والكائن هما الأساس، لكن في مواقف بتبقى فيها **أضيق** من اللي محتاجه:

- عايز قايمة **من غير تكرار** (إيميلات مسجّلة، وسوم)؟ والمصفوفة بتقبل التكرار وبتخليك تفحص يدوي.
- عايز **قاموس**: تدوّر على قيمة بـ«مفتاح» أيّاً كان نوعه (رقم، كائن)، وتعرف عدد العناصر بسهولة؟ والكائن مفاتيحه نصوص بس.

لده JavaScript فيها **`Set`** و**`Map`**.

> [!analogy] التشبيه
> **Set** زي **كشف حضور**: كل اسم بيتسجّل مرة واحدة، لو سجّلته تاني ما بيتكررش. و**Map** زي **دفتر التليفونات**: كل «اسم» (مفتاح) مربوط بـ«رقم» (قيمة)، وتسأل بالاسم.

## 🎯 ١) Set: قيم فريدة

```js
const tags = new Set();

tags.add("js");
tags.add("css");
tags.add("js");        // مكرر: بيتجاهل

console.log(tags.size);
console.log(tags.has("css"));
console.log(tags.has("php"));
console.log([...tags]);
```

```out
2
true
false
["js","css"]
```

- **`add(x)`** تضيف (لو موجود، ولا حاجة).
- **`has(x)`** هل موجود؟ (سريع جداً حتى مع آلاف العناصر.)
- **`delete(x)`** تحذف، و**`clear()`** تفضّي الكل.
- **`size`** العدد (من غير أقواس، وده بيتلخبط مع `length` في المصفوفات).
- بتلف عليها بـ `for...of`، وتحوّلها لمصفوفة بـ `[...set]`.

### أشهر استخدام: حذف التكرار من مصفوفة

```js
const nums = [1, 2, 2, 3, 3, 3, 4];

const unique = [...new Set(nums)];
console.log(unique);
```

```out
[1,2,3,4]
```

سطر واحد بدل حلقة وفحص. ويحافظ على ترتيب **أول ظهور**.

### عمليات المجموعات

```js
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);

const both = [...a].filter(x => b.has(x));
const all = [...new Set([...a, ...b])];

console.log(both);
console.log(all);
```

```out
[2,3]
[1,2,3,4]
```

تقاطع (الموجود في الاتنين) واتحاد (كل القيم من غير تكرار). وبتفيد في مقارنة قوايم.

## 🗺️ ٢) Map: قاموس بمفاتيح من أي نوع

```js
const prices = new Map();

prices.set("تفاح", 20);
prices.set("موز", 15);
prices.set("تفاح", 25);       // نفس المفتاح: تحديث

console.log(prices.get("تفاح"));
console.log(prices.get("برتقال"));
console.log(prices.has("موز"));
console.log(prices.size);
```

```out
25
undefined
true
2
```

- **`set(k, v)`** إضافة أو تحديث (وبترجّع الـ Map نفسها فتقدر تسلسل).
- **`get(k)`** القيمة أو `undefined`.
- **`has(k)`** و**`delete(k)`** و**`size`**.

### المرور على Map

```js
const prices = new Map([["تفاح", 20], ["موز", 15]]);

for (const [name, price] of prices) {
  console.log(`${name}: ${price}`);
}

console.log([...prices.keys()]);
console.log([...prices.values()]);
```

```out
تفاح: 20
موز: 15
["تفاح","موز"]
[20,15]
```

كل عنصر بيطلع زوج `[مفتاح, قيمة]`، فبنستخدم destructuring في الحلقة. والـ Map **بتحافظ على ترتيب الإضافة**.

### ليه Map مش كائن؟

:::terms
نوع المفتاح :: الكائن: نصوص ورموز فقط (الأرقام بتتحوّل لنصوص). Map: **أي حاجة**: رقم أو كائن أو دالة.
العدد :: الكائن: `Object.keys(obj).length`. Map: `map.size` مباشرة.
مفاتيح مدسوسة :: الكائن ممكن يرث مفاتيح زي `toString`. Map نضيفة تماماً.
الأداء :: Map أحسن مع كثرة الإضافة والحذف.
الشكل :: الكائن أسهل في الكتابة وفي **JSON**. Map محتاجة تحويل.
:::

القاعدة: **كائن** لبيانات ثابتة الشكل (مستخدم، منتج، إعدادات)، و**Map** لقاموس ديناميكي (عدّ، تجميع، كاش).

## 🧮 ٣) أمثلة عملية: العدّ والتجميع

### عدّ التكرارات

```js
const words = ["a", "b", "a", "c", "b", "a"];
const counts = new Map();

for (const w of words) {
  counts.set(w, (counts.get(w) ?? 0) + 1);
}

console.log([...counts]);
```

```out
[["a",3],["b",2],["c",1]]
```

النمط: `counts.get(w) ?? 0` بتجيب العدد الحالي أو صفر لو أول مرة، ونزوّد واحد.

### التجميع حسب خاصية

```js
const people = [
  { name: "نور", city: "القاهرة" },
  { name: "علي", city: "الجيزة" },
  { name: "سلمى", city: "القاهرة" }
];

const byCity = new Map();
for (const p of people) {
  if (!byCity.has(p.city)) byCity.set(p.city, []);
  byCity.get(p.city).push(p.name);
}

console.log([...byCity]);
```

```out
[["القاهرة",["نور","سلمى"]],["الجيزة",["علي"]]]
```

### تحويلات مفيدة

```js
const m = new Map([["a", 1], ["b", 2]]);

const obj = Object.fromEntries(m);
const back = new Map(Object.entries(obj));

console.log(obj);
console.log(back.get("b"));
```

```out
{"a":1,"b":2}
2
```

`Object.fromEntries` (Map ← كائن) و`new Map(Object.entries(...))` (كائن ← Map) بيخلّوا التنقل بينهم سهل. وده الحل لو عايز تخزّن Map في JSON.

وده مثال حي: عدّاد كلمات:

```html live h=240
<textarea id="t" rows="3" style="width:100%">واحد اتنين واحد تلاتة اتنين واحد</textarea>
<button id="go">عدّ</button>
<ul id="out"></ul>
<script>
  document.getElementById("go").onclick = function () {
    const words = document.getElementById("t").value.trim().split(/\s+/);
    const counts = new Map();
    for (const w of words) {
      counts.set(w, (counts.get(w) ?? 0) + 1);
    }
    const out = document.getElementById("out");
    out.innerHTML = "";
    for (const [w, n] of counts) {
      const li = document.createElement("li");
      li.textContent = w + ": " + n;
      out.appendChild(li);
    }
  };
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="احذف التكرار" h=300
عندك `const emails = [...]` فيها تكرار. اعمل `unique`: مصفوفة من غير تكرار (بـ `Set`) و`count`: عدد العناصر الفريدة.
---starter
const emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"];

// unique

// count
---tests
unique = 3 إيميلات :: ev('unique.join()') === 'a@x.com,b@x.com,c@x.com'
unique مصفوفة حقيقية :: ev('Array.isArray(unique)') === true
count = 3 :: ev('count') === 3
استخدمت Set :: /new\s+Set\s*\(/.test(src.js)
---solution
const emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"];

const unique = [...new Set(emails)];

const count = unique.length;
---hint
`const unique = [...new Set(emails)];` و`const count = unique.length;`
:::

:::try js title="عدّاد الحروف" h=340
اكتب دالة `countLetters(text)` ترجّع **Map** فيها كل حرف وعدد مرّات ظهوره. مثال: `countLetters("aab")` فيها `a ← 2` و`b ← 1`.
---starter
function countLetters(text) {
  // اكتب هنا
}
---tests
a = 2 :: ev('countLetters("aab").get("a")') === 2
b = 1 :: ev('countLetters("aab").get("b")') === 1
الحجم 3 في banana :: ev('countLetters("banana").size') === 3
n في banana = 2 :: ev('countLetters("banana").get("n")') === 2
بترجّع Map :: ev('countLetters("x") instanceof Map') === true
---solution
function countLetters(text) {
  const counts = new Map();
  for (const ch of text) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  return counts;
}
---hint
حلقة `for (const ch of text)` وجواها `counts.set(ch, (counts.get(ch) ?? 0) + 1);` وفي الآخر `return counts;`.
:::

:::try js title="تقاطع القوايم" h=320
عندك قايمتين من الأسماء. اعمل `common`: **الأسماء الموجودة في الاتنين** (مصفوفة)، باستخدام `Set` و`filter`.
---starter
const a = ["نور", "علي", "سلمى", "أحمد"];
const b = ["سلمى", "ياسر", "نور"];

// common
---tests
common = نور,سلمى :: ev('common.join()') === 'نور,سلمى'
common مصفوفة :: ev('Array.isArray(common)') === true
استخدمت Set :: /new\s+Set\s*\(/.test(src.js)
استخدمت has :: /\.has\s*\(/.test(src.js)
---solution
const a = ["نور", "علي", "سلمى", "أحمد"];
const b = ["سلمى", "ياسر", "نور"];

const setB = new Set(b);
const common = a.filter(name => setB.has(name));
---hint
`const setB = new Set(b);` ثم `a.filter(name => setB.has(name))`.
:::

## 🔍 أخطاء شائعة

### ١) استخدام length مع Set و Map

```js bad
console.log(mySet.length);
```

```js good
console.log(mySet.size);
```

### ٢) قراءة Map بالأقواس

```js bad
const m = new Map();
m["a"] = 1;
```

```js good
const m = new Map();
m.set("a", 1);
```

الأولى بتحط خاصية عادية على الكائن Map، مش عنصر فعلي فيها.

### ٣) طباعة Set أو Map مباشرة في JSON

```js bad
JSON.stringify(new Set([1, 2]));
```

```js good
JSON.stringify([...new Set([1, 2])]);
```

الأولى بترجّع `{}` فاضي. حوّلهم لمصفوفة أو كائن الأول.

### ٤) نسيان إن Set بتقارن المراجع للكائنات

```js bad
const s = new Set([{ a: 1 }, { a: 1 }]);
console.log(s.size);
```

```js good
const s = new Set([1, 1]);
console.log(s.size);
```

الأولى `2` لأن كل `{ a: 1 }` مرجع مختلف. الـ Set بتمنع التكرار للقيم البسيطة بس.

## ✅ ملخص

+ **`Set`**: قيم **فريدة**. `add` و`has` و`delete` و`clear` و`size`. أشهر استخدام: `[...new Set(arr)]` لحذف التكرار.
+ **`Map`**: مفاتيح **من أي نوع** وبتحافظ على الترتيب. `set` و`get` و`has` و`delete` و`size`.
+ بتلف عليهم بـ `for...of`، وفي Map بتاخد `[key, value]` بـ destructuring.
+ نمط **العدّ**: `map.set(k, (map.get(k) ?? 0) + 1)`. ونمط **التجميع**: مصفوفة لكل مفتاح.
+ **كائن** للبيانات ثابتة الشكل و JSON، و**Map** للقواميس الديناميكية.
+ `Object.fromEntries(map)` و`new Map(Object.entries(obj))` للتحويل بينهم.
+ العدد بـ **`size`** مش `length`. وللكائنات بتتقارن **بالمرجع**.

## quiz

### إيه ناتج الكود ده؟
```js
const s = new Set([1, 2, 2, 3, 3]);
console.log(s.size);
```
- [ ] `5`
- [ ] `2`
- [x] `3`
- [ ] `1`

القيم الفريدة هي `1` و`2` و`3`، فالـ Set فيها ٣ عناصر.

### إزاي تحذف التكرار من المصفوفة `arr`؟
- [ ] `arr.unique()`
- [x] `[...new Set(arr)]`
- [ ] `new Map(arr)`
- [ ] `arr.filter(Set)`

بنحط المصفوفة في Set (بتشيل التكرار) وبعدين نفردها لمصفوفة بالـ spread.

### إيه ناتج الكود ده؟
```js
const m = new Map();
m.set("a", 1);
m.set("a", 2);
console.log(m.size, m.get("a"));
```
- [ ] `2 1`
- [x] `1 2`
- [ ] `2 2`
- [ ] `1 1`

`set` بنفس المفتاح بتحدّث القيمة ومش بتضيف عنصر جديد، فالحجم `1` والقيمة `2`.

### إيه الميزة الأساسية لـ Map على الكائن العادي؟
- [ ] أسرع في الكتابة
- [x] المفاتيح ممكن تكون من أي نوع (رقم أو كائن...) مش نصوص بس
- [ ] بتتحوّل لـ JSON تلقائياً
- [ ] بتمنع التكرار في القيم

مفاتيح الكائنات نصوص أو رموز، أما Map فبتقبل أي قيمة كمفتاح.

### إيه ناتج `new Set([{ a: 1 }, { a: 1 }]).size`؟
- [ ] `1`
- [x] `2`
- [ ] `0`
- [ ] خطأ

كل `{ a: 1 }` كائن منفصل (مرجع مختلف)، فالـ Set بتعتبرهم عنصرين.
