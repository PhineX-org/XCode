---
id: callbacks-higher-order
type: lesson
title: الـ Callbacks والدوال العليا
summary: بتتعلّم تبعت دالة كمدخل لدالة تانية (callback)، وتكتب دوال عليا بتاخد دوال، وتفهم setTimeout وترتيب التنفيذ غير المتزامن، وتشوف لمحة عن map وfilter قبل المصفوفات.
time: 26
level: متوسط
tags: callbacks, higher-order-functions, setTimeout, async, functional
---

## 🧭 فكرة الدرس

في الدرس اللي فات عرفنا إن الدالة **قيمة** تتخزّن في متغيّر. الخطوة المنطقية: إنك **تبعتها كمدخل لدالة تانية**. ده معناه إنك تقول لدالة: «اعملي الحاجة دي، وجوه الشغل بتاعك استدعي الدالة اللي هديهالك لما تحتاج». الدالة اللي بتتبعت اسمها **Callback** (استدعاء راجع)، والدالة اللي بتاخدها اسمها **دالة عليا (Higher-Order Function)**.

> [!analogy] التشبيه
> لما تطلب من مطعم دليفري، بتدّيهم **رقم تليفونك**: «اتصلوا بيّا لما الأكل يجهز». رقم التليفون ده هو الـ callback. المطعم مش بيعرف إنت هترد وتعمل إيه (تفتح الباب؟ تبعت حد؟)، هو بس بيتصل بالرقم لما يجهز. بالظبط ده شغل الـ callbacks: أنا بسيب لك **الحاجة اللي هتتنفّذ**، وإنت بتقرر **إمتى**.

الفكرة دي هي أساس كل الكود الحديث: الأحداث (الضغط على زرار)، والتوقيتات، والبيانات اللي بتيجي من السيرفر، وكل دوال المصفوفات.

## 📞 ١) الـ Callback الأساسي

```js
function doTwice(action) {
  action();
  action();
}

function sayHi() {
  console.log("أهلاً!");
}

doTwice(sayHi);
```

```out
أهلاً!
أهلاً!
```

- `doTwice` دالة عليا: بتاخد `action` وتنفّذها مرتين.
- `sayHi` هي الـ callback. لاحظ إننا بعتناها **من غير أقواس**: `doTwice(sayHi)` مش `doTwice(sayHi())`.

> [!warn] الفرق بين `fn` و `fn()`
> `sayHi` معناها «**الدالة نفسها**» (القيمة). `sayHi()` معناها «**نفّذها دلوقتي**» والناتج هو اللي بيتبعت. لو كتبت `doTwice(sayHi())` هتنفّذ `sayHi` فوراً وتبعت `undefined`.

وبما إن الـ arrow قصيرة، بنكتب الـ callback في مكانه:

```js
doTwice(() => console.log("مباشرةً"));
```

### callback بيستقبل بيانات

الدالة العليا ممكن **تبعت** قيم للـ callback:

```js
function repeat(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

repeat(3, n => console.log(`الدورة رقم ${n}`));
```

```out
الدورة رقم 1
الدورة رقم 2
الدورة رقم 3
```

`repeat` مسؤولة عن **التكرار**، وإنت بتحدّد **إيه اللي يتعمل** في كل دورة. فصل المسؤوليات ده بيخلّي الدالة قابلة لإعادة الاستخدام في ١٠٠ سياق.

## 🧮 ٢) دالة تختار العملية

مثال تاني قوي: آلة حاسبة بتاخد العملية كـ callback:

```js
function apply(a, b, operation) {
  return operation(a, b);
}

console.log(apply(6, 3, (x, y) => x + y));
console.log(apply(6, 3, (x, y) => x - y));
console.log(apply(6, 3, Math.max));
```

```out
9
3
6
```

نفس الدالة `apply` عملت ٣ حاجات مختلفة، وكلهم من غير `if` ولا `switch`. وفي الثالثة بعتنا `Math.max` (دالة جاهزة) علشان **أي دالة** تنفع كـ callback.

## ⏰ ٣) setTimeout: callback للمستقبل

أشهر استخدام للـ callbacks: «**نفّذ الدالة دي بعد وقت معيّن**»:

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

الترتيب مفاجأة: `٣` اتطبعت **قبل** `٢`! ليه؟ لأن `setTimeout` مش بتوقف البرنامج. هي بتقول للمتصفح: «شغّل الدالة دي بعد ١٠٠٠ ملّي ثانية» وبتكمّل على طول للسطر اللي بعدها. ده اسمه **الكود غير المتزامن (Asynchronous)**: حاجات بتحصل «في الخلفية» وترجع لما تخلص.

- أول معامل: **الـ callback**. التاني: **الوقت بالملّي ثانية** (`1000` = ثانية).
- `setTimeout` بترجّع رقم (id) تقدر تلغي بيه: `clearTimeout(id)`.
- وفي `setInterval(fn, ms)` بتكرّر كل فترة (وهنشوفها في وحدة المتصفح).

> [!warn] مصيدة شائعة
> ```js
> setTimeout(sayHi(), 1000);   // غلط: بتنفّذ فوراً!
> setTimeout(sayHi, 1000);     // صح
> setTimeout(() => sayHi("نور"), 1000);   // صح مع مدخلات
> ```

وده مثال حي: العدّ التنازلي بـ callback متسلسل:

```html live h=150
<p id="out" style="font-size:2rem">3</p>
<script>
  const out = document.getElementById("out");
  function countdown(n) {
    out.textContent = n > 0 ? n : "🚀 انطلق";
    if (n > 0) {
      setTimeout(() => countdown(n - 1), 700);
    }
  }
  countdown(3);
</script>
```

## 🔭 ٤) لمحة: map و filter (قبل المصفوفات)

أشهر الدوال العليا في JavaScript بتشتغل على **المصفوفات** (قايمة قيم بين `[ ]`، هنتعلّمها في الوحدة الجاية). بس عشان تشوف الفايدة الحقيقية للـ callbacks:

```js
const nums = [1, 2, 3, 4, 5];

console.log(nums.map(n => n * 2));
console.log(nums.filter(n => n % 2 === 0));
```

```out
[2,4,6,8,10]
[2,4]
```

- **`map`**: بتطبّق الـ callback على **كل عنصر** وترجّع مصفوفة جديدة بالنتايج.
- **`filter`**: بتحتفظ بالعناصر اللي الـ callback رجّعت لها `true`.

شوف إزاي كل دالة بتسيب لك **«إيه اللي يتعمل»** بالـ callback. دي القوة الحقيقية.

## 🍝 ٥) تحذير: Callback Hell

لو عملت callbacks جوه callbacks جوه callbacks، الكود بيتحوّل لهرم مرعب:

```js
setTimeout(() => {
  console.log("خطوة 1");
  setTimeout(() => {
    console.log("خطوة 2");
    setTimeout(() => {
      console.log("خطوة 3");
    }, 500);
  }, 500);
}, 500);
```

ده اسمه **Callback Hell** وبيصعب القراءة والتعديل. حلّه الحديث هو **Promises** و**async/await** (هنتعلّمهم في وحدة المتصفح). الآن بس اعرف إنها موجودة.

## 🛠️ جرّب بنفسك

:::try js title="دالة التكرار" h=320
اكتب دالة `repeat(times, action)` بتنفّذ `action` عدد `times` من المرات، وفي كل مرة بتبعت لها **رقم الدورة بادئاً من 1** (`action(1)` ثم `action(2)` ...).
---starter
// اكتب repeat هنا

// جرّب
repeat(3, n => console.log("دورة " + n));
---tests
بتبعت أرقام الدورات 1 لـ times :: return ev('(() => { let s = 0; repeat(3, i => { s += i; }); return s; })()') === 6
بتشتغل بأي عدد وأي callback :: return ev('(() => { const o = []; repeat(2, i => o.push(i * 10)); return o.join(); })()') === '10,20'
repeat(0, ...) مبتنفّذش حاجة :: return ev('(() => { let c = 0; repeat(0, () => { c++; }); return c; })()') === 0
الـ console اتطبع ٣ دورات :: logs.map(l => l.trim()).join('|') === 'دورة 1|دورة 2|دورة 3'
---solution
function repeat(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

repeat(3, n => console.log("دورة " + n));
---hint
حلقة `for (let i = 1; i <= times; i++)` وجواها `action(i);`.
:::

:::try js title="آلة حاسبة بـ callback" h=300
اكتب دالة `apply(a, b, operation)` بترجّع `operation(a, b)`. وبعدين اعمل ثابت `result` بيستخدمها علشان يحسب **`7` ضرب `6`** بـ callback من عندك.
---starter
// اكتب apply هنا

// result

console.log(result);
---tests
apply(6, 3, طرح) = 3 :: ev('apply(6, 3, (x, y) => x - y)') === 3
apply(2, 5, Math.max) = 5 :: ev('apply(2, 5, Math.max)') === 5
result = 42 :: ev('result') === 42
اتطبع 42 :: logs.length >= 1 && logs[logs.length - 1].trim() === '42'
result اتحسب بـ apply :: /result\s*=\s*apply\s*\(/.test(src.js)
---solution
function apply(a, b, operation) {
  return operation(a, b);
}

const result = apply(7, 6, (x, y) => x * y);

console.log(result);
---hint
`function apply(a, b, operation) { return operation(a, b); }` و`const result = apply(7, 6, (x, y) => x * y);`
:::

:::try js title="ترتيب غير متزامن" h=280
خلّي الكود يطبع بالترتيب: `الأول` ثم `التالت` ثم `بعد شوية`. استخدم `setTimeout` بـ **`50`** ملّي ثانية لسطر «بعد شوية»، علشان يتأخّر لبعد الباقي.
---starter
console.log("الأول");

// اطبع "بعد شوية" بعد 50ms باستخدام setTimeout

console.log("التالت");
---tests
الترتيب: الأول ثم التالت ثم بعد شوية :: await wait(300); return logs.map(l => l.trim()).join('|') === 'الأول|التالت|بعد شوية'
استخدمت setTimeout بـ callback :: /setTimeout\s*\(/.test(src.js) && /=>|function/.test(src.js)
مفيش أخطاء :: errors.length === 0
---solution
console.log("الأول");

setTimeout(() => {
  console.log("بعد شوية");
}, 50);

console.log("التالت");
---hint
`setTimeout(() => { console.log("بعد شوية"); }, 50);` وحطّها بين السطرين.
:::

## 🔍 أخطاء شائعة

### ١) استدعاء الدالة بدل تمريرها

```js bad
setTimeout(greet(), 1000);
button.addEventListener("click", greet());
```

```js good
setTimeout(greet, 1000);
button.addEventListener("click", greet);
```

الأقواس `()` بتنفّذ الدالة فوراً وبتبعت **ناتجها** (غالباً `undefined`).

### ٢) توقّع إن setTimeout بتوقف الكود

```js bad
setTimeout(() => console.log("A"), 1000);
console.log("B");   // هتتطبع الأول!
```

```js good
setTimeout(() => {
  console.log("A");
  console.log("B");   // بعد A
}, 1000);
```

أي كود محتاج يستنى النتيجة لازم يكون **جوه الـ callback**.

### ٣) نسيان تمرير معاملات للـ callback

```js bad
setTimeout(greet("نور"), 1000);
```

```js good
setTimeout(() => greet("نور"), 1000);
```

### ٤) تداخل callbacks كتير

```js bad
a(() => b(() => c(() => d())));
```

```js good
// حوّلها لـ Promises و async/await
// (في وحدة المتصفح)
```

## ✅ ملخص

+ **Callback**: دالة بتتبعت كمدخل لدالة تانية علشان تتنادى بعدين.
+ **دالة عليا**: بتاخد دالة (أو بترجّع دالة).
+ ابعت الدالة **من غير أقواس**: `f(callback)` مش `f(callback())`. ولو محتاج مدخلات استخدم arrow: `() => callback("x")`.
+ الدوال العليا بتفصل **«كيف نكرّر»** عن **«ماذا نعمل»** فتتعاد استخدامها.
+ **`setTimeout(fn, ms)`** بتنفّذ `fn` بعد وقت، **من غير ما توقّف** الكود اللي بعدها (غير متزامن).
+ **`map`** و**`filter`** أمثلة على دوال عليا بتشتغل على المصفوفات.
+ **Callback Hell** مشكلة التداخل، وحلها Promises و async/await.

## quiz

### إيه الفرق بين `setTimeout(f, 1000)` و`setTimeout(f(), 1000)`؟
- [ ] مفيش فرق
- [x] الأولى بتبعت الدالة لتتنفّذ بعد ثانية، والتانية بتنفّذها فوراً وبتبعت ناتجها
- [ ] الأولى غلط
- [ ] التانية أسرع

`f()` بتنفّذ الدالة دلوقتي وبتبعت الناتج (غالباً `undefined`) لـ `setTimeout`.

### إيه ترتيب الطباعة؟
```js
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
```
- [ ] `A B C`
- [x] `A C B`
- [ ] `B A C`
- [ ] `C B A`

حتى بـ `0` ملّي ثانية، `setTimeout` غير متزامنة: بتتنفّذ **بعد** ما الكود المتزامن (`A` و`C`) يخلص.

### إيه الدالة العليا (Higher-Order Function)؟
- [ ] دالة طويلة جداً
- [ ] دالة في أعلى الملف
- [x] دالة بتاخد دالة كمعامل أو بترجّع دالة
- [ ] دالة معرّفة بـ `const`

الـ callbacks والدوال اللي بتولّد دوال كلها أمثلة على الدوال العليا.

### إيه ناتج الكود ده؟
```js
function apply(a, b, op) {
  return op(a, b);
}
console.log(apply(2, 3, (x, y) => x * y + 1));
```
- [ ] `5`
- [ ] `6`
- [x] `7`
- [ ] `23`

الـ callback بتحسب `2 * 3 + 1 = 7` وبترجّعها `apply`.

### إيه اللي بيعمله `[1, 2, 3].map(n => n * 10)`؟
- [ ] بيطبع الأرقام
- [ ] بيرجّع `60`
- [x] بيرجّع مصفوفة جديدة `[10, 20, 30]`
- [ ] بيغيّر المصفوفة الأصلية

`map` بتطبّق الـ callback على كل عنصر وبترجّع مصفوفة جديدة بالنتايج.
