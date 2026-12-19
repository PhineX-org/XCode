---
id: js-quiz-3
type: quiz
title: اختبار وحدة الدوال
summary: اختبار على تعريف الدوال والمعاملات وreturn والقيم الافتراضية والـ arrow functions والـ scope والـ closures والـ callbacks وsetTimeout.
level: متوسط
tags: javascript, quiz, functions, arrow, scope, closures, callbacks
---

## quiz

### إيه ناتج الكود ده؟
```js
function f(a, b = 2) {
  return a * b;
}
console.log(f(5), f(5, 3));
```
- [ ] `5 15`
- [x] `10 15`
- [ ] `10 10`
- [ ] `NaN 15`

أول استدعاء بيستخدم القيمة الافتراضية `b = 2` فيطلع `10`، والتاني بيبعت `3` فيطلع `15`.

### إيه قيمة `x` هنا؟
```js
function f() {
  console.log("hi");
}
const x = f();
```
- [ ] `"hi"`
- [ ] `0`
- [x] `undefined`
- [ ] `null`

الدالة بتطبع بس ومفيهاش `return`، فبترجّع `undefined`.

### أنهي صيغة arrow function صح لدالة بترجّع مربّع الرقم؟
- [ ] `n => { n * n }`
- [x] `n => n * n`
- [ ] `n -> n * n`
- [ ] `=> n * n`

من غير `{ }` الناتج بيتحسب تلقائياً. ولو استخدمت `{ }` لازم `return`.

### إيه ناتج الكود ده؟
```js
const f = () => ({ a: 1 });
console.log(f().a);
```
- [ ] `undefined`
- [x] `1`
- [ ] `{ a: 1 }`
- [ ] خطأ

الأقواس حوالين `{ a: 1 }` بتخلّي JavaScript تفهمها ككائن مش جسم دالة، فالدالة بترجّع الكائن.

### أنهي كود بيشتغل من غير خطأ؟
- [ ] `sayHi(); const sayHi = () => 1;`
- [x] `sayHi(); function sayHi() { return 1; }`
- [ ] `sayHi(); let sayHi = function () {};`
- [ ] `console.log(x); let x = 5;`

تعريف الدالة بـ `function` بيتم رفعه بالكامل، أما `const` و`let` فمش متاحين قبل مكان تعريفهم.

### إيه ناتج الكود ده؟
```js
if (true) {
  var a = 1;
  let b = 2;
}
console.log(typeof a, typeof b);
```
- [ ] `undefined undefined`
- [ ] `number number`
- [x] `number undefined`
- [ ] `undefined number`

`var` بتتسرّب من البلوك، و`let` محصورة جواه.

### إيه ناتج الكود ده؟
```js
function make() {
  let n = 0;
  return () => ++n;
}
const a = make();
const b = make();
a();
a();
console.log(b());
```
- [ ] `3`
- [ ] `2`
- [x] `1`
- [ ] `0`

كل استدعاء لـ `make()` بيعمل `n` جديد خاص بالدالة الراجعة، فـ `b` لسه في أول مرة.

### إيه ناتج الكود ده؟
```js
const x = "عام";
function show() {
  const x = "محلي";
  console.log(x);
}
show();
console.log(x);
```
- [ ] `عام` ثم `عام`
- [x] `محلي` ثم `عام`
- [ ] `محلي` ثم `محلي`
- [ ] `عام` ثم `محلي`

الـ `x` المحلي بيغطّي العام جوه الدالة بس (Shadowing).

### إيه ترتيب الطباعة؟
```js
console.log(1);
setTimeout(() => console.log(2), 0);
console.log(3);
```
- [ ] `1 2 3`
- [x] `1 3 2`
- [ ] `2 1 3`
- [ ] `3 2 1`

الـ callback الخاص بـ `setTimeout` بيتنفّذ بعد ما الكود المتزامن يخلص حتى لو الوقت صفر.

### إيه المشكلة في الكود ده؟
```js
button.addEventListener("click", greet());
```
- [ ] مفيش مشكلة
- [ ] `greet` لازم تبقى arrow
- [x] `greet()` بتتنفّذ فوراً وبتبعت ناتجها، والمفروض `greet` من غير أقواس
- [ ] `click` لازم يتكتب بحروف كبيرة

مع الأقواس بتنفّذ الدالة وقت التسجيل وبتبعت `undefined`. من غيرها بتبعت الدالة نفسها كـ callback.

### إيه ناتج الكود ده؟
```js
function apply(f, x) {
  return f(f(x));
}
console.log(apply(n => n + 3, 4));
```
- [ ] `7`
- [x] `10`
- [ ] `4`
- [ ] `12`

`f(x)` = `4 + 3 = 7`، وبعدين `f(7)` = `7 + 3 = 10`.
