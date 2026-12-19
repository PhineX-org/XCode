---
id: array-methods
type: lesson
title: دوال المصفوفات القوية
summary: بتتقن forEach وmap وfilter وfind وsome وevery وreduce وsort مع الـ comparator وسلسلتها مع بعض، وده أسلوب الكود الحديث بدل الحلقات التقليدية في معظم الحالات.
time: 30
level: متوسط
tags: map, filter, reduce, find, sort, forEach, some, every, chaining
---

## 🧭 فكرة الدرس

الحلقة `for` تقدر تعمل أي حاجة، لكنها **بتقولّك «إزاي»** (عدّاد وشروط وتحديث) وبتخبّي «إيه». دوال المصفوفات الحديثة **بتقولّك «إيه»** بوضوح: «حوّل كل عنصر»، «احتفظ بالمطابق»، «هات أول واحد يحقق». ومع الـ callbacks اللي اتعلمناها، الكود بيبقى أقصر وأوضح وأقل أخطاء.

> [!analogy] التشبيه
> تخيّل خط إنتاج في مصنع: **محطة تحويل** (map) بتغيّر كل منتج، **محطة فرز** (filter) بترمي المعيب، **محطة تجميع** (reduce) بتحط كل حاجة في كرتونة واحدة. وإنت بتسلسل المحطات ورا بعض. دي دوال المصفوفات.

كل الدوال دي بتاخد **callback** بيتنفّذ لكل عنصر، وبيستقبل `(العنصر, المكان, المصفوفة)` (وإنت بتاخد اللي محتاجه بس).

## 🔁 ١) forEach: نفّذ حاجة لكل عنصر

```js
const names = ["نور", "علي"];

names.forEach(function (name, i) {
  console.log(`${i + 1}. ${name}`);
});

names.forEach(name => console.log(name.toUpperCase()));
```

```out
1. نور
2. علي
نور
علي
```

`forEach` بتنفّذ الـ callback لكل عنصر **من غير ما ترجّع حاجة**. مفيدة للأفعال الجانبية (طباعة، تحديث الصفحة). ملاحظة: مفيش `break` جواها. لو محتاج توقف بدري استخدم `for...of`.

## 🔄 ٢) map: حوّل كل عنصر

بترجّع **مصفوفة جديدة بنفس الطول**، كل عنصر هو ناتج الـ callback:

```js
const prices = [100, 250, 80];

const doubled = prices.map(p => p * 2);
const labels = prices.map(p => `${p} جنيه`);

console.log(doubled);
console.log(labels);
console.log(prices);
```

```out
[200,500,160]
["100 جنيه","250 جنيه","80 جنيه"]
[100,250,80]
```

الأصل ما اتغيّرش. وده الأسلوب الصح: **متغيّرش المصفوفة، اعمل جديدة**.

## 🧲 ٣) filter: احتفظ بالمطابق

الـ callback بيرجّع `true` (احتفظ) أو `false` (ارمي):

```js
const nums = [5, 12, 8, 130, 44];

console.log(nums.filter(n => n > 10));
console.log(nums.filter(n => n % 2 === 0));
```

```out
[12,130,44]
[12,8,130,44]
```

لو مفيش ولا عنصر مطابق بترجّع مصفوفة فاضية `[]`.

## 🎯 ٤) find و findIndex: هات أول واحد

```js
const nums = [5, 12, 8, 130, 44];

console.log(nums.find(n => n > 10));
console.log(nums.find(n => n > 1000));
console.log(nums.findIndex(n => n > 10));
```

```out
12
undefined
1
```

- **`find`**: أول **عنصر** يحقق الشرط، أو `undefined` لو مفيش.
- **`findIndex`**: **مكانه**، أو `-1`.

## ✅ ٥) some و every: اسأل عن الكل

```js
const ages = [20, 15, 30];

console.log(ages.some(a => a < 18));
console.log(ages.every(a => a >= 18));
```

```out
true
false
```

- **`some`**: هل **في واحد على الأقل** يحقق الشرط؟
- **`every`**: هل **كلهم** بيحققوا الشرط؟

## 🧮 ٦) reduce: اختزل لقيمة واحدة

أقوى (وأصعب) دالة. بتاخد callback وقيمة ابتدائية، وبتمرّر **«المجمّع»** من عنصر للتاني:

```js
const nums = [1, 2, 3, 4];

const sum = nums.reduce((acc, n) => acc + n, 0);
console.log(sum);
```

```out
10
```

خطوة خطوة:

:::steps
بداية :: `acc = 0` (القيمة الابتدائية اللي بعتناها).
العنصر 1 :: `acc = 0 + 1 = 1`
العنصر 2 :: `acc = 1 + 2 = 3`
العنصر 3 :: `acc = 3 + 3 = 6`
العنصر 4 :: `acc = 6 + 4 = 10` وده الناتج النهائي.
:::

ممكن تبني بيها أي حاجة: أكبر رقم، عدّ التكرارات، تجميع:

```js
const nums = [5, 12, 8];
const max = nums.reduce((m, n) => (n > m ? n : m), nums[0]);
console.log(max);
```

```out
12
```

> [!tip] متنساش القيمة الابتدائية
> `reduce` من غير قيمة ابتدائية بتاخد أول عنصر كابتدائي، وبتدّي **خطأ على المصفوفة الفاضية**. حطّ `0` أو `[]` أو `{}` حسب اللي بتبنيه.

## 🔢 ٧) sort: الترتيب (وفخّه)

```js
const names = ["موز", "تفاح", "برتقال"];
console.log(names.sort());
```

لكن مع **الأرقام**:

```js
const nums = [5, 100, 25, 1];
console.log(nums.sort());
```

```out
[1,100,25,5]
```

`sort()` من غير callback بترتّب **كنصوص** (`"100"` قبل `"25"` أبجدياً)! الحل: **comparator** (دالة مقارنة):

```js
const nums = [5, 100, 25, 1];
console.log([...nums].sort((a, b) => a - b));
console.log([...nums].sort((a, b) => b - a));
```

```out
[1,5,25,100]
[100,25,5,1]
```

الـ comparator بياخد `a` و`b` وبيرجّع: **سالب** (`a` الأول)، **موجب** (`b` الأول)، **صفر** (نفس الترتيب). فـ `a - b` تصاعدي، و`b - a` تنازلي.

> [!warn] sort بتغيّر الأصل!
> عكس `map` و`filter`، الـ `sort` و`reverse` **بيعدّلوا المصفوفة نفسها**. علشان تحافظ على الأصل اعمل نسخة الأول: `[...nums].sort(...)` (أو `toSorted` في المتصفحات الحديثة).

## 🔗 ٨) السلسلة (Chaining)

بما إن `map` و`filter` بيرجّعوا مصفوفات، تقدر تسلسلهم:

```js
const orders = [120, 45, 300, 80, 210];

const total = orders
  .filter(o => o >= 100)
  .map(o => o * 0.9)
  .reduce((sum, o) => sum + o, 0);

console.log(total);
```

```out
567
```

اقراها كجملة: «من الطلبات، **احتفظ** بالـ ≥ ١٠٠، **خصم** ١٠٪ من كل واحد، **اجمعهم**». ده الأسلوب الحديث بيحوّل المنطق لقصة مقروءة.

وده مثال حي: فلترة وترتيب:

```html live h=210
<ul id="out"></ul>
<script>
  const products = [
    { name: "سماعة", price: 300 },
    { name: "كيبورد", price: 450 },
    { name: "ماوس", price: 120 },
    { name: "شاشة", price: 2100 }
  ];
  const html = products
    .filter(p => p.price < 1000)
    .sort((a, b) => a.price - b.price)
    .map(p => "<li>" + p.name + " — " + p.price + " ج</li>")
    .join("");
  document.getElementById("out").innerHTML = html;
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="مصنع الأسعار" h=340
عندك `const prices = [100, 250, 80, 400];`. باستخدام دوال المصفوفات:

1. `doubled`: كل سعر × 2.
2. `expensive`: الأسعار الأكبر من `150`.
3. `total`: مجموع كل الأسعار (`reduce`).
---starter
const prices = [100, 250, 80, 400];

// doubled

// expensive

// total
---tests
doubled = 200,500,160,800 :: ev('doubled.join()') === '200,500,160,800'
expensive = 250,400 :: ev('expensive.join()') === '250,400'
total = 830 :: ev('total') === 830
استخدمت map وfilter وreduce :: /\.map\s*\(/.test(src.js) && /\.filter\s*\(/.test(src.js) && /\.reduce\s*\(/.test(src.js)
---solution
const prices = [100, 250, 80, 400];

const doubled = prices.map(p => p * 2);
const expensive = prices.filter(p => p > 150);
const total = prices.reduce((sum, p) => sum + p, 0);
---hint
`prices.map(p => p * 2)` و`prices.filter(p => p > 150)` و`prices.reduce((sum, p) => sum + p, 0)`.
:::

:::try js title="دوّر في الأسماء" h=340
عندك `const names = ["نور", "علي", "سلمى", "أحمد"];`:

1. `longName`: أول اسم **أطول من 3 حروف** (`find`).
2. `hasAhmed`: هل `"أحمد"` موجود؟ (`some`).
3. `allShort`: هل كل الأسماء **أقل من 5 حروف**؟ (`every`).
---starter
const names = ["نور", "علي", "سلمى", "أحمد"];

// longName

// hasAhmed

// allShort
---tests
longName = سلمى :: ev('longName') === 'سلمى'
hasAhmed = true :: ev('hasAhmed') === true
allShort = true :: ev('allShort') === true
استخدمت find وsome وevery :: /\.find\s*\(/.test(src.js) && /\.some\s*\(/.test(src.js) && /\.every\s*\(/.test(src.js)
---solution
const names = ["نور", "علي", "سلمى", "أحمد"];

const longName = names.find(n => n.length > 3);
const hasAhmed = names.some(n => n === "أحمد");
const allShort = names.every(n => n.length < 5);
---hint
`names.find(n => n.length > 3)` و`names.some(n => n === "أحمد")` و`names.every(n => n.length < 5)`.
:::

:::try js title="رتّب الدرجات" h=300
عندك `const scores = [5, 100, 25, 1];`. اعمل `sorted`: نسخة **مرتّبة تنازلياً** (`100,25,5,1`) **من غير ما تغيّر `scores`** الأصلية.
---starter
const scores = [5, 100, 25, 1];

// sorted
---tests
sorted = 100,25,5,1 :: ev('sorted.join()') === '100,25,5,1'
الأصلية ما اتغيّرتش :: ev('scores.join()') === '5,100,25,1'
استخدمت sort بـ comparator :: /\.sort\s*\(\s*\(?\s*\w+\s*,\s*\w+\s*\)?\s*=>/.test(src.js) || /\.sort\s*\(\s*function/.test(src.js)
---solution
const scores = [5, 100, 25, 1];

const sorted = [...scores].sort((a, b) => b - a);
---hint
اعمل نسخة بـ `[...scores]` الأول وبعدين `.sort((a, b) => b - a)` (`b - a` للتنازلي).
:::

## 🔍 أخطاء شائعة

### ١) ترتيب الأرقام بـ sort من غير comparator

```js bad
[10, 9, 1].sort();
```

```js good
[10, 9, 1].sort((a, b) => a - b);
```

الأولى بترتّب كنصوص: `[1, 10, 9]`.

### ٢) استخدام map لما مش محتاج الناتج

```js bad
items.map(item => console.log(item));
```

```js good
items.forEach(item => console.log(item));
```

### ٣) نسيان return في الـ callback

```js bad
const doubled = nums.map(n => { n * 2 });
```

```js good
const doubled = nums.map(n => n * 2);
```

### ٤) reduce من غير قيمة ابتدائية

```js bad
[].reduce((a, b) => a + b);
```

```js good
[].reduce((a, b) => a + b, 0);
```

### ٥) تعديل الأصل بـ sort

```js bad
const sorted = items.sort((a, b) => a - b);
```

```js good
const sorted = [...items].sort((a, b) => a - b);
```

## ✅ ملخص

+ **`forEach`** لأفعال جانبية، **`map`** لتحويل كل عنصر، **`filter`** للاحتفاظ بالمطابق.
+ **`find`**/**`findIndex`** لأول مطابق، **`some`** (واحد على الأقل)، **`every`** (كلهم).
+ **`reduce((acc, x) => ..., ابتدائية)`** لاختزال المصفوفة لقيمة واحدة (مجموع، أكبر، تجميع).
+ **`sort`** من غير comparator بترتّب **نصوصاً**. للأرقام: `(a, b) => a - b` تصاعدي و`b - a` تنازلي. وبتغيّر الأصل، فانسخ الأول.
+ **سلسل** الدوال: `filter` ثم `map` ثم `reduce` لكود مقروء.
+ الدوال دي **مبتغيّرش الأصل** (ما عدا `sort` و`reverse`).

## quiz

### إيه ناتج الكود ده؟
```js
const r = [1, 2, 3].map(n => n * n);
console.log(r);
```
- [ ] `[1,2,3]`
- [x] `[1,4,9]`
- [ ] `14`
- [ ] `undefined`

`map` بتحوّل كل عنصر بالـ callback وبترجّع مصفوفة جديدة: `1*1` و`2*2` و`3*3`.

### إيه ناتج الكود ده؟
```js
const r = [5, 8, 12, 3].filter(n => n > 4);
console.log(r.length);
```
- [ ] `1`
- [ ] `2`
- [x] `3`
- [ ] `4`

الأرقام الأكبر من `4` هي `5` و`8` و`12`، يعني ٣ عناصر.

### إيه ناتج الكود ده؟
```js
const total = [1, 2, 3, 4].reduce((a, b) => a + b, 10);
console.log(total);
```
- [ ] `10`
- [ ] `30`
- [x] `20`
- [ ] `24`

القيمة الابتدائية `10`، وبعدين بنضيف `1 + 2 + 3 + 4 = 10` فالناتج `20`.

### ليه `[1, 10, 2].sort()` بترجّع `[1,10,2]`؟
- [ ] لأن الأرقام غلط
- [x] لأن `sort` من غير comparator بترتّب كنصوص (`"10"` قبل `"2"`)
- [ ] لأن المصفوفة صغيرة
- [ ] لأن `sort` مش بتشتغل على الأرقام

للأرقام استخدم `sort((a, b) => a - b)`.

### أنهي دالة بترجّع أول **عنصر** يحقق الشرط؟
- [ ] `filter`
- [x] `find`
- [ ] `some`
- [ ] `map`

`find` بترجّع العنصر نفسه (أو `undefined`). `filter` بترجّع مصفوفة، و`some` بترجّع `true`/`false`.
