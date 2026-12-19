---
id: timers-events-loop
type: lesson
title: التوقيتات والـ Event Loop
summary: بتستخدم setTimeout وsetInterval وتلغيهم بـ clear، وتفهم إزاي JavaScript بتنفّذ كود غير متزامن بالـ event loop رغم إنها خيط واحد، وتكتب debounce وعدّاد تنازلي، وتعرف ليه setTimeout بصفر لسه بتتأخر.
time: 32
level: متوسط
tags: setTimeout, setInterval, event-loop, async, debounce
---

## 🧭 فكرة الدرس

لحد دلوقتي كود JavaScript بتاعك كان بيتنفّذ **سطر ورا سطر**، وكل سطر بيستنى اللي قبله. لكن الواقع مليان حاجات **بتاخد وقت**: انتظار ثانيتين، رد من السيرفر، ضغطة زرار هتحصل بعد دقيقة. مينفعش المتصفح كله يقف مستني.

الحل: **الكود غير المتزامن (Asynchronous)**: بنقول «ابدأ الشغلانة دي، وأول ما تخلّص نادِ على الدالة دي»، والباقي يكمّل في الوقت ده. وده اللي بنفهمه في الدرس: التوقيتات، وبعدها الـ **event loop** اللي بيحرّك كل ده.

> [!analogy] التشبيه
> زي **مطعم فيه جرسون واحد**: بياخد طلبك ويدّيه للمطبخ، **وبدل ما يقف مستنيك**، بيروح ياخد طلب الطاولة اللي جنبك. لما المطبخ يخلّص طلبك بيناديه، وهو يرجّعلك الأكل. الجرسون واحد بس لكنه مش واقف عاطل. ده بالظبط الـ event loop.

## ⏲️ ١) setTimeout: نفّذ بعد وقت

```js
console.log("١");

setTimeout(() => {
  console.log("٢ (بعد ثانية)");
}, 1000);

console.log("٣");
```

```out
١
٣
٢ (بعد ثانية)
```

الصيغة: **`setTimeout(الدالة, الوقت_بالملي_ثانية)`**. لاحظ الترتيب: الـ `٣` اتطبع **قبل** الـ `٢`، لأن `setTimeout` **ما بتوقفش** الكود: بتسجّل الدالة وتكمّل، والدالة بتتنفّذ لما الوقت يعدّي.

وبتقدر تبعت معاملات:

```js
setTimeout((name) => console.log("أهلاً " + name), 500, "نور");
```

### إلغاء المؤقّت

`setTimeout` بترجّع **رقم تعريف**، نستخدمه في الإلغاء بـ `clearTimeout`:

```js
const id = setTimeout(() => console.log("مش هتتطبع"), 1000);
clearTimeout(id);
```

وده مفيد لـ «إلغاء عملية لو المستخدم غيّر رأيه».

## 🔁 ٢) setInterval: كرّر كل فترة

```js
let n = 3;

const id = setInterval(() => {
  console.log(n);
  n--;

  if (n === 0) {
    clearInterval(id);
    console.log("انتهى");
  }
}, 1000);
```

```out
3
2
1
انتهى
```

- **`setInterval(الدالة, الفترة)`** بتكرّر **للأبد** لحد ما تلغيها.
- **`clearInterval(id)`** بتوقفها. لازم تحتفظ بالـ `id`.

> [!warn] متنساش clearInterval
> المؤقّت اللي مش بتلغيه بيفضل شغال، حتى لو الشاشة اتغيّرت: بيستهلك ذاكرة ومعالج، وممكن يحدّث عناصر مبقتش موجودة. دايماً فكّر: **«إمتى هوقفه؟»**

وده مثال حي: ساعة إيقاف (stopwatch) بتبدأ وتقف:

```html live h=170
<p id="time" style="font-size:2rem;margin:0">0.0</p>
<button id="start">ابدأ</button>
<button id="stop">وقّف</button>
<button id="reset">صفّر</button>
<script>
  let seconds = 0;
  let timer = null;
  const out = document.getElementById("time");

  function show() { out.textContent = seconds.toFixed(1); }

  document.getElementById("start").onclick = function () {
    if (timer !== null) return;
    timer = setInterval(function () {
      seconds += 0.1;
      show();
    }, 100);
  };
  document.getElementById("stop").onclick = function () {
    clearInterval(timer);
    timer = null;
  };
  document.getElementById("reset").onclick = function () {
    seconds = 0;
    show();
  };
</script>
```

لاحظ `timer = null` بعد الإيقاف، وفحص `if (timer !== null) return` علشان الضغط المزدوج على «ابدأ» ميعملش مؤقّتين.

## 🔄 ٣) الـ Event Loop: إزاي ده بيشتغل؟

JavaScript لغة **بخيط واحد (single-threaded)**: بتعمل **حاجة واحدة في اللحظة**. طب إزاي بتعمل حاجات «في نفس الوقت» (مؤقّتات، شبكة، ضغطات)؟

السر إن اللي بيستنى (المؤقّت، الشبكة) **مش JavaScript**: ده المتصفح نفسه (Web APIs). JavaScript بتسلّمله الشغلانة وتكمّل. ولما يخلّص، بيحط الدالة في **طابور (Queue)**. وفي **الـ event loop**، حلقة بتكرر:

```text
┌─ Call Stack ──────┐      ┌─ Web APIs (المتصفح) ─┐
│ الكود اللي بيتنفّذ│ ───▶ │ مؤقّتات، fetch، أحداث│
└───────▲───────────┘      └──────────┬───────────┘
        │                             │ لما يخلّص
        │      ┌─ Task Queue ─────────▼───┐
        └───── │ دوال مستنية دورها        │
   Event Loop  └──────────────────────────┘
   (لما الـ Stack يفضى، خد أول واحدة من الطابور)
```

القاعدة: **الـ event loop مبتاخدش دالة من الطابور إلا لما الـ Call Stack يفضى تماماً**، يعني لما الكود الحالي كله يخلّص.

### ليه setTimeout بصفر لسه متأخرة؟

```js
console.log("أ");

setTimeout(() => console.log("ب (صفر!)"), 0);

console.log("ج");
```

```out
أ
ج
ب (صفر!)
```

رغم إن الوقت صفر، الدالة **بتتحط في الطابور**، ومش هتتنفّذ إلا بعد ما الكود الحالي (`أ` و`ج`) يخلّص. ده بيتأكد: **`setTimeout(fn, 0)` معناها «بعد ما تخلّص اللي في إيدك»**، مش «دلوقتي».

### الوقت في setTimeout «حد أدنى» مش ضمان

الـ `1000` معناها «**على الأقل** ثانية». لو الكود الحالي مشغول، المؤقّت بيتأخر. وهنا خطر:

```js
setTimeout(() => console.log("اتأخرت"), 100);

const end = Date.now() + 3000;
while (Date.now() < end) {
}
```

الحلقة دي **بتحجز** الـ Call Stack ٣ ثواني، فالمؤقّت (١٠٠ملي) مبينفّذش إلا بعدها، **والصفحة كلها بتتجمّد** (مفيش ضغطات ولا تمرير). علشان كده **متعملش حلقات طويلة** على الخيط الرئيسي.

## 🎛️ ٤) Debounce: استنى لحد ما المستخدم يوقف

مثال حقيقي: خانة بحث، ومش عايز تبحث مع **كل حرف**، عايز تستنى لما المستخدم **يسكت** نص ثانية. ده اسمه **debounce**، ودالته أشهر استخدامات `clearTimeout`:

```js
function debounce(fn, ms) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((text) => console.log("بحث عن:", text), 300);

search("ن");
search("نو");
search("نور");
```

```out
بحث عن: نور
```

كل نداء **بيلغي المؤقّت السابق** ويبدأ واحد جديد. فبعد آخر نداء بـ ٣٠٠ ملي بس، الدالة بتتنفّذ **مرة واحدة**. (ده **closure** كمان: `timer` متخزّن جوه الدالة اللي بترجع).

والـ `...args` (Rest) بتجمّع المعاملات و`fn(...args)` (Spread) بتفردها: علشان تبعت اللي جاي للدالة الأصلية.

## 🏁 ٥) requestAnimationFrame (للحركة)

لو بتعمل **حركة**، `setInterval` مش الأفضل. استخدم:

```js
function step() {
  // حدّث الحركة
  requestAnimationFrame(step);
}
requestAnimationFrame(step);
```

المتصفح بينادي الدالة **قبل كل رسمة** للشاشة (حوالي ٦٠ مرة في الثانية)، وبيوقفها لما التبويب يتخفّى. للحركة الناعمة دي الأفضل.

## 🛠️ جرّب بنفسك

:::try js title="الترتيب غير المتزامن" h=280
الكود ده بيطبع `بداية` ثم `نهاية`. ضيف بينهم سطر بـ `setTimeout` (بوقت `0`) بيطبع `تأجيل`، وشوف إن الترتيب النهائي: `بداية` ثم `نهاية` ثم `تأجيل`.
---starter
console.log("بداية");

// ضيف setTimeout هنا

console.log("نهاية");
---tests
الترتيب: بداية ثم نهاية ثم تأجيل :: await wait(80); return logs.join() === 'بداية,نهاية,تأجيل';
استخدمت setTimeout :: /setTimeout\s*\(/.test(src.js)
---solution
console.log("بداية");

setTimeout(() => {
  console.log("تأجيل");
}, 0);

console.log("نهاية");
---hint
`setTimeout(() => { console.log("تأجيل"); }, 0);`
:::

:::try js title="عدّاد تنازلي" h=380
اكتب دالة `countdown(n)` بتطبع الأرقام من `n` لـ `1` **كل ٥٠ ملي ثانية** (بـ `setInterval`)، وبعدها تطبع `انتهى` وتوقف المؤقّت بـ `clearInterval`. مثال `countdown(3)` تطبع: `3` ثم `2` ثم `1` ثم `انتهى`.
---starter
function countdown(n) {
  // اكتب هنا
}
---tests
countdown(3) بتطبع 3 و2 و1 وانتهى :: const start = logs.length; ev('countdown(3)'); await wait(450); return logs.slice(start).join() === '3,2,1,انتهى';
المؤقّت بيتوقف ومبيكرّرش :: const start = logs.length; ev('countdown(2)'); await wait(400); const n = logs.length; await wait(200); return logs.length === n && logs.slice(start).join() === '2,1,انتهى';
بتشتغل من رقم تاني :: const start = logs.length; ev('countdown(1)'); await wait(250); return logs.slice(start).join() === '1,انتهى';
استخدمت setInterval وclearInterval :: /setInterval\s*\(/.test(src.js) && /clearInterval\s*\(/.test(src.js)
---solution
function countdown(n) {
  const id = setInterval(() => {
    if (n === 0) {
      clearInterval(id);
      console.log("انتهى");
      return;
    }
    console.log(n);
    n--;
  }, 50);
}
---hint
جوه الـ interval: لو `n === 0` اطبع `انتهى` وأوقف بـ `clearInterval(id)` واعمل `return`، وإلا اطبع `n` وانقصه.
:::

:::try js title="debounce" h=420
اكتب دالة `debounce(fn, ms)` بترجّع دالة جديدة: كل ما تتنادى بتلغي المؤقّت القديم وتبدأ واحد جديد، فالـ `fn` الأصلية بتتنفّذ **مرة واحدة** بعد ما يعدّي `ms` من **آخر نداء**، وبتاخد نفس المعاملات.
---starter
function debounce(fn, ms) {
  // اكتب هنا
}
---tests
٣ نداءات سريعة بتتنفّذ مرة واحدة :: let n = 0; const d = ev('debounce')(() => { n++; }, 60); d(); d(); d(); await wait(20); const early = n; await wait(140); return early === 0 && n === 1;
المعاملات بتوصل لآخر نداء :: let got = null; const d = ev('debounce')((x) => { got = x; }, 40); d(1); d(2); d(3); await wait(140); return got === 3;
نداء بعد الانتظار بيتنفّذ تاني :: let n = 0; const d = ev('debounce')(() => { n++; }, 30); d(); await wait(100); d(); await wait(100); return n === 2;
استخدمت clearTimeout وsetTimeout :: /clearTimeout\s*\(/.test(src.js) && /setTimeout\s*\(/.test(src.js)
---solution
function debounce(fn, ms) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
---hint
متغيّر `timer` برّه الدالة الراجعة. جواها: `clearTimeout(timer)` ثم `timer = setTimeout(() => fn(...args), ms)`.
:::

## 🔍 أخطاء شائعة

### ١) استدعاء الدالة بدل تمريرها

```js bad
setTimeout(sayHi(), 1000);
```

```js good
setTimeout(sayHi, 1000);
```

الأولى بتنفّذ `sayHi` فوراً.

### ٢) نسيان clearInterval

```js bad
setInterval(() => console.log("بيتكرر للأبد"), 1000);
```

```js good
const id = setInterval(tick, 1000);
// لما نخلّص:
clearInterval(id);
```

### ٣) افتراض إن setTimeout بالظبط

```js bad
setTimeout(() => console.log("بالظبط بعد ١٠٠ملي"), 100);
```

```js good
const start = Date.now();
setTimeout(() => console.log(Date.now() - start), 100);
```

الوقت **حد أدنى**، والقياس الحقيقي بـ `Date.now()`.

### ٤) الحلقات الطويلة اللي بتجمّد الصفحة

```js bad
while (Date.now() < end) { }
```

```js good
setTimeout(nextChunk, 0);
```

قسّم الشغل الكبير لقطع صغيرة، وسيب المتصفح يتنفّس بينهم.

### ٥) مؤقّتين على نفس الزرار

```js bad
startBtn.onclick = () => {
  timer = setInterval(tick, 100);
};
```

```js good
startBtn.onclick = () => {
  if (timer !== null) return;
  timer = setInterval(tick, 100);
};
```

## ✅ ملخص

+ **`setTimeout(fn, ms)`** بتنفّذ `fn` مرة بعد `ms`، و**`setInterval`** بتكرّر. وبترجّعوا `id` تلغيه بـ **`clearTimeout`** و**`clearInterval`**.
+ مش بتوقف الكود: الكود اللي بعدها بيكمّل. الدالة بتتنفّذ **لما الـ Stack يفضى**.
+ **Event Loop**: JavaScript خيط واحد. المتصفح بيستنى (مؤقّتات وشبكة) ويحط الدوال الجاهزة في **طابور**، والـ loop بيجيبها لما الـ Call Stack يفضى.
+ **`setTimeout(fn, 0)`** معناها «بعد ما تخلّص اللي في إيدك». والوقت **حد أدنى** مش ضمان.
+ **الحلقات الطويلة بتجمّد** الصفحة. قسّم الشغل.
+ **debounce**: `clearTimeout` ثم `setTimeout` جوه closure: ينفّذ بعد ما المستخدم يسكت.
+ **`requestAnimationFrame`** للحركة الناعمة.

## quiz

### إيه الترتيب اللي هيتطبع؟
```js
console.log("١");
setTimeout(() => console.log("٢"), 0);
console.log("٣");
```
- [ ] `١` ثم `٢` ثم `٣`
- [x] `١` ثم `٣` ثم `٢`
- [ ] `٢` ثم `١` ثم `٣`
- [ ] `٣` ثم `٢` ثم `١`

الدالة اللي في `setTimeout` بتتحط في الطابور وبتتنفّذ بعد ما الكود الحالي يخلّص، حتى لو الوقت صفر.

### إزاي توقف `setInterval`؟
- [ ] `stopInterval(id)`
- [x] `clearInterval(id)`
- [ ] `setInterval(id, 0)`
- [ ] `id.stop()`

`setInterval` بترجّع `id`، وبتبعته لـ `clearInterval` علشان توقفه.

### ليه الكود ده بيجمّد الصفحة؟
```js
while (true) {}
```
- [ ] لأن `true` غلط
- [x] لأن الحلقة بتحجز الـ Call Stack، فالـ event loop مش بيقدر يشغّل أي حاجة تانية
- [ ] لأن `while` ممنوعة
- [ ] لأن المتصفح بطيء

JavaScript بخيط واحد، فأي كود طويل بيمنع الصفحة من الاستجابة.

### إيه الغرض من debounce في خانة البحث؟
- [ ] تسريع الكتابة
- [x] ننتظر لحد ما المستخدم يسكت قبل ما ننفّذ البحث، فمنبحثش مع كل حرف
- [ ] نمسح الخانة
- [ ] نكرر البحث كل ثانية

debounce بيلغي المؤقّت القديم مع كل نداء، فبيتنفّذ بعد آخر نداء بـ `ms` بس.

### ٥٠٠ملي في `setTimeout(fn, 500)` معناها إيه؟
- [ ] هتتنفّذ بالظبط بعد ٥٠٠ملي
- [ ] هتتنفّذ قبل ٥٠٠ملي
- [x] هتتنفّذ بعد ٥٠٠ملي **على الأقل**، وممكن تتأخر لو الكود مشغول
- [ ] هتتنفّذ كل ٥٠٠ملي

المؤقّت بيحدد أقل وقت، والتنفيذ الفعلي بيستنى فضاء الـ Call Stack.
