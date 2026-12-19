---
id: strings
type: lesson
title: النصوص (Strings)
summary: بتتقن التعامل مع النصوص: القوالب بالـ backticks وإدخال المتغيّرات، وطول النص والوصول لحرف، وأهم الدوال زي slice وincludes وsplit وtrim وreplace وpadStart.
time: 26
level: مبتدئ
tags: strings, template-literals, slice, split, trim, replace, includes
---

## 🧭 فكرة الدرس

أي موقع بتفتحه مليان نصوص: أسماء مستخدمين، رسايل، عناوين، إيميلات، تعليقات. ومعظم شغل البرمجة هو **تقطيع النصوص وتنضيفها ودمجها**. JavaScript فيها صندوق أدوات كامل للنصوص، وهتستخدمه كل يوم.

> [!analogy] التشبيه
> النص زي **عقد من الخرز**، كل حرف خرزة ليها رقم ترتيب. تقدر تعدّ الخرز، تاخد خرزة معيّنة، تقصّ جزء من العقد، تدوّر على لون، أو تغيّر لون خرزة وتعمل عقد جديد (من غير ما تبوّظ القديم).

## 🧵 ١) القوالب النصيّة (Template Literals)

لدمج متغيّرات في نص، الطريقة القديمة بالـ `+` مزعجة:

```js
const name = "نور";
const age = 25;
console.log("اسمي " + name + " وعمري " + age + " سنة");
```

الطريقة الحديثة: استخدم **علامة الـ backtick** (الزرار اللي فوق Tab على كيبورد إنجليزي) مع `${ }` لأي متغيّر أو حساب:

```js
const name = "نور";
const age = 25;
console.log(`اسمي ${name} وعمري ${age} سنة`);
console.log(`بعد ٥ سنين: ${age + 5}`);
```

```out
اسمي نور وعمري 25 سنة
بعد ٥ سنين: 30
```

أي حاجة جوه `${ }` بتتحسب وتتحط في النص. والقوالب بتسمح بـ**أكتر من سطر** من غير حاجة خاصة:

```js
const poem = `السطر الأول
السطر التاني`;
console.log(poem);
```

> [!key] استخدم backticks دايماً لما تدمج متغيّرات
> أسهل في القراءة وأقل أخطاء (مفيش `+` ولا مسافات ناسيها).

## 📏 ٢) الطول والوصول للحروف

```js
const word = "JavaScript";
console.log(word.length);    // عدد الحروف
console.log(word[0]);        // أول حرف (العدّ بيبدأ من ٠!)
console.log(word[4]);
console.log(word.at(-1));    // آخر حرف
```

```out
10
J
S
t
```

- **`.length`**: عدد الحروف (بدون أقواس).
- **`[رقم]`**: الحرف في المكان ده. **العدّ بيبدأ من صفر**، فأول حرف `[0]` وآخر حرف `[length - 1]`.
- **`.at(-1)`**: الحرف الأخير بسهولة. `-2` قبل الأخير وهكذا.

## 🛠️ ٣) دوال النصوص المهمة

الدوال دي بتاخد النص وترجّع **نص جديد** (أو نتيجة)، **من غير ما تغيّر الأصل**. النصوص في JavaScript **ثابتة (immutable)**.

### الحروف والمسافات

```js
const s = "  Hello World  ";
console.log(s.toUpperCase());
console.log(s.toLowerCase());
console.log(s.trim());
```

```out
  HELLO WORLD  
  hello world  
Hello World
```

`trim()` بتشيل المسافات من أول النص وآخره. ضرورية لتنضيف اللي المستخدم يكتبه.

### البحث

```js
const text = "تعلّم JavaScript من الصفر";
console.log(text.includes("JavaScript"));
console.log(text.startsWith("تعلّم"));
console.log(text.endsWith("الصفر"));
console.log(text.indexOf("Java"));
```

```out
true
true
true
5
```

- `includes(x)`: هل النص فيه `x`؟
- `startsWith` و`endsWith`: بيبدأ أو بينتهي بـ؟
- `indexOf(x)`: مكان أول ظهور (أو `-1` لو مش موجود).

### القص: slice

`slice(من, لحد)` بتاخد جزء. الـ«لحد» **مش داخل**:

```js
const w = "JavaScript";
console.log(w.slice(0, 4));
console.log(w.slice(4));
console.log(w.slice(-6));
```

```out
Java
Script
Script
```

### التقسيم والدمج: split

`split(فاصل)` بتقطّع النص لـ**مصفوفة** (هنتعلّمها بعد شوية):

```js
console.log("تفاح,موز,برتقال".split(","));
console.log("نور سامي".split(" "));
```

```out
["تفاح","موز","برتقال"]
["نور","سامي"]
```

### الاستبدال: replace

```js
const t = "أنا بحب القهوة، والقهوة بتحبني";
console.log(t.replace("القهوة", "الشاي"));
console.log(t.replaceAll("القهوة", "الشاي"));
```

```out
أنا بحب الشاي، والقهوة بتحبني
أنا بحب الشاي، والشاي بتحبني
```

`replace` بتغيّر **أول** ظهور بس، و`replaceAll` بتغيّر **كل** الظهورات.

### التكرار والحشو

```js
console.log("ha".repeat(3));
console.log("7".padStart(3, "0"));
console.log("7".padEnd(3, "*"));
```

```out
hahaha
007
7**
```

`padStart` مفيدة لأرقام بصفر قدّامها زي `007` وتنسيق الساعات `09:05`.

## 🔗 ٤) تسلسل الدوال (Chaining)

بما إن كل دالة بترجّع نص، تقدر **تسلسلهم** ورا بعض:

```js
const email = "  NOUR@Example.COM ";
const clean = email.trim().toLowerCase();
console.log(clean);
```

```out
nour@example.com
```

وده مثال حي: اكتب في الخانة وشوف النص بيتنضّف:

```html live h=210
<input id="inp" value="  أهلاً   ">
<p id="out"></p>
<script>
  const inp = document.getElementById("inp");
  const out = document.getElementById("out");
  inp.addEventListener("input", function () {
    out.textContent =
      "[" + inp.value.trim() + "] عدد الحروف: " + inp.value.trim().length;
  });
  inp.dispatchEvent(new Event("input"));
</script>
```

## ↩️ ٥) الحروف الخاصة (Escape)

بعض الحروف ليها شكل خاص جوه النص بعلامة `\`:

```js
console.log("سطر\nسطر جديد");
console.log("قال \"أهلاً\"");
console.log('الـ \\ علامة خاصة');
```

```out
سطر
سطر جديد
قال "أهلاً"
الـ \ علامة خاصة
```

- `\n` ← سطر جديد.
- `\"` و`\'` ← علامة اقتباس جوه نص بنفس نوعها.
- `\\` ← علامة `\` نفسها.

## 🛠️ جرّب بنفسك

:::try js title="جملة بقالب" h=240
عندك اسم وعمر. استخدم **قالب نصّي (backticks)** واعمل متغيّر `msg` بالجملة دي بالظبط:

`اسمي نور وعمري 25 سنة`

اجعل الاسم والعمر **من المتغيّرات** مش مكتوبين بإيدك، واطبع `msg`.
---starter
const name = "نور";
const age = 25;

// اعمل msg بقالب نصي

// اطبعه
---tests
msg = اسمي نور وعمري 25 سنة :: ev('msg') === 'اسمي نور وعمري 25 سنة'
استخدمت backticks و${} :: /`[^`]*\$\{[^}]+\}[^`]*`/.test(src.js)
اتطبع msg :: logs.length >= 1 && logs[logs.length - 1].trim() === 'اسمي نور وعمري 25 سنة'
---solution
const name = "نور";
const age = 25;

const msg = `اسمي ${name} وعمري ${age} سنة`;

console.log(msg);
---hint
اكتب الجملة بين علامتي backtick، وحط المتغيّرين جواها بالشكل `${name}` و`${age}`، وبعدين `console.log(msg);`.
:::

:::try js title="تنضيف الإيميل" h=300
المستخدم كتب إيميله بشكل مبوّظ: `const email = "  Nour.Sami@Example.com  ";`

اعمل متغيّرين:

1. `clean`: الإيميل بعد شيل المسافات وتحويله لحروف صغيرة.
2. `domain`: اسم الدومين بس (اللي بعد `@`): `example.com`. (تلميح: `split("@")` أو `slice` مع `indexOf`).
---starter
const email = "  Nour.Sami@Example.com  ";

// clean

// domain
---tests
clean = nour.sami@example.com :: ev('clean') === 'nour.sami@example.com'
domain = example.com :: ev('domain') === 'example.com'
استخدمت trim وtoLowerCase :: /trim\s*\(/.test(src.js) && /toLowerCase\s*\(/.test(src.js)
---solution
const email = "  Nour.Sami@Example.com  ";

const clean = email.trim().toLowerCase();
const domain = clean.split("@")[1];
---hint
`email.trim().toLowerCase()` تدّيك `clean`. وبعدين `clean.split("@")` بترجّع مصفوفة، والعنصر رقم `[1]` هو الدومين.
:::

:::try js title="رقم الفاتورة" h=260
عندك رقم فاتورة `const id = 7;`. اعمل:

1. `code`: رقم الفاتورة بعد ما يتحوّل لنص من **٤ خانات** بأصفار قدّامه: `0007` (استخدم `String(id)` و`padStart`).
2. `line`: خط فاصل من **١٠ علامات** `=`: `==========` (استخدم `repeat`).
---starter
const id = 7;

// code

// line
---tests
code = 0007 :: ev('code') === '0007'
line عشر علامات = :: ev('line') === '=========='
استخدمت padStart وrepeat :: /padStart\s*\(/.test(src.js) && /repeat\s*\(/.test(src.js)
---solution
const id = 7;

const code = String(id).padStart(4, "0");
const line = "=".repeat(10);
---hint
`String(id).padStart(4, "0")` و`"=".repeat(10)`.
:::

## 🔍 أخطاء شائعة

### ١) نسيان إن العدّ بيبدأ من صفر

```js bad
const w = "Hello";
console.log(w[5]);
```

```js good
const w = "Hello";
console.log(w[w.length - 1]);
```

`w[5]` بيرجّع `undefined` لأن آخر حرف في ٥ حروف رقمه `4`.

### ٢) افتراض إن الدالة بتغيّر النص الأصلي

```js bad
let name = "nour";
name.toUpperCase();
console.log(name);
```

```js good
let name = "nour";
name = name.toUpperCase();
console.log(name);
```

النصوص ثابتة: الدالة بترجّع نص **جديد**، ولازم تحطّه في متغيّر.

### ٣) نسيان الأقواس في الدوال و `length`

```js bad
console.log(word.length());
console.log(word.toUpperCase);
```

```js good
console.log(word.length);
console.log(word.toUpperCase());
```

`length` خاصية (من غير أقواس)، و`toUpperCase` دالة (بأقواس).

### ٤) استخدام replace وتوقّع تغيير الكل

```js bad
"a-b-c".replace("-", " ");
```

```js good
"a-b-c".replaceAll("-", " ");
```

## ✅ ملخص

+ استخدم **القوالب النصيّة** (backticks مع `${}`) لدمج المتغيّرات في النص.
+ **`.length`** للطول، و**`[i]`** و**`.at(i)`** للحرف (العدّ من صفر).
+ النصوص **ثابتة**: الدوال بترجّع نص جديد ولازم تحفظه.
+ **التنضيف**: `trim()` و`toLowerCase()` و`toUpperCase()`.
+ **البحث**: `includes` و`startsWith` و`endsWith` و`indexOf`.
+ **القص**: `slice(من, لحد)`. **التقسيم**: `split`. **الاستبدال**: `replace` / `replaceAll`.
+ **الحشو والتكرار**: `padStart` و`padEnd` و`repeat`.
+ تقدر **تسلسل** الدوال: `s.trim().toLowerCase()`.

## quiz

### إيه ناتج الكود ده؟
```js
const n = "Nour";
console.log(`Hi ${n}!`);
```
- [ ] `Hi ${n}!`
- [x] `Hi Nour!`
- [ ] `Hi n!`
- [ ] خطأ

جوه الـ backticks، `${n}` بتتبدّل بقيمة المتغيّر. ولو استخدمت علامات اقتباس عادية مش هتتبدّل.

### إيه ناتج `"JavaScript".slice(0, 4)`؟
- [ ] `JavaS`
- [x] `Java`
- [ ] `avaS`
- [ ] `Script`

`slice(0, 4)` بتاخد الحروف من المكان ٠ **لحد** المكان ٤ (من غير الرابع)، يعني أول ٤ حروف.

### إيه ناتج `"Hello"[1]`؟
- [ ] `H`
- [x] `e`
- [ ] `l`
- [ ] `o`

العدّ بيبدأ من صفر: `[0]` = `H` و`[1]` = `e`.

### إيه ناتج الكود ده؟
```js
let s = "abc";
s.toUpperCase();
console.log(s);
```
- [ ] `ABC`
- [x] `abc`
- [ ] `undefined`
- [ ] خطأ

النصوص ثابتة. `toUpperCase()` بترجّع نص جديد لكن إحنا مخزّنّاهوش، فالأصلي زي ما هو.

### أنهي دالة بتغيّر **كل** ظهورات كلمة في النص؟
- [ ] `replace`
- [x] `replaceAll`
- [ ] `slice`
- [ ] `indexOf`

`replace` بتغيّر أول ظهور بس، و`replaceAll` بتغيّر الكل.
