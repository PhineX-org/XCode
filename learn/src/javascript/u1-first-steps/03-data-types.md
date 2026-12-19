---
id: data-types
type: lesson
title: أنواع البيانات
summary: بتتعرّف على أنواع القيم الأساسية: نص وعدد وصح/غلط وnull وundefined، وتستخدم typeof تعرف نوع أي قيمة، وتفهم ليه "5" مش زي 5 وإزاي JavaScript بتحوّل الأنواع لوحدها.
time: 22
level: مبتدئ
tags: string, number, boolean, null, undefined, typeof, coercion
---

## 🧭 فكرة الدرس

مش كل «الحاجات» زي بعض. ممكن تجمع رقمين، بس هتجمع إزاي كلمتين؟ ممكن تقول لحد «أيوه» أو «لأ»، ودي مش رقم ولا كلمة. وفي حاجات «مفيش» (فاضي). كل **نوع** من القيم ليه شغله وعملياته. ده معنى **أنواع البيانات (Data Types)**.

> [!analogy] التشبيه
> في المطبخ عندك أدوات مختلفة لحاجات مختلفة: السكينة للطماطم، والمغرفة للشوربة، والقلم للقائمة. لو حاولت تقطّع الشوربة بالسكينة هتبوّظ الدنيا. في الكود كمان: لكل نوع عملياته، ولازم تعرف إنت بتتعامل مع نوع إيه.

في الدرس ده هنتعلّم **٥ أنواع أساسية** (في أنواع تانية هنوصلها بعدين):

:::terms
String (نص) :: كلام بين علامات اقتباس: `"مرحباً"`
Number (رقم) :: أعداد صحيحة وعشرية: `42` و`3.14` و`-7`
Boolean (منطقي) :: قيمتين بس: `true` (صح) أو `false` (غلط)
undefined :: «لسه معرّفش»: متغيّر معملتش له قيمة
null :: «فاضي عن قصد»: إنت اللي قلت إن مفيش قيمة
:::

## 🔤 ١) النصوص (String)

أي كلام بين علامتي اقتباس. تقدر تستخدم **اقتباس مزدوج** `"..."` أو **مفرد** `'...'` وهما نفس الشيء، بس لازم الفتح والقفل يبقوا نفس النوع:

```js
const a = "أهلاً";
const b = 'مرحباً';
const empty = "";
console.log(a, b, empty);
```

لو النص جواه علامة اقتباس، استخدم النوع التاني بره:

```js
console.log("اسمه 'أحمد'");
console.log('قال: "تمام"');
```

```out
اسمه 'أحمد'
قال: "تمام"
```

ملاحظة مهمة: الرقم لو اتكتب بين علامات اقتباس **بيبقى نص**. `"5"` نص، و`5` رقم. الشكل شبه بعض بس التصرّف مختلف خالص، وهنشوف ده بعد شوية.

## 🔢 ٢) الأرقام (Number)

نوع واحد للأعداد الصحيحة والعشرية، من غير فرق:

```js
const age = 30;
const price = 49.99;
const temp = -5;
console.log(age + 1, price * 2, temp);
```

```out
31 99.98 -5
```

وفي قيم رقمية خاصة هنتكلّم عنها في درس الأرقام: `Infinity` (ما لا نهاية) و`NaN` (ليس رقماً: ناتج عملية حسابية مستحيلة).

## ✅ ٣) المنطقي (Boolean)

قيمتين بس: `true` و`false` (من غير علامات اقتباس!). بنستخدمهم للإجابة على أسئلة «أيوه/لأ»: هل المستخدم مسجّل دخول؟ هل الزرار متفعّل؟ هل الرقم أكبر من ١٠؟

```js
const isLoggedIn = true;
const hasDiscount = false;
console.log(isLoggedIn, hasDiscount);
console.log(10 > 5);
```

```out
true false
true
```

الأسئلة بتطلّع `true` أو `false`، وهنستخدمها في الشروط بعد شوية. وبنسمّي المتغيّرات المنطقية بأسماء بتبدأ بـ `is` أو `has` أو `can` علشان تتقرا كسؤال.

## 🕳️ ٤) undefined و null

الاتنين معناهم «مفيش قيمة» بس بفرق دقيق:

```js
let a;
const b = null;
console.log(a);
console.log(b);
```

```out
undefined
null
```

- **`undefined`**: JavaScript هي اللي حطّتها، معناها «المتغيّر ده لسه محطّتش له قيمة».
- **`null`**: **إنت** اللي حطّيتها، معناها «أنا قاصد إن مفيش قيمة هنا». زي ما تفضّي رف عن قصد.

اتعلّم تفرّق بينهم: `undefined` غالباً بتدل على «نسيان» أو «لسه»، و`null` بتدل على «فاضي عن قصد».

## 🔍 ٥) typeof: اعرف نوع أي قيمة

الأمر `typeof` بيقولك نوع أي قيمة. مفيد جداً لما تتلخبط:

```js
console.log(typeof "نور");
console.log(typeof 42);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
```

```out
string
number
boolean
undefined
object
```

لاحظ آخر سطر: `typeof null` بتطلّع `"object"`، وده **خطأ تاريخي** في اللغة من ٣٠ سنة ومحدّش قدر يصلّحه علشان ميبوّظش المواقع القديمة. يعني `null` مش object فعلاً، بس لازم تحفظ الحالة دي.

## 🔄 ٦) التحويل التلقائي (مقدمة)

الأنواع مش دايماً بتفضل في مكانها. لو خلطت أنواع في عملية، JavaScript **بتحوّل لوحدها** وده بيسبب مفاجآت:

```js
console.log("5" + 3);
console.log("5" - 3);
console.log("5" * "2");
console.log(true + 1);
```

```out
53
2
10
2
```

إيه اللي حصل؟

- `"5" + 3` ← الـ `+` مع نص معناها **لصق نصوص**، فطلعت `"53"`.
- `"5" - 3` ← الطرح بيشتغل على أرقام بس، فحوّلت `"5"` لـ `5` وطلع `2`.
- `"5" * "2"` ← نفس الفكرة: `10`.
- `true + 1` ← `true` بتتحوّل لـ `1`.

> [!warn] خلّي بالك
> أخطر حالة هي `+` مع نص. لو جيت من فورم (`input`) كل القيم **نصوص** حتى لو المستخدم كتب رقم. فلو جمعتهم هيتلصقوا بدل ما يتجمعوا. الحل: حوّل صراحةً بـ `Number("5")`، وده موضوع درس الأرقام.

التحويل **الصريح** (إنت اللي بتطلبه) أحسن بكتير من التلقائي:

```js
console.log(Number("42") + 8);
console.log(String(100) + "%");
console.log(Boolean(""));
```

```out
50
100%
false
```

## 🛠️ جرّب بنفسك

:::try js title="٥ أنواع" h=280
اعمل ٥ ثوابت بالأسماء دي وبالأنواع دي بالظبط:

- `title` نص
- `count` رقم
- `isActive` منطقي
- `nothing` فيه `null`
- `later` متغيّر `let` من غير قيمة

وبعدين اطبع نوع كل واحد بـ `typeof` (٥ أسطر بالترتيب).
---starter
// اعمل المتغيّرات هنا

// اطبع typeof لكل واحد بالترتيب
---tests
title نص وcount رقم :: typeof ev('title') === 'string' && typeof ev('count') === 'number'
isActive منطقي :: typeof ev('isActive') === 'boolean'
nothing فيه null وlater من غير قيمة :: ev('nothing') === null && ev('later') === undefined
اتطبع ٥ أنواع بالترتيب :: logs.map(l => l.trim()).join('|') === 'string|number|boolean|object|undefined'
---solution
const title = "JavaScript";
const count = 5;
const isActive = true;
const nothing = null;
let later;

console.log(typeof title);
console.log(typeof count);
console.log(typeof isActive);
console.log(typeof nothing);
console.log(typeof later);
---hint
النص بين علامات اقتباس، والرقم والـ `true` من غيرها. `typeof null` بتطلّع `"object"` (الخطأ التاريخي!).
:::

:::try js title="الرقم اللي كان نص" h=240
المستخدم كتب سعر المنتج في فورم فجه **نص**: `const priceText = "250";`

اعمل متغيّر `price` فيه الرقم الحقيقي (حوّله بـ `Number`)، وبعدين اطبع `price + 50` وتتوقّع تلاقي `300` مش `25050`.
---starter
const priceText = "250";

// حوّل النص لرقم

// اطبع price + 50
---tests
price رقم حقيقي 250 :: ev('price') === 250 && typeof ev('price') === 'number'
اتطبع 300 :: logs.length >= 1 && logs[logs.length - 1].trim() === '300'
استخدمت Number للتحويل :: /Number\s*\(/.test(src.js)
---solution
const priceText = "250";

const price = Number(priceText);

console.log(price + 50);
---hint
`const price = Number(priceText);` ثم `console.log(price + 50);`.
:::

:::try js title="مين اللي بيكسب: + ولا -؟" h=260
من غير ما تشغّل الكود: توقّع ناتج كل سطر، وبعدين شغّل وقارن. المطلوب إنك **تعدّل** الأسطر التلاتة اللي بتطبع نصوص بالغلط لتطبع الرقم الصحيح `10` في كل مرة:

الأسطر دي بتطبع `"55"` و`"55"` و`"55"` بدل الرقم `10`.
---starter
const a = "5";
const b = "5";

console.log(a + b);
console.log(a + b);
console.log(a + b);
---tests
اتطبع ٣ أسطر :: logs.length === 3
كلهم 10 :: logs.every(l => l.trim() === '10')
محولتش بقيم مكتوبة (لسه بيستخدم a و b) :: /\ba\b/.test(src.js) && /\bb\b/.test(src.js)
---solution
const a = "5";
const b = "5";

console.log(Number(a) + Number(b));
console.log(+a + +b);
console.log(a * 1 + b * 1);
---hint
أي من الطرق دي بتشتغل: `Number(a) + Number(b)` أو `+a + +b` (علامة `+` قدام النص بتحوّله لرقم) أو `a * 1 + b * 1`.
:::

## 🔍 أخطاء شائعة

### ١) لصق نصوص بدل جمع أرقام

```js bad
const a = "10";
const b = "20";
console.log(a + b);
```

```js good
const a = Number("10");
const b = Number("20");
console.log(a + b);
```

### ٢) كتابة true و false بين علامات اقتباس

```js bad
const isActive = "false";
```

```js good
const isActive = false;
```

الأولى نص فيه كلمة «false»، وده بيتعامل كـ «صح» (لأن أي نص مش فاضي = صح)!

### ٣) الخلط بين null و undefined

```js bad
let user = undefined;
```

```js good
let user = null;
```

متكتبش `undefined` بنفسك. اللغة بتحطّها تلقائياً. لو عايز تقول «فاضي عن قصد» استخدم `null`.

### ٤) نسيان إن typeof بترجّع نص

```js bad
console.log(typeof 5 === number);
```

```js good
console.log(typeof 5 === "number");
```

## ✅ ملخص

+ ٥ أنواع أساسية: **string** و**number** و**boolean** و**undefined** و**null**.
+ النص بين علامات اقتباس. `"5"` نص و`5` رقم.
+ `true`/`false` من غير علامات اقتباس، وبتطلع من المقارنات.
+ **`undefined`**: لسه معرّفش. **`null`**: فاضي عن قصد.
+ **`typeof`** بتقولك النوع. و`typeof null` بتدّي `"object"` (خطأ تاريخي).
+ الـ `+` مع نص بتلصق، ومع أرقام بتجمع. حوّل صراحةً بـ `Number()` و`String()` و`Boolean()`.

## quiz

### إيه نوع القيمة `"42"`؟
- [ ] number
- [x] string
- [ ] boolean
- [ ] undefined

أي قيمة بين علامات اقتباس هي نص (string) حتى لو شكلها رقم.

### إيه ناتج `console.log(typeof true)`؟
- [ ] `true`
- [ ] `"true"` كقيمة منطقية
- [x] `boolean`
- [ ] `string`

`typeof` بترجّع اسم النوع كنص، و`true` من النوع `boolean`.

### إيه ناتج الكود ده؟
```js
console.log("2" + 3);
```
- [ ] `5`
- [x] `23`
- [ ] `"5"`
- [ ] خطأ

الـ `+` مع وجود نص بتلصق: `"2"` + `"3"` = `"23"`. ولو عايز تجمع حوّل الأول بـ `Number`.

### المتغيّر اللي معملتش له قيمة قيمته؟
- [ ] `null`
- [ ] `0`
- [x] `undefined`
- [ ] نص فاضي

JavaScript بتدّي `undefined` للمتغيّر اللي معملتش له قيمة. أما `null` فإنت اللي بتحطّها عن قصد.

### إيه الفرق بين `null` و`undefined`؟
- [ ] مفيش فرق
- [x] `null` بتحطّها إنت بمعنى «فاضي عن قصد»، و`undefined` معناها «لسه معرّفش»
- [ ] `undefined` بتحطّها إنت و`null` من اللغة
- [ ] `null` للأرقام و`undefined` للنصوص

الاتنين بيعبّروا عن غياب القيمة بس بدلالتين مختلفتين.
