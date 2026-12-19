---
id: objects
type: lesson
title: الكائنات (Objects)
summary: بتبني كائنات بخصائص ودوال، وتقرا وتعدّل وتحذف الخصائص، وتستخدم this وdestructuring وspread وObject.keys وentries وoptional chaining، وتتعامل مع مصفوفات الكائنات زي بيانات الواقع.
time: 32
level: متوسط
tags: objects, properties, this, destructuring, spread, optional-chaining
---

## 🧭 فكرة الدرس

المصفوفة بتحتفظ بقايمة **مرتّبة بالأرقام**. لكن لو عايز تمثّل **شيء له صفات**: مستخدم (اسم وعمر وإيميل)، منتج (اسم وسعر وصورة)؟ تقول «العنصر رقم ٢ هو السعر» وتنسى؟ لأ. بتستخدم **الكائن (Object)**: مجموعة **خصائص مسمّاة**، كل واحدة **مفتاح (key) وقيمة (value)**.

> [!analogy] التشبيه
> الكائن زي **بطاقة الهوية**: فيها خانات مكتوب جنبها اسمها («الاسم»، «تاريخ الميلاد»، «المحافظة») وقيمتها. إنت بتدوّر على الخانة **بالاسم** مش برقمها. وزي ما البطاقة ممكن تعمل حاجة (مثلاً تثبت هويتك)، الكائن ممكن يحتوي **دوال** (methods).

الكائنات هي **أساس JavaScript**: الـ DOM والـ JSON والـ API وكل المكتبات بتتكلم بالكائنات.

## 🏗️ ١) إنشاء كائن وقراءة خصائصه

بنكتب `{ }` وجواها `مفتاح: قيمة` مفصولة بفاصلة:

```js
const user = {
  name: "نور",
  age: 25,
  isAdmin: false
};

console.log(user.name);
console.log(user["age"]);
console.log(user.city);
```

```out
نور
25
undefined
```

- **`user.name`** (نقطة): الأشهر والأوضح.
- **`user["age"]`** (أقواس): بتفيد لما الاسم **في متغيّر** أو فيه مسافة/شرطة: `user["first-name"]`.
- خاصية مش موجودة؟ بترجّع **`undefined`** (مش خطأ).

```js
const key = "name";
const user = { name: "نور" };
console.log(user[key]);
```

```out
نور
```

## ✏️ ٢) إضافة وتعديل وحذف

```js
const user = { name: "نور" };

user.age = 25;              // إضافة
user.name = "نورهان";       // تعديل
user.isAdmin = true;
delete user.isAdmin;        // حذف

console.log(user);
console.log("age" in user);
console.log("isAdmin" in user);
```

```out
{"name":"نورهان","age":25}
true
false
```

زي المصفوفات: `const` بتحمي **المتغيّر** مش **محتوى** الكائن، فتقدر تعدّل خصائصه.

## 🪆 ٣) الكائنات المتداخلة والمصفوفات جواها

قيمة الخاصية ممكن تكون **أي حاجة**: كائن تاني، مصفوفة، دالة:

```js
const student = {
  name: "علي",
  address: { city: "القاهرة", street: "التحرير" },
  grades: [90, 85, 70]
};

console.log(student.address.city);
console.log(student.grades[1]);
console.log(student.grades.length);
```

```out
القاهرة
85
3
```

### الـ Optional Chaining ‏`?.`

لو حاولت تقرا خاصية من `undefined` بيحصل **خطأ** يوقف البرنامج:

```js
const student = { name: "علي" };
console.log(student.address.city);
```

```out
TypeError: Cannot read properties of undefined (reading 'city')
```

الحل الآمن: **`?.`** بتوقف وترجّع `undefined` بدل الخطأ:

```js
const student = { name: "علي" };
console.log(student.address?.city);
console.log(student.address?.city ?? "غير محدد");
```

```out
undefined
غير محدد
```

والـ **`??`** بتحط قيمة بديلة لو الناتج `undefined` أو `null` (بس، مش `0` أو نص فاضي زي `||`).

## ⚙️ ٤) الدوال جوا الكائن (Methods) و this

لما تحط دالة كقيمة خاصية، بتسمّى **method**. وجواها **`this`** بتشاور على **الكائن اللي استدعاها**:

```js
const user = {
  name: "نور",
  greet() {
    return `أهلاً، أنا ${this.name}`;
  }
};

console.log(user.greet());
```

```out
أهلاً، أنا نور
```

> [!warn] this مع الـ arrow functions
> الـ arrow function **ملهاش `this` خاص بيها**. لو كتبت `greet: () => this.name` مش هتشاور على الكائن. استخدم الصيغة المختصرة `greet() { ... }` للـ methods.

## 🧩 ٥) الاختصارات الحديثة

### Shorthand

لو اسم المتغيّر نفس اسم المفتاح:

```js
const name = "نور";
const age = 25;
const user = { name, age };
console.log(user);
```

```out
{"name":"نور","age":25}
```

### Destructuring: فك الكائن لمتغيّرات

```js
const user = { name: "نور", age: 25, city: "الإسكندرية" };

const { name, age } = user;
console.log(name, age);

const { city: town, country = "مصر" } = user;
console.log(town, country);
```

```out
نور 25
الإسكندرية مصر
```

- `{ name, age }` بتسحب الخاصيتين في متغيّرين بنفس الاسمين.
- `{ city: town }` بتسمّي المتغيّر اسم تاني.
- `country = "مصر"` قيمة افتراضية لو الخاصية مش موجودة.

وبتتستخدم كتير في **معاملات الدوال**:

```js
function showUser({ name, age }) {
  return `${name} (${age})`;
}
console.log(showUser({ name: "علي", age: 30 }));
```

```out
علي (30)
```

### Spread: النسخ والدمج

```js
const base = { theme: "dark", lang: "ar" };
const settings = { ...base, lang: "en", size: 16 };

console.log(settings);
console.log(base);
```

```out
{"theme":"dark","lang":"en","size":16}
{"theme":"dark","lang":"ar"}
```

`{ ...base }` بتنسخ الخصائص (نسخة **سطحية**). ولو فيه تكرار، **الأخير بيكسب**. ودي طريقة «التعديل من غير ما نغيّر الأصل».

## 🔑 ٦) المرور على الخصائص

```js
const product = { name: "كيبورد", price: 450, stock: 12 };

console.log(Object.keys(product));
console.log(Object.values(product));
console.log(Object.entries(product));

for (const [key, value] of Object.entries(product)) {
  console.log(`${key} = ${value}`);
}
```

```out
["name","price","stock"]
["كيبورد",450,12]
[["name","كيبورد"],["price",450],["stock",12]]
name = كيبورد
price = 450
stock = 12
```

- **`Object.keys`** المفاتيح، **`Object.values`** القيم، **`Object.entries`** أزواج `[مفتاح, قيمة]`.
- مع `for...of` و destructuring بتاخد أنظف حلقة.
- في كمان `for...in` (بتلف على المفاتيح)، لكن `Object.entries` أوضح وأأمن.

## 📚 ٧) مصفوفة كائنات: شكل البيانات الحقيقية

أغلب بيانات التطبيقات (منتجات، مهام، رسايل) جاية **مصفوفة كائنات**، وده المكان اللي دوال الدرس اللي فات بتشتغل فيه:

```js
const tasks = [
  { id: 1, title: "مذاكرة", done: true },
  { id: 2, title: "رياضة", done: false },
  { id: 3, title: "قراءة", done: false }
];

const pending = tasks.filter(t => !t.done);
const titles = tasks.map(t => t.title);
const second = tasks.find(t => t.id === 2);

console.log(pending.length);
console.log(titles);
console.log(second.title);
```

```out
2
["مذاكرة","رياضة","قراءة"]
رياضة
```

وتعديل «من غير ما نغيّر الأصل»:

```js
const tasks = [{ id: 1, done: false }, { id: 2, done: false }];

const updated = tasks.map(t =>
  t.id === 2 ? { ...t, done: true } : t
);
console.log(updated);
```

```out
[{"id":1,"done":false},{"id":2,"done":true}]
```

ده نفس النمط اللي هتستخدمه في تطبيق المهام لاحقاً.

وده مثال حي: كروت من مصفوفة كائنات:

```html live h=170
<div id="cards" style="display:flex;gap:8px;flex-wrap:wrap"></div>
<script>
  const users = [
    { name: "نور", role: "مصممة" },
    { name: "علي", role: "مطوّر" },
    { name: "سلمى", role: "محلّلة" }
  ];
  const box = document.getElementById("cards");
  users.forEach(function (u) {
    const card = document.createElement("div");
    card.style.cssText = "border:1px solid #888;padding:10px 14px;border-radius:8px";
    card.innerHTML = "<b>" + u.name + "</b><br>" + u.role;
    box.appendChild(card);
  });
</script>
```

## ⚠️ ٨) المراجع: الكائنات بتتشارك

زي المصفوفات تماماً، `=` **بتشارك** الكائن:

```js
const a = { n: 1 };
const b = a;
b.n = 99;
console.log(a.n);

const c = { ...a };
c.n = 5;
console.log(a.n);
```

```out
99
99
```

وفي المقارنة:

```js
console.log({ x: 1 } === { x: 1 });
const p = { x: 1 };
console.log(p === p);
```

```out
false
true
```

كائنين **منفصلين** مش متساويين حتى لو نفس المحتوى، لأن `===` بتقارن **المرجع** مش المحتوى.

## 🛠️ جرّب بنفسك

:::try js title="كائن المنتج" h=330
عدّل على الكائن `product` من غير ما تعيد كتابته:

1. غيّر `price` لـ `500`.
2. ضيف خاصية `inStock` بقيمة `true`.
3. احذف خاصية `discount`.
---starter
const product = {
  name: "سماعة",
  price: 450,
  discount: 10
};

// عدّل هنا
---tests
price = 500 :: ev('product.price') === 500
inStock = true :: ev('product.inStock') === true
discount اتحذفت :: ev("'discount' in product") === false
الاسم لسه موجود :: ev('product.name') === 'سماعة'
استخدمت delete :: /delete\s+product\.discount/.test(src.js) || /delete\s+product\[/.test(src.js)
---solution
const product = {
  name: "سماعة",
  price: 450,
  discount: 10
};

product.price = 500;
product.inStock = true;
delete product.discount;
---hint
`product.price = 500;` و`product.inStock = true;` و`delete product.discount;`
:::

:::try js title="دالة الترحيب" h=330
أكمل الكائن `user` بـ **method** اسمها `greet` ترجّع النص `أهلاً، أنا نور (25)` باستخدام `this.name` و`this.age`، ثم اطبع ناتجها.
---starter
const user = {
  name: "نور",
  age: 25,
  // اكتب greet هنا
};

// اطبع user.greet()
---tests
greet بترجّع النص الصح :: ev('user.greet()') === 'أهلاً، أنا نور (25)'
استخدمت this :: /this\.name/.test(src.js) && /this\.age/.test(src.js)
اتطبع الناتج :: logs.length >= 1 && logs[logs.length - 1].trim() === 'أهلاً، أنا نور (25)'
---solution
const user = {
  name: "نور",
  age: 25,
  greet() {
    return `أهلاً، أنا ${this.name} (${this.age})`;
  }
};

console.log(user.greet());
---hint
اكتب `greet() { return ... }` وارجّع Template literal فيه `this.name` و`this.age`.
:::

:::try js title="Destructuring وspread" h=340
عندك `const person = { first: "علي", last: "حسن", age: 30 };`:

1. فكّ `first` و`last` في متغيّرين بـ destructuring.
2. اعمل `older`: **نسخة** من `person` بس `age` فيها `31` (بـ spread)، والأصل `person` يفضل `30`.
---starter
const person = { first: "علي", last: "حسن", age: 30 };

// destructuring

// older
---tests
first = علي :: ev('first') === 'علي'
last = حسن :: ev('last') === 'حسن'
older.age = 31 :: ev('older.age') === 31
older لسه فيها الاسم :: ev('older.first') === 'علي'
الأصل ما اتغيّرش :: ev('person.age') === 30
استخدمت spread :: /\.\.\.\s*person/.test(src.js)
---solution
const person = { first: "علي", last: "حسن", age: 30 };

const { first, last } = person;

const older = { ...person, age: 31 };
---hint
`const { first, last } = person;` و`const older = { ...person, age: 31 };`
:::

:::try js title="سلة المشتريات" h=360
عندك مصفوفة كائنات `cart`. احسب `total`: مجموع `price × qty` لكل العناصر (`reduce`)، واعمل `names`: مصفوفة الأسماء فقط (`map`).
---starter
const cart = [
  { name: "قلم", price: 5, qty: 10 },
  { name: "كشكول", price: 20, qty: 3 },
  { name: "مسطرة", price: 8, qty: 2 }
];

// total

// names
---tests
total = 126 :: ev('total') === 126
names = قلم,كشكول,مسطرة :: ev('names.join()') === 'قلم,كشكول,مسطرة'
استخدمت reduce وmap :: /\.reduce\s*\(/.test(src.js) && /\.map\s*\(/.test(src.js)
---solution
const cart = [
  { name: "قلم", price: 5, qty: 10 },
  { name: "كشكول", price: 20, qty: 3 },
  { name: "مسطرة", price: 8, qty: 2 }
];

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

const names = cart.map(item => item.name);
---hint
`cart.reduce((sum, item) => sum + item.price * item.qty, 0)` و`cart.map(item => item.name)`.
:::

## 🔍 أخطاء شائعة

### ١) قراءة خاصية من undefined

```js bad
const city = user.address.city;
```

```js good
const city = user.address?.city ?? "غير محدد";
```

### ٢) arrow function كـ method مع this

```js bad
const user = {
  name: "نور",
  greet: () => `أهلاً ${this.name}`
};
```

```js good
const user = {
  name: "نور",
  greet() { return `أهلاً ${this.name}`; }
};
```

### ٣) افتراض إن = بتنسخ الكائن

```js bad
const copy = original;
copy.name = "جديد";
```

```js good
const copy = { ...original };
copy.name = "جديد";
```

### ٤) مقارنة كائنات بـ ===

```js bad
if (a === { x: 1 }) { }
```

```js good
if (a.x === 1) { }
```

### ٥) استخدام النقطة مع مفتاح في متغيّر

```js bad
const key = "price";
console.log(product.key);
```

```js good
const key = "price";
console.log(product[key]);
```

## ✅ ملخص

+ **الكائن**: خصائص `مفتاح: قيمة` بين `{ }`. القراءة بـ `obj.key` أو `obj["key"]` (الأقواس للمفتاح الديناميكي).
+ **تضيف/تعدّل** بالتعيين، **تحذف** بـ `delete`، **تتحقق** بـ `"key" in obj`.
+ **`?.`** تحمي من خطأ القراءة من `undefined`، و**`??`** قيمة بديلة لـ `undefined`/`null`.
+ **Method** دالة داخل الكائن، و**`this`** بتشاور عليه (متستخدمش arrow function هنا).
+ **Destructuring** `{ a, b } = obj` لفك الخصائص، و**Spread** `{ ...obj }` للنسخ والدمج.
+ **`Object.keys/values/entries`** للمرور على الخصائص.
+ بيانات الواقع غالباً **مصفوفة كائنات**، وبتتعالج بـ `map` و`filter` و`find` و`reduce`.
+ `=` و`===` بيتعاملوا مع **المرجع**: النسخ بـ spread، والمقارنة بالخصائص.

## quiz

### إيه ناتج الكود ده؟
```js
const u = { name: "نور", age: 25 };
u.age = 26;
delete u.name;
console.log(Object.keys(u).length);
```
- [x] `1`
- [ ] `2`
- [ ] `0`
- [ ] `undefined`

بعد حذف `name` فضلت خاصية واحدة بس (`age`).

### إيه ناتج الكود ده؟
```js
const key = "price";
const p = { price: 100 };
console.log(p.key, p[key]);
```
- [ ] `100 100`
- [x] `undefined 100`
- [ ] `100 undefined`
- [ ] `undefined undefined`

`p.key` بتدوّر على خاصية اسمها حرفياً `key` (مش موجودة)، أما `p[key]` فبتستخدم قيمة المتغيّر `"price"`.

### إيه فايدة `?.` في `user.address?.city`؟
- [ ] بتخلّي `city` إجبارية
- [x] بترجّع `undefined` بدل ما تدّي خطأ لو `address` مش موجود
- [ ] بتحذف `address`
- [ ] بتنسخ الكائن

علامة `?.` بتوقف السلسلة بأمان عند أول `undefined` أو `null`.

### إيه ناتج الكود ده؟
```js
const a = { n: 1 };
const b = a;
b.n = 5;
console.log(a.n);
```
- [ ] `1`
- [x] `5`
- [ ] `undefined`
- [ ] خطأ

`b = a` بيشارك نفس الكائن، فالتعديل عن طريق `b` بيظهر في `a`.

### إزاي تعمل نسخة من `settings` وتغيّر فيها `theme` بس؟
- [ ] `const s = settings; s.theme = "dark";`
- [x] `const s = { ...settings, theme: "dark" };`
- [ ] `const s = settings.theme("dark");`
- [ ] `const s = copy(settings);`

الـ spread بينسخ الخصائص، والخاصية اللي بعده (`theme`) بتكسب.

### إيه ناتج `{ x: 1 } === { x: 1 }`؟
- [ ] `true`
- [x] `false`
- [ ] `undefined`
- [ ] خطأ

كل `{ }` بتعمل كائن جديد في مكان مختلف، و`===` بتقارن **المرجع** مش المحتوى.
