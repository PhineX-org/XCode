---
id: function-expressions-arrows
type: lesson
title: الدوال كقيم والـ Arrow Functions
summary: بتفهم إن الدالة قيمة تتخزّن في متغيّر، وبتتعلّم function expression والـ arrow function بكل صيغها، والـ IIFE، والفرق بين التعريف والتعبير في الـ hoisting.
time: 24
level: مبتدئ
tags: arrow-functions, function-expressions, iife, hoisting, first-class
---

## 🧭 فكرة الدرس

في JavaScript الدالة مش حاجة خاصة منعزلة، هي **قيمة زيها زي الرقم والنص**. تقدر تحطّها في متغيّر، وتبعتها لدالة تانية، وترجّعها من دالة. اللغات اللي بتسمح بكده بنقول عليها إن الدوال فيها «مواطن درجة أولى» (First-class). وده السر ورا أغلب الكود الحديث.

> [!analogy] التشبيه
> الدالة زي **وصفة مكتوبة على ورقة**. تقدر تحط الورقة في درج (متغيّر)، تدّيها لصاحبك (تبعتها كمدخل)، أو تعمل ورقة جديدة وتديهالك (ترجّعها). والكلام ده كله من غير ما تطبخ. الطبخ (التنفيذ) بيحصل لما تقول «نفّذ الوصفة» (الاستدعاء بالأقواس).

الدرس ده فيه ٣ حاجات:

- **Function Expression**: الدالة اللي بتتحط في متغيّر.
- **Arrow Function**: صيغة مختصرة وحديثة.
- **IIFE**: دالة بتتنفّذ فوراً.

## 📦 ١) Function Expression

بدل ما نعرّف الدالة بالاسم، نكتبها **كقيمة** ونحطّها في متغيّر:

```js
const add = function (a, b) {
  return a + b;
};

console.log(add(2, 3));
console.log(typeof add);
```

```out
5
function
```

الدالة هنا من غير اسم (**anonymous**) واتحطّت في الثابت `add`. وبننادي عليها بالاسم زي أي دالة. ولاحظ الفاصلة المنقوطة `;` بعد `}` لأنها جزء من سطر التعيين.

وبما إنها قيمة، تقدر تغيّر المتغيّر أو تنقلها:

```js
const sayHi = function () { return "أهلاً"; };
const copy = sayHi;
console.log(copy());
```

```out
أهلاً
```

## ➡️ ٢) Arrow Functions

الصيغة الحديثة المختصرة (ES6). بدل كلمة `function` بنكتب سهم `=>`:

```js
const add = (a, b) => {
  return a + b;
};
```

وبتقصّر أكتر حسب الحالة:

### لو الجسم تعبير واحد: امسح `{ }` و`return`

```js
const add = (a, b) => a + b;
console.log(add(2, 3));
```

```out
5
```

السطر `a + b` هو **الناتج** تلقائياً (return ضمني).

### لو معامل واحد: امسح الأقواس

```js
const double = n => n * 2;
console.log(double(7));
```

```out
14
```

### لو مفيش معاملات: أقواس فاضية

```js
const hello = () => "أهلاً";
console.log(hello());
```

### لو الجسم أكتر من سطر: رجّع `{ }` و`return`

```js
const bmi = (weight, height) => {
  const h = height / 100;
  return (weight / (h * h)).toFixed(1);
};
console.log(bmi(70, 175));
```

```out
22.9
```

### لو بترجّع كائن (Object): حطّه بين أقواس

```js
const makeUser = name => ({ name: name, active: true });
console.log(makeUser("نور"));
```

```out
{"name":"نور","active":true}
```

من غير الأقواس `( )`، JavaScript بتفتكر `{` بداية جسم الدالة مش كائن.

:::terms
الصيغة الكاملة :: `(a, b) => { return a + b; }`
تعبير واحد :: `(a, b) => a + b`
معامل واحد :: `n => n * 2`
من غير معاملات :: `() => 42`
بترجّع كائن :: `() => ({ a: 1 })`
:::

> [!key] إمتى أستخدم الـ arrow؟
> في الدوال **القصيرة** والـ callbacks (هنشوفها في درس بعد ده). وعلى مستوى أعلى، الـ arrow بتتصرّف بشكل مختلف مع `this` (هنشوفه في وحدة الكائنات). دلوقتي: لو الدالة قصيرة، arrow. ولو دالة كبيرة مسمّاة، `function` عادية برضه ممتازة.

## 🪂 ٣) الـ Hoisting: التعريف مقابل التعبير

في فرق مهم بين النوعين. **تعريف الدالة** (`function name() {}`) بيتم «رفعه» لأول الملف، فتقدر تناديها **قبل** ما تكتبها:

```js
console.log(square(4));

function square(n) {
  return n * n;
}
```

```out
16
```

لكن **function expression** و**arrow** مرتبطين بمتغيّر (`const`)، والمتغيّر مش متاح **قبل** سطره:

```js
console.log(cube(2));

const cube = n => n ** 3;
```

```out
ReferenceError: Cannot access 'cube' before initialization
```

> [!tip] القاعدة العملية
> عرّف الدالة **قبل** ما تستخدمها، وهتتجنّب المشكلة في الاتنين.

## ⚡ ٤) الـ IIFE: دالة بتتنفّذ فوراً

أحياناً عايز تنفّذ كود مرة واحدة في مكان معزول. بتكتب الدالة بين أقواس وتناديها فوراً بـ `()`:

```js
(function () {
  const secret = "جوّه بس";
  console.log("اتنفّذت فوراً");
})();

(() => {
  console.log("وده arrow IIFE");
})();
```

```out
اتنفّذت فوراً
وده arrow IIFE
```

الاسم **IIFE** اختصار «Immediately Invoked Function Expression». الفايدة: المتغيّرات اللي جواها **مش بتظهر** برّا (مفيش تلويث للـ scope العام). كانت مشهورة قبل ما يبقى فيه modules.

وده مثال حي: دوال arrow بتحوّل الأرقام:

```html live h=170
<p id="out" style="font-size:1.2rem;line-height:2"></p>
<script>
  const toC = f => ((f - 32) * 5 / 9).toFixed(1);
  const toF = c => (c * 9 / 5 + 32).toFixed(1);
  document.getElementById("out").innerHTML =
    "100°F = " + toC(100) + "°C<br>" + "37°C = " + toF(37) + "°F";
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="حوّل لـ arrow" h=300
عندك ٣ دوال مكتوبة بالطريقة القديمة. حوّلهم لـ **arrow functions** بنفس الأسماء والسلوك:

- `double(n)`: بترجّع الرقم × 2
- `square(n)`: بترجّع الرقم × نفسه
- `add(a, b)`: بترجّع المجموع
---starter
const double = function (n) {
  return n * 2;
};

const square = function (n) {
  return n * n;
};

const add = function (a, b) {
  return a + b;
};
---tests
double(4) = 8 :: ev('double(4)') === 8
square(5) = 25 :: ev('square(5)') === 25
add(2, 3) = 5 :: ev('add(2, 3)') === 5
كلهم arrow :: (src.js.match(/=>/g) || []).length >= 3 && !/\bfunction\b/.test(src.js)
---solution
const double = n => n * 2;
const square = n => n * n;
const add = (a, b) => a + b;
---hint
`const double = n => n * 2;` و`const square = n => n * n;` و`const add = (a, b) => a + b;`
:::

:::try js title="IIFE" h=220
اكتب **IIFE** (دالة بتتنفّذ فوراً) تطبع الجملة `اتنفّذت فوراً` مرة واحدة. استخدم arrow أو function عادية.
---starter
// اكتب IIFE هنا
---tests
اتطبعت الجملة مرة واحدة :: logs.length === 1 && logs[0].trim() === 'اتنفّذت فوراً'
فيه دالة بتتنادى فوراً :: /\)\s*\(\s*\)/.test(src.js)
مفيش أخطاء :: errors.length === 0
---solution
(() => {
  console.log("اتنفّذت فوراً");
})();
---hint
`(() => { console.log("اتنفّذت فوراً"); })();` الدالة كلها بين أقواس وبعدها `()`.
:::

:::try js title="مصيدة الـ Hoisting" h=240
الكود ده بيدّي `ReferenceError`. صلّحه (من غير ما تغيّر نوع الدالة لـ expression تاني) علشان يطبع `16`:
---starter
console.log(square(4));

const square = n => n * n;
---tests
مفيش أخطاء :: errors.length === 0
اتطبع 16 :: logs.length === 1 && logs[0].trim() === '16'
square لسه شغّالة :: ev('square(3)') === 9
---solution
const square = n => n * n;

console.log(square(4));
---hint
الدالة لازم تتعرّف **قبل** ما تتنادى. حط سطر `const square` فوق `console.log`.
:::

## 🔍 أخطاء شائعة

### ١) نسيان الأقواس عند إرجاع كائن في arrow

```js bad
const makeUser = name => { name: name };
```

```js good
const makeUser = name => ({ name: name });
```

الأولى بتعتبر `{ }` جسم دالة، فمفيش return وبترجّع `undefined`.

### ٢) استخدام `{ }` من غير `return`

```js bad
const add = (a, b) => { a + b };
```

```js good
const add = (a, b) => { return a + b; };
const add2 = (a, b) => a + b;
```

مع `{ }` لازم `return` صريح.

### ٣) استدعاء function expression قبل تعريفها

```js bad
hello();
const hello = () => console.log("أهلاً");
```

```js good
const hello = () => console.log("أهلاً");
hello();
```

### ٤) نسيان `()` في آخر الـ IIFE

```js bad
(() => { console.log("هنا"); });
```

```js good
(() => { console.log("هنا"); })();
```

الأولى بتعرّف الدالة بس من غير تنفيذ.

## ✅ ملخص

+ الدالة **قيمة**: تتحط في متغيّر وتتنقل وتتبعت.
+ **Function Expression**: `const f = function () { ... };`
+ **Arrow**: `(a, b) => a + b`. من غير `{ }` الناتج تلقائي، ومع `{ }` لازم `return`. معامل واحد من غير أقواس. لإرجاع كائن حطّه بين `( )`.
+ **التعريف** (`function f() {}`) بيتم رفعه ويتنادى قبل مكانه. **التعبير والـ arrow** لأ.
+ **IIFE**: `(() => { ... })();` بتتنفّذ فوراً وبتعزل المتغيّرات.

## quiz

### إيه ناتج الكود ده؟
```js
const f = n => n + 1;
console.log(f(4));
```
- [ ] `n + 1`
- [x] `5`
- [ ] `undefined`
- [ ] خطأ

الـ arrow من غير `{ }` بترجّع التعبير تلقائياً: `4 + 1 = 5`.

### إيه الغلطة؟
```js
const sum = (a, b) => { a + b };
console.log(sum(1, 2));
```
- [ ] مفيش غلطة، بيطبع `3`
- [x] بيطبع `undefined` لأن مفيش `return` مع `{ }`
- [ ] خطأ في الصياغة
- [ ] بيطبع `NaN`

لما تستخدم `{ }` في الـ arrow لازم تكتب `return` صراحةً.

### أنهي كود بيشتغل من غير خطأ؟
- [ ] `hi(); const hi = () => console.log(1);`
- [x] `hi(); function hi() { console.log(1); }`
- [ ] `const hi = () => 1; hi;`
- [ ] `hi(); let hi = function () {};`

تعريف الدالة (`function hi() {}`) بيتم رفعه فتتنادى قبل مكانه. أما `const` و`let` فلأ.

### الـ IIFE هي؟
- [ ] دالة بتتنادى كذا مرة
- [x] دالة بتتنفّذ فور تعريفها
- [ ] دالة من غير معاملات
- [ ] دالة بترجّع دالة

IIFE اختصار Immediately Invoked Function Expression.

### إزاي تكتب arrow بترجّع كائن `{ ok: true }` صح؟
- [ ] `() => { ok: true }`
- [x] `() => ({ ok: true })`
- [ ] `() => return { ok: true }`
- [ ] `function => { ok: true }`

لازم الأقواس `( )` علشان JavaScript تفهم إن `{ }` كائن مش جسم دالة.
