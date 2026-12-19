---
id: js-quiz-1
type: quiz
title: اختبار وحدة أولى الخطوات
summary: اختبار على الـ console والمتغيّرات let وconst وأنواع البيانات والعمليات والنصوص والأرقام والرياضيات.
level: مبتدئ
tags: javascript, quiz, variables, types, operators, strings, numbers
---

## quiz

### أنهي سطر بيطبع `مرحباً` في الـ Console؟
- [ ] `print("مرحباً");`
- [ ] `Console.log("مرحباً");`
- [x] `console.log("مرحباً");`
- [ ] `console.write("مرحباً");`

الأمر الصحيح `console.log` بحروف صغيرة. و`Console` بحرف كبير هتدّي `ReferenceError`.

### إيه اللي هيحصل هنا؟
```js
const limit = 10;
limit = 20;
console.log(limit);
```
- [ ] يطبع `20`
- [ ] يطبع `10`
- [x] خطأ `TypeError` لأن `const` مينفعش تتغيّر قيمته
- [ ] يطبع `undefined`

الـ `const` بيمنع إعادة التعيين، والمحاولة بتوقّف البرنامج بخطأ: `Assignment to constant variable`.

### أنهي اسم متغيّر مقبول في JavaScript؟
- [ ] `my name`
- [ ] `3dModel`
- [ ] `total-price`
- [x] `totalPrice`

الاسم ميبدأش برقم وميحتويش مسافات أو شرطات. `totalPrice` بأسلوب camelCase هو المتّبع.

### إيه نوع القيمة `typeof null`؟
- [ ] `"null"`
- [ ] `"undefined"`
- [x] `"object"`
- [ ] `"boolean"`

خطأ تاريخي في اللغة: `typeof null` بترجّع `"object"` حتى لو `null` مش object فعلاً.

### إيه ناتج الكود ده؟
```js
console.log("10" + 5);
console.log("10" - 5);
```
- [ ] `15` ثم `5`
- [x] `105` ثم `5`
- [ ] `105` ثم `105`
- [ ] `15` ثم `15`

الـ `+` مع نص بتلصق (`"105"`)، لكن `-` بتحوّل النص لرقم وتطرح (`5`).

### إيه الفرق بين `==` و`===`؟
- [ ] مفيش فرق
- [x] `===` بيقارن القيمة والنوع، و`==` بيحوّل الأنواع الأول
- [ ] `==` أدق من `===`
- [ ] `===` للنصوص بس

الأفضل تستخدم `===` دايماً علشان تتجنّب نتايج التحويل التلقائي الغريبة زي `0 == false`.

### إيه ناتج الكود ده؟
```js
let n = 4;
n *= 3;
n -= 2;
console.log(n);
```
- [ ] `14`
- [x] `10`
- [ ] `12`
- [ ] `6`

`n *= 3` تخلّيها `12`، و`n -= 2` تخلّيها `10`.

### إيه ناتج `console.log(true && false || true)`؟
- [ ] `false`
- [x] `true`
- [ ] `null`
- [ ] خطأ

`&&` بتتنفّذ قبل `||`: `true && false` = `false`، وبعدين `false || true` = `true`.

### إيه ناتج الكود ده؟
```js
const name = "Nour";
const msg = `Hello, ${name.toUpperCase()}!`;
console.log(msg);
```
- [ ] `Hello, ${name.toUpperCase()}!`
- [ ] `Hello, Nour!`
- [x] `Hello, NOUR!`
- [ ] `Hello, nour!`

أي تعبير جوه `${ }` بيتنفّذ، فـ`name.toUpperCase()` بتحوّل الاسم لحروف كبيرة.

### إيه ناتج `"Hello".slice(1, 3)`؟
- [ ] `Hel`
- [ ] `ell`
- [x] `el`
- [ ] `He`

`slice(1, 3)` بتاخد من المكان ١ لحد ٣ (من غير الأخير): الحرفين `e` و`l`.

### إزاي تحوّل `"42.9px"` لرقم `42.9`؟
- [ ] `Number("42.9px")`
- [x] `parseFloat("42.9px")`
- [ ] `parseInt("42.9px")`
- [ ] `String("42.9px")`

`Number` هتدّي `NaN` لأن في `px`، و`parseInt` هتقرّب لـ `42`. `parseFloat` بتحافظ على الكسر.

### أنهي سطر بيدّي رقم صحيح عشوائي من ١ لـ ٦؟
- [ ] `Math.random() * 6`
- [ ] `Math.floor(Math.random() * 6)`
- [x] `Math.floor(Math.random() * 6) + 1`
- [ ] `Math.round(Math.random() + 6)`

`Math.floor(Math.random() * 6)` بتدّي `0` لـ `5`، وإضافة `1` بتخلّيها `1` لـ `6`.
