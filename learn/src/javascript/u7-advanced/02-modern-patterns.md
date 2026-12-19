---
id: modern-patterns
type: lesson
title: أنماط حديثة بيانات غير متغيّرة وتنسيق Intl
summary: بتتعلم تحدّث البيانات من غير ما تعدّل الأصل (spread وmap وfilter)، وتجمّع وتحسب بـ reduce وObject.entries، وتنسّق الفلوس والتواريخ بـ Intl للعرض بشكل احترافي.
time: 40
level: متقدم
tags: immutability, spread, reduce, entries, intl, structuredClone
---

## 🧭 فكرة الدرس

في التطبيقات الكبيرة أكبر مصدر للأخطاء هو **حد بيعدّل بيانات من مكان وانت مش واخد بالك**. دالة بتغيّر مصفوفة، ودالة تانية بتعتمد عليها، والنتيجة شاشة بتعرض حاجة غلط من غير سبب واضح. الأسلوب الحديث: **متعدّلش الأصل، ارجع نسخة جديدة معدّلة**. وده اسمه **عدم التغيّر (Immutability)**.

> [!analogy] التشبيه
> تخيّل ورقة امتحان اتصوّرت. لو عايز تصحّح، بتصحّح على **نسخة** وتسيب الأصل زي ما هو. كده لو حصلت غلطة بترجع للأصل، ولو حد تاني كان بيقرا منه مبيتفاجئش.

## 📋 ١) تحديث المصفوفات من غير تعديلها

العمليات التلاتة اللي بتحتاجها في أي قايمة: **إضافة** و**حذف** و**تعديل**، وكلها بدون `push` أو `splice`:

```js
const tasks = [
  { id: 1, title: "مذاكرة", done: false },
  { id: 2, title: "رياضة", done: true },
];

// إضافة
const added = [...tasks, { id: 3, title: "قراءة", done: false }];

// حذف
const removed = tasks.filter((t) => t.id !== 1);

// تعديل واحد
const toggled = tasks.map((t) =>
  t.id === 1 ? { ...t, done: !t.done } : t
);

console.log(tasks.length, added.length, removed.length);
console.log(tasks[0].done, toggled[0].done);
```

```out
2 3 1
false true
```

- **`[...tasks, جديد]`**: مصفوفة جديدة فيها القديم وزيادة.
- **`filter`**: بيرجّع مصفوفة جديدة من غير العناصر اللي مش عايزها.
- **`map`** مع `{ ...t, done: !t.done }`: بنرجّع **كائن جديد** للعنصر اللي اتغيّر، ونفس العنصر القديم لباقي العناصر.
- `tasks` الأصلية **فضلت زي ما هي** في كل الحالات.

## 🧱 ٢) تحديث الكائنات (وكمان المتداخلة)

```js
const user = {
  name: "نور",
  settings: { theme: "dark", lang: "ar" },
};

const updated = {
  ...user,
  settings: { ...user.settings, theme: "light" },
};

console.log(user.settings.theme);
console.log(updated.settings.theme);
```

```out
dark
light
```

> [!warn] الـ spread سطحي (shallow)
> `{ ...user }` بتنسخ المستوى الأول بس. الكائنات **اللي جواه** بتفضل مشتركة. علشان كده فوق عملنا `{ ...user.settings, theme: ... }` للمستوى الداخلي كمان. وعلشان نسخة **عميقة** كاملة مرة واحدة استخدم `structuredClone(user)`.

```js
const deep = structuredClone(user);
deep.settings.lang = "en";
console.log(user.settings.lang);
```

```out
ar
```

`structuredClone` بتنسخ كل المستويات (والتواريخ وSet وMap) لكنها **مش بتنسخ الدوال**.

## 🧮 ٣) التجميع والحساب: reduce وObject.entries

عندك مصاريف وعايز مجموع كل فئة:

```js
const expenses = [
  { category: "أكل", amount: 50 },
  { category: "مواصلات", amount: 20 },
  { category: "أكل", amount: 30 },
];

const totals = expenses.reduce((acc, e) => {
  acc[e.category] = (acc[e.category] ?? 0) + e.amount;
  return acc;
}, {});

console.log(totals);
```

```out
{ "أكل": 80, "مواصلات": 20 }
```

- `reduce` بتمشي على المصفوفة وبتبني **كائن** `acc`. الصفر البداية بيجي من `?? 0`.
- بعد كده الكائن ده بنحوّله لمصفوفة علشان نرتّبه أو نعرضه:

```js
const rows = Object.entries(totals)
  .map(([category, total]) => ({ category, total }))
  .sort((a, b) => b.total - a.total);

console.log(rows[0].category);
```

```out
أكل
```

:::terms
Object.entries :: بتحوّل الكائن لمصفوفة أزواج `[مفتاح, قيمة]`.
Object.fromEntries :: العكس: بتبني كائن من مصفوفة أزواج.
reduce :: بتحوّل مصفوفة لقيمة واحدة (رقم أو كائن أو غيره).
structuredClone :: نسخة عميقة من القيمة (من غير الدوال).
:::

## 🪄 ٤) أدوات صغيرة بتوفّر كتير

- **`arr.at(-1)`**: آخر عنصر (بدل `arr[arr.length - 1]`).
- **`arr.flat()`** بتفرد مصفوفة جواها مصفوفات. و**`arr.flatMap(fn)`** بتعمل `map` وبعدها `flat` مرة واحدة.
- **`Array.from({ length: 5 }, (_, i) => i + 1)`**: مصفوفة `[1,2,3,4,5]`.
- **`arr.toSorted()`** و**`arr.toReversed()`**: نسخ مترتبة من غير ما تغيّر الأصل (عكس `sort` و`reverse` اللي بيعدّلوا الأصل).

```js
const nums = [3, 1, 2];
const sorted = nums.toSorted((a, b) => a - b);
console.log(nums, sorted);
console.log(nums.at(-1));
```

```out
[3, 1, 2] [1, 2, 3]
2
```

## 💰 ٥) التنسيق الاحترافي بـ Intl

`toFixed` و`toLocaleString` عادية لكن **`Intl`** بتدّيك تحكم كامل في تنسيق **الأرقام والفلوس والتواريخ** حسب اللغة:

```js
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EGP",
});

console.log(money.format(1234.5));
console.log(new Intl.NumberFormat("en-US").format(1234567));
```

```out
EGP 1,234.50
1,234,567
```

- غيّر `"en-US"` لـ `"ar-EG"` وهتشوف الأرقام والعلامات بالشكل العربي المصري (الأرقام ممكن تظهر هندية `١٢٣`).
- **`style: "currency"`** مع `currency: "EGP"` للجنيه، وكمان `"percent"` للنسب.
- **أنشئ الـ formatter مرة واحدة** وكرر استخدامه: إنشاؤه أبطأ من استخدامه.

والتواريخ:

```js
const fmt = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

console.log(fmt.format(new Date("2026-03-05T00:00:00Z")));
```

```out
5 March 2026
```

وفي الترتيب بالعربي استخدم `localeCompare`:

```js
const names = ["نور", "أحمد", "مريم"];
names.sort((a, b) => a.localeCompare(b, "ar"));
```

> [!tip] نصيحة
> خزّن في `localStorage` **البيانات الخام** (أرقام وتواريخ ISO)، وطبّق التنسيق **وقت العرض بس**. كده تقدر تغيّر اللغة أو العملة من غير ما تلمس البيانات.

## 🛠️ جرّب بنفسك

:::try js title="قايمة غير متغيّرة" h=460
اكتب ٣ دوال **ترجّع مصفوفة جديدة** من غير ما تعدّل الأصلية: `addTask(tasks, title)` بتضيف مهمة (`id` = أكبر `id` + ١ أو ١ لو القايمة فاضية، و`done: false`)، و`removeTask(tasks, id)`، و`toggleTask(tasks, id)` بتعكس `done` للمهمة المطلوبة بس.
---starter
function addTask(tasks, title) {
  // اكتب هنا
}

function removeTask(tasks, id) {
  // اكتب هنا
}

function toggleTask(tasks, id) {
  // اكتب هنا
}
---tests
addTask بتضيف id صح :: const t = [{ id: 4, title: 'أ', done: false }]; const r = ev('addTask')(t, 'ب'); return r.length === 2 && r[1].id === 5 && r[1].title === 'ب' && r[1].done === false;
addTask على قايمة فاضية :: const r = ev('addTask')([], 'أ'); return r.length === 1 && r[0].id === 1;
removeTask بتشيل المطلوب بس :: const t = [{ id: 1, title: 'أ', done: false }, { id: 2, title: 'ب', done: false }]; const r = ev('removeTask')(t, 1); return r.length === 1 && r[0].id === 2;
toggleTask بتعكس مهمة واحدة :: const t = [{ id: 1, title: 'أ', done: false }, { id: 2, title: 'ب', done: true }]; const r = ev('toggleTask')(t, 1); return r[0].done === true && r[1].done === true && r.length === 2;
الأصل متعدّلش :: const t = [{ id: 1, title: 'أ', done: false }]; Object.freeze(t); Object.freeze(t[0]); const f = ev('addTask'); const g = ev('removeTask'); const h = ev('toggleTask'); f(t, 'ب'); g(t, 1); h(t, 1); return t.length === 1 && t[0].done === false;
مفيش push ولا splice :: !/\.(push|splice|pop|shift|unshift)\s*\(/.test(src.js)
---solution
function addTask(tasks, title) {
  const id = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  return [...tasks, { id, title, done: false }];
}

function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}
---hint
`addTask`: `[...tasks, { id, title, done: false }]`. `removeTask`: `filter`. `toggleTask`: `map` ولو الـ `id` مطابق رجّع `{ ...t, done: !t.done }`.
:::

:::try js title="مجموع كل فئة" h=420
اكتب `totalsByCategory(expenses)` بتاخد مصفوفة `{ category, amount }` وترجّع **مصفوفة** `{ category, total }` مرتّبة من الأكبر للأصغر (استخدم `reduce` ثم `Object.entries`).
---starter
function totalsByCategory(expenses) {
  // اكتب هنا
}
---tests
بتجمّع الفئات :: const r = ev('totalsByCategory')([{ category: 'أكل', amount: 50 }, { category: 'مواصلات', amount: 20 }, { category: 'أكل', amount: 30 }]); return r.length === 2 && r[0].category === 'أكل' && r[0].total === 80 && r[1].category === 'مواصلات' && r[1].total === 20;
الترتيب من الأكبر :: const r = ev('totalsByCategory')([{ category: 'أ', amount: 5 }, { category: 'ب', amount: 15 }, { category: 'ج', amount: 10 }]); return r.map((x) => x.category).join('') === 'بجأ';
قايمة فاضية :: const r = ev('totalsByCategory')([]); return Array.isArray(r) && r.length === 0;
مش بيعدّل المدخلات :: const e = [{ category: 'أ', amount: 1 }]; Object.freeze(e); Object.freeze(e[0]); ev('totalsByCategory')(e); return e.length === 1;
استخدم reduce وentries :: /\.reduce\s*\(/.test(src.js) && /Object\.entries/.test(src.js)
---solution
function totalsByCategory(expenses) {
  const totals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});

  return Object.entries(totals)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}
---hint
جمّع في كائن `acc[e.category] = (acc[e.category] ?? 0) + e.amount`، وبعدها `Object.entries(...).map(...)` ثم `sort((a, b) => b.total - a.total)`.
:::

:::try js title="تنسيق الفلوس" h=380
اكتب `formatMoney(amount)` ترجّع المبلغ بالجنيه بالشكل الإنجليزي (`en-US`) باستخدام `Intl.NumberFormat` من نوع `currency` والعملة `EGP`. وأنشئ الـ formatter **مرة واحدة برّه الدالة**.
---starter
function formatMoney(amount) {
  // اكتب هنا
}
---tests
مبلغ بكسور :: ev('formatMoney')(1234.5).replace(/\s/g, ' ') === 'EGP 1,234.50'
مبلغ صحيح :: ev('formatMoney')(7).replace(/\s/g, ' ') === 'EGP 7.00'
صفر :: ev('formatMoney')(0).replace(/\s/g, ' ') === 'EGP 0.00'
استخدم Intl.NumberFormat :: /Intl\.NumberFormat/.test(src.js) && /currency/.test(src.js)
الـ formatter برّه الدالة :: src.js.indexOf('Intl.NumberFormat') < src.js.indexOf('function formatMoney')
---solution
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EGP",
});

function formatMoney(amount) {
  return money.format(amount);
}
---hint
`const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "EGP" });` برّه الدالة، وجواها `return money.format(amount)`.
:::

:::try js title="تحديث كائن متداخل" h=380
اكتب `setTheme(user, theme)` ترجّع كائن جديد فيه `settings.theme` متغيّر، وباقي `settings` (زي `lang`) كما هو، **من غير ما تعدّل** `user` الأصلي.
---starter
function setTheme(user, theme) {
  // اكتب هنا
}
---tests
التغيير اتعمل :: const u = { name: 'نور', settings: { theme: 'dark', lang: 'ar' } }; const r = ev('setTheme')(u, 'light'); return r.settings.theme === 'light' && r.settings.lang === 'ar' && r.name === 'نور';
الأصل متعدّلش :: const u = { name: 'نور', settings: { theme: 'dark', lang: 'ar' } }; Object.freeze(u); Object.freeze(u.settings); const r = ev('setTheme')(u, 'sepia'); return u.settings.theme === 'dark' && r !== u && r.settings !== u.settings;
استخدم spread :: /\.\.\.\s*user/.test(src.js)
---solution
function setTheme(user, theme) {
  return {
    ...user,
    settings: { ...user.settings, theme },
  };
}
---hint
`return { ...user, settings: { ...user.settings, theme } };`
:::

## 🔍 أخطاء شائعة

### ١) تعديل الأصل جوه دالة «بترجع جديد»

```js bad
function addTask(tasks, title) {
  tasks.push({ title });
  return tasks;
}
```

```js good
function addTask(tasks, title) {
  return [...tasks, { title }];
}
```

الأولى بتغيّر المصفوفة اللي اتبعتت وبترجّعها، فالاتنين نفس الحاجة وأي حد تاني بيستخدمها هيتأثر.

### ٢) نسيان إن الـ spread سطحي

```js bad
const copy = { ...user };
copy.settings.theme = "light";
```

```js good
const copy = structuredClone(user);
copy.settings.theme = "light";
```

في الأولى `settings` لسه **مشتركة** مع الأصل، فالأصل اتغيّر برضه.

### ٣) sort على المصفوفة الأصلية

```js bad
const top = scores.sort((a, b) => b - a)[0];
```

```js good
const top = scores.toSorted((a, b) => b - a)[0];
```

`sort` بيرتّب **المصفوفة نفسها** ويغيّر ترتيبها للكل. `toSorted` بيرجّع نسخة مترتبة.

### ٤) تنسيق البيانات قبل تخزينها

```js bad
localStorage.setItem("price", "EGP 1,234.50");
```

```js good
localStorage.setItem("price", JSON.stringify(1234.5));
```

خزّن الرقم الخام وطبّق `Intl` وقت العرض بس، وإلا مش هتعرف تحسب عليه.

## ✅ ملخص

+ **متعدّلش الأصل**: ارجع نسخة جديدة. إضافة `[...arr, x]`، حذف `filter`، تعديل `map` مع `{ ...item, ... }`.
+ الـ spread **سطحي**: للنسخ العميقة `structuredClone` (من غير دوال).
+ **`reduce`** لتجميع القيم، و**`Object.entries`** و**`Object.fromEntries`** للتحويل بين الكائن والمصفوفة.
+ **`at`** و**`flat`** و**`flatMap`** و**`toSorted`** و**`Array.from`** أدوات حديثة بتختصر كود كتير.
+ **`Intl.NumberFormat`** و**`Intl.DateTimeFormat`** لتنسيق الفلوس والتواريخ، وأنشئها مرة واحدة.
+ خزّن **بيانات خام** وطبّق التنسيق **وقت العرض**.

## quiz

### إيه اللي هيطبعه الكود ده؟
```js
const a = [1, 2];
const b = [...a, 3];
console.log(a.length, b.length);
```
- [ ] `3 3`
- [ ] `2 2`
- [x] `2 3`
- [ ] `3 2`

الـ spread بيعمل مصفوفة جديدة، فالأصلية `a` فضلت بعنصرين.

### أنهي دالة بترجّع مصفوفة جديدة من غير عناصر معيّنة، ومبتعدّلش الأصل؟
- [ ] `splice`
- [ ] `pop`
- [x] `filter`
- [ ] `push`

`filter` بترجّع مصفوفة جديدة فيها العناصر اللي حققت الشرط بس.

### إيه الفرق بين `{ ...user }` و`structuredClone(user)`؟
- [ ] مفيش فرق
- [x] الـ spread بينسخ المستوى الأول بس (الكائنات الداخلية مشتركة)، و`structuredClone` بينسخ كل المستويات
- [ ] `structuredClone` بتنسخ الدوال كمان
- [ ] الـ spread بيعمل نسخة عميقة

الكائنات اللي جوه بتفضل مشتركة مع الـ spread، علشان كده تعديل `copy.settings.theme` بيأثر على الأصل.

### ليه الأفضل نخزّن الرقم الخام في `localStorage` ونطبّق `Intl` وقت العرض؟
- [ ] لأن `localStorage` ما بتقبلش النصوص
- [ ] لأن `Intl` بتشتغل في الـ localStorage بس
- [x] علشان نقدر نحسب على الرقم ونغيّر اللغة والعملة من غير ما نلمس البيانات
- [ ] مفيش سبب

النص المنسّق (`EGP 1,234.50`) مش رقم، فمش هتقدر تجمّع عليه من غير تحويله تاني.

### إيه اللي بترجّعه `Object.entries({ a: 1, b: 2 })`؟
- [ ] `["a", "b"]`
- [ ] `[1, 2]`
- [x] `[["a", 1], ["b", 2]]`
- [ ] `{ a: 1, b: 2 }`

بترجّع مصفوفة أزواج `[مفتاح, قيمة]`، وده بيخليك تستخدم `map` و`sort` على محتوى الكائن.
