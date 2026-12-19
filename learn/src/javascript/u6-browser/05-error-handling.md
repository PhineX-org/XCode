---
id: error-handling
type: lesson
title: معالجة الأخطاء والتصحيح
summary: بتتعلم تفرّق بين أنواع الأخطاء، وتستخدم try/catch/finally وthrow، وتعرف أنواع Error الجاهزة، وتتعامل مع أخطاء async، وتدور على الأخطاء في أدوات المطوّر بطريقة منظمة.
time: 34
level: متقدم
tags: error, try, catch, throw, debugging, console
---

## 🧭 فكرة الدرس

مفيش مبرمج مبيغلطش. الفرق بين المبتدئ والمحترف إن المحترف **بيتوقّع** إن حاجات هتفشل (المستخدم كتب حاجة غلط، النت قطع، الملف مش موجود) وبيجهّز **رد فعل** بدل ما التطبيق يوقف أو يقعد فاضي من غير ما حد يعرف ليه.

> [!analogy] التشبيه
> الأخطاء زي **الزيت اللي بينزل على الأرض في مطبخ**. مش هتمنع إنه ينزل، لكن تقدر تحط **ورق وسِلة** (`try/catch`) علشان تلمّه بسرعة من غير ما حد يتزحلق، وتحط **لافتة** (رسالة واضحة) علشان الناس تعرف إيه اللي حصل.

## 🧩 ١) تلات أنواع من الأخطاء

:::terms
خطأ كتابة (Syntax Error) :: الكود مكتوب غلط من أصله (قوس ناقص). المتصفح مش بيشغّله كله.
خطأ وقت التشغيل (Runtime Error) :: الكود سليم لكن حاجة بتفشل وهو شغّال: متغير مش موجود، أو استدعاء دالة على `undefined`. **ده اللي بنمسكه بـ try/catch.**
خطأ منطق (Logic Error) :: الكود بيشتغل من غير ما يرمي أي خطأ، لكن **النتيجة غلط** (حسبت الخصم بالعكس). مفيش `catch` ينفع هنا، الحل **التصحيح (debugging)**.
:::

```js
console.log(user.name);
```

```out
Uncaught ReferenceError: user is not defined
```

الرسالة دي مفيدة جداً: **نوع** الخطأ (`ReferenceError`) و**السبب** (`user` مش معرّف). اتعلم تقراها قبل أي حاجة تانية.

## 🛟 ٢) try / catch / finally

```js
try {
  const data = JSON.parse(text);
  console.log("الاسم:", data.name);
} catch (error) {
  console.log("النص مش JSON سليم:", error.message);
} finally {
  console.log("خلصت المحاولة");
}
```

- **`try`**: الكود اللي ممكن يفشل. لو حصل خطأ في أي سطر **بيقفز** مباشرة للـ `catch` (السطور اللي بعده في `try` متتنفّذش).
- **`catch (error)`**: بيتنفّذ **لو حصل خطأ بس**، والمتغير `error` فيه تفاصيله.
- **`finally`**: بيتنفّذ **في كل الأحوال**، وبيتحط فيه التنظيف.

والـ **كائن الخطأ** فيه:

:::terms
error.name :: نوع الخطأ: `"TypeError"`، `"RangeError"`...
error.message :: الرسالة المكتوبة.
error.stack :: **مسار الاستدعاءات** (أي ملف وأنهي سطر): مفيد جداً للتصحيح.
:::

### أنواع Error الجاهزة

```js
null.name;                 // TypeError: Cannot read properties of null
undefinedVariable;         // ReferenceError: undefinedVariable is not defined
new Array(-1);             // RangeError: Invalid array length
JSON.parse("{bad");        // SyntaxError: Unexpected token
```

:::terms
TypeError :: استخدمت قيمة بطريقة مش مناسبة لنوعها (قراءة خاصية من `null`).
ReferenceError :: ذكرت متغير مش موجود.
RangeError :: رقم خارج النطاق المسموح.
SyntaxError :: نص أو كود صياغته غلط (زي JSON فاسد).
Error :: النوع العام، وده اللي بنرميه بإيدينا.
:::

## 🚀 ٣) throw: ارمِ الخطأ بنفسك

لما دالتك تلاقي مدخلات **مش منطقية**، متكمّلش بحسابات غلط: **ارمِ خطأ** بيوضّح المشكلة:

```js
function divide(a, b) {
  if (b === 0) {
    throw new Error("مينفعش القسمة على صفر");
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log(error.message);
}
```

```out
مينفعش القسمة على صفر
```

- **`throw`** بيوقف الدالة فوراً وبيسلّم الخطأ لأقرب `catch` (حتى لو في دالة تانية أعلى).
- ارمِ دايماً **كائن `Error`** (مش نص عادي)، علشان يبقى فيه `stack` ونوع.
- اختار النوع المناسب: `TypeError` لو النوع غلط، `RangeError` لو الرقم برّه النطاق:

```js
function setAge(age) {
  if (typeof age !== "number") {
    throw new TypeError("العمر لازم يبقى رقم");
  }
  if (age < 0 || age > 120) {
    throw new RangeError("العمر خارج النطاق");
  }
  return age;
}
```

### معلومة: مين يمسك الخطأ؟

مش لازم الدالة اللي رمت الخطأ هي اللي تمسكه. الأحسن غالباً إن **اللي يعرف إيه يعمل بالخطأ** هو اللي يمسكه. مثلاً دالة `loadUsers` ترمي، وكود **الواجهة** هو اللي يعرض رسالة للمستخدم.

```text
 الواجهة (UI)         ← تمسك الخطأ وتعرض رسالة
    │ استدعاء
    ▼
 loadUsers()          ← بتفوّض وبترمي لو فشلت
    │ استدعاء
    ▼
 getJSON()            ← throw new Error("HTTP 500")
```

الخطأ **بيطلع لفوق** عبر الدوال لحد ما حد يمسكه. لو محدش مسكه، بيظهر أحمر في الـ console وبيوقف الكود.

## ⏳ ٤) أخطاء الـ async

الدالة `async` اللي بيحصل فيها خطأ بترجّع **Promise مرفوض**. وفي الحالتين عندك طريقتين:

```js
async function show() {
  try {
    const data = await getJSON("/api/users");
    render(data);
  } catch (error) {
    showMessage("تعذّر التحميل");
  }
}
```

أو بـ `.catch` على الـ Promise:

```js
getJSON("/api/users").then(render).catch(() => showMessage("تعذّر التحميل"));
```

> [!warn] تحذير
> `try/catch` **مش بتمسك** أخطاء حصلت جوه `setTimeout` أو callback شغّال بعدين، لأن الكود ده بيتنفّذ **بعد** ما `try` خلص. حط `try/catch` **جوه** الـ callback نفسه، أو استخدم `await` علشان تفضل جوه نطاق الـ `try`.

## ✋ ٥) إمتى أستخدم try/catch؟

مش بتحط `try/catch` على كل سطر. استخدمها لما:

- بتتعامل مع **مدخلات خارجية**: `JSON.parse` على نص جاي من المستخدم أو `localStorage`.
- بتعمل **طلبات شبكة** (`fetch`).
- بتستخدم واجهة ممكن تفشل (الحافظة `navigator.clipboard`).

ومتستخدمهاش علشان **تخفي** خطأ في كودك. الـ `catch` الفاضي ده أسوأ حاجة:

```js bad
try {
  save(data);
} catch (e) {}
```

```js good
try {
  save(data);
} catch (e) {
  console.error("فشل الحفظ:", e);
  showMessage("مقدرناش نحفظ بياناتك");
}
```

الأولى بتخلّي المستخدم يفتكر إن كل حاجة تمام وهو فقد بياناته، ومحدش يعرف ليه.

## 🔦 ٦) التصحيح (Debugging)

لما الكود مش بيعمل المتوقع (خصوصاً **أخطاء المنطق**) اتبع الخطوات دي بدل التخمين:

:::steps
اقرا رسالة الخطأ :: النوع والرسالة وأول سطر في الـ stack بيقولك **أنهي ملف وأنهي سطر**.
حدّد المكان :: ضيّق المشكلة: أنهي دالة؟ أنهي قيمة اتغيّرت؟
اطبع القيم :: ضيف `console.log` لقيم المتغيرات قبل وبعد السطر المشبوه.
افحص بالأدوات :: افتح Sources في أدوات المطوّر وحط **breakpoint** وشوف القيم لحظة بلحظة.
جرّب حل واحد :: غيّر حاجة واحدة بس وجرّب، علشان تعرف إيه اللي نفع.
:::

وأدوات الـ console المفيدة:

```js
console.log("القيمة:", value);
console.warn("تحذير");
console.error("خطأ");
console.table([{ name: "نور", age: 20 }, { name: "سالم", age: 25 }]);
console.group("الحسابات");
console.log("أ");
console.groupEnd();
```

- **`console.table`** بتعرض المصفوفة جدول: ممتازة لقوائم الكائنات.
- **`debugger;`** سطر بتكتبه في الكود، ولو أدوات المطوّر مفتوحة هيوقف التنفيذ عنده.

### جرّب مثال حي

اكتب JSON في الخانة (جرّب نص غلط) وشوف الرد:

```html live h=210
<textarea id="t" rows="3" style="width:100%">{"name": "نور"}</textarea>
<button id="b">حلّل</button>
<p id="o"></p>
<script>
  document.getElementById("b").onclick = function () {
    var o = document.getElementById("o");
    try {
      var d = JSON.parse(document.getElementById("t").value);
      o.textContent = "تمام. الاسم: " + d.name;
    } catch (e) {
      o.textContent = e.name + ": " + e.message;
    }
  };
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="safeParse" h=320
اكتب `safeParse(text)` بتحاول `JSON.parse(text)` وترجّع الناتج، ولو حصل خطأ ترجّع `null` بدل ما توقف البرنامج.
---starter
function safeParse(text) {
  // اكتب هنا
}
---tests
JSON سليم :: safeParse('{"a":1}').a === 1
مصفوفة :: safeParse('[1,2]').length === 2
JSON فاسد :: safeParse('{bad') === null
نص فاضي :: safeParse('') === null
استخدمت try وcatch :: /try\s*\{/.test(src.js) && /catch/.test(src.js)
---solution
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}
---hint
حط `return JSON.parse(text);` جوه `try`، و`return null;` جوه `catch`.
:::

:::try js title="ارمِ خطأ" h=340
اكتب `divide(a, b)`: لو `b` تساوي `0` ارمِ `new Error` رسالته `مينفعش القسمة على صفر`، وإلا رجّع ناتج القسمة.
---starter
function divide(a, b) {
  // اكتب هنا
}
---tests
قسمة عادية :: divide(10, 2) === 5
قسمة بالسالب :: divide(-9, 3) === -3
بيرمي خطأ لو صفر :: try { ev('divide(10, 0)'); return false; } catch (e) { return e.message === 'مينفعش القسمة على صفر'; }
بيرمي كائن Error :: try { ev('divide(1, 0)'); return false; } catch (e) { return e.name === 'Error' && typeof e.stack === 'string'; }
استخدمت throw :: /throw\s+new\s+Error/.test(src.js)
---solution
function divide(a, b) {
  if (b === 0) {
    throw new Error("مينفعش القسمة على صفر");
  }
  return a / b;
}
---hint
`if (b === 0) { throw new Error("مينفعش القسمة على صفر"); }` قبل `return a / b;`
:::

:::try js title="أنواع الأخطاء" h=420
اكتب `validateAge(age)`:

- لو `age` مش رقم (`typeof`): ارمِ `TypeError` رسالته `العمر لازم يبقى رقم`.
- لو أقل من `0` أو أكبر من `120`: ارمِ `RangeError` رسالته `العمر خارج النطاق`.
- غير كده رجّع `age`.
---starter
function validateAge(age) {
  // اكتب هنا
}
---tests
عمر سليم :: validateAge(25) === 25
حد أدنى :: validateAge(0) === 0
نص بيرمي TypeError :: try { ev('validateAge("٢٥")'); return false; } catch (e) { return e.name === 'TypeError' && e.message === 'العمر لازم يبقى رقم'; }
سالب بيرمي RangeError :: try { ev('validateAge(-1)'); return false; } catch (e) { return e.name === 'RangeError' && e.message === 'العمر خارج النطاق'; }
أكبر من 120 :: try { ev('validateAge(121)'); return false; } catch (e) { return e.name === 'RangeError'; }
---solution
function validateAge(age) {
  if (typeof age !== "number") {
    throw new TypeError("العمر لازم يبقى رقم");
  }
  if (age < 0 || age > 120) {
    throw new RangeError("العمر خارج النطاق");
  }
  return age;
}
---hint
افحص `typeof age !== "number"` الأول، وبعدين `age < 0 || age > 120`، وكل واحدة بـ `throw new` من النوع المناسب.
:::

:::try js title="tryRun مع finally" h=460
اكتب `tryRun(fn)` بتنفّذ الدالة `fn()`:

- لو نجحت ترجّع `{ ok: true, value: ناتجها }`.
- لو رمت خطأ ترجّع `{ ok: false, error: رسالة الخطأ }`.
- وفي **الحالتين** تزوّد المتغير `finished` بـ `1` (استخدم `finally`).
---starter
let finished = 0;

function tryRun(fn) {
  // اكتب هنا
}
---tests
النجاح :: const r = ev('tryRun(() => 7)'); return r.ok === true && r.value === 7;
الفشل :: const r = ev('tryRun(() => { throw new Error("كارثة"); })'); return r.ok === false && r.error === 'كارثة';
finally في النجاح :: const before = ev('finished'); ev('tryRun(() => 1)'); return ev('finished') === before + 1;
finally في الفشل :: const before = ev('finished'); ev('tryRun(() => { throw new Error("x"); })'); return ev('finished') === before + 1;
استخدمت finally :: /finally\s*\{/.test(src.js)
---solution
let finished = 0;

function tryRun(fn) {
  try {
    return { ok: true, value: fn() };
  } catch (error) {
    return { ok: false, error: error.message };
  } finally {
    finished += 1;
  }
}
---hint
`finally { finished += 1; }` بتتنفّذ حتى لو `try` أو `catch` عملوا `return`.
:::

## 🔍 أخطاء شائعة

### ١) catch فاضي

```js bad
try {
  riskyThing();
} catch (e) {}
```

```js good
try {
  riskyThing();
} catch (e) {
  console.error(e);
}
```

### ٢) رمي نص بدل Error

```js bad
throw "حصل خطأ";
```

```js good
throw new Error("حصل خطأ");
```

النص مفيهوش `stack` ولا `name`، فصعب تعرف مصدر المشكلة.

### ٣) try حوالين كل حاجة

```js bad
try {
  // ٢٠٠ سطر من الكود كله
} catch (e) {
  alert("حصل خطأ");
}
```

```js good
const data = safeParse(text);
if (data === null) {
  showMessage("الملف مش سليم");
}
```

كل ما نطاق `try` يبقى **أضيق وأوضح**، كل ما بقى أسهل تعرف إيه اللي فشل.

### ٤) الاعتماد على try/catch لأخطاء المنطق

لو الحسبة بتدّي رقم غلط، مفيش خطأ يتمسك: **اطبع القيم** وراجع الشرط. الـ `catch` لحالات **الفشل** مش لحالات **الغلط في الحسبة**.

## ✅ ملخص

+ فيه **خطأ كتابة**، و**خطأ وقت تشغيل** (بنمسكه)، و**خطأ منطق** (بنصحّحه).
+ **`try`** للكود الخطر، **`catch (error)`** لما يفشل، **`finally`** لما لازم يتنفّذ دايماً.
+ **`error.name`** و**`error.message`** و**`error.stack`**.
+ **`throw new Error("...")`** (أو `TypeError` أو `RangeError`) لما المدخلات مش منطقية.
+ الخطأ **بيطلع لفوق** لحد ما حد يمسكه: امسكه في المكان اللي يعرف يتصرف فيه.
+ **async**: استخدم `try/catch` مع `await`، أو `.catch` على الـ Promise، و`try` مش بتمسك أخطاء الـ callbacks المتأخرة.
+ متعملش **catch فاضي**: وضّح للمستخدم واطبع الخطأ بـ `console.error`.
+ في التصحيح: اقرا الرسالة، حدّد المكان، اطبع القيم، واستخدم **breakpoints** في أدوات المطوّر.

## quiz

### أنهي نوع من الأخطاء بيتمسك بـ try/catch؟
- [ ] خطأ الكتابة (قوس ناقص)
- [x] خطأ وقت التشغيل (زي `JSON.parse` على نص فاسد)
- [ ] خطأ المنطق (النتيجة غلط من غير خطأ)
- [ ] مفيش نوع بيتمسك

خطأ الكتابة بيمنع تشغيل الكود أصلاً، وخطأ المنطق مبيرميش أي خطأ. أما وقت التشغيل فبيتمسك.

### إيه اللي هيتطبع؟
```js
try {
  console.log("أ");
  null.name;
  console.log("ب");
} catch (e) {
  console.log("ج");
} finally {
  console.log("د");
}
```
- [ ] أ ب ج د
- [x] أ ج د
- [ ] أ د
- [ ] ج د

بعد الخطأ في `null.name` الكود بيقفز للـ `catch` ومبيطبعش «ب»، وبعدها `finally` بتتنفّذ دايماً.

### أنهي طريقة صح لرمي خطأ؟
- [ ] `throw "فشل"`
- [x] `throw new Error("فشل")`
- [ ] `return Error("فشل")`
- [ ] `error("فشل")`

كائن `Error` فيه `name` و`message` و`stack`، أما النص العادي فلأ.

### ليه `try/catch` حوالين `setTimeout(...)` مش بتمسك خطأ جوه الدالة؟
- [ ] لأن `setTimeout` بتمنع الأخطاء
- [x] لأن الدالة بتتنفّذ بعد ما `try` خلص، فلازم نحط `try` جواها
- [ ] لأن الأخطاء مبتحصلش في المؤقّتات
- [ ] لأن `catch` بتشتغل مرة واحدة بس

الكود المتأخر بيتنفّذ خارج نطاق `try` الأصلي.

### أنهي خطوة الأولى لما الكود بيطلع نتيجة غلط من غير أي خطأ؟
- [ ] نلف الكود كله بـ try/catch
- [ ] نعيد كتابته من الأول
- [x] نطبع القيم (`console.log`) أو نحط breakpoint ونشوف مين غيّر القيمة
- [ ] نتجاهل المشكلة

دي حالة خطأ منطق، فالحل تصحيح بمراقبة القيم خطوة بخطوة.
