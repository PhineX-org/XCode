---
id: switch-ternary
type: lesson
title: switch والـ ternary والقيم الافتراضية
summary: بتتعلّم switch لاختيار من حالات كتير، والـ ternary لاختيار سريع بين قيمتين في سطر واحد، والفرق بين || و?? في إعطاء قيم افتراضية بشكل آمن.
time: 22
level: مبتدئ
tags: switch, ternary, nullish, default-values, conditions
---

## 🧭 فكرة الدرس

عرفنا `if` و`else`. بس في مواقف بنحس فيها إنها «تقيلة»: لو عندك ٧ احتمالات هتكتب ٦ `else if`. ولو عايز تختار بين كلمتين بسطر واحد، البلوك الكامل بيبقى كتير. JavaScript فيها أدوات مختصرة لحاجات من النوع ده:

- **`switch`**: تختار من حالات كتير لقيمة واحدة.
- **الـ ternary `? :`**: `if/else` في سطر واحد، تطلّع قيمة.
- **`||` و`??`**: «لو القيمة مفيش، استخدم دي».

> [!analogy] التشبيه
> `if/else if` زي حارس بيسأل أسئلة كتير ورا بعض. `switch` زي **لوحة مفاتيح فيها أزرار**: بتدوس الزرار اللي يناسب القيمة وهو يشغّل الحاجة. والـ ternary زي **عملة**: وش أو كتابة، بتختار واحدة من الاتنين.

## 🎛️ ١) جملة switch

بتستخدمها لما عايز تقارن **قيمة واحدة** بقيم محدّدة كتير:

```js
const day = "الجمعة";

switch (day) {
  case "السبت":
    console.log("بداية الأسبوع");
    break;
  case "الجمعة":
    console.log("إجازة 🎉");
    break;
  default:
    console.log("يوم عادي");
}
```

```out
إجازة 🎉
```

- **`switch (القيمة)`**: القيمة اللي هنقارنها.
- **`case قيمة:`**: لو القيمة بتساوي (بالتطابق `===`) ينفّذ الكود ده.
- **`break`**: يوقف ويخرج من الـ switch. **مهمة جداً**.
- **`default`**: لو مفيش case اتطابق (زي `else` في الآخر).

### مصيدة نسيان break

من غير `break`، التنفيذ **بيكمّل** للـ case اللي بعده (fall-through):

```js
const n = 1;
switch (n) {
  case 1:
    console.log("واحد");
  case 2:
    console.log("اتنين");
    break;
  default:
    console.log("غير كده");
}
```

```out
واحد
اتنين
```

نسينا `break` بعد `case 1` فكمّل للتاني! أحياناً ده **مقصود**، لتجميع حالات تعمل نفس الحاجة:

```js
const day = "الخميس";
switch (day) {
  case "الخميس":
  case "الجمعة":
    console.log("إجازة");
    break;
  default:
    console.log("شغل");
}
```

```out
إجازة
```

## ❓ ٢) الـ ternary: شرط في سطر

الصيغة: `شرط ? قيمة_لو_صح : قيمة_لو_غلط`

```js
const age = 20;
const status = age >= 18 ? "بالغ" : "قاصر";
console.log(status);
```

```out
بالغ
```

ده بالظبط زي:

```js
let status;
if (age >= 18) {
  status = "بالغ";
} else {
  status = "قاصر";
}
```

بس في سطر واحد، **وبترجّع قيمة** تقدر تحطّها في متغيّر أو جوه قالب نصّي:

```js
const count = 1;
console.log(`عندك ${count} ${count === 1 ? "رسالة" : "رسايل"}`);
```

```out
عندك 1 رسالة
```

> [!warn] متبالغش
> الـ ternary ممتاز للاختيار **البسيط** بين قيمتين. لو بدأت تكتب ternary جوه ternary جوه ternary، ارجع لـ `if/else` علشان الكود يفضل مقروء.

وده مثال حي:

```html live h=170
<button id="b">بدّل</button>
<p id="out" style="font-size:1.5rem"></p>
<script>
  let on = false;
  const out = document.getElementById("out");
  document.getElementById("b").addEventListener("click", function () {
    on = !on;
    out.textContent = on ? "💡 منوّر" : "🌑 مطفي";
  });
  out.textContent = "🌑 مطفي";
</script>
```

## 🪣 ٣) القيم الافتراضية بـ || و ??

كتير بنحتاج نقول: «استخدم القيمة دي، ولو مفيش، استخدم قيمة بديلة». في أداتين:

### العملية `||` (أو)

بترجّع **أول قيمة truthy**:

```js
const username = "";
const shown = username || "زائر";
console.log(shown);
```

```out
زائر
```

`""` فاضي (falsy) فاستخدمت البديل.

### العملية `??` (الدمج الصفري: Nullish Coalescing)

بترجّع الجانب الأيمن **بس لو الأيسر `null` أو `undefined`**. مش بتتأثر بـ `0` ولا `""`:

```js
const count = 0;
console.log(count || 10);
console.log(count ?? 10);
```

```out
10
0
```

شفت الفرق؟ لو `count` هو عدد عناصر في السلة وقيمته `0`، يبقى `0` **قيمة حقيقية** ومش المفروض نستبدلها. استخدام `||` هنا خطأ (بيحوّله لـ `10`)، والصح `??`.

> [!key] القاعدة
> - **`??`**: لو عايز بديل لـ `null`/`undefined` **بس** (الأدق، وده المطلوب غالباً).
> - **`||`**: لو عايز بديل لأي قيمة falsy (نص فاضي مثلاً).

وفي اختصار للتعيين مع `??`:

```js
let theme;
theme ??= "dark";
console.log(theme);
```

```out
dark
```

الـ `??=` بتحط القيمة **بس لو المتغيّر `null` أو `undefined`**.

## 🛠️ جرّب بنفسك

:::try js title="إشارة المرور" h=320
عندك `const light = "yellow";`. استخدم **switch** واعمل متغيّر `action` بالقيمة المناسبة:

- `"red"` ← `"قف"`
- `"yellow"` ← `"استعد"`
- `"green"` ← `"امشي"`
- أي حاجة تانية (`default`) ← `"إشارة معطّلة"`

واطبع `action`. وتأكّد إنك كتبت `break` في كل حالة.
---starter
const light = "yellow";
let action;

// اكتب switch هنا

console.log(action);
---tests
action = استعد :: ev('action') === 'استعد'
اتطبع استعد :: logs.length >= 1 && logs[logs.length - 1].trim() === 'استعد'
استخدمت switch وcase وbreak وdefault :: return /switch\s*\(/.test(src.js) && /case\s/.test(src.js) && /break\s*;/.test(src.js) && /default\s*:/.test(src.js)
٣ حالات case على الأقل :: (src.js.match(/\bcase\b/g) || []).length >= 3
---solution
const light = "yellow";
let action;

switch (light) {
  case "red":
    action = "قف";
    break;
  case "yellow":
    action = "استعد";
    break;
  case "green":
    action = "امشي";
    break;
  default:
    action = "إشارة معطّلة";
}

console.log(action);
---hint
`switch (light) { case "red": action = "قف"; break; ... default: action = "إشارة معطّلة"; }`.
:::

:::try js title="بالغ ولا قاصر" h=240
عندك `const age = 20;`. اعمل ثابت `status` بالـ **ternary**: لو `age` أكبر من أو يساوي `18` تبقى `"بالغ"` وإلا `"قاصر"`. واطبعه.
---starter
const age = 20;

// status بالـ ternary

console.log(status);
---tests
status = بالغ :: ev('status') === 'بالغ'
اتطبع بالغ :: logs.length >= 1 && logs[logs.length - 1].trim() === 'بالغ'
استخدمت ternary (علامة ؟ ونقطتين) :: /\?[^?.]*:/.test(src.js.replace(/\/\/.*$/gm, ''))
مفيش if :: !/\bif\s*\(/.test(src.js)
---solution
const age = 20;

const status = age >= 18 ? "بالغ" : "قاصر";

console.log(status);
---hint
`const status = age >= 18 ? "بالغ" : "قاصر";`
:::

:::try js title="الفرق بين || و ??" h=320
عندك:

```js
const username = "";
const cartCount = 0;
```

اعمل ٣ متغيّرات:

1. `shown`: `username` وبديله `"زائر"` باستخدام `||`.
2. `badCount`: `cartCount` وبديله `10` باستخدام `||` (هتلاقي الغلطة).
3. `goodCount`: `cartCount` وبديله `10` باستخدام `??`.
---starter
const username = "";
const cartCount = 0;

// shown (||)

// badCount (||)

// goodCount (??)
---tests
shown = زائر :: ev('shown') === 'زائر'
badCount = 10 (غلط بيحصل بـ ||) :: ev('badCount') === 10
goodCount = 0 (الصح بـ ??) :: ev('goodCount') === 0
استخدمت || و ?? :: /\|\|/.test(src.js) && /\?\?/.test(src.js)
---solution
const username = "";
const cartCount = 0;

const shown = username || "زائر";
const badCount = cartCount || 10;
const goodCount = cartCount ?? 10;
---hint
`username || "زائر"` و`cartCount || 10` و`cartCount ?? 10`. الصفر falsy فـ`||` بتستبدله، بينما `??` بتتأكد إنه `null` أو `undefined` بس.
:::

## 🔍 أخطاء شائعة

### ١) نسيان break في switch

```js bad
switch (x) {
  case 1:
    console.log("واحد");
  case 2:
    console.log("اتنين");
}
```

```js good
switch (x) {
  case 1:
    console.log("واحد");
    break;
  case 2:
    console.log("اتنين");
    break;
}
```

### ٢) استخدام switch مع شروط مقارنة

```js bad
switch (score) {
  case score >= 90:
    grade = "A";
}
```

```js good
if (score >= 90) {
  grade = "A";
}
```

الـ `switch` بتقارن بالتطابق مع **قيم**. لو محتاج مقارنات (`>=` `<`) استخدم `if`.

### ٣) تداخل ternary

```js bad
const t = a ? b ? "1" : "2" : c ? "3" : "4";
```

```js good
let t;
if (a) {
  t = b ? "1" : "2";
} else {
  t = c ? "3" : "4";
}
```

### ٤) استخدام `||` مع قيم ممكن تبقى صفر أو فاضية

```js bad
const volume = settings.volume || 50;
```

```js good
const volume = settings.volume ?? 50;
```

لو المستخدم ضبط الصوت على `0` (صامت)، الأولى هترجّعه لـ `50`!

## ✅ ملخص

+ **`switch`** بتقارن قيمة واحدة بحالات **`case`** كتير بالتطابق. لازم **`break`** في كل حالة، و**`default`** للباقي.
+ نسيان `break` بيخلّي التنفيذ يكمّل للحالة اللي بعدها (fall-through). استخدمه عمداً لتجميع حالات.
+ **الـ ternary**: `شرط ? لو_صح : لو_غلط`. ممتاز للاختيار البسيط وبيرجّع قيمة. متتداخلش.
+ **`||`** بيرجّع أول قيمة truthy، بديل لأي قيمة falsy.
+ **`??`** بيرجّع البديل بس لو القيمة `null` أو `undefined`. استخدمه لما `0` و`""` قيم مقبولة.
+ **`??=`** بتعيّن القيمة لو المتغيّر `null` أو `undefined`.

## quiz

### إيه اللي بيحصل لو نسيت `break` في آخر case؟
- [ ] خطأ في البرنامج
- [x] التنفيذ بيكمّل للحالة اللي بعدها
- [ ] بيرجع لأول switch
- [ ] مفيش حاجة

اسمها fall-through. من غير `break` التنفيذ بيعدّي للـ case التالي.

### إيه ناتج الكود ده؟
```js
const n = 5;
console.log(n > 3 ? "كبير" : "صغير");
```
- [x] `كبير`
- [ ] `صغير`
- [ ] `true`
- [ ] خطأ

`5 > 3` صح، فالـ ternary بيرجّع القيمة الأولى بعد `?`.

### إيه ناتج `console.log(0 || 10)` و`console.log(0 ?? 10)`؟
- [ ] `10` و`10`
- [x] `10` و`0`
- [ ] `0` و`10`
- [ ] `0` و`0`

`||` بتستبدل أي قيمة falsy (والصفر منهم)، أما `??` بتستبدل `null` و`undefined` بس.

### أنهي قيمة بتخلّي `x ?? "بديل"` ترجّع `"بديل"`؟
- [ ] `0`
- [ ] `""`
- [ ] `false`
- [x] `undefined`

`??` بتتفاعل مع `null` و`undefined` بس. الباقي (حتى `0` و`""` و`false`) بيفضلوا زي ما هم.

### إمتى الأحسن تستخدم `if/else if` بدل `switch`؟
- [ ] لما القيم نصوص
- [ ] لما فيه `default`
- [x] لما الشروط مقارنات زي `score >= 90` مش مجرد تطابق مع قيم
- [ ] دايماً

`switch` للتطابق مع قيم ثابتة. لو الشرط فيه أكبر أو أصغر أو شروط مركّبة، استخدم `if`.
