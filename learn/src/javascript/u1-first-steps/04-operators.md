---
id: operators
type: lesson
title: العمليات (Operators)
summary: بتتعلّم العمليات الحسابية والمقارنة والمنطقية في JavaScript، والفرق المهم بين == و===، وإزاي تختصر التعديل على المتغيّر بـ += و++، وأولوية تنفيذ العمليات.
time: 24
level: مبتدئ
tags: operators, arithmetic, comparison, logical, assignment, equality
---

## 🧭 فكرة الدرس

لو الأرقام والنصوص هي «المكوّنات»، فالـ **Operators (العمليات)** هي «الأدوات» اللي بتشتغل بيها: جمع وطرح وضرب، ومقارنة إن كان رقم أكبر من التاني، وتركيب شروط زي «لو عمره فوق ١٨ **و** معاه تذكرة». أي برنامج بتكتبه هو في الآخر عمليات على قيم.

> [!analogy] التشبيه
> العمليات زي الأزرار على الآلة الحاسبة: `+` و`-` و`×` و`÷`. بس الآلة الحاسبة في JavaScript أذكى، بتقارن وبتحكم: بتقولك «صح» أو «غلط» على أي سؤال.

هنقسّم العمليات ٤ أنواع: **حسابية** و**تعيين (assignment)** و**مقارنة** و**منطقية**.

## ➕ ١) العمليات الحسابية

```js
console.log(10 + 3);   // جمع
console.log(10 - 3);   // طرح
console.log(10 * 3);   // ضرب
console.log(10 / 3);   // قسمة
console.log(10 % 3);   // باقي القسمة
console.log(10 ** 3);  // أُس: 10 أُس 3
```

```out
13
7
30
3.3333333333333335
1
1000
```

الحاجتين الجداد هنا:

- **`%` (الباقي)**: `10 % 3` = `1` لأن `3` بتدخل في `10` تلات مرات (`9`) والباقي `1`. مفيدة جداً: العدد **زوجي** لو `n % 2 === 0`، وفردي لو الباقي `1`. وبتلف الأرقام حوالين دايرة (ساعات، أيام الأسبوع).
- **`**` (الأُس)**: `2 ** 3` = `8`.

### الأولوية (Precedence)

زي الرياضة بالظبط: الأُس الأول، بعدين الضرب والقسمة والباقي، وآخرهم الجمع والطرح. والأقواس `( )` بتغيّر الترتيب:

```js
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
```

```out
14
20
```

> [!tip] لما تشك، استخدم أقواس
> مفيش عيب في أقواس زيادة. `(price * quantity) + shipping` أوضح للي هيقرا كودك (وهو إنت بعد شهر).

### الجمع مع النصوص

زي ما شفنا في درس الأنواع: `+` لما يبقى فيه نص بيلصق:

```js
console.log("نور" + " " + "سامي");
console.log("العمر: " + 25);
```

```out
نور سامي
العمر: 25
```

## 📝 ٢) عمليات التعيين (Assignment)

شفنا `=` اللي معناها «حط في». في اختصارات لتعديل المتغيّر بناءً على قيمته الحالية:

```js
let n = 10;
n += 5;   // نفس n = n + 5   ← 15
n -= 3;   // نفس n = n - 3   ← 12
n *= 2;   // نفس n = n * 2   ← 24
n /= 4;   // نفس n = n / 4   ← 6
console.log(n);
```

```out
6
```

وفي اختصار خاص للزيادة والنقصان بواحد (هتستخدمه كتير جداً في العدّادات):

```js
let count = 0;
count++;   // 1
count++;   // 2
count--;   // 1
console.log(count);
```

```out
1
```

## ⚖️ ٣) عمليات المقارنة

المقارنة بتطلّع دايماً قيمة منطقية: `true` أو `false`:

```js
console.log(5 > 3);    // أكبر من
console.log(5 < 3);    // أصغر من
console.log(5 >= 5);   // أكبر من أو يساوي
console.log(5 <= 4);   // أصغر من أو يساوي
console.log(5 === 5);  // يساوي (بالنوع كمان)
console.log(5 !== 3);  // لا يساوي
```

```out
true
false
true
false
true
true
```

### الفخ المشهور: `==` مقابل `===`

في **علامتين** للمقارنة بالتساوي، والفرق بينهم مهم جداً:

- **`===` (تطابق صارم)**: بيقارن **القيمة والنوع** مع بعض.
- **`==` (تساوي مرن)**: بيحوّل الأنواع الأول وبعدين يقارن. وده بيدّي نتايج غريبة.

```js
console.log(5 === "5");
console.log(5 == "5");
console.log(0 == false);
console.log(0 === false);
console.log(null == undefined);
console.log(null === undefined);
```

```out
false
true
true
false
true
false
```

> [!key] القاعدة
> **استخدم `===` و`!==` دايماً.** مفيش سبب مقنع تستخدم `==` في الكود العادي. التحويل التلقائي بتاعها بيعمل بجّات يصعب تلاقيها.

## 🧠 ٤) العمليات المنطقية

بتركّب أكتر من شرط مع بعض. التلاتة الأساسية:

:::terms
`&&` :: **و (AND)**: بتدّي `true` لو **الاتنين** `true`.
`||` :: **أو (OR)**: بتدّي `true` لو **واحد** منهم على الأقل `true`.
`!` :: **ليس (NOT)**: بتعكس القيمة: `true` تبقى `false` والعكس.
:::

```js
const age = 20;
const hasTicket = true;

console.log(age >= 18 && hasTicket);   // الاتنين صح
console.log(age < 18 || hasTicket);    // واحد صح
console.log(!hasTicket);               // العكس
```

```out
true
true
false
```

### جدول الحقيقة

```text
a      b      a && b   a || b
true   true   true     true
true   false  false    true
false  true   false    true
false  false  false    false
```

وفي فكرة مفيدة اسمها **short-circuit**: في `&&` لو الأول `false` مش بيكمّل (النتيجة معروفة)، وفي `||` لو الأول `true` مش بيكمّل.

وفي مثال حي: غيّر السن وشوف:

```html live h=170
<p id="out"></p>
<script>
  const age = 16;
  const hasParent = true;
  const canEnter = age >= 18 || hasParent;
  document.getElementById("out").textContent =
    "يدخل؟ " + (canEnter ? "أيوه ✅" : "لأ ❌");
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="حاسبة الخصم" h=240
سعر منتج `200` وخصم `15` بالمية. احسب **السعر بعد الخصم** في متغيّر اسمه `finalPrice` واطبعه. اترك الحساب للكود.

(الخصم = السعر × نسبة الخصم ÷ 100)
---starter
const price = 200;
const discountPercent = 15;

// احسب finalPrice هنا

// واطبعه
---tests
finalPrice = 170 :: ev('finalPrice') === 170
اتطبع 170 :: logs.length >= 1 && logs[logs.length - 1].trim() === '170'
الحساب بالمتغيّرات مش بأرقام مكتوبة :: /\bprice\b/.test(src.js.split('finalPrice')[1] || '') && /discountPercent/.test(src.js.split('finalPrice')[1] || '')
---solution
const price = 200;
const discountPercent = 15;

const finalPrice = price - price * discountPercent / 100;

console.log(finalPrice);
---hint
`const finalPrice = price - price * discountPercent / 100;` الضرب والقسمة بيتنفّذوا قبل الطرح.
:::

:::try js title="مين يقدر يدخل؟" h=300
عندك:

- `age` وقيمته `20`
- `hasTicket` وقيمته `true`
- `n` وقيمته `17`

اعمل ٣ متغيّرات من نتيجة عمليات:

1. `canEnter`: `true` لو **السن ١٨ أو أكتر و معاه تذكرة**.
2. `isEven`: هل `n` عدد زوجي (استخدم `%`).
3. `isMinor`: عكس «السن ١٨ أو أكتر» (استخدم `!`).
---starter
const age = 20;
const hasTicket = true;
const n = 17;

// canEnter

// isEven

// isMinor
---tests
canEnter صح :: ev('canEnter') === true
isEven غلط (17 فردي) :: ev('isEven') === false
isMinor غلط (السن 20) :: ev('isMinor') === false
استخدمت && و % و ! :: /&&/.test(src.js) && /%/.test(src.js) && /!\s*\(|!\s*\w/.test(src.js)
---solution
const age = 20;
const hasTicket = true;
const n = 17;

const canEnter = age >= 18 && hasTicket;
const isEven = n % 2 === 0;
const isMinor = !(age >= 18);
---hint
`age >= 18 && hasTicket` و`n % 2 === 0` و`!(age >= 18)`.
:::

:::try js title="== ولا ===؟" h=260
اطبع ٣ أسطر (كل واحد بـ `console.log` لوحده) بنتايج المقارنات دي بالترتيب:

1. `5 === "5"`
2. `5 == "5"`
3. `0 === false`

وتتأكد إنك فاهم ليه كل واحدة طلعت زي ما طلعت.
---starter
// اطبع نتيجة المقارنات التلاتة

---tests
اتطبع ٣ أسطر :: logs.length === 3
الناتج false ثم true ثم false :: logs.map(l => l.trim()).join('|') === 'false|true|false'
استخدمت === في الأول والتالت و== في التاني :: /5\s*===\s*["']5["']/.test(src.js) && /5\s*==\s*["']5["']/.test(src.js) && /0\s*===\s*false/.test(src.js)
---solution
console.log(5 === "5");
console.log(5 == "5");
console.log(0 === false);
---hint
`console.log(5 === "5");` ثم `console.log(5 == "5");` ثم `console.log(0 === false);`.
:::

## 🔍 أخطاء شائعة

### ١) استخدام `=` بدل `===` في المقارنة

```js bad
let x = 5;
console.log(x = 10);
```

```js good
let x = 5;
console.log(x === 10);
```

علامة `=` **بتغيّر** القيمة، و`===` **بتقارن**.

### ٢) استخدام `==` بدل `===`

```js bad
if (score == "10") { }
```

```js good
if (score === 10) { }
```

### ٣) جمع نص مع رقم وتوقّع حساب

```js bad
console.log("السعر: " + 10 + 5);
```

```js good
console.log("السعر: " + (10 + 5));
```

الأولى بتطبع `السعر: 105`، والتانية `السعر: 15`. الأقواس بتخلّي الجمع الرياضي يتنفّذ الأول.

### ٤) مقارنة متسلسلة زي الرياضة

```js bad
console.log(1 < x < 10);
```

```js good
console.log(x > 1 && x < 10);
```

الأولى مش بتقارن اللي إنت فاكره. لازم تكتب كل مقارنة لوحدها وتربطهم بـ `&&`.

## ✅ ملخص

+ الحساب: الجمع والطرح والضرب والقسمة، و`%` للباقي (مفيدة للزوجي والفردي)، وعلامتين نجمة للأُس. والأقواس بتتحكم في الترتيب.
+ الاختصارات: `+=` `-=` `*=` `/=` و`++` `--`.
+ المقارنة بتطلّع `true`/`false`: `> < >= <= === !==`.
+ **استخدم `===` دايماً**. `==` بتحوّل الأنواع وبتغلّطك.
+ المنطق: **`&&`** (و) و**`||`** (أو) و**`!`** (ليس).
+ `=` بتعيّن قيمة، و`===` بتقارن.

## quiz

### إيه ناتج `console.log(2 + 3 * 4)`؟
- [ ] `20`
- [x] `14`
- [ ] `24`
- [ ] `9`

الضرب بيتنفّذ قبل الجمع: `3 * 4 = 12` ثم `2 + 12 = 14`. ولو عايز الجمع الأول: `(2 + 3) * 4 = 20`.

### إيه ناتج `console.log(17 % 5)`؟
- [ ] `3`
- [x] `2`
- [ ] `3.4`
- [ ] `12`

`%` بترجّع **الباقي** من القسمة: `5` بتدخل في `17` تلات مرات (`15`) والباقي `2`.

### إيه ناتج `console.log(5 == "5")` و`console.log(5 === "5")`؟
- [ ] `true` و`true`
- [x] `true` و`false`
- [ ] `false` و`true`
- [ ] `false` و`false`

`==` بتحوّل `"5"` لرقم قبل المقارنة فبتطلع `true`. أما `===` بتقارن النوع كمان، فنص مش رقم: `false`.

### إيه ناتج الكود ده؟
```js
let n = 10;
n += 5;
n++;
console.log(n);
```
- [ ] `15`
- [ ] `10`
- [x] `16`
- [ ] `17`

`n += 5` تخلّيها `15`، و`n++` تزوّدها واحد فتبقى `16`.

### إيه ناتج `console.log(true && false || true)`؟
- [ ] `false`
- [x] `true`
- [ ] `undefined`
- [ ] خطأ

الـ `&&` بتتنفّذ قبل `||`: `true && false` = `false`، وبعدين `false || true` = `true`.
