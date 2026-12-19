---
id: numbers-math
type: lesson
title: الأرقام والرياضيات
summary: بتتعلّم تحوّل النصوص لأرقام بأمان بـ Number وparseInt وparseFloat، وتتعامل مع NaN وInfinity، وتقرّب الأرقام بـ toFixed وMath، وتعمل أرقام عشوائية، وتفهم ليه 0.1 + 0.2 مش بالظبط 0.3.
time: 24
level: مبتدئ
tags: numbers, math, parseInt, parseFloat, NaN, toFixed, random
---

## 🧭 فكرة الدرس

الأرقام في البرمجة مش بس «٢ + ٢». في الحقيقة معظم شغلك هيبقى: **تقرا رقم من المستخدم** (وهييجي نص!)، **تتأكد إنه رقم صح**، **تقرّبه** لخانتين عشريتين زي سعر، أو **تطلّع رقم عشوائي** للعبة. وكل ده ليه أدوات جاهزة، بالإضافة لكائن اسمه `Math` فيه كل دوال الرياضة.

> [!analogy] التشبيه
> الأرقام اللي بتيجي من الفورم زي **فلوس في ظرف مقفول**: مش عارف لو جواه فلوس فعلاً ولا ورقة فاضية. لازم تفتحه (تحوّله) وتتأكد قبل ما تعدّ.

## 🔄 ١) تحويل النص لرقم

لما المستخدم يكتب `"42"` في فورم، ده **نص**. عشان تحسب بيه لازم تحوّله. في ٣ طرق:

```js
console.log(Number("42"));
console.log(Number("42.5"));
console.log(Number("  7  "));
console.log(Number(""));
console.log(Number("42px"));
```

```out
42
42.5
7
0
NaN
```

الدالة `Number()` **صارمة**: لو النص كله رقم صالح بتحوّله، ولو فيه أي حاجة غريبة بتدّي `NaN`. (والنص الفاضي بيتحوّل لـ `0`، انتبه).

علشان تاخد الرقم من أول النص حتى لو بعده حروف، استخدم:

```js
console.log(parseInt("42.9px"));
console.log(parseFloat("42.9px"));
console.log(parseInt("abc"));
console.log(parseInt("101", 2));
```

```out
42
42.9
NaN
5
```

- **`parseInt`**: بتقرا **عدد صحيح** من أول النص وتوقف عند أول حرف غريب. وتتجاهل الكسور.
- **`parseFloat`**: نفس الفكرة بس بتحافظ على الكسر العشري.
- الوسيط التاني في `parseInt` هو الأساس (٢ ثنائي، ١٠ عشري)، والأفضل تكتبه دايماً: `parseInt("42", 10)`.

> [!tip] إمتى أستخدم إيه؟
> - مدخل من فورم لازم يبقى رقم كامل صالح: **`Number()`**.
> - قيمة زي `"16px"` أو `"50%"` وعايز الرقم: **`parseFloat()`** أو **`parseInt()`**.

## 🚫 ٢) NaN و Infinity

### NaN (Not a Number)

ده الناتج لما عملية حسابية **مستحيلة**:

```js
console.log(Number("hello"));
console.log(0 / 0);
console.log("abc" * 2);
console.log(typeof NaN);
```

```out
NaN
NaN
NaN
number
```

الغريب إن `typeof NaN` هو `"number"`! ولأن `NaN` مش بيساوي أي حاجة، **حتى نفسه**:

```js
console.log(NaN === NaN);
console.log(Number.isNaN(NaN));
console.log(Number.isNaN("abc"));
```

```out
false
true
false
```

الطريقة الوحيدة الصح للتأكد: **`Number.isNaN(x)`**.

### Infinity

القسمة على صفر في JavaScript **مبتعملش خطأ**، بترجّع ما لا نهاية:

```js
console.log(1 / 0);
console.log(-1 / 0);
console.log(Number.isFinite(10));
console.log(Number.isFinite(Infinity));
```

```out
Infinity
-Infinity
true
false
```

## 🔟 ٣) التقريب والتنسيق

### toFixed: عدد معيّن من الخانات العشرية

```js
const price = 19.987;
console.log(price.toFixed(2));
console.log((5).toFixed(2));
console.log(typeof price.toFixed(2));
```

```out
19.99
5.00
string
```

الدالة `toFixed(n)` بتقرّب وبتطلّع **نص**! علشان ترجّعه لرقم: `Number(price.toFixed(2))`.

### كائن Math

```js
console.log(Math.round(4.5));   // أقرب عدد صحيح
console.log(Math.round(4.4));
console.log(Math.floor(4.9));   // لتحت دايماً
console.log(Math.ceil(4.1));    // لفوق دايماً
console.log(Math.trunc(-4.9));  // شيل الكسر
console.log(Math.abs(-7));      // القيمة المطلقة
```

```out
5
4
4
5
-4
7
```

```js
console.log(Math.max(3, 9, 4));
console.log(Math.min(3, 9, 4));
console.log(Math.pow(2, 10));
console.log(Math.sqrt(81));
console.log(Math.PI);
```

```out
9
3
1024
9
3.141592653589793
```

## 🎲 ٤) الأرقام العشوائية

`Math.random()` بترجّع رقم عشوائي **من ٠ لحد أقل من ١** (مثلاً `0.7342...`). لتحويله لحاجة مفيدة:

```js
// رقم صحيح من 1 لـ 6 (زهر)
const dice = Math.floor(Math.random() * 6) + 1;
console.log(dice);
```

الخطوات: `Math.random() * 6` يدّي رقم من ٠ لحد أقل من ٦، و`Math.floor` تشيل الكسر فيبقى `0` لـ `5`، و`+ 1` تخلّيه `1` لـ `6`.

**الصيغة العامة** لرقم صحيح من `min` لـ `max` (الاتنين داخلين):

```js
const randomInt = Math.floor(Math.random() * (max - min + 1)) + min;
```

مثال حي (ارمي الزهر بتحديث المعاينة):

```html live h=140
<p id="out" style="font-size:2rem"></p>
<script>
  const dice = Math.floor(Math.random() * 6) + 1;
  document.getElementById("out").textContent = "🎲 " + dice;
</script>
```

## 🧮 ٥) ليه 0.1 + 0.2 مش بالظبط 0.3؟

```js
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
```

```out
0.30000000000000004
false
```

مش خطأ في JavaScript، ده في **كل لغات البرمجة**: الكمبيوتر بيخزّن الأرقام بالنظام الثنائي، وبعض الكسور العشرية مبتتمثّلش بدقة فيه (زي `1/3` في العشري: `0.3333...`). الحل العملي للفلوس:

- **قرّب** للنتيجة اللي محتاجها: `Number((0.1 + 0.2).toFixed(2))` = `0.3`.
- أو احسب بأصغر وحدة (قروش بدل جنيهات): `10 + 20 = 30` قرش.

## 🛠️ جرّب بنفسك

:::try js title="مصنع الأرقام" h=300
اعمل ٣ متغيّرات بالتحويل المناسب:

1. `a`: الرقم الصحيح من النص `"42.9px"`، المفروض `42`.
2. `b`: الرقم العشري من النص `"3.14abc"`، المفروض `3.14`.
3. `c`: ناتج `Number("abc")`، وبعدين اطبع `Number.isNaN(c)`.
---starter
// a

// b

// c

// اطبع Number.isNaN(c)
---tests
a = 42 :: ev('a') === 42
b = 3.14 :: ev('b') === 3.14
c هي NaN :: Number.isNaN(ev('c'))
اتطبع true :: logs.length >= 1 && logs[logs.length - 1].trim() === 'true'
استخدمت parseInt وparseFloat وNumber.isNaN :: /parseInt/.test(src.js) && /parseFloat/.test(src.js) && /Number\.isNaN/.test(src.js)
---solution
const a = parseInt("42.9px", 10);
const b = parseFloat("3.14abc");
const c = Number("abc");

console.log(Number.isNaN(c));
---hint
`parseInt("42.9px", 10)` و`parseFloat("3.14abc")` و`Number("abc")`، وبعدين `console.log(Number.isNaN(c))`.
:::

:::try js title="قرّب السعر" h=300
عندك `const price = 19.987;`. اعمل:

1. `shown`: السعر لخانتين عشريتين كنص (`"19.99"`).
2. `up`: أقرب عدد صحيح **لفوق** لـ `4.1` (استخدم `Math.ceil`).
3. `biggest`: أكبر رقم في `3` و`9` و`4` (استخدم `Math.max`).
---starter
const price = 19.987;

// shown

// up (من 4.1)

// biggest (من 3 و 9 و 4)
---tests
shown = "19.99" :: ev('shown') === '19.99'
up = 5 :: ev('up') === 5
biggest = 9 :: ev('biggest') === 9
استخدمت toFixed وMath.ceil وMath.max :: /toFixed\s*\(\s*2\s*\)/.test(src.js) && /Math\.ceil/.test(src.js) && /Math\.max/.test(src.js)
---solution
const price = 19.987;

const shown = price.toFixed(2);
const up = Math.ceil(4.1);
const biggest = Math.max(3, 9, 4);
---hint
`price.toFixed(2)` و`Math.ceil(4.1)` و`Math.max(3, 9, 4)`.
:::

:::try js title="زهرة النرد" h=240
اعمل متغيّر `dice` فيه **رقم صحيح عشوائي من ١ لـ ٦** بالصيغة اللي اتعلّمناها، واطبعه.
---starter
// dice

// اطبعه
---tests
dice رقم صحيح بين 1 و 6 :: Number.isInteger(ev('dice')) && ev('dice') >= 1 && ev('dice') <= 6
استخدمت Math.random وMath.floor :: /Math\.random\s*\(\s*\)/.test(src.js) && /Math\.floor\s*\(/.test(src.js)
الصيغة بتضرب في 6 وتزوّد 1 :: /\*\s*6\s*\)\s*\+\s*1/.test(src.js)
اتطبع نفس القيمة :: logs.length >= 1 && Number(logs[logs.length - 1]) === ev('dice')
---solution
const dice = Math.floor(Math.random() * 6) + 1;

console.log(dice);
---hint
`Math.floor(Math.random() * 6) + 1` والنتيجة بتتحط في `dice`.
:::

## 🔍 أخطاء شائعة

### ١) جمع قيم الفورم من غير تحويل

```js bad
const a = "10";
const b = "5";
console.log(a + b);
```

```js good
const a = Number("10");
const b = Number("5");
console.log(a + b);
```

### ٢) مقارنة NaN بـ `===`

```js bad
if (x === NaN) { }
```

```js good
if (Number.isNaN(x)) { }
```

### ٣) نسيان إن `toFixed` بترجّع نص

```js bad
const total = (19.987).toFixed(2) + 1;
```

```js good
const total = Number((19.987).toFixed(2)) + 1;
```

الأولى بتدّي `"19.991"` (لصق نصوص)، والتانية `20.99`.

### ٤) مقارنة أرقام عشرية بـ `===`

```js bad
console.log(0.1 + 0.2 === 0.3);
```

```js good
console.log(Math.abs(0.1 + 0.2 - 0.3) < 0.0001);
```

### ٥) نسيان `+ 1` في الرقم العشوائي

```js bad
const dice = Math.floor(Math.random() * 6);
```

```js good
const dice = Math.floor(Math.random() * 6) + 1;
```

الأولى بتدّي `0` لـ `5`، مفيش `6` أبداً.

## ✅ ملخص

+ **`Number("42")`**: تحويل صارم (النص فاضي = `0`، وأي حاجة غريبة = `NaN`).
+ **`parseInt` / `parseFloat`**: بياخدوا الرقم من أول النص ("42px" ← 42).
+ **`NaN`** مش بيساوي حاجة (حتى نفسه): اتأكد بـ `Number.isNaN(x)`.
+ القسمة على صفر = **`Infinity`** (من غير خطأ).
+ **`toFixed(n)`** تقرّب وترجّع **نص**. و**`Math`**: `round` `floor` `ceil` `trunc` `abs` `max` `min` `pow` `sqrt`.
+ **رقم عشوائي**: `Math.floor(Math.random() * (max - min + 1)) + min`.
+ الكسور العشرية مش دقيقة (`0.1 + 0.2`): قرّب أو احسب بأصغر وحدة.

## quiz

### إيه ناتج `Number("12px")`؟
- [ ] `12`
- [ ] `0`
- [x] `NaN`
- [ ] `"12"`

`Number()` صارمة: أي حرف غريب يخلّي النتيجة `NaN`. لو عايز `12` استخدم `parseInt("12px")`.

### إزاي تتأكد إن `x` هي `NaN`؟
- [ ] `x === NaN`
- [x] `Number.isNaN(x)`
- [ ] `x == "NaN"`
- [ ] `typeof x === "NaN"`

`NaN` مش بتساوي أي حاجة حتى نفسها، فالمقارنة المباشرة دايماً `false`. استخدم `Number.isNaN`.

### إيه ناتج `console.log((7.456).toFixed(1))`؟
- [ ] `7` كرقم
- [x] `"7.5"` كنص
- [ ] `7.5` كرقم
- [ ] `7.4`

`toFixed(1)` بتقرّب لخانة عشرية واحدة (`7.5`) وبترجّعها **نص**.

### إيه ناتج `Math.floor(4.9)` و`Math.ceil(4.1)`؟
- [ ] `5` و`4`
- [ ] `4` و`4`
- [x] `4` و`5`
- [ ] `5` و`5`

`floor` بتقرّب **لتحت** دايماً، و`ceil` بتقرّب **لفوق** دايماً.

### أنهي سطر بيدّي رقم صحيح عشوائي من ١ لـ ١٠؟
- [ ] `Math.random() * 10`
- [ ] `Math.floor(Math.random() * 10)`
- [x] `Math.floor(Math.random() * 10) + 1`
- [ ] `Math.round(Math.random() * 100)`

`Math.random() * 10` يدّي ٠ لحد أقل من ١٠، و`floor` تدّي `0` لـ `9`، و`+ 1` تحوّلها لـ `1` لـ `10`.
