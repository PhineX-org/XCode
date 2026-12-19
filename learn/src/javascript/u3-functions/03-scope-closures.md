---
id: scope-closures
type: lesson
title: النطاق (Scope) والـ Closures
summary: بتفهم أماكن الرؤية للمتغيّرات (global وfunction وblock)، وسلسلة البحث عن المتغيّر، وسلوك var وlet وconst، وإزاي الـ closure بتخلّي الدالة تفتكر متغيّرات اتعرّفت برّاها.
time: 28
level: متوسط
tags: scope, closures, hoisting, var, let, const, shadowing
---

## 🧭 فكرة الدرس

مش كل متغيّر تعمله تشوفه من أي مكان في الكود. كل متغيّر ليه **نطاق (Scope)**: «المنطقة اللي ينفع تستخدمه فيها». وفهم الـ Scope هو الفرق بين كود بيشتغل وكود بيدّيك `ReferenceError` من غير ما تفهم ليه. وبعدها هنفهم فكرة جميلة اسمها **Closure**: إزاي دالة «تفتكر» المتغيّرات اللي كانت حواليها وقت ما اتعملت، حتى بعد ما الدالة الأم تخلص.

> [!analogy] التشبيه
> تخيّل **مبنى بأدوار وأوض**. اللي في الأوضة يشوف حاجات أوضته **وكمان** حاجات الممر والمبنى كله، لكن اللي في الممر مايشوفش جوه الأوضة المقفولة. كل أوضة نطاق، والنطاقات متداخلة. والـ Closure زي **موظف بياخد معاه دفتر الأوضة** وهو خارج: حتى بعد ما يسيبها، الدفتر معاه.

## 🌍 ١) أنواع النطاقات

### النطاق العام (Global)

المتغيّرات المعرّفة برّا أي دالة أو block. **بتتشاف من كل مكان**:

```js
const appName = "X Code";

function show() {
  console.log(appName);   // شايفه
}
show();
console.log(appName);     // شايفه
```

```out
X Code
X Code
```

### نطاق الدالة (Function Scope)

المتغيّر المعرّف جوه دالة **بيعيش جواها بس**:

```js
function calc() {
  const secret = 42;
  return secret * 2;
}

console.log(calc());
console.log(secret);
```

```out
84
ReferenceError: secret is not defined
```

### نطاق البلوك (Block Scope)

أي `{ }` (جوه `if` أو `for` أو حتى لوحدها) بتعمل نطاق جديد لـ **`let` و`const`**:

```js
if (true) {
  let inside = "جوه البلوك";
  const alsoInside = 1;
  console.log(inside);
}
console.log(inside);
```

```out
جوه البلوك
ReferenceError: inside is not defined
```

> [!key] ده سبب إننا بنفضّل let و const
> `let` و`const` **block-scoped**: بيعيشوا جوه أقرب `{ }` بس. والـ `var` القديمة **function-scoped**: بتتسرّب برّا البلوك، وده بيسبب أخطاء صعبة.

```js
if (true) {
  var leaked = "اتسرّبت";
}
console.log(leaked);

for (var i = 0; i < 3; i++) { }
console.log(i);
```

```out
اتسرّبت
3
```

شفت؟ `leaked` و`i` لسه موجودين برّا البلوك. دي مصدر بجّات كتير، وده السبب في إننا بنتجنّب `var`.

## 🔗 ٢) سلسلة النطاقات (Scope Chain)

لما تستخدم متغيّر، JavaScript بتدوّر عليه **من النطاق الحالي لبرّه خطوة خطوة**: أول في النطاق الحالي، وبعدين اللي حواليه، لحد النطاق العام. أول ما تلاقيه بتوقف:

```js
const level = "عام";

function outer() {
  const level = "الخارجية";

  function inner() {
    console.log(level);
  }
  inner();
}

outer();
```

```out
الخارجية
```

`inner` بتدوّر على `level` في نطاقها، مالقتهوش، فطلعت لـ `outer` ولقت `"الخارجية"` وقفت. أما `"عام"` **اتخفّت** (اتظلّلت) بالمتغيّر الأقرب. ده اسمه **Shadowing** (التظليل).

> [!warn] الاتجاه واحد
> الداخل يشوف الخارج، لكن **الخارج مايشوفش الداخل**. وده منطقي: مين اللي في الممر يعرف اللي في الأوضة.

## 🏗️ ٣) الـ Hoisting (الرفع)

JavaScript بتقرا الكود مرتين: مرة تسجّل التعريفات، ومرة تنفّذ. فكأنها «بترفع» التعريفات لأول نطاقها. بس النتيجة مختلفة حسب النوع:

```js
console.log(a);
var a = 5;

console.log(typeof f);
function f() {}
```

```out
undefined
function
```

- **`var`**: بيتم رفع التعريف وقيمته `undefined` لحد سطر التعيين (مفاجأة).
- **`function name() {}`**: بيتم رفعها **كاملة** ومتاحة من أول النطاق.
- **`let` و`const`**: بيتم رفعهم لكن **مش متاحين** قبل سطرهم (منطقة اسمها Temporal Dead Zone) فبتدّي `ReferenceError`.

```js
console.log(b);
let b = 5;
```

```out
ReferenceError: Cannot access 'b' before initialization
```

القاعدة البسيطة: **عرّف المتغيّر قبل استخدامه** وخلّيك مع `let` و`const`.

## 🎒 ٤) الـ Closure: الدالة اللي بتفتكر

الدالة اللي بتتعرّف **جوه** دالة تانية بتفضل شايفة متغيّرات الدالة الأم، **حتى بعد ما الأم تخلص**. ده اسمه **Closure** (الإغلاق):

```js
function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counterA = makeCounter();
console.log(counterA());
console.log(counterA());
console.log(counterA());

const counterB = makeCounter();
console.log(counterB());
```

```out
1
2
3
1
```

اتأمل الحكاية:

:::steps
`makeCounter()` اتنفّذت :: عملت متغيّر `count = 0` ورجّعت دالة، وبعدين `makeCounter` **خلصت**.
الدالة الراجعة :: لسه **شايفة** `count` رغم إن النطاق اللي اتعمل فيه خلص. هي «فاتحة» معاها نسخة من بيئتها: ده الـ closure.
كل استدعاء لـ `counterA()` :: بيزوّد نفس الـ `count` (مش بيبدأ من صفر).
`counterB` :: اتعمل من استدعاء تاني لـ `makeCounter` فليه **`count` خاص بيه**. العدّادين مستقلين.
:::

الأهمية: `count` **محمي**. مفيش أي كود برّا يقدر يغيّره بشكل مباشر، غير من خلال الدالة. ده بيدّيك **بيانات خاصة (private)**.

### دالة بتولّد دوال

نفس الفكرة بتتستخدم لعمل دوال مخصّصة:

```js
function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

const add5 = makeAdder(5);
const add10 = makeAdder(10);

console.log(add5(3));
console.log(add10(3));
```

```out
8
13
```

كل دالة «فاكرة» الـ `x` بتاعها (٥ و١٠).

وده مثال حي: عدّاد بزرار، والـ closure بتحفظ العدد:

```html live h=170
<button id="btn">زوّد</button>
<p id="out" style="font-size:1.6rem">0</p>
<script>
  function makeCounter() {
    let count = 0;
    return () => ++count;
  }
  const next = makeCounter();
  document.getElementById("btn").addEventListener("click", () => {
    document.getElementById("out").textContent = next();
  });
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="صلّح مشكلة الـ scope" h=260
الكود ده بيدّي `ReferenceError`. صلّحه علشان يطبع `مرحباً` من غير ما تغيّر السطر الأخير (`console.log(message)`):
---starter
if (true) {
  const message = "مرحباً";
}

console.log(message);
---tests
مفيش أخطاء :: errors.length === 0
اتطبع مرحباً :: logs.length === 1 && logs[0].trim() === 'مرحباً'
السطر الأخير زي ما هو :: /console\.log\(\s*message\s*\)/.test(src.js)
مستخدمتش var :: !/\bvar\b/.test(src.js)
---solution
let message;
if (true) {
  message = "مرحباً";
}

console.log(message);
---hint
اعمل المتغيّر `message` **برّا** الـ `if` بـ `let message;` وجوه الـ `if` اديله القيمة بس.
:::

:::try js title="العدّاد المحمي" h=300
اكتب دالة `makeCounter()` بترجّع دالة. كل مرة تتنادى الدالة الراجعة بتزوّد عدّاد **داخلي** واحد وترجّعه (`1` ثم `2` ثم `3`). وكل `makeCounter()` تدّي عدّاد مستقل.
---starter
// اكتب makeCounter هنا

---tests
بتعدّ 1 2 3 :: return ev('(() => { const c = makeCounter(); c(); c(); return c(); })()') === 3
أول مرة 1 :: ev('makeCounter()()') === 1
عدّادين مستقلين :: return ev('(() => { const a = makeCounter(), b = makeCounter(); a(); a(); return b(); })()') === 1
مفيش متغيّر عام للعدّ :: typeof ev('typeof count') === 'string' && ev('typeof count') === 'undefined'
---solution
function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
---hint
جوه `makeCounter` اعمل `let count = 0;` وارجّع دالة بتعمل `count++` وترجّع `count`.
:::

:::try js title="مصنع الدوال" h=300
اكتب دالة `makeMultiplier(factor)` بترجّع **دالة** بتضرب أي رقم في `factor`. وبعدين اعمل منها `double` (×2) و`triple` (×3).
---starter
// makeMultiplier

// double و triple

---tests
double(5) = 10 :: ev('double(5)') === 10
triple(5) = 15 :: ev('triple(5)') === 15
makeMultiplier(4)(3) = 12 :: ev('makeMultiplier(4)(3)') === 12
double وtriple اتعملوا منها :: /double\s*=\s*makeMultiplier\s*\(\s*2\s*\)/.test(src.js) && /triple\s*=\s*makeMultiplier\s*\(\s*3\s*\)/.test(src.js)
---solution
function makeMultiplier(factor) {
  return function (n) {
    return n * factor;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);
---hint
`makeMultiplier(factor)` بترجّع `n => n * factor`. وبعدين `const double = makeMultiplier(2);` و`const triple = makeMultiplier(3);`.
:::

## 🔍 أخطاء شائعة

### ١) استخدام متغيّر برّا النطاق اللي اتعمل فيه

```js bad
function f() {
  const x = 1;
}
f();
console.log(x);
```

```js good
function f() {
  const x = 1;
  return x;
}
console.log(f());
```

### ٢) تسريب بـ var

```js bad
for (var i = 0; i < 3; i++) { }
console.log(i);
```

```js good
for (let i = 0; i < 3; i++) { }
```

### ٣) إنشاء متغيّر عام بالغلط

```js bad
function setup() {
  total = 100;
}
```

```js good
function setup() {
  const total = 100;
  return total;
}
```

من غير `let/const/var` بيتعمل متغيّر **عام** بالغلط (في الوضع العادي). وده بيلوّث الكود ويسبب تعارضات.

### ٤) توقّع إن الـ closure بتاخد نسخة من القيمة

```js bad
function make() {
  let n = 1;
  const show = () => n;
  n = 99;
  return show;
}
console.log(make()());   // مش 1!
```

```js good
// الـ closure بتحتفظ بالمتغيّر نفسه
// مش بنسخة منه وقت التعريف: النتيجة 99
```

الـ closure شايفة **المتغيّر الحي**، فأي تغيير بعد كده بيظهر فيها.

## ✅ ملخص

+ **Scope** = أين يُرى المتغيّر: **عام** و**دالة** و**بلوك**.
+ **`let` و`const`** block-scoped. **`var`** function-scoped وبتتسرّب: تجنّبها.
+ **Scope Chain**: البحث من الداخل لبرّه. الداخل يشوف الخارج، والعكس لأ. و**Shadowing** لما متغيّر أقرب يغطّي أبعد بنفس الاسم.
+ **Hoisting**: `var` بتتحط `undefined`، والدوال المعرّفة بـ function متاحة بالكامل، و`let`/`const` فيهم منطقة موت مؤقتة.
+ **Closure**: الدالة بتفتكر متغيّرات النطاق اللي اتعرّفت فيه حتى بعد ما ينتهي، وده بيدّيك بيانات خاصة وبيتستخدم في العدّادات ومصانع الدوال.

## quiz

### إيه اللي هيحصل؟
```js
function f() {
  const x = 10;
}
f();
console.log(x);
```
- [ ] يطبع `10`
- [ ] يطبع `undefined`
- [x] `ReferenceError: x is not defined`
- [ ] يطبع `null`

`x` معرّف جوه الدالة بس، وخارجها مش موجود.

### إيه ناتج الكود ده؟
```js
if (true) {
  var a = 1;
  let b = 2;
}
console.log(typeof a, typeof b);
```
- [ ] `number number`
- [x] `number undefined`
- [ ] `undefined number`
- [ ] `undefined undefined`

`var` بتتسرّب برّا البلوك فـ`a` موجودة. و`let` محصورة في البلوك فـ`b` برّا مش معرّفة (`typeof` بترجّع `"undefined"` من غير خطأ).

### إيه ناتج الكود ده؟
```js
const x = "عام";
function f() {
  const x = "محلي";
  return x;
}
console.log(f(), x);
```
- [ ] `عام عام`
- [x] `محلي عام`
- [ ] `محلي محلي`
- [ ] خطأ

الـ `x` المحلي بيغطّي العام جوه الدالة فقط (Shadowing). برّا الدالة لسه `"عام"`.

### إيه ناتج الكود ده؟
```js
function make() {
  let n = 0;
  return () => ++n;
}
const a = make();
a();
console.log(a());
```
- [ ] `1`
- [x] `2`
- [ ] `0`
- [ ] `undefined`

الـ closure بتحتفظ بـ `n`. أول استدعاء خلّاها `1` وتاني استدعاء خلّاها `2`.

### إيه هي الـ Closure؟
- [ ] طريقة لقفل الملفات
- [x] دالة بتفتكر وتقدر توصل لمتغيّرات النطاق اللي اتعرّفت فيه حتى بعد ما ينتهي
- [ ] نوع خاص من الحلقات
- [ ] دالة من غير معاملات

الـ closure بتجمع الدالة مع بيئتها اللي اتعرّفت فيها.
