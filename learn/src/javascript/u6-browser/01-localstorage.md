---
id: localstorage
type: lesson
title: التخزين في المتصفح: localStorage
summary: بتحفظ بيانات في المتصفح تفضل بعد إغلاق الصفحة بـ localStorage وsessionStorage، وتخزّن كائنات ومصفوفات بـ JSON، وتعمل دوال مساعدة آمنة، وتفهم حدود التخزين وليه متحفظش كلمات سر أو بيانات حساسة فيه.
time: 30
level: متوسط
tags: localStorage, sessionStorage, json, persistence, security
---

## 🧭 فكرة الدرس

كل التطبيقات اللي بنيتها لحد دلوقتي **بتنسى كل حاجة** أول ما تقفل الصفحة أو تعمل Refresh: المهام، العدّاد، المفضّلة. علشان الصفحة «تفتكر»، لازم نحفظ البيانات في مكان **بيفضل** بعد إغلاق الصفحة. وأبسط مكان في المتصفح هو **`localStorage`**.

> [!analogy] التشبيه
> الذاكرة العادية (المتغيّرات) زي **ورقة مسودة**: بتتمسح لما تخلّص. الـ `localStorage` زي **دولاب صغير** بتحطه جنب مكتبك في المتصفح: حاجتك فيه مش بتروح لما تقفل الصفحة. بس الدولاب **ليك إنت بس** على الجهاز ده، ومش بتاع حد تاني.

## 🔑 ١) الأساسيات: مفتاح وقيمة

الـ `localStorage` زي Map بسيطة: **مفتاح ← قيمة**، وكلهم **نصوص**:

```js
localStorage.setItem("name", "نور");

console.log(localStorage.getItem("name"));
console.log(localStorage.getItem("age"));

localStorage.removeItem("name");
console.log(localStorage.getItem("name"));
```

```out
نور
null
null
```

:::terms
setItem(key, value) :: بتحفظ القيمة (لو المفتاح موجود بتستبدله).
getItem(key) :: بترجّع القيمة، أو **`null`** لو المفتاح مش موجود.
removeItem(key) :: بتمسح مفتاح واحد.
clear() :: بتمسح **كل** حاجة في المخزن (خطر!).
length و key(i) :: عدد العناصر، واسم المفتاح رقم `i` (للمرور على كله).
:::

وفي طريقة مختصرة بتشتغل لكن مش الأفضل: `localStorage.name = "نور"`. التزم بالدوال لأنها أوضح وأأمن.

### كل حاجة بتتحوّل لنص!

```js
localStorage.setItem("count", 5);
localStorage.setItem("done", true);

console.log(localStorage.getItem("count"));
console.log(typeof localStorage.getItem("count"));
console.log(localStorage.getItem("done") === true);
```

```out
5
string
false
```

الرقم `5` اتخزّن كنص `"5"`، والـ `true` كنص `"true"`. فلما تقراهم لازم **تحوّلهم** بنفسك: `Number(...)` للرقم، و`=== "true"` للمنطقي.

> [!warn] أشهر خطأ
> `localStorage.getItem("count") + 1` بيدّي `"51"` مش `6`. دايماً `Number(localStorage.getItem("count") ?? 0) + 1`.

وده نمط **العدّاد اللي بيفضل**:

```js
const visits = Number(localStorage.getItem("visits") ?? 0) + 1;
localStorage.setItem("visits", visits);
console.log(`زيارتك رقم ${visits}`);
```

`?? 0` بتديك صفر لو أول مرة (لأن `getItem` بترجّع `null`).

## 📦 ٢) تخزين الكائنات والمصفوفات بـ JSON

الكائن والمصفوفة **مش نصوص**. لو خزّنتهم مباشرة بيتحوّلوا لـ `"[object Object]"` وتخسر البيانات:

```js
localStorage.setItem("user", { name: "نور" });
console.log(localStorage.getItem("user"));
```

```out
[object Object]
```

الحل اللي اتعلمناه في وحدة البيانات: **`JSON`**:

```js
const user = { name: "نور", skills: ["js", "css"] };

localStorage.setItem("user", JSON.stringify(user));

const saved = JSON.parse(localStorage.getItem("user"));
console.log(saved.skills[1]);
```

```out
css
```

الدورة: **`JSON.stringify`** عند الحفظ، و**`JSON.parse`** عند القراءة.

### دوال مساعدة آمنة

بدل ما نكرر الكود ونفتكر نحمي كل مرة، نكتب دالتين:

```js
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

function load(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

save("settings", { theme: "dark", size: 16 });
console.log(load("settings"));
console.log(load("nothing", []));
```

```out
{"theme":"dark","size":16}
[]
```

ليه `try/catch`؟ لسببين حقيقيين:

1. **`JSON.parse`** بتطلع خطأ لو النص تالف (حد عدّل التخزين من أدوات المطوّر، أو إصدار قديم من تطبيقك).
2. **`setItem`** ممكن تفشل لو المساحة امتلت، أو المستخدم في وضع التصفح الخاص في بعض المتصفحات، أو التخزين ممنوع. التطبيق مينهارش علشان كده.

والـ `fallback` هو القيمة الافتراضية لو مفيش حاجة محفوظة.

## 🧭 ٣) localStorage مقابل sessionStorage

```js
sessionStorage.setItem("step", "2");
console.log(sessionStorage.getItem("step"));
```

:::terms
localStorage :: بيفضل **لحد ما تمسحه** (حتى بعد إغلاق المتصفح وإعادة تشغيل الجهاز). مشترك بين كل تبويبات نفس الموقع.
sessionStorage :: بيفضل **لتبويب واحد فقط** وبينتهي لما تقفل التبويب. بنفس الدوال بالظبط.
:::

استخدم `sessionStorage` لحاجات مؤقتة (خطوة في فورم متعدد الصفحات)، و`localStorage` لحاجات دايمة (إعدادات، مهام، ثيم).

## 🌗 ٤) مثال عملي: ثيم داكن بيفتكره المتصفح

```js
const KEY = "theme";

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem(KEY, theme);
}

applyTheme(localStorage.getItem(KEY) ?? "light");

document.querySelector("#toggle").addEventListener("click", () => {
  const next = document.body.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
});
```

أول ما الصفحة تفتح بنقرا الثيم المحفوظ (أو `light`)، وكل ما المستخدم يبدّل بنحفظ. ولما يرجع بكرة هيلاقي اختياره. ده نفس اللي عملناه في الموقع هنا (X Code بيحفظ ثيمك).

## 📏 ٥) الحدود والمحاذير

- **الحجم**: حوالي **٥ ميجابايت** لكل موقع. كفاية لإعدادات ومهام، مش لصور أو ملفات كبيرة.
- **متزامن (synchronous)**: كل عملية بتوقف الصفحة لحظة. متحطش بيانات ضخمة.
- **نصوص فقط** (مع JSON).
- **لكل موقع (origin) لوحده**: موقعك مش بيشوف تخزين موقع تاني.
- **على جهاز ومتصفح واحد**: مهامك على موبايلك مش هتظهر على اللابتوب. للمزامنة محتاج سيرفر.
- **المستخدم يقدر يمسحه**: من إعدادات المتصفح. متعتمدش عليه لبيانات «مهمة جداً».

> [!warn] مش مكان للأسرار!
> أي JavaScript بتشتغل في صفحتك (وأي سكريبت خارجي أو ثغرة XSS) تقدر **تقرا كل** `localStorage`. فـ **متخزّنش كلمات سر، ولا أرقام كروت، ولا بيانات حساسة** فيه. التخزين هنا للإعدادات وبيانات التطبيق العادية. (وفي مشروع التسجيل والدخول هنشرح ده بالتفصيل.)

## 🛠️ جرّب بنفسك

:::try js title="احفظ واقرا" h=300
1. احفظ الاسم `نور` تحت المفتاح `username` في `localStorage`.
2. اقراه في متغيّر `saved` واطبعه بـ `console.log`.
---starter
// احفظ هنا

const saved = null;
---tests
اتحفظ username = نور :: ls('username') === 'نور'
saved = نور :: ev('saved') === 'نور'
اتطبع نور :: logs.length >= 1 && logs[logs.length - 1].trim() === 'نور'
استخدمت setItem وgetItem :: /setItem\s*\(/.test(src.js) && /getItem\s*\(/.test(src.js)
---solution
localStorage.setItem("username", "نور");

const saved = localStorage.getItem("username");
console.log(saved);
---hint
`localStorage.setItem("username", "نور");` ثم `const saved = localStorage.getItem("username");`
:::

:::try js title="عدّاد الزيارات" h=340
اكتب دالة `countVisit()` بتزوّد عدّاد الزيارات المحفوظ تحت المفتاح `visits` واحد، وتحفظه تاني، وترجّع العدد الجديد **كرقم**.

أول مرة المفتاح مش موجود، فلازم الدالة تبدأ من صفر. وناديها مرة واحدة واطبع ناتجها.
---starter
function countVisit() {
  // اكتب هنا
}
---tests
النداء بيزوّد واحد ويرجّع رقم :: const a = ev('countVisit()'); const b = ev('countVisit()'); return typeof a === 'number' && b === a + 1;
العدد الجديد بيتخزّن :: const b = ev('countVisit()'); return Number(ls('visits')) === b;
استخدمت Number وsetItem :: /Number\s*\(/.test(src.js) && /setItem\s*\(/.test(src.js)
بتتعامل مع المفتاح الناقص بـ ?? أو || :: /\?\?|\|\|/.test(src.js)
---solution
function countVisit() {
  const visits = Number(localStorage.getItem("visits") ?? 0) + 1;
  localStorage.setItem("visits", visits);
  return visits;
}

console.log(countVisit());
---hint
`Number(localStorage.getItem("visits") ?? 0) + 1` بتديك 1 لو أول مرة. بعدين `setItem` و`return visits`.
:::

:::try js title="دوال save وload" h=420
اكتب الدالتين:

1. `save(key, value)`: بتخزّن `value` كـ JSON تحت `key`.
2. `load(key, fallback)`: بترجّع القيمة المحفوظة (بعد `JSON.parse`)، ولو المفتاح مش موجود أو النص تالف ترجّع `fallback`.
---starter
function save(key, value) {
  // اكتب هنا
}

function load(key, fallback) {
  // اكتب هنا
}
---tests
save وload بيرجّعوا نفس الكائن :: ev('save("u", { a: 1, b: [2, 3] })'); return ev('load("u", null).b[1]') === 3;
المخزّن JSON صحيح :: JSON.parse(ls('u')).a === 1
مفتاح ناقص بيرجّع fallback :: ev('load("nothing", "default")') === 'default'
fallback مصفوفة فاضية بتشتغل :: ev('Array.isArray(load("nothing2", []))') === true
نص تالف بيرجّع fallback من غير خطأ :: localStorage.setItem('bad', '{مش json'); return ev('load("bad", 42)') === 42 && errors.length === 0;
استخدمت JSON.stringify وJSON.parse وtry :: /JSON\.stringify/.test(src.js) && /JSON\.parse/.test(src.js) && /try\s*\{/.test(src.js)
---solution
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}
---hint
`save` بتعمل `setItem(key, JSON.stringify(value))`. و`load` بتجيب `raw` وترجّع `fallback` لو `null`، وإلا `JSON.parse(raw)` جوا `try`.
:::

## 🔍 أخطاء شائعة

### ١) تخزين كائن من غير JSON

```js bad
localStorage.setItem("user", { name: "نور" });
```

```js good
localStorage.setItem("user", JSON.stringify({ name: "نور" }));
```

### ٢) استخدام القيمة المقروءة كرقم من غير تحويل

```js bad
const n = localStorage.getItem("count") + 1;
```

```js good
const n = Number(localStorage.getItem("count") ?? 0) + 1;
```

### ٣) JSON.parse على null أو نص تالف من غير حماية

```js bad
const items = JSON.parse(localStorage.getItem("items"));
items.push("جديد");
```

```js good
let items = [];
try {
  items = JSON.parse(localStorage.getItem("items")) ?? [];
} catch (error) {
  items = [];
}
items.push("جديد");
```

### ٤) تخزين بيانات حساسة

```js bad
localStorage.setItem("password", "123456");
```

```js good
localStorage.setItem("theme", "dark");
```

### ٥) نسيان إن كل التبويبات بتشترك

```js bad
localStorage.setItem("current", "أنا في التبويب 1");
```

```js good
sessionStorage.setItem("current", "أنا في التبويب ده بس");
```

## ✅ ملخص

+ **`localStorage`** بيحتفظ بالبيانات بعد إغلاق الصفحة: `setItem` و`getItem` (بترجّع `null` لو مش موجود) و`removeItem` و`clear`.
+ **كل حاجة نصوص**: حوّل الأرقام بـ `Number`، والكائنات والمصفوفات بـ **`JSON.stringify`** و**`JSON.parse`**.
+ اكتب دوال **`save`/`load`** بـ `try/catch` و`fallback` علشان التالف أو الممتلئ مينهارش التطبيق.
+ **`sessionStorage`** لنفس الفكرة لكن لتبويب واحد وبينتهي بإغلاقه.
+ الحدود: ~٥MB، متزامن، لكل موقع وجهاز، والمستخدم يقدر يمسحه.
+ **متخزّنش أسرار** (كلمات سر، بيانات مالية): أي سكريبت في الصفحة يقراه.
+ نمط المشروع: اقرا المحفوظ عند البداية، واحفظ عند كل تغيير.

## quiz

### إيه ناتج الكود ده؟
```js
localStorage.setItem("n", 5);
console.log(typeof localStorage.getItem("n"));
```
- [ ] `number`
- [x] `string`
- [ ] `undefined`
- [ ] `object`

الـ localStorage بيحفظ كل حاجة كنص، فالرقم `5` بيتخزّن كـ `"5"`.

### إيه `localStorage.getItem("missing")` لو المفتاح مش موجود؟
- [ ] `undefined`
- [ ] نص فاضي
- [x] `null`
- [ ] خطأ

`getItem` بترجّع `null` للمفتاح المش موجود، وعلشان كده بنستخدم `?? قيمة_افتراضية`.

### إزاي تحفظ المصفوفة `items` صح؟
- [ ] `localStorage.setItem("items", items)`
- [x] `localStorage.setItem("items", JSON.stringify(items))`
- [ ] `localStorage.items = items`
- [ ] `localStorage.save(items)`

من غير `JSON.stringify` المصفوفة بتتحوّل لنص بصيغة مش قابلة للاسترجاع.

### إيه الفرق بين `localStorage` و `sessionStorage`؟
- [ ] `sessionStorage` أكبر في الحجم
- [x] `localStorage` بيفضل بعد إغلاق المتصفح، و`sessionStorage` بينتهي بإغلاق التبويب
- [ ] `sessionStorage` بتشتغل على السيرفر
- [ ] مفيش فرق

اختر حسب مدة الاحتفاظ اللي محتاجها.

### أنهي حاجة **ممنوع** تخزّنها في `localStorage`؟
- [ ] الثيم المفضّل
- [ ] قايمة مهام
- [x] كلمة سر المستخدم
- [ ] حجم الخط

أي سكريبت في الصفحة يقدر يقرا التخزين كله، فالبيانات الحساسة متتخزّنش فيه.
