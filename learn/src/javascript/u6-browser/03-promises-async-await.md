---
id: promises-async-await
type: lesson
title: Promises وasync/await
summary: بتفهم الـ Promise كوعد بنتيجة هتيجي بعدين بحالاته التلاتة، وتستخدم then وcatch وfinally، وتكتب async/await بشكل مقروء مع try/catch، وتشغّل عمليات بالتوازي بـ Promise.all، وتتجنب أخطاء النسيان.
time: 36
level: متقدم
tags: promise, async, await, then, catch, promise-all
---

## 🧭 فكرة الدرس

في الدرس اللي فات شفنا إن الكود غير المتزامن بيستخدم **callbacks**: «لما تخلّص نادِ الدالة دي». ولما العمليات تتسلسل (اعمل ده، وبعد ما يخلّص اعمل ده، وبعده ده) الـ callbacks بتتداخل في بعض وتبقى **«جحيم الـ callbacks»**:

```js
getUser(1, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);
    });
  });
});
```

الحل: **Promise**، وبعده **async/await** اللي بيخلّي الكود غير المتزامن شكله **زي الكود العادي** بالظبط.

> [!analogy] التشبيه
> الـ Promise زي **إيصال (بونيه) من مطعم**: بتطلب أكل، المطعم بيديك إيصال **وعد** إن الأكل هيجيلك. الإيصال ده مش الأكل نفسه، لكن إنت تقدر تعمل بيه حاجتين: «**لما** الأكل يجهز، كُل» و«**لو** الطلب اتلغى، اتصرف». وفي الوقت ده إنت حر تعمل أي حاجة تانية.

## 🎫 ١) إيه هو الـ Promise؟

**Promise** كائن بيمثّل **نتيجة عملية غير متزامنة** مش جاهزة لسه. وله **تلات حالات**:

:::terms
pending (معلّق) :: العملية لسه شغّالة. الحالة الابتدائية.
fulfilled (اتحقق) :: العملية **نجحت** وفيه **قيمة** النتيجة.
rejected (اترفض) :: العملية **فشلت** وفيه **سبب** الخطأ.
:::

والحالة بتتحدد **مرة واحدة** بس (بتتسمّى settled) ومبتتغيّرش بعدها.

### عمل Promise

```js
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

delay(1000).then(() => console.log("عدّت ثانية"));
```

الـ constructor بياخد دالة فيها `resolve` (استدعيها عند **النجاح**) و`reject` (عند **الفشل**):

```js
function divide(a, b) {
  return new Promise((resolve, reject) => {
    if (b === 0) {
      reject(new Error("مينفعش القسمة على صفر"));
    } else {
      resolve(a / b);
    }
  });
}
```

ودي بتتعمل بنفسك نادراً، لأن أغلب الـ Promises بترجع جاهزة من واجهات المتصفح (زي `fetch`). لكن `delay` ده هتحتاجها كتير.

## ⛓️ ٢) then وcatch وfinally

```js
divide(10, 2)
  .then((result) => {
    console.log("الناتج:", result);
    return result * 10;
  })
  .then((x) => console.log("× 10 =", x))
  .catch((error) => console.log("خطأ:", error.message))
  .finally(() => console.log("خلصنا"));
```

```out
الناتج: 5
× 10 = 50
خلصنا
```

:::terms
.then(fn) :: بتتنفّذ لما الـ Promise **تنجح**، وبتاخد القيمة. بترجّع **Promise جديد**، فتقدر تسلسل.
.catch(fn) :: بتتنفّذ لو **أي خطوة** قبلها فشلت (رُفضت أو رمت خطأ).
.finally(fn) :: بتتنفّذ **في كل الأحوال** (نجاح أو فشل): للتنظيف زي إخفاء مؤشر «جاري التحميل».
:::

- القيمة اللي بترجّعها من `then` بتوصل لـ `then` اللي بعدها (**التسلسل**). لو رجّعت **Promise** تاني، السلسلة بتستناه.
- الخطأ بيعدّي من خلال السلسلة لحد أول `catch`، فـ `catch` واحدة في الآخر كفاية.

## ✨ ٣) async/await: الأسلوب الحديث

```js
async function run() {
  console.log("بدأنا");
  await delay(1000);
  console.log("عدّت ثانية");
  return "تمام";
}

run().then((value) => console.log(value));
```

```out
بدأنا
عدّت ثانية
تمام
```

- **`async`** قبل الدالة: الدالة بقت **بترجّع Promise دايماً** (اللي بترجعه `return` بيبقى قيمة الـ Promise).
- **`await`** قدام Promise: **بيوقف الدالة دي هي بس** لحد ما الـ Promise يخلّص ويديك القيمة. (الصفحة والكود التاني **مبيتوقفوش**.)
- `await` بتشتغل **جوه دوال `async`** بس (أو على مستوى الـ module).

يعني الجحيم اللي فوق يبقى:

```js
async function showComments() {
  const user = await getUser(1);
  const posts = await getPosts(user.id);
  const comments = await getComments(posts[0].id);
  console.log(comments);
}
```

سطور ورا بعض، زي كود عادي. ودي ميزة async/await: **مقروء**.

### معالجة الأخطاء بـ try/catch

مع `await` بنستخدم `try/catch` العادي:

```js
async function safeDivide(a, b) {
  try {
    const result = await divide(a, b);
    console.log("الناتج:", result);
  } catch (error) {
    console.log("خطأ:", error.message);
  } finally {
    console.log("خلصنا");
  }
}

safeDivide(10, 0);
```

```out
خطأ: مينفعش القسمة على صفر
خلصنا
```

الـ Promise المرفوض مع `await` **بيرمي خطأ** بيمسكه الـ `catch`.

## 🏃 ٤) التوازي: Promise.all

لو عندك عمليتين **مش معتمدين على بعض**، متستناش الأولى تخلّص علشان تبدأ التانية!

```js
async function slow() {
  const a = await delay(1000);
  const b = await delay(1000);
  return "ثانيتين";
}

async function fast() {
  const [a, b] = await Promise.all([delay(1000), delay(1000)]);
  return "ثانية واحدة";
}
```

- في **`slow`** العمليتين **بالتتابع**: ٢ ثانية.
- في **`fast`** بدأنا الاتنين **مع بعض** وبنستنى الاتنين: ثانية واحدة.

```js
const results = await Promise.all([p1, p2, p3]);
```

:::terms
Promise.all([...]) :: بتستنى **الكل**، وبترجّع **مصفوفة** بالنتايج بنفس الترتيب. لو **واحد** فشل، الكل بيفشل.
Promise.allSettled([...]) :: بتستنى الكل وبترجّع حالة كل واحد (نجح/فشل) من غير ما تفشل: لما عايز تكمّل حتى لو بعضهم فشل.
Promise.race([...]) :: بترجّع نتيجة **أول واحد** يخلّص (نجاح أو فشل). مفيدة في «مهلة زمنية» (timeout).
Promise.any([...]) :: أول واحد **ينجح** (بتتجاهل اللي فشل).
:::

## 🧠 ٥) الترتيب: الـ Promises أسبق من المؤقّتات

زيادة على الطابور اللي شفناه، فيه طابور تاني أهم اسمه **microtask queue** بتتحط فيه دوال `then` و`await`. والـ event loop بيفرّغ **الـ microtasks كلها الأول** قبل أي مؤقّت:

```js
console.log("١");
setTimeout(() => console.log("٢ مؤقّت"), 0);
Promise.resolve().then(() => console.log("٣ promise"));
console.log("٤");
```

```out
١
٤
٣ promise
٢ مؤقّت
```

مش لازم تحفظها، لكن تعرف إن **`then` بيتنفّذ قبل `setTimeout(…, 0)`** حتى لو الاتنين «بعد الكود الحالي».

وده مثال حي: تحميل بزرار و«جاري التحميل» بـ finally:

```html live h=150
<button id="go">حمّل</button>
<p id="out">جاهز</p>
<script>
  function delay(ms, v) {
    return new Promise(function (r) { setTimeout(function () { r(v); }, ms); });
  }
  document.getElementById("go").onclick = async function () {
    const out = document.getElementById("out");
    const btn = document.getElementById("go");
    btn.disabled = true;
    out.textContent = "جاري التحميل...";
    try {
      const [a, b] = await Promise.all([delay(600, "أ"), delay(900, "ب")]);
      out.textContent = "وصلت: " + a + " و" + b;
    } finally {
      btn.disabled = false;
    }
  };
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="دالة delay" h=320
اكتب دالة `delay(ms, value)` بترجّع **Promise** بيتحقق بعد `ms` ملي ثانية بالقيمة `value`.
---starter
function delay(ms, value) {
  // اكتب هنا
}
---tests
بترجّع Promise :: ev('delay(10) instanceof Promise') === true
بتستنى المدة :: const t = Date.now(); await ev('delay(80)'); return Date.now() - t >= 70;
بتتحقق بالقيمة :: return (await ev('delay(20, "تم")')) === 'تم';
مبتخلّصش قبل الوقت :: let done = false; ev('delay(120)').then(() => { done = true; }); await wait(40); const early = done; await wait(160); return early === false && done === true;
---solution
function delay(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}
---hint
`return new Promise((resolve) => { setTimeout(() => resolve(value), ms); });`
:::

:::try js title="async وawait" h=340
الدالة `delay` جاهزة. اكتب دالة `async` اسمها `getGreeting()`: تستنى `delay(50, "أهلاً")` وترجّع النص `أهلاً يا نور` (استخدم القيمة اللي رجعت من `await`).
---starter
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function getGreeting() {
  // اكتب هنا
}
---tests
بترجّع أهلاً يا نور :: return (await ev('getGreeting()')) === 'أهلاً يا نور';
بترجّع Promise :: ev('getGreeting() instanceof Promise') === true
دالة async :: /async\s+function\s+getGreeting/.test(src.js)
استخدمت await :: /await\s+delay\s*\(/.test(src.js)
---solution
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function getGreeting() {
  const word = await delay(50, "أهلاً");
  return word + " يا نور";
}
---hint
`const word = await delay(50, "أهلاً");` ثم `return word + " يا نور";`
:::

:::try js title="Promise.all بالتوازي" h=380
الدالة `delay` جاهزة. اكتب `async function loadAll()` بتبدأ التلات عمليات **مع بعض** وترجّع مصفوفة النتايج بالترتيب: `["أ", "ب", "ج"]`. زمن التنفيذ الكلي لازم يبقى حوالي ١٠٠ملي (مش ٣٠٠).
---starter
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function loadAll() {
  // ابدأ delay(100, "أ") وdelay(100, "ب") وdelay(100, "ج") مع بعض
}
---tests
النتايج بالترتيب :: const r = await ev('loadAll()'); return Array.isArray(r) && r.join() === 'أ,ب,ج';
التنفيذ بالتوازي (أقل من ٢٣٠ملي) :: const t = Date.now(); await ev('loadAll()'); return Date.now() - t < 230;
استخدمت Promise.all :: /Promise\.all\s*\(/.test(src.js)
---solution
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function loadAll() {
  return await Promise.all([
    delay(100, "أ"),
    delay(100, "ب"),
    delay(100, "ج"),
  ]);
}
---hint
`return await Promise.all([delay(100, "أ"), delay(100, "ب"), delay(100, "ج")]);`
:::

:::try js title="try وcatch مع await" h=420
اكتب `async function attempt(promise)`: تستنى الـ promise، ولو نجح ترجّع `ok:` وبعدها القيمة، ولو فشل ترجّع `error:` وبعدها `message` الخطأ. مثال: `ok:5` أو `error:كارثة`.
---starter
async function attempt(promise) {
  // اكتب هنا
}
---tests
النجاح :: return (await ev('attempt(Promise.resolve(5))')) === 'ok:5';
الفشل :: return (await ev('attempt(Promise.reject(new Error("كارثة")))')) === 'error:كارثة';
نجاح بنص :: return (await ev('attempt(Promise.resolve("تمام"))')) === 'ok:تمام';
استخدمت try وcatch وawait :: /try\s*\{/.test(src.js) && /catch/.test(src.js) && /await/.test(src.js)
---solution
async function attempt(promise) {
  try {
    const value = await promise;
    return "ok:" + value;
  } catch (error) {
    return "error:" + error.message;
  }
}
---hint
جوا `try`: `const value = await promise; return "ok:" + value;` وجوا `catch (error)`: `return "error:" + error.message;`
:::

## 🔍 أخطاء شائعة

### ١) نسيان await

```js bad
async function show() {
  const data = getData();
  console.log(data);
}
```

```js good
async function show() {
  const data = await getData();
  console.log(data);
}
```

الأولى بتطبع `Promise { <pending> }` بدل البيانات.

### ٢) await جوه forEach

```js bad
items.forEach(async (item) => {
  await save(item);
});
console.log("خلصنا");
```

```js good
for (const item of items) {
  await save(item);
}
console.log("خلصنا");
```

`forEach` مبتستناش الـ async callbacks. استخدم `for...of` (بالتتابع) أو `Promise.all` (بالتوازي).

### ٣) التتابع غير الضروري

```js bad
const a = await getA();
const b = await getB();
```

```js good
const [a, b] = await Promise.all([getA(), getB()]);
```

لو مش معتمدين على بعض.

### ٤) نسيان return في then

```js bad
fetchUser().then((user) => {
  fetchPosts(user.id);
}).then((posts) => console.log(posts));
```

```js good
fetchUser().then((user) => {
  return fetchPosts(user.id);
}).then((posts) => console.log(posts));
```

### ٥) رفض من غير معالجة

```js bad
loadData();
```

```js good
loadData().catch((error) => console.log(error.message));
```

الـ Promise المرفوض من غير `catch` بيطلع خطأ «Unhandled rejection» في الـ console.

## ✅ ملخص

+ **Promise** = وعد بنتيجة: **pending** ثم **fulfilled** (قيمة) أو **rejected** (سبب)، ومرة واحدة.
+ **`resolve(قيمة)`** و**`reject(خطأ)`** بيحدّدوا النتيجة. و`delay(ms)` أشهر مثال.
+ **`.then`** للنجاح (وبتتسلسل)، **`.catch`** لأي فشل، **`.finally`** في كل الأحوال.
+ **`async`** بتخلّي الدالة بترجّع Promise، و**`await`** بتستنى النتيجة من غير ما توقف الصفحة.
+ الأخطاء مع await بـ **`try/catch/finally`**.
+ **`Promise.all`** للتوازي (فشل واحد = فشل الكل)، و**`allSettled`** و**`race`** و**`any`** لحالات تانية.
+ أخطاء شائعة: نسيان `await`، و`await` جوه `forEach`، والتتابع غير الضروري، ونسيان `catch`.

## quiz

### إيه الحالات الممكنة لـ Promise؟
- [ ] `start` و`run` و`end`
- [x] `pending` و`fulfilled` و`rejected`
- [ ] `open` و`closed`
- [ ] `true` و`false`

الـ Promise بيبدأ `pending`، ويتحوّل مرة واحدة لـ `fulfilled` (نجاح) أو `rejected` (فشل).

### إيه ناتج الكود ده؟
```js
async function f() {
  return 5;
}
console.log(f());
```
- [ ] `5`
- [x] `Promise { 5 }` (Promise مش الرقم)
- [ ] `undefined`
- [ ] خطأ

الدالة `async` بترجّع Promise دايماً. علشان تاخد `5` لازم `await f()` أو `.then`.

### إزاي تمسك الخطأ لو `await getData()` فشل؟
- [ ] `if (error)`
- [x] `try { await getData(); } catch (e) { ... }`
- [ ] `await getData().error()`
- [ ] مش ممكن

الـ Promise المرفوض مع `await` بيرمي خطأ بيمسكه `catch`.

### أنهي أسلوب أسرع لعمليتين مستقلتين؟
- [ ] `await a(); await b();`
- [x] `await Promise.all([a(), b()])`
- [ ] `a(); b();` من غير await
- [ ] مفيش فرق

`Promise.all` بيبدأ الاتنين مع بعض، أما التتابع فبيستنى الأولى تخلّص قبل ما يبدأ التانية.

### ليه `forEach(async ...)` مشكلة؟
- [ ] لأن `async` ممنوعة جواه
- [x] لأن `forEach` مبتستناش الـ Promises، فاللي بعدها بيكمّل قبل ما يخلّصوا
- [ ] لأنها بتحذف العناصر
- [ ] لأنها بتتنفّذ مرتين

استخدم `for...of` مع `await` للتتابع أو `Promise.all` مع `map` للتوازي.
