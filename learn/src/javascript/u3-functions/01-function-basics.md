---
id: function-basics
type: lesson
title: الدوال: أساسيات
summary: بتتعلّم تكتب دالة بـ function، وتديها مدخلات (parameters) وتاخد منها ناتج بـ return، وتحط قيم افتراضية، وتفرّق بين الدالة اللي بترجّع والدالة اللي بتطبع بس.
time: 26
level: مبتدئ
tags: functions, parameters, return, default-parameters, arguments
---

## 🧭 فكرة الدرس

تخيّل إنك بتعمل نفس الحسبة ١٠ مرات في برنامجك: حساب الضريبة، أو تنسيق الاسم، أو فحص إيميل. هتنسخ الكود ١٠ مرات؟ وبعدين لو لقيت غلطة، هتصلّحها في ١٠ أماكن؟! الحل الذكي: **تكتب الكود مرة واحدة وتديله اسم، وتناديه كل ما تحتاجه**. ده معنى **الدالة (Function)**.

> [!analogy] التشبيه
> الدالة زي **ماكينة عصير**. بتحطّلها فاكهة (المدخلات)، بتشتغل جواها بطريقة معروفة، وبتطلّع عصير (الناتج). مش لازم تعرف التفاصيل كل مرة، وتقدر تستخدمها ١٠٠ مرة بفاكهة مختلفة. وتقدر تغيّر طريقة العصر في مكان واحد وتتأثّر كل المرات.

الدوال هي **أهم لبنة في البرمجة**: كل برنامج حقيقي مبني منها. فركّز كويس في الدرس ده.

## 🧱 ١) تعريف دالة واستدعاؤها

نعرّف الدالة بالكلمة `function` وبعدها **الاسم** و**الأقواس** و**الجسم** بين `{ }`:

```js
function sayHello() {
  console.log("أهلاً بيك!");
}

sayHello();
sayHello();
```

```out
أهلاً بيك!
أهلاً بيك!
```

لاحظ حاجتين مهمين:

- **التعريف** (`function sayHello() { ... }`) بيعمل الدالة بس **مش بينفّذها**.
- **الاستدعاء** (`sayHello()`) هو اللي بينفّذها. من غير الأقواس `()` مفيش تنفيذ. وكل استدعاء ينفّذ الجسم من الأول.

> [!tip] أسماء الدوال
> الدالة **بتعمل حاجة**، فاسمها فعل: `calculateTotal` و`sendMessage` و`isValidEmail`. استخدم camelCase زي المتغيّرات.

## 📥 ٢) المدخلات: Parameters و Arguments

الدالة اللي بتعمل نفس الحاجة كل مرة محدودة. الأقوى إنها تاخد **مدخلات**:

```js
function greet(name) {
  console.log("مرحباً يا " + name);
}

greet("نور");
greet("علي");
```

```out
مرحباً يا نور
مرحباً يا علي
```

- **`name`** اللي في التعريف اسمه **Parameter (معامل)**: اسم مؤقت للقيمة جوه الدالة.
- **`"نور"`** اللي في الاستدعاء اسمه **Argument (وسيط)**: القيمة الفعلية اللي بتتبعت.

وتقدر تحط أكتر من معامل، بتتطابق **بالترتيب**:

```js
function introduce(name, age) {
  console.log(`${name} عمره ${age} سنة`);
}

introduce("نور", 25);
```

```out
نور عمره 25 سنة
```

لو بعتّ مدخلات أقل من المعاملات، الباقي بيبقى `undefined`.

## 📤 ٣) return: ناتج الدالة

لحد دلوقتي الدوال **بتطبع** بس. الأهم إنها **ترجّع قيمة** تقدر تستخدمها بعد كده، بـ `return`:

```js
function add(a, b) {
  return a + b;
}

const result = add(3, 4);
console.log(result);
console.log(add(10, 5) * 2);
```

```out
7
30
```

`return` بتعمل حاجتين: **بترجّع القيمة** لمكان الاستدعاء، و**بتوقّف الدالة فوراً** (أي كود بعدها مش بيتنفّذ):

```js
function test() {
  return "أنا الأول";
  console.log("مش هتتطبع أبداً");
}
console.log(test());
```

```out
أنا الأول
```

### الفرق بين الطباعة والإرجاع

دي أكتر نقطة بتلخبط المبتدئين:

```js
function addPrint(a, b) {
  console.log(a + b);   // بتطبع بس
}

function addReturn(a, b) {
  return a + b;         // بترجّع قيمة
}

const x = addPrint(2, 3);
const y = addReturn(2, 3);
console.log(x);
console.log(y);
```

```out
5
undefined
5
```

الأولى طبعت `5` لكن **رجّعت `undefined`** (أي دالة من غير `return` بترجّع `undefined`)، فـ `x` فاضي. التانية رجّعت `5` فـ `y` فيها القيمة وتقدر تحسب بيها.

> [!key] القاعدة
> **خلّي الدالة ترجّع قيمة، والطباعة تتعمل برّاها.** الدالة اللي بترجّع أسهل في الاختبار وإعادة الاستخدام.

## 🎁 ٤) القيم الافتراضية

لو عايز معامل يبقى ليه قيمة لو المستخدم ما بعتهوش:

```js
function greet(name = "ضيف") {
  return `أهلاً يا ${name}`;
}

console.log(greet("نور"));
console.log(greet());
```

```out
أهلاً يا نور
أهلاً يا ضيف
```

والقيمة الافتراضية ممكن تعتمد على معامل قبلها:

```js
function area(width, height = width) {
  return width * height;
}

console.log(area(3, 4));   // مستطيل
console.log(area(5));      // مربّع
```

```out
12
25
```

## 🚪 ٥) الخروج المبكر (Early Return)

بدل ما تحط كل الكود جوه `if` كبيرة، **خرّج بدري** لو الحالة غلط، وكمّل الكود الأساسي بعدها:

```js
function divide(a, b) {
  if (b === 0) {
    return "مينفعش قسمة على صفر";
  }
  return a / b;
}

console.log(divide(10, 2));
console.log(divide(5, 0));
```

```out
5
مينفعش قسمة على صفر
```

الأسلوب ده بيخلّي الكود **مسطّح** وأسهل في القراءة من `if/else` متداخلة.

وده مثال حي، الدالة بتتنادى بنفس الكود بقيم مختلفة:

```html live h=190
<p id="out" style="font-size:1.2rem;line-height:2"></p>
<script>
  function badge(name, level = "مبتدئ") {
    return "🏅 " + name + " — " + level;
  }
  document.getElementById("out").innerHTML =
    badge("نور") + "<br>" + badge("علي", "متقدم") + "<br>" + badge("سلمى", "متوسط");
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="دالة الترحيب" h=260
اكتب دالة اسمها `greet` بتاخد معامل `name` و**ترجّع** (من غير ما تطبع) النص: `مرحباً يا ` ثم الاسم. مثلاً `greet("نور")` ترجّع `مرحباً يا نور`.
---starter
// اكتب الدالة greet هنا

console.log(greet("نور"));
---tests
greet("نور") بترجّع النص المطلوب :: ev('greet("نور")') === 'مرحباً يا نور'
بتشتغل مع أي اسم :: ev('greet("علي")') === 'مرحباً يا علي'
الدالة بترجّع مش بتطبع :: typeof ev('greet("س")') === 'string' && /\breturn\b/.test(src.js)
اتطبع الترحيب :: logs.length >= 1 && logs[0].trim() === 'مرحباً يا نور'
---solution
function greet(name) {
  return `مرحباً يا ${name}`;
}

console.log(greet("نور"));
---hint
`function greet(name) { return "مرحباً يا " + name; }` والمهم كلمة `return`، من غير `console.log` جوّا الدالة.
:::

:::try js title="مساحة المستطيل والمربّع" h=280
اكتب دالة `area(width, height)` بترجّع المساحة. خلّي `height` **قيمتها الافتراضية = `width`** علشان `area(5)` ترجّع مساحة مربّع `25`.
---starter
// اكتب الدالة area هنا

---tests
area(3, 4) = 12 :: ev('area(3, 4)') === 12
area(5) = 25 (مربّع) :: ev('area(5)') === 25
area(2) = 4 :: ev('area(2)') === 4
استخدمت قيمة افتراضية :: /height\s*=\s*width/.test(src.js)
---solution
function area(width, height = width) {
  return width * height;
}
---hint
`function area(width, height = width) { return width * height; }`
:::

:::try js title="الخروج المبكر" h=340
اكتب دالة `classify(n)` بتاخد رقم وترجّع نص:

- `"سالب"` لو أقل من صفر
- `"صفر"` لو يساوي صفر
- `"موجب"` لو أكبر من صفر

استخدم **early return** (من غير `else`).
---starter
// اكتب الدالة classify هنا

---tests
classify(-5) = سالب :: ev('classify(-5)') === 'سالب'
classify(0) = صفر :: ev('classify(0)') === 'صفر'
classify(9) = موجب :: ev('classify(9)') === 'موجب'
مفيش else :: !/\belse\b/.test(src.js)
---solution
function classify(n) {
  if (n < 0) {
    return "سالب";
  }
  if (n === 0) {
    return "صفر";
  }
  return "موجب";
}
---hint
`if (n < 0) { return "سالب"; }` ثم `if (n === 0) { return "صفر"; }` وآخر سطر `return "موجب";`.
:::

## 🔍 أخطاء شائعة

### ١) نسيان الأقواس في الاستدعاء

```js bad
function hi() { console.log("أهلاً"); }
hi;
```

```js good
function hi() { console.log("أهلاً"); }
hi();
```

الأولى مجرد كتابة اسم الدالة من غير تنفيذ.

### ٢) كتابة الكود بعد return

```js bad
function f() {
  return 5;
  console.log("مش هتتنفّذ");
}
```

```js good
function f() {
  console.log("هتتنفّذ");
  return 5;
}
```

### ٣) طباعة بدل إرجاع

```js bad
function double(n) {
  console.log(n * 2);
}
const x = double(4) + 1;
```

```js good
function double(n) {
  return n * 2;
}
const x = double(4) + 1;
```

الأولى `x` فيها `NaN` لأن الدالة رجّعت `undefined`.

### ٤) كتابة `return` وبعدها السطر الجديد

```js bad
function f() {
  return
    5;
}
```

```js good
function f() {
  return 5;
}
```

الأولى بترجّع `undefined`، لأن JavaScript بتحط فاصلة منقوطة بعد `return` لو القيمة في السطر اللي بعده.

## ✅ ملخص

+ **الدالة** كود بتديله اسم وتنادي عليه: `function name(params) { ... }`.
+ **التعريف** مش بيشغّلها، **الاستدعاء** `name()` هو اللي بيشغّلها.
+ **Parameters** (في التعريف) و**Arguments** (في الاستدعاء) بتتطابق بالترتيب.
+ **`return`** بترجّع قيمة وبتوقّف الدالة. من غير `return` الناتج `undefined`.
+ الدالة اللي **بترجّع** أحسن من اللي **بتطبع**.
+ **القيم الافتراضية**: `function f(a, b = 10)`.
+ **الخروج المبكر**: `if (حالة غلط) return ...;` يبسّط الكود.
+ اسم الدالة فعل بـ camelCase.

## quiz

### إيه ناتج الكود ده؟
```js
function f(a, b) {
  return a * b;
}
console.log(f(3, 4));
```
- [ ] `7`
- [x] `12`
- [ ] `undefined`
- [ ] `34`

`return a * b` بترجّع حاصل الضرب `12` لمكان الاستدعاء، وبعدين `console.log` بتطبعه.

### إيه قيمة `x`؟
```js
function show(n) {
  console.log(n);
}
const x = show(5);
```
- [ ] `5`
- [ ] `null`
- [x] `undefined`
- [ ] خطأ

الدالة من غير `return` بترجّع `undefined`. هي طبعت `5` بس مرجّعتش حاجة.

### إيه الفرق بين Parameter و Argument؟
- [ ] مفيش فرق
- [x] Parameter الاسم في تعريف الدالة، وArgument القيمة اللي بتتبعت وقت الاستدعاء
- [ ] Parameter للأرقام وArgument للنصوص
- [ ] Argument الاسم في التعريف

في `function f(a) {}` الـ `a` parameter، وفي `f(5)` الـ `5` argument.

### إيه ناتج الكود ده؟
```js
function hi(name = "ضيف") {
  return "أهلاً " + name;
}
console.log(hi());
```
- [ ] `أهلاً undefined`
- [x] `أهلاً ضيف`
- [ ] `أهلاً`
- [ ] خطأ

لما مفيش argument، بيتستخدم القيمة الافتراضية `"ضيف"`.

### إيه اللي بيحصل بعد `return` في الدالة؟
- [ ] الدالة بتكمّل عادي
- [x] الدالة بتوقف فوراً وأي كود بعدها مش بيتنفّذ
- [ ] بيحصل خطأ
- [ ] الدالة بتتنفّذ مرتين

`return` بترجّع القيمة وبتنهي تنفيذ الدالة في نفس اللحظة.
