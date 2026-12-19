---
id: classes
type: lesson
title: الـ Classes والكائنات الموجّهة
summary: بتتعلم تكتب class بـ constructor وmethods وgetters، وتخبّي بيانات بحقول خاصة #، وتورّث بـ extends وsuper، وتحوّل الكائنات من وإلى JSON علشان تخزّنها.
time: 40
level: متقدم
tags: class, constructor, extends, super, private, static, oop
---

## 🧭 فكرة الدرس

لحد دلوقتي كنا بنعمل الكائنات يدوي: `{ name: "نور", balance: 100 }`، والدوال اللي بتشتغل عليها منفصلة. لما التطبيق يكبر، هتلاقي نفسك بتكرر نفس الشكل في عشرات الأماكن، وبتنسى تربط الدوال بالبيانات بتاعتها. الـ **class** هو **قالب** بيجمّع **البيانات** و**السلوك** في مكان واحد، وبتطلّع منه كائنات بنفس الشكل.

> [!analogy] التشبيه
> الـ class زي **قالب كعك**: القالب واحد، وتعمل منه كام قطعة كعك (كائنات) بنفس الشكل. كل قطعة ليها زينتها الخاصة (بياناتها)، لكن كلها بتتقطّع وتتاكل بنفس الطريقة (الدوال).

## 🏗️ ١) أول class

```js
class Counter {
  constructor(start = 0) {
    this.value = start;
  }

  inc() {
    this.value += 1;
  }

  reset() {
    this.value = 0;
  }
}

const a = new Counter(10);
a.inc();
console.log(a.value);
```

```out
11
```

:::terms
class :: القالب. اسمه بحرف كبير بالعرف (`Counter`).
constructor :: دالة خاصة بتتنفّذ **تلقائياً** مع `new`، وبتجهّز الكائن الجديد.
this :: الكائن اللي بنشتغل عليه حالياً (الكائن اللي نادى على الدالة).
new :: بتعمل كائن جديد من القالب وبتشغّل الـ constructor.
method :: دالة جوه الـ class (من غير كلمة `function`).
:::

- كل `new Counter(...)` بيعمل كائن **مستقل**: تغيير `a.value` مبيأثّرش على كائن تاني.
- الـ methods **مش بتتنسخ** لكل كائن: كلهم بيشاركوا نفس النسخة (فتوفير في الذاكرة).
- `instanceof` بتفحص الكائن جه من أنهي class: `a instanceof Counter` → `true`.

## 🧮 ٢) Getters وSetters

الـ **getter** دالة بتتنادى **كأنها خاصية** (من غير أقواس). مناسبة للقيم المحسوبة:

```js
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.width * this.height;
  }
}

const r = new Rectangle(4, 5);
console.log(r.area);
```

```out
20
```

- `r.area` من غير `()`: بتتحسب كل مرة من القيم الحالية، فمتتأخرش عن الأصل.
- لو معملناش `set area(...)` فالكتابة `r.area = 1` **بتتجاهل** (أو بتطلع خطأ في strict mode): قيمة للقراءة فقط.
- **setter** بياخد قيمة وبيتحقق منها قبل التخزين:

```js
class User {
  #name = "";

  set name(value) {
    if (value.trim() === "") throw new Error("الاسم مطلوب");
    this.#name = value.trim();
  }

  get name() {
    return this.#name;
  }
}
```

## 🔒 ٣) الحقول الخاصة (#)

اسم يبدأ بـ **`#`** معناه **خاص**: متاح **جوه الـ class بس**. أي محاولة قراءة من برّه بتطلع **خطأ في الكتابة (SyntaxError)** مش بس `undefined`:

```js
class BankAccount {
  #balance = 0;

  deposit(amount) {
    if (amount <= 0) throw new RangeError("المبلغ لازم يبقى أكبر من صفر");
    this.#balance += amount;
  }

  get balance() {
    return this.#balance;
  }
}

const acc = new BankAccount();
acc.deposit(100);
console.log(acc.balance);
console.log(Object.keys(acc));
```

```out
100
[]
```

- الرصيد **ميتغيّرش** إلا من خلال `deposit` اللي بتتحقق من المبلغ. ده اسمه **التغليف (encapsulation)**: الكائن بيحمي حالته الداخلية.
- الحقول الخاصة **مش بتظهر** في `Object.keys` ولا في `JSON.stringify`.

## 🧬 ٤) الوراثة: extends وsuper

لما class يكون **نوع خاص** من class تاني، بيرث منه:

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + " بيطلّع صوت";
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  speak() {
    return super.speak() + ": هو هو!";
  }
}

const d = new Dog("ريكس", "جيرمن");
console.log(d.speak());
console.log(d instanceof Animal);
```

```out
ريكس بيطلّع صوت: هو هو!
true
```

- **`extends`**: `Dog` ياخد كل حاجة من `Animal`.
- **`super(name)`** في الـ constructor: بينادي constructor الأب. **لازم** تناديها **قبل** أي استخدام لـ `this`.
- **`super.speak()`**: بتنادي نسخة الأب من الدالة، فنعدّل عليها من غير ما نكرر.
- الدالة اللي بنكتبها بنفس الاسم **بتغطّي** (override) دالة الأب.

> [!tip] نصيحة
> الوراثة أداة قوية لكن **بتربط** الـ classes ببعض. قاعدة مفيدة: استخدمها لما العلاقة فعلاً «هو نوع من» (`Dog` هو `Animal`). ولو العلاقة «عنده» (`Car` عنده `Engine`)، خلّي واحد جوه التاني كخاصية (**composition**).

## 🧷 ٥) static: دوال على الـ class نفسه

```js
class MathUtil {
  static square(n) {
    return n * n;
  }
}

console.log(MathUtil.square(5));
```

الدوال اللي عليها **`static`** بتتنادى على الـ class (`MathUtil.square`) مش على كائن. مناسبة للأدوات المساعدة اللي مش محتاجة بيانات كائن، **ولبناء كائن من بيانات خام** زي ما هنشوف.

## 💾 ٦) الـ class مع JSON وlocalStorage

لما نعمل `JSON.stringify(كائن)` بنحصل على **بيانات بس** (الدوال بتروح). ولما نعمل `JSON.parse` بنرجع **كائن عادي** مش من الـ class:

```js
class Task {
  constructor(title, done = false) {
    this.title = title;
    this.done = done;
  }

  toggle() {
    this.done = !this.done;
  }
}

const saved = JSON.stringify(new Task("مذاكرة"));
const loaded = JSON.parse(saved);
console.log(loaded instanceof Task);
console.log(typeof loaded.toggle);
```

```out
false
undefined
```

الحل: دالة `static` بتبني الكائن من البيانات:

```js
static fromJSON(data) {
  return new Task(data.title, data.done);
}
```

وبكده التدفّق السليم: **حفظ** `JSON.stringify(task)`، **قراءة** `Task.fromJSON(JSON.parse(text))`.

## ⚠️ ٧) مشكلة this في الـ callbacks

```js
class Timer {
  constructor() {
    this.seconds = 0;
  }

  start() {
    setInterval(function () {
      this.seconds += 1;
    }, 1000);
  }
}
```

الدالة العادية جوه `setInterval` **فاقدة** الـ `this` (بتشاور على حاجة تانية). الحل: **arrow function** (بترث `this` من اللي حواليها):

```js
start() {
  setInterval(() => {
    this.seconds += 1;
  }, 1000);
}
```

وبرضه لو مرّرت method كـ callback: `button.addEventListener("click", counter.inc)` هتفقد `this`. استخدم `() => counter.inc()` أو `counter.inc.bind(counter)`.

## 🛠️ جرّب بنفسك

:::try js title="class Counter" h=360
اكتب `class Counter`: الـ constructor بياخد `start` (الافتراضي `0`) ويحطه في `this.value`. وفيها `inc()` بتزوّد ١، و`dec()` بتنقّص ١ بس **من غير ما تنزل تحت الصفر**، و`reset()` بترجّعها للقيمة اللي بدأت بيها.
---starter
class Counter {
  // اكتب هنا
}
---tests
القيمة الابتدائية :: ev('new Counter().value') === 0 && ev('new Counter(5).value') === 5
inc بتزوّد :: const c = ev('new Counter(2)'); c.inc(); c.inc(); return c.value === 4;
dec بتنقّص ومبتنزلش تحت الصفر :: const c = ev('new Counter(1)'); c.dec(); c.dec(); return c.value === 0;
reset بترجّع القيمة الابتدائية :: const c = ev('new Counter(7)'); c.inc(); c.inc(); c.reset(); return c.value === 7;
كل كائن مستقل :: const a = ev('new Counter()'); const b = ev('new Counter()'); a.inc(); return a.value === 1 && b.value === 0;
فيه class فعلاً :: /class\s+Counter/.test(src.js) && /constructor\s*\(/.test(src.js)
---solution
class Counter {
  constructor(start = 0) {
    this.start = start;
    this.value = start;
  }

  inc() {
    this.value += 1;
  }

  dec() {
    if (this.value > 0) this.value -= 1;
  }

  reset() {
    this.value = this.start;
  }
}
---hint
خزّن القيمة الابتدائية في `this.start` علشان `reset` تستخدمها. وفي `dec` نقّص بس لو `this.value > 0`.
:::

:::try js title="حقل خاص" h=420
اكتب `class BankAccount` فيها حقل خاص `#balance` يبدأ بصفر. `deposit(amount)` بتزوّد، وبترمي `RangeError` لو المبلغ أقل من أو يساوي صفر. `withdraw(amount)` بتنقّص، وبترمي `Error` رسالته `الرصيد لا يكفي` لو المبلغ أكبر من الرصيد. و`get balance()` بترجّع الرصيد.
---starter
class BankAccount {
  // اكتب هنا
}
---tests
بتبدأ بصفر :: ev('new BankAccount().balance') === 0
deposit وwithdraw :: const a = ev('new BankAccount()'); a.deposit(100); a.withdraw(30); return a.balance === 70;
مبلغ إيداع غلط بيرمي RangeError :: const a = ev('new BankAccount()'); try { a.deposit(0); return false; } catch (e) { return e.name === 'RangeError'; }
السحب أكتر من الرصيد بيرمي خطأ :: const a = ev('new BankAccount()'); a.deposit(50); try { a.withdraw(80); return false; } catch (e) { return e.message === 'الرصيد لا يكفي' && a.balance === 50; }
الرصيد للقراءة بس ومتخبّي :: const a = ev('new BankAccount()'); a.deposit(10); a.balance = 999; return a.balance === 10 && Object.keys(a).length === 0 && JSON.stringify(a) === '{}';
بيستخدم حقل خاص :: /#balance/.test(src.js) && /get\s+balance/.test(src.js)
---solution
class BankAccount {
  #balance = 0;

  deposit(amount) {
    if (amount <= 0) {
      throw new RangeError("المبلغ لازم يبقى أكبر من صفر");
    }
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      throw new Error("الرصيد لا يكفي");
    }
    this.#balance -= amount;
  }

  get balance() {
    return this.#balance;
  }
}
---hint
`#balance = 0;` فوق الـ methods. استخدمه كـ `this.#balance`. وفي `deposit`: `if (amount <= 0) throw new RangeError(...)`.
:::

:::try js title="الوراثة" h=420
`Animal` جاهزة. اكتب `class Dog extends Animal`: الـ constructor بياخد `name` و`breed`، وينادي `super(name)` ويخزّن `this.breed`. وبتغطّي `speak()` بحيث ترجّع نتيجة `super.speak()` وبعدها `: هو هو!`.
---starter
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + " بيطلّع صوت";
  }
}

// اكتب Dog هنا
---tests
Dog بيرث من Animal :: ev('new Dog("ريكس", "جيرمن") instanceof Animal') === true
الخصائص :: const d = ev('new Dog("ريكس", "جيرمن")'); return d.name === 'ريكس' && d.breed === 'جيرمن';
speak بتضيف على كلام الأب :: ev('new Dog("ريكس", "جيرمن").speak()') === 'ريكس بيطلّع صوت: هو هو!'
Animal الأصلية متتغيّرتش :: ev('new Animal("قطة").speak()') === 'قطة بيطلّع صوت'
استخدم extends وsuper :: /class\s+Dog\s+extends\s+Animal/.test(src.js) && /super\s*\(\s*name\s*\)/.test(src.js) && /super\.speak\s*\(\s*\)/.test(src.js)
---solution
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + " بيطلّع صوت";
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  speak() {
    return super.speak() + ": هو هو!";
  }
}
---hint
`class Dog extends Animal { constructor(name, breed) { super(name); this.breed = breed; } speak() { return super.speak() + ": هو هو!"; } }`
:::

:::try js title="static وJSON" h=460
`class Task`: الـ constructor بياخد `title` و`done` (الافتراضي `false`)، و`toggle()` بتعكس `done`. وضيف `static fromJSON(data)` بتبني `Task` جديد من كائن عادي (`data.title` و`data.done`).
---starter
class Task {
  // اكتب هنا
}
---tests
الإنشاء والعكس :: const t = ev('new Task("مذاكرة")'); const a = t.done; t.toggle(); const b = t.done; t.toggle(); return a === false && b === true && t.done === false && t.title === 'مذاكرة';
fromJSON بترجّع Task حقيقي :: const t = ev('Task.fromJSON({ title: "سفر", done: true })'); return ev('Task.fromJSON({ title: "س", done: false }) instanceof Task') === true && t.title === 'سفر' && t.done === true && typeof t.toggle === 'function';
الدورة كاملة: stringify ثم parse ثم fromJSON :: const text = ev('JSON.stringify(new Task("قراءة", true))'); const back = ev('Task.fromJSON(JSON.parse(' + JSON.stringify(text) + '))'); back.toggle(); return back.title === 'قراءة' && back.done === false;
fromJSON على الـ class مش على الكائن :: typeof ev('Task.fromJSON') === 'function' && typeof ev('new Task("أ").fromJSON') === 'undefined'
استخدم static :: /static\s+fromJSON/.test(src.js)
---solution
class Task {
  constructor(title, done = false) {
    this.title = title;
    this.done = done;
  }

  toggle() {
    this.done = !this.done;
  }

  static fromJSON(data) {
    return new Task(data.title, data.done);
  }
}
---hint
`static fromJSON(data) { return new Task(data.title, data.done); }`
:::

## 🔍 أخطاء شائعة

### ١) نسيان super قبل this

```js bad
class Dog extends Animal {
  constructor(name, breed) {
    this.breed = breed;
    super(name);
  }
}
```

```js good
class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
}
```

الأولى بتطلع `ReferenceError`: الكائن مش اتجهّز لحد ما الأب يخلّص.

### ٢) نسيان new

```js bad
const c = Counter(5);
```

```js good
const c = new Counter(5);
```

بدون `new` الـ class بيرمي خطأ فوراً (على عكس الدوال القديمة).

### ٣) نسيان this

```js bad
class Counter {
  inc() {
    value += 1;
  }
}
```

```js good
class Counter {
  inc() {
    this.value += 1;
  }
}
```

الأولى بتدوّر على متغير عادي اسمه `value` وبتطلع `ReferenceError`.

### ٤) الاعتماد على وراثة عميقة

```js bad
class A {}
class B extends A {}
class C extends B {}
class D extends C {}
```

```js good
class Order {
  constructor(items, shipping) {
    this.items = items;
    this.shipping = shipping;
  }
}
```

سلسلة وراثة طويلة بتبقى صعبة الفهم والتعديل. فضّل **composition**: كائن بيحمل كائنات تانية.

## ✅ ملخص

+ **`class`** قالب بيجمّع البيانات والدوال، و**`new`** بيعمل كائن منه والـ **`constructor`** بيجهّزه.
+ **`this`** هو الكائن الحالي، و**`instanceof`** بتفحص النوع.
+ **`get`** و**`set`** بيخلّوا الدالة تتصرف كخاصية (قيم محسوبة وتحقق).
+ **`#field`** حقل خاص جوه الـ class بس: **تغليف** وحماية للحالة.
+ **`extends`** و**`super`** للوراثة، والتغطية (override) بنفس اسم الدالة.
+ **`static`** دوال على الـ class نفسه (أدوات وبناء من بيانات خام).
+ `JSON.parse` بترجّع **كائنات عادية**: ابنيها تاني بـ `static fromJSON`.
+ في الـ callbacks استخدم **arrow function** علشان `this` متضيعش.

## quiz

### إيه الغرض من الـ constructor؟
- [ ] بيمسح الكائن
- [x] بيجهّز الكائن الجديد (بيحط قيمه الابتدائية) وبيتنفّذ تلقائياً مع `new`
- [ ] بيعمل الـ class نفسه
- [ ] بيحوّل الكائن لـ JSON

الـ constructor هو الدالة اللي بتشتغل لحظة إنشاء الكائن بـ `new`، وفيها بنثبّت الحالة الابتدائية.

### إيه اللي هيحصل هنا؟
```js
class A {
  #secret = 1;
}
const a = new A();
console.log(a.#secret);
```
- [ ] `1`
- [ ] `undefined`
- [x] خطأ: الحقل الخاص مش متاح من برّه الـ class
- [ ] `null`

الحقل اللي بيبدأ بـ `#` متاح جوه الـ class بس، وأي وصول من برّه بيطلع `SyntaxError`.

### إيه شرط استخدام `this` في constructor الـ class الابن؟
- [ ] لازم نكتب `this` الأول
- [x] لازم ننادي `super(...)` الأول
- [ ] مفيش شرط
- [ ] لازم نحط `static`

لحد ما ننادي constructor الأب، الكائن مش جاهز، فاستخدام `this` قبلها بيطلع `ReferenceError`.

### إيه اللي هيرجّع من الكود ده؟
```js
const t = JSON.parse(JSON.stringify(new Task("س")));
console.log(t instanceof Task);
```
- [ ] `true`
- [x] `false`
- [ ] `undefined`
- [ ] خطأ

`JSON.parse` بترجّع كائن عادي. علشان نرجّع `Task` بنعمل `Task.fromJSON(...)` اللي بتبني الكائن من البيانات.

### ليه ممكن تفقد `this` لو مرّرت method كـ callback؟
- [ ] لأن الـ methods مش بتتنادى من برّه
- [x] لأن الدالة بتتنادى بدون الكائن، فـ `this` مبقتش بتشاور عليه. الحل arrow function أو `bind`
- [ ] لأن `this` ممنوعة جوه الـ class
- [ ] مفيش مشكلة أصلاً

`button.addEventListener("click", counter.inc)` بتبعت الدالة من غير الكائن. اكتب `() => counter.inc()` بدلها.
