---
id: js-quiz-7
type: quiz
title: اختبار وحدة JavaScript المتقدمة
summary: اختبار على الـ Classes والحقول الخاصة والوراثة، وعدم التغيّر (spread وfilter وreduce)، وتنسيق Intl، والـ Modules، وأفكار مشروع مصاريفي (toJSON والتحقق من المخزّن).
level: متقدم
tags: javascript, quiz, classes, modules, immutability, intl
---

## quiz

### إيه اللي هيطبعه الكود ده؟
```js
class Counter {
  constructor() {
    this.value = 0;
  }
  inc() {
    this.value += 1;
  }
}

const a = new Counter();
const b = new Counter();
a.inc();
a.inc();
console.log(a.value, b.value);
```
- [ ] `2 2`
- [x] `2 0`
- [ ] `0 0`
- [ ] `0 2`

كل `new` بيعمل كائن **مستقل** بحالته الخاصة. `a.inc()` غيّر `a` بس، و`b` فضل صفر.

### إيه معنى الحقل `#balance` جوه class؟
- [ ] حقل ثابت (static)
- [ ] حقل بيتخزّن في localStorage
- [x] حقل خاص: متاح جوه الـ class بس، ومحاولة قراءته من برّه خطأ
- [ ] حقل للقراءة فقط بس متاح من برّه

الـ `#` بتعمل **تغليف (encapsulation)**: الحالة الداخلية محمية، ويتعامل معاها الناس عن طريق الدوال والـ getters.

### إيه الغلطة في الكود ده؟
```js
class Dog extends Animal {
  constructor(name, breed) {
    this.breed = breed;
    super(name);
  }
}
```
- [ ] مفيش غلطة
- [ ] لازم نستخدم `static`
- [x] لازم ننادي `super(name)` قبل أي استخدام لـ `this`
- [ ] الـ class لازم يكون ليه constructor واحد بس بدون معاملات

لحد ما `super(...)` تتنفّذ الكائن مش جاهز، فاستخدام `this` قبلها بيطلع `ReferenceError`.

### ليه الكود ده بيطبع false؟
```js
const task = JSON.parse(JSON.stringify(new Task("س")));
console.log(task instanceof Task);
```
- [ ] لأن `JSON.stringify` بتحذف الاسم
- [x] لأن `JSON.parse` بترجّع كائن عادي مش من الـ class، فنبنيه تاني بدالة مثل `Task.fromJSON`
- [ ] لأن `instanceof` مش بتشتغل مع الكائنات
- [ ] لأن `new Task` مش بترجّع كائن

الـ JSON بيشيل النوع والدوال ويسيب البيانات بس، فلازم نرجّع بناء الكائن من البيانات.

### أنهي سطر بيحدّث المصفوفة من غير ما يعدّل الأصلية؟
- [ ] `tasks.push(newTask)`
- [ ] `tasks.splice(0, 1)`
- [x] `const next = [...tasks, newTask]`
- [ ] `tasks.length = 0`

الـ spread بيعمل مصفوفة **جديدة**، فالأصلية تفضل زي ما هي، وده أساس «عدم التغيّر».

### إيه اللي هيحصل هنا؟
```js
const user = { name: "نور", settings: { theme: "dark" } };
const copy = { ...user };
copy.settings.theme = "light";
console.log(user.settings.theme);
```
- [ ] `dark`
- [x] `light`
- [ ] `undefined`
- [ ] خطأ

الـ spread **سطحي**: `settings` كائن مشترك بين النسختين. علشان نسخة عميقة استخدم `structuredClone(user)`.

### إيه نتيجة الكود ده؟
```js
const items = [
  { c: "a", n: 5 },
  { c: "b", n: 2 },
  { c: "a", n: 3 },
];

const totals = items.reduce((acc, i) => {
  acc[i.c] = (acc[i.c] ?? 0) + i.n;
  return acc;
}, {});

console.log(totals.a);
```
- [ ] `5`
- [ ] `3`
- [x] `8`
- [ ] `10`

`reduce` بتجمّع في كائن: فئة `a` أخدت ٥ ثم زادت ٣ فبقت ٨. و`?? 0` بتديها بداية صفر أول مرة.

### إيه اللي بيرجّعه `Object.entries({ a: 1, b: 2 })`؟
- [ ] `["a", "b"]`
- [x] `[["a", 1], ["b", 2]]`
- [ ] `[1, 2]`
- [ ] `{ a: 1, b: 2 }`

بترجّع مصفوفة أزواج `[مفتاح, قيمة]`، وبعدها نقدر نستخدم `map` و`sort` عليها.

### ليه بنعمل `Intl.NumberFormat` مرة واحدة برّه الدالة؟
- [ ] لأن الدوال مش بتقدر تعمل `new`
- [x] لأن إنشاءه أبطأ من استخدامه، فنعيد استخدام نفس الـ formatter
- [ ] لأن `format` مش بتشتغل جوه دالة
- [ ] مفيش فرق خالص

الـ formatter بيجهّز قواعد اللغة والعملة وقت الإنشاء، فاستخدمه مرات كتير بدل ما تبنيه كل مرة.

### إيه الصح لاستيراد `export default` ودالة باسم `helper` من `utils.js`؟
- [ ] `import { main, helper } from "./utils.js"`
- [x] `import main, { helper } from "./utils.js"`
- [ ] `import main, helper from "./utils.js"`
- [ ] `import "./utils.js" as main`

الـ default من غير أقواس وباسم تختاره، والـ named جوه الأقواس بنفس اسمه.

### صفحتك فيها `<script type="module">` ومفتوحة بالنقر المزدوج، والكونسول بيشتكي من CORS. الحل؟
- [ ] حذف `type="module"`
- [ ] تغيير الامتداد لـ `.mjs`
- [x] تشغيل المشروع من سيرفر محلي (زي Live Server أو `npx serve`)
- [ ] إضافة `async` للسكريبت

المتصفح بيمنع تحميل الـ modules من `file://`، فلازم الصفحة تتفتح عن طريق `http`.

### في مشروع مصاريفي، ليه كتبنا الدالة `toJSON()` في ExpenseStore؟
- [ ] علشان الـ class يبقى أسرع
- [x] لأن الحقل الخاص `#items` مش بيظهر في `JSON.stringify`، فالدالة بتقول إيه اللي يتخزّن
- [ ] علشان نمنع الحذف
- [ ] علشان نعمل `import`

من غير `toJSON` هيطلع `{}` لأن الحقول الخاصة مش بتظهر في JSON.

### في مصاريفي، ليه بنفلتر البيانات المخزّنة بـ isValidExpense قبل استخدامها؟
- [ ] علشان نكتب كود أطول
- [x] لأن المخزّن ممكن يتلخبط أو يتعدّل، وتاريخ غلط مثلاً كان هيرمي خطأ في `Intl.DateTimeFormat` ويوقّف الصفحة
- [ ] لأن `localStorage` بتحذف الأرقام
- [ ] علشان الترتيب يبقى أسرع

مبنثقش في أي حاجة جاية من برّه (تخزين أو مستخدم أو شبكة)، بنتحقق من شكلها الأول.

### ليه بنخلّي دالة الرسم (render) المكان الوحيد اللي بيحدّث الشاشة؟
- [ ] لأن JavaScript ممنوع تحدّث الصفحة في أماكن تانية
- [x] علشان الشاشة دايماً تعكس البيانات الحالية، وأي ميزة جديدة تتضاف في مكان واحد من غير ما نحدّث كل معالج حدث بإيدينا
- [ ] لأن `render` أسرع من `createElement`
- [ ] علشان نتجنب استخدام الـ classes

الفكرة: غيّر **البيانات** ثم نادي `render()`. ده بيمنع إن الواجهة تبقى مختلفة عن البيانات.
