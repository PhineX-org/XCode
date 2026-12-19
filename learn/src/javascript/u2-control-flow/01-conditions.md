---
id: conditions
type: lesson
title: الشروط: if و else
summary: بتعلّم برنامجك ياخد قرارات بـ if وelse ifوelse، وتفهم القيم اللي بتتعامل كصح أو غلط (truthy وfalsy)، وتركّب شروط مركّبة بـ && و||، وتتجنّب أخطاء الشروط الشائعة.
time: 24
level: مبتدئ
tags: if, else, conditions, truthy, falsy, comparison
---

## 🧭 فكرة الدرس

لحد دلوقتي برامجنا بتمشي خط مستقيم: سطر ورا سطر من فوق لتحت. لكن الحياة قرارات: «**لو** الجو بارد البس جاكيت، **وإلا** اكتفي بتيشيرت». «**لو** الباسورد صح ادخل، **وإلا** اعرض رسالة خطأ». البرامج كمان محتاجة تاخد قرارات، وده شغل **الشروط (Conditions)**.

> [!analogy] التشبيه
> الشرط زي **مفترق طرق** عليه حارس بيسأل سؤال إجابته «أيوه» أو «لأ». لو «أيوه» تمشي في الطريق اليمين، ولو «لأ» تمشي في الشمال. الكود هو اللي بيختار الطريق، ومش كل مرة بيمشي في نفس الطريق.

## 🚦 ١) جملة if

الصيغة: `if` وبعدها **الشرط** بين أقواس، وبعدها **الكود** بين `{ }`. الكود بيتنفّذ **بس** لو الشرط طلع `true`:

```js
const age = 20;

if (age >= 18) {
  console.log("تقدر تدخل");
}
console.log("خلصنا");
```

```out
تقدر تدخل
خلصنا
```

لو غيّرت `age` لـ `15`، السطر الأول مش هيتطبع، وهيتطبع «خلصنا» بس. الشرط (`age >= 18`) هو **مقارنة** بتطلّع `true` أو `false` زي ما اتعلمنا في درس العمليات.

> [!key] تحفظ ده
> الكود جوه `{ }` اسمه **block**. بيتنفّذ كله أو مش بيتنفّذ خالص. وأي سطر بعد الـ `}` بيتنفّذ دايماً.

## 🔀 ٢) else: الطريق التاني

لو عايز تعمل حاجة تانية لما الشرط يكون `false`:

```js
const hour = 20;

if (hour < 12) {
  console.log("صباح الخير");
} else {
  console.log("مساء الخير");
}
```

```out
مساء الخير
```

**واحد بس** من البلوكين بيتنفّذ، مش الاتنين أبداً.

## 🪜 ٣) else if: أكتر من احتمال

لما عندك أكتر من حالتين، بنسلسل `else if`. JavaScript بتفحص من فوق لتحت، **وأول شرط يطلع `true` بياخد الدور** وباقي الشروط بتتجاهل:

```js
const score = 85;

if (score >= 90) {
  console.log("ممتاز");
} else if (score >= 75) {
  console.log("جيد جداً");
} else if (score >= 60) {
  console.log("جيد");
} else {
  console.log("محتاج مذاكرة");
}
```

```out
جيد جداً
```

`85` أكبر من `75` فاتنفّذ الشرط التاني. ولاحظ إن الترتيب مهم: لو بدأت بـ `score >= 60` الأول، كل الدرجات من `60` فوق هتاخد «جيد» حتى لو `95`! **رتّب الشروط من الأضيق للأوسع.**

وده مثال حي، غيّر السن وشوف:

```html live h=170
<p id="out" style="font-size:1.4rem"></p>
<script>
  const age = 14;
  let group;
  if (age < 13) {
    group = "طفل 🧒";
  } else if (age < 20) {
    group = "مراهق 🧑";
  } else {
    group = "بالغ 🧔";
  }
  document.getElementById("out").textContent = group;
</script>
```

## ✔️ ٤) القيم اللي بتتحوّل لصح أو غلط (Truthy و Falsy)

الشرط مش لازم يبقى مقارنة. أي قيمة تقدر تحطّها بين الأقواس، وJavaScript **بتحوّلها لـ `true` أو `false`** لوحدها:

```js
const name = "";
if (name) {
  console.log("فيه اسم");
} else {
  console.log("الاسم فاضي");
}
```

```out
الاسم فاضي
```

في **٧ قيم بس** بتتحوّل لـ `false` وتسمّى **falsy**، وأي حاجة غيرهم **truthy** (بتتحوّل لـ `true`):

:::terms
false :: القيمة المنطقية false نفسها
0 :: الصفر (وكمان `-0`)
"" :: النص الفاضي
null :: القيمة «فاضي عن قصد»
undefined :: القيمة «لسه معرّفش»
NaN :: «مش رقم»
0n :: الصفر في نوع BigInt (نادر)
:::

وده معناه حاجات بتفاجئ المبتدئين:

```js
console.log(Boolean(0));
console.log(Boolean("0"));
console.log(Boolean("false"));
console.log(Boolean([]));
console.log(Boolean({}));
```

```out
false
true
true
true
true
```

النص `"0"` والنص `"false"` والمصفوفة الفاضية `[]` كلهم **truthy**، لأنهم مش من السبعة اللي فوق.

الاستخدام الشهير: «لو المستخدم كتب حاجة»:

```js
const username = "نور";
if (username) {
  console.log(`أهلاً ${username}`);
}
```

## 🧩 ٥) شروط مركّبة وشروط متداخلة

### مركّبة بـ `&&` و `||`

```js
const age = 25;
const hasId = true;
const isVip = false;

if (age >= 18 && hasId) {
  console.log("دخول عادي");
}

if (isVip || age >= 60) {
  console.log("دخول مجاني");
}

if (!hasId) {
  console.log("ورّيني البطاقة");
}
```

```out
دخول عادي
```

### متداخلة (if جوه if)

```js
const loggedIn = true;
const role = "admin";

if (loggedIn) {
  if (role === "admin") {
    console.log("لوحة التحكم");
  } else {
    console.log("الصفحة الرئيسية");
  }
} else {
  console.log("سجّل دخول الأول");
}
```

```out
لوحة التحكم
```

التداخل شغّال، لكن **كتير منه بيبوّظ القراءة**. غالباً تقدر تبسّطه: `if (loggedIn && role === "admin")`.

## 🛠️ جرّب بنفسك

:::try js title="تقدير الطالب" h=340
عندك `const score = 85;`. اعمل متغيّر `grade` بـ `let` قيمته حسب الدرجة:

- `90` أو أكتر ← `"A"`
- `80` أو أكتر ← `"B"`
- `70` أو أكتر ← `"C"`
- غير كده ← `"F"`

استخدم `if` و`else if` و`else`، واطبع `grade`.
---starter
const score = 85;
let grade;

// اكتب الشروط هنا

console.log(grade);
---tests
grade = B (لأن 85) :: ev('grade') === 'B'
اتطبع B :: logs.length >= 1 && logs[logs.length - 1].trim() === 'B'
استخدمت if وelse if وelse :: /\bif\s*\(/.test(src.js) && /else\s+if\s*\(/.test(src.js) && /\belse\s*\{/.test(src.js)
بتقارن بـ score مش رقم ثابت :: /score\s*>=?\s*\d+/.test(src.js)
---solution
const score = 85;
let grade;

if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else {
  grade = "F";
}

console.log(grade);
---hint
رتّب الشروط من الأكبر للأصغر: `if (score >= 90) { grade = "A"; } else if (score >= 80) { ... }` وآخرها `else { grade = "F"; }`.
:::

:::try js title="Boolean للقيم الغريبة" h=300
اطبع `Boolean(...)` لكل قيمة من دول **بالترتيب** (٦ أسطر):

`0` ثم `""` ثم `"0"` ثم `[]` ثم `null` ثم `"false"`

وتتأكد من توقّعك قبل ما تشوف النتيجة.
---starter
// اطبع Boolean لكل قيمة بالترتيب

---tests
اتطبع ٦ أسطر :: logs.length === 6
النتايج false false true true false true :: logs.map(l => l.trim()).join('|') === 'false|false|true|true|false|true'
استخدمت Boolean :: (src.js.match(/Boolean\s*\(/g) || []).length >= 6
---solution
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean("0"));
console.log(Boolean([]));
console.log(Boolean(null));
console.log(Boolean("false"));
---hint
`console.log(Boolean(0));` وهكذا لكل قيمة. تذكّر: الـ falsy هم `0` و`""` و`null` و`undefined` و`NaN` و`false`. الباقي truthy.
:::

:::try js title="سعر التذكرة" h=380
سينما سعر التذكرة بيتحدّد بالسن:

- أقل من `6` ← مجاناً (`0`)
- أقل من `12` ← `20`
- `60` أو أكتر ← `30`
- غير كده ← `50`

وكمان لو **عضو (`isMember`) والسعر أكبر من صفر** بنخصم `5`.

عندك `age = 10` و`isMember = true`. احسب `price` بالشروط واطبعه (المتوقّع `15`).
---starter
const age = 10;
const isMember = true;
let price;

// حدّد السعر بالسن

// خصم العضو

console.log(price);
---tests
price = 15 :: ev('price') === 15
اتطبع 15 :: logs.length >= 1 && logs[logs.length - 1].trim() === '15'
استخدمت else if :: /else\s+if/.test(src.js)
استخدمت شرط مركّب بـ && :: /&&/.test(src.js)
---solution
const age = 10;
const isMember = true;
let price;

if (age < 6) {
  price = 0;
} else if (age < 12) {
  price = 20;
} else if (age >= 60) {
  price = 30;
} else {
  price = 50;
}

if (isMember && price > 0) {
  price = price - 5;
}

console.log(price);
---hint
أول `if/else if/else` يحدّد `price` بالسن. وبعدين `if` منفصل: `if (isMember && price > 0) { price = price - 5; }`.
:::

## 🔍 أخطاء شائعة

### ١) استخدام `=` بدل `===` في الشرط

```js bad
if (age = 18) {
  console.log("بالغ");
}
```

```js good
if (age === 18) {
  console.log("بالغ");
}
```

الأولى **بتغيّر** `age` لـ `18` وبتعتبر الشرط `true` دايماً!

### ٢) ترتيب شروط غلط

```js bad
if (score >= 50) { grade = "C"; }
else if (score >= 90) { grade = "A"; }
```

```js good
if (score >= 90) { grade = "A"; }
else if (score >= 50) { grade = "C"; }
```

في الأولى كل رقم فوق `50` (حتى `99`) بياخد `C`، لأن أول شرط صحيح هو اللي بياخد الدور.

### ٣) نسيان الأقواس `{ }` لما يكون الكود أكتر من سطر

```js bad
if (age >= 18)
  console.log("بالغ");
  console.log("تقدر تسوق");
```

```js good
if (age >= 18) {
  console.log("بالغ");
  console.log("تقدر تسوق");
}
```

في الأولى السطر التاني بيتنفّذ **دايماً** بغض النظر عن الشرط. اكتب الأقواس دايماً حتى لو سطر واحد.

### ٤) الاعتماد على truthy مع الصفر

```js bad
const count = 0;
if (count) {
  console.log("فيه عناصر");
} else {
  console.log("خطأ؟ مفيش بيانات");
}
```

```js good
const count = 0;
if (count !== undefined) {
  console.log(`العدد ${count}`);
}
```

الصفر **falsy** رغم إنه قيمة حقيقية. لما الصفر قيمة مقبولة، قارن صراحةً.

## ✅ ملخص

+ **`if (شرط) { ... }`** بينفّذ البلوك لو الشرط `true`. و**`else`** للحالة التانية، و**`else if`** لاحتمالات أكتر.
+ JavaScript بتفحص من فوق لتحت وبتاخد **أول شرط صحيح**. رتّب من الأضيق للأوسع.
+ أي قيمة في الشرط بتتحوّل لـ `true`/`false`. الـ **falsy** هم: `false` و`0` و`""` و`null` و`undefined` و`NaN` (وكمان `-0` و`0n`). الباقي **truthy** (حتى `"0"` و`[]`).
+ ركّب الشروط بـ `&&` و`||` و`!`، وبسّط التداخل لما تقدر.
+ **`===`** للمقارنة، مش `=`. واكتب الأقواس `{ }` دايماً.

## quiz

### إيه اللي هيتطبع؟
```js
const n = 7;
if (n > 10) {
  console.log("كبير");
} else if (n > 5) {
  console.log("متوسط");
} else {
  console.log("صغير");
}
```
- [ ] `كبير`
- [x] `متوسط`
- [ ] `صغير`
- [ ] `متوسط` ثم `صغير`

`7` مش أكبر من `10`، لكن أكبر من `5` فبيتنفّذ بلوك «متوسط»، وباقي الشروط بتتجاهل.

### أنهي قيمة من دول **truthy**؟
- [ ] `0`
- [ ] `""`
- [x] `"0"`
- [ ] `undefined`

النص `"0"` مش فاضي فهو truthy. الباقي كلهم من القيم الـ falsy.

### إيه الغلطة في الكود ده؟
```js
if (x = 5) {
  console.log("خمسة");
}
```
- [ ] الأقواس ناقصة
- [x] `=` بتعيّن القيمة، والمفروض `===` للمقارنة
- [ ] لازم نكتب `else`
- [ ] الرقم لازم يبقى نص

`x = 5` بتحط `5` في `x` وبترجّع `5` (truthy)، فالشرط صح دايماً بغض النظر عن قيمة `x` الأصلية.

### الكود ده بيطبع إيه لما `score = 95`؟
```js
if (score >= 50) {
  console.log("نجح");
} else if (score >= 90) {
  console.log("ممتاز");
}
```
- [ ] `ممتاز`
- [x] `نجح`
- [ ] `نجح` ثم `ممتاز`
- [ ] مفيش حاجة

أول شرط (`95 >= 50`) صح فاتنفّذ وباقي الشروط اتجاهلت. لازم تبدأ بالأضيق: `>= 90` الأول.

### إيه قيمة `Boolean([])`؟
- [ ] `false`
- [x] `true`
- [ ] `undefined`
- [ ] خطأ

المصفوفة الفاضية كائن، وأي كائن truthy حتى لو فاضي.
