---
id: modules
type: lesson
title: الـ Modules تقسيم الكود لملفات
summary: بتتعلم تقسّم الكود لملفات منظمة بـ export وimport، والفرق بين الـ named والـ default، وتشغّل الملفات بـ type=module، وتحمّل الكود وقت الحاجة بـ import ديناميكي.
time: 35
level: متقدم
tags: modules, import, export, dynamic-import, encapsulation
---

## 🧭 فكرة الدرس

لما بتبدأ تتعلم، كل الكود بيبقى في ملف `script.js` واحد. لكن بعد ٥٠٠ سطر هتلاقي نفسك بتدوّر على دالة وسط زحمة، وأسماء المتغيّرات بتتعارض، وبتخاف تعدّل حاجة. الحل: **الـ Modules**: كل ملف بيبقى **وحدة مستقلة** ليها اللي بتشاركه مع غيرها، واللي بتخبّيه.

> [!analogy] التشبيه
> الـ module زي **قسم في شركة**: قسم الحسابات عنده ملفاته الداخلية اللي محدش بيشوفها، وبيطلّع للشركة **تقارير** معيّنة (الـ export). وأي قسم عايز تقرير بيطلبه (الـ import) بدل ما يدخل يدوّر في الأدراج.

## 📦 ١) export وimport الأساسيين

ملف `math.js`:

```js
export const TAX = 0.14;

export function add(a, b) {
  return a + b;
}

function secret() {
  return "مش متاحة للتصدير";
}
```

ملف `main.js`:

```js
import { add, TAX } from "./math.js";

console.log(add(2, 3));
console.log(TAX);
```

```out
5
0.14
```

- **`export`** قبل أي دالة أو متغيّر بيخليه متاح للملفات التانية.
- اللي من غير `export` (زي `secret`) **خاص بالملف**، وده شيء كويس: مفيش تعارض أسماء ومحدش يعتمد على تفصيلة داخلية.
- **`import { ... } from "المسار"`** بيجيب بالاسم. **لازم** المسار يبدأ بـ `./` أو `../` وينتهي بالامتداد `.js`.

## 🎁 ٢) الـ default والـ named

نوعين من التصدير:

```js
// user.js
export default class User {
  constructor(name) {
    this.name = name;
  }
}

export const ROLES = ["admin", "member"];
```

```js
// main.js
import User, { ROLES } from "./user.js";
```

:::terms
named export :: تصدير باسم. ممكن تعمل كام واحد في الملف، والاستيراد بنفس الاسم بين `{ }`.
default export :: تصدير **واحد** رئيسي في الملف، والاستيراد من غير أقواس وباسم تختاره.
import * as :: بتجيب كل التصديرات في كائن واحد: `import * as math from "./math.js"`.
as :: لتغيير الاسم: `import { add as sum } from "./math.js"`.
:::

> [!tip] نصيحة
> كتير من الفرق بتفضّل **named exports فقط**: الاسم ثابت في كل مكان فالبحث والتعديل أسهل، والمحرر بيكمّل الاسم تلقائياً. اختار اللي فريقك بيتفق عليه وكمّل بنفس الأسلوب.

## 🌐 ٣) تشغيل الـ modules في الصفحة

علشان المتصفح يعامل الملف كـ module لازم `type="module"`:

```html
<script type="module" src="main.js"></script>
```

وده بيغيّر حاجات مهمة:

- **`import` و`export` شغّالين** (في السكريبت العادي هتطلع `SyntaxError`).
- الملف بيتنفّذ **`defer` تلقائياً**: بعد ما الـ HTML يتحلل، فمش لازم تحطه آخر الـ `body`.
- كل module **ليه نطاقه الخاص**: المتغيّرات مش بتبقى `window.x` عالمية.
- بيتنفّذ في **strict mode** تلقائياً.
- بيتنفّذ **مرة واحدة بس** حتى لو اتعمله import من عشرة أماكن، ونفس النسخة مشتركة بينهم.
- `this` في أعلى الملف بتبقى `undefined`.

> [!warn] مش هتشتغل من file://
> المتصفح **بيمنع** تحميل الـ modules لما تفتح الصفحة بالنقر المزدوج (`file://`). لازم الصفحة تتفتح من **سيرفر** (`http://localhost` أو موقع على الإنترنت). أسهل طريقة: إضافة Live Server في VS Code، أو الأمر `npx serve` من مجلد المشروع. لو شفت خطأ CORS في الكونسول فده هو السبب.

## 🏗️ ٤) تنظيم مشروع حقيقي

```text
expense-tracker/
├── index.html
├── style.css
└── js/
    ├── main.js          نقطة البداية: بتربط كل حاجة
    ├── store.js         التخزين وlocalStorage
    ├── format.js        تنسيق الفلوس والتواريخ
    └── ui.js            رسم الواجهة (DOM)
```

القاعدة: كل ملف **مسؤول عن حاجة واحدة**، و`main.js` هو اللي بيجمّعهم:

```js
// main.js
import { loadExpenses, saveExpenses } from "./store.js";
import { formatMoney } from "./format.js";
import { render } from "./ui.js";

let expenses = loadExpenses();
render(expenses, formatMoney);
```

- `format.js` دوال صرفة (مدخل ومخرج): سهل تجربتها.
- `store.js` هو **الوحيد** اللي بيتكلم مع `localStorage`. لو غيّرت التخزين لسيرفر بعدين، هتغيّر ملف واحد.
- `ui.js` بيتعامل مع الـ DOM بس.

## 🔁 ٥) الاستيراد الدائري ومشاكله

لو `a.js` استورد من `b.js` و`b.js` استورد من `a.js`، ده اسمه **استيراد دائري**. ممكن يطلّع أخطاء غريبة (قيمة لسه `undefined` وقت الاستخدام). لو حصل، اطلع الحاجة المشتركة في ملف تالت يستوردوه الاتنين.

## 💤 ٦) الـ import الديناميكي

`import` اللي فوق **ثابت**: بيتحمّل قبل ما الملف يشتغل. لكن لو عندك جزء كبير مش كل المستخدمين محتاجينه (صفحة تقارير مثلاً)، حمّله **وقت الحاجة** بـ `import()` اللي بترجّع **Promise**:

```js
button.addEventListener("click", async () => {
  const mod = await import("./report.js");
  mod.showReport();
});
```

وده بيخلّي الصفحة الأولى أسرع. ونقدر نجرّبه هنا من غير ملفات: بنكتب كود الـ module في **نص** ونحوّله لعنوان من نوع `data:`:

```js
const code = "export const add = (a, b) => a + b;";
const url = "data:text/javascript," + encodeURIComponent(code);

const mod = await import(url);
console.log(mod.add(2, 3));
```

```out
5
```

## 🧰 ٧) نمط الـ Module بالـ closure

قبل ما الـ modules تتعمل، كانوا بيخبّوا البيانات بدالة بترجّع **الواجهة العامة** بس. وده لسه مفيد جوه الملف الواحد:

```js
function createCounter() {
  let count = 0;

  return {
    inc() {
      count += 1;
    },
    get value() {
      return count;
    },
  };
}
```

الـ `count` متاح بس لـ `inc` و`value` (الـ closure اللي اتعلمناه). من برّه محدش يقدر يغيّره مباشرة.

## 🛠️ جرّب بنفسك

:::try js title="import ديناميكي" h=360
المتغيّر `MODULE_URL` فيه عنوان module جاهز بيصدّر `add(a, b)`. اكتب `async function loadAdd()` بتعمل `import(MODULE_URL)` وترجّع **نتيجة** `add(20, 22)`.
---starter
const code = "export const add = (a, b) => a + b;";
const MODULE_URL =
  "data:text/javascript," + encodeURIComponent(code);

async function loadAdd() {
  // اكتب هنا
}
---tests
بترجّع ٤٢ :: return (await ev('loadAdd()')) === 42;
بترجّع Promise :: ev('loadAdd() instanceof Promise') === true
استخدم import وawait :: /import\s*\(\s*MODULE_URL\s*\)/.test(src.js) && /await/.test(src.js)
---solution
const code = "export const add = (a, b) => a + b;";
const MODULE_URL =
  "data:text/javascript," + encodeURIComponent(code);

async function loadAdd() {
  const mod = await import(MODULE_URL);
  return mod.add(20, 22);
}
---hint
`const mod = await import(MODULE_URL); return mod.add(20, 22);`
:::

:::try js title="default وnamed" h=400
المتغيّر `MODULE_URL` فيه module بيصدّر **دالة default** اسمها `greet(name)` وثابت `named` باسم `VERSION`. اكتب `async function loadGreeting()` بتستورد الاتنين (`default` و`VERSION`) وترجّع كائن `{ text, version }` حيث `text` هو `greet("نور")`.
---starter
const code = [
  "export const VERSION = 3;",
  "export default function (name) {",
  "  return 'Hello ' + name;",
  "}",
].join("\n");
const MODULE_URL =
  "data:text/javascript," + encodeURIComponent(code);

async function loadGreeting() {
  // اكتب هنا
}
---tests
النتيجة صح :: const r = await ev('loadGreeting()'); return r.text === 'Hello نور' && r.version === 3;
بترجّع كائن بالمفتاحين :: const r = await ev('loadGreeting()'); return Object.keys(r).sort().join() === 'text,version';
استخدم import ديناميكي :: /import\s*\(/.test(src.js)
---solution
const code = [
  "export const VERSION = 3;",
  "export default function (name) {",
  "  return 'Hello ' + name;",
  "}",
].join("\n");
const MODULE_URL =
  "data:text/javascript," + encodeURIComponent(code);

async function loadGreeting() {
  const mod = await import(MODULE_URL);
  const greet = mod.default;
  return { text: greet("نور"), version: mod.VERSION };
}
---hint
الـ default بيبقى `mod.default` والـ named بالاسم `mod.VERSION`. أو `const { default: greet, VERSION } = await import(MODULE_URL);`
:::

:::try js title="نمط الـ closure" h=420
اكتب `createCart()` بترجّع كائن فيه `add(name, price)` و`remove(name)` و`get total()` (مجموع الأسعار) و`get count()` (عدد العناصر). المصفوفة اللي بتحمل العناصر تبقى **متغيّر عادي جوه الدالة** (مش خاصية في الكائن) علشان محدش يقدر يلمسها من برّه.
---starter
function createCart() {
  // اكتب هنا
}
---tests
الإضافة والمجموع :: const c = ev('createCart()'); c.add('كتاب', 100); c.add('قلم', 20); return c.total === 120 && c.count === 2;
الحذف :: const c = ev('createCart()'); c.add('أ', 5); c.add('ب', 7); c.remove('أ'); return c.total === 7 && c.count === 1;
عربتين مستقلين :: const a = ev('createCart()'); const b = ev('createCart()'); a.add('س', 10); return a.count === 1 && b.count === 0;
العناصر مخفية :: const c = ev('createCart()'); c.add('س', 1); return Object.keys(c).sort().join() === 'add,count,remove,total' && c.items === undefined;
مفيش تعديل من برّه :: const c = ev('createCart()'); c.add('س', 10); try { c.total = 999; } catch (e) {} return c.total === 10;
---solution
function createCart() {
  let items = [];

  return {
    add(name, price) {
      items = [...items, { name, price }];
    },
    remove(name) {
      items = items.filter((i) => i.name !== name);
    },
    get total() {
      return items.reduce((sum, i) => sum + i.price, 0);
    },
    get count() {
      return items.length;
    },
  };
}
---hint
`let items = [];` جوه `createCart` قبل الـ `return`. والـ getters: `get total() { return items.reduce(...) }`.
:::

## 🔍 أخطاء شائعة

### ١) نسيان type=module

```html bad
<script src="main.js"></script>
```

```html good
<script type="module" src="main.js"></script>
```

من غير `type="module"` أي `import` في الملف هيطلّع `SyntaxError: Cannot use import statement outside a module`.

### ٢) نسيان الامتداد أو ./ في المسار

```js bad
import { add } from "math";
import { add } from "./math";
```

```js good
import { add } from "./math.js";
```

في المتصفح لازم المسار **كامل**، بـ `./` وبالامتداد. (الأدوات الجاهزة زي Vite بتسهّل ده، لكن المتصفح بنفسه صارم.)

### ٣) استيراد default بأقواس

```js bad
import { User } from "./user.js";
```

```js good
import User from "./user.js";
```

الـ default من غير أقواس، والـ named بأقواس. غلطة الأقواس بتطلّع خطأ إن الاسم مش مصدَّر.

### ٤) تعديل المتغيّر المستورد

```js bad
import { count } from "./state.js";
count = 5;
```

```js good
import { count, setCount } from "./state.js";
setCount(5);
```

المتغيّر المستورد **للقراءة فقط**. اللي صدّره هو اللي يعدّله، وبيطلّع دالة تغيّره.

## ✅ ملخص

+ **الـ module** ملف مستقل: اللي مش `export` خاص بيه.
+ **`export`** باسم (كذا واحد)، و**`export default`** واحد رئيسي. الاستيراد بأقواس للـ named ومن غير للـ default.
+ المسار لازم يبدأ بـ **`./`** وينتهي بـ **`.js`** في المتصفح.
+ في الصفحة: **`<script type="module">`** (يتنفّذ `defer`، نطاق خاص، strict، مرة واحدة).
+ الـ modules محتاجة **سيرفر** (`http`) مش `file://`.
+ **`import()`** ديناميكي بيرجّع Promise ويحمّل الكود **وقت الحاجة**.
+ قسّم المشروع: **format** و**store** و**ui** و**main**، وكل ملف مسؤوليته واحدة.

## quiz

### إيه المطلوب علشان `import` تشتغل في ملف داخل صفحة HTML؟
- [ ] نكتب `defer` في الـ `head`
- [x] `<script type="module" src="...">`
- [ ] نحط الملف في مجلد اسمه `modules`
- [ ] مفيش حاجة مطلوبة

من غير `type="module"` المتصفح بيعامل الملف كسكريبت عادي ويطلّع `SyntaxError` عند `import`.

### إيه الصح لاستيراد `export default class User` من `user.js`؟
- [ ] `import { User } from "./user.js"`
- [x] `import User from "./user.js"`
- [ ] `import "./user.js" as User`
- [ ] `import default User`

الـ default بيتستورد من غير أقواس وباسم نختاره، أما الـ named فبالأقواس.

### ليه ملف `index.html` المتفتح بالنقر المزدوج (`file://`) مش هيحمّل الـ modules؟
- [ ] لأن الـ modules مش بتشتغل في Chrome
- [x] لأن المتصفح بيمنع تحميل الـ modules من `file://` لأسباب أمان (CORS)، ولازم سيرفر
- [ ] لأن الملف كبير
- [ ] لأن `import` بتتعطّل في ويندوز

شغّل المشروع من سيرفر محلي زي Live Server أو `npx serve`.

### إيه نتيجة `await import("./report.js")`؟
- [ ] نص فيه كود الملف
- [ ] دالة
- [x] كائن فيه كل تصديرات الملف (`default` وباقي الـ named)
- [ ] `undefined`

`import()` بترجّع Promise بيتحقق بكائن الـ module، وبنوصل للتصديرات منه (`mod.default` و`mod.name`).

### إيه فايدة `import()` الديناميكي؟
- [ ] بيخلّي الكود أطول
- [x] تحميل جزء من الكود وقت الحاجة بس، فالصفحة الأولى تفتح أسرع
- [ ] بيشتغل من غير سيرفر
- [ ] بيغني عن `type="module"`

لو جزء مش كل المستخدمين محتاجينه، متحمّلوش مع أول صفحة.
