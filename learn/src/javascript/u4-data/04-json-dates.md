---
id: json-dates
type: lesson
title: JSON والتواريخ
summary: بتحوّل الكائنات لنص JSON وترجّعها بـ stringify وparse وتتعامل مع أخطاء الصيغة، وتتعلم نسخ البيانات بـ structuredClone، وتشتغل مع التواريخ بـ Date وتحسب الفروق وتنسّقها بالعربي.
time: 30
level: متوسط
tags: json, stringify, parse, date, intl, structuredClone
---

## 🧭 فكرة الدرس

عندك كائن في الذاكرة وعايز **تحفظه** (في localStorage)، أو **تبعته** لسيرفر، أو **تستقبله** من API. المشكلة: الشبكة والتخزين بيفهموا **نصوص** بس. الحل: **JSON**، صيغة نصية موحّدة بتمثّل البيانات. وكل تطبيق حقيقي تقريباً بيشتغل مع **تواريخ** (موعد مهمة، تاريخ مصروف، وقت رسالة)، فهنتعلم الاتنين مع بعض.

> [!analogy] التشبيه
> JSON زي **تغليف الشحنة**: الكائن (الأثاث) مينفعش يتبعت زي ما هو. بنفكّه ونحطه في كراتين بصيغة متفق عليها (**stringify**)، وعلى الناحية التانية بيفتحوا الكراتين ويركّبوه تاني (**parse**).

## 📦 ١) JSON.stringify: كائن ← نص

```js
const user = { name: "نور", age: 25, tags: ["js", "css"] };

const text = JSON.stringify(user);
console.log(text);
console.log(typeof text);
```

```out
{"name":"نور","age":25,"tags":["js","css"]}
string
```

للقراءة البشرية (طباعة أو ملف) حط مسافات بالمعامل التالت:

```js
const user = { name: "نور", tags: ["js"] };
console.log(JSON.stringify(user, null, 2));
```

```out
{
  "name": "نور",
  "tags": [
    "js"
  ]
}
```

(المعامل التاني `null` هو «فلتر» متقدم، مش محتاجينه دلوقتي. الأرقام `2` عدد المسافات.)

### إيه اللي مبيتحوّلش؟

```js
const data = { a: undefined, b: () => 1, c: null, d: NaN };
console.log(JSON.stringify(data));
```

```out
{"c":null,"d":null}
```

الـ `undefined` والدوال **بتتشال**، و`NaN` بتبقى `null`. و`Date` بيتحوّل لنص ISO (وبيرجع نص مش Date لما تعمل parse).

## 📥 ٢) JSON.parse: نص ← كائن

```js
const text = '{"name":"نور","list":[1,2,3]}';
const obj = JSON.parse(text);

console.log(obj.name);
console.log(obj.list.length);
console.log(typeof obj);
```

```out
نور
3
object
```

### قواعد JSON الصارمة

JSON **أصرم من كائنات JavaScript**:

:::terms
علامات التنصيص :: المفاتيح والنصوص بـ **علامتين تنصيص مزدوجة** `"` بس. المفرد `'` غلط.
مفاتيح من غير تنصيص :: غلط. لازم `{"name": 1}` مش `{name: 1}`.
فاصلة زيادة :: ممنوعة في الآخر `[1,2,]`.
تعليقات :: ممنوعة.
القيم المسموحة :: نص ورقم و`true`/`false` و`null` ومصفوفة وكائن. مفيش `undefined` ولا دوال.
:::

لو النص غلط، `JSON.parse` **بتطلع خطأ** يوقف البرنامج. فمع أي بيانات جاية من برّا (مستخدم، API، localStorage) لازم تحميها بـ `try/catch`:

```js
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    console.log("JSON غلط:", error.name);
    return null;
  }
}

console.log(safeParse('{"ok":true}'));
console.log(safeParse("{'ok':true}"));
```

```out
{"ok":true}
JSON غلط: SyntaxError
null
```

(هنشرح `try/catch` بالتفصيل في وحدة معالجة الأخطاء. المهم دلوقتي الفكرة.)

## 🧬 ٣) نسخ عميقة

لاحظنا إن `{ ...obj }` نسخة **سطحية**: الكائنات الداخلية لسه مشتركة:

```js
const a = { name: "نور", address: { city: "القاهرة" } };
const shallow = { ...a };
shallow.address.city = "الجيزة";
console.log(a.address.city);
```

```out
الجيزة
```

الحل الحديث: **`structuredClone`**:

```js
const a = { name: "نور", address: { city: "القاهرة" } };
const deep = structuredClone(a);
deep.address.city = "الجيزة";
console.log(a.address.city);
```

```out
القاهرة
```

وقبلها كانوا بيستخدموا `JSON.parse(JSON.stringify(a))` (بتشتغل، لكن بتخسر الدوال والـ `undefined` والتواريخ).

## 📅 ٤) كائن التاريخ Date

```js
const now = new Date();                 // دلوقتي
const d = new Date(2025, 0, 15);        // 15 يناير 2025
const iso = new Date("2025-03-10T08:30:00Z");

console.log(d.getFullYear());
console.log(d.getMonth());
console.log(d.getDate());
console.log(d.getDay());
```

```out
2025
0
15
3
```

> [!warn] فخ الشهور
> **الشهور بتبدأ من صفر**: يناير `0` وديسمبر `11`! واليوم الأسبوعي `getDay()` من `0` (الأحد) لـ `6` (السبت). أما `getDate()` فهو يوم الشهر (من ١).

الدوال الأساسية للقراءة: `getFullYear` و`getMonth` و`getDate` و`getDay` و`getHours` و`getMinutes` و`getSeconds`. ولكل واحدة `set` (مثلاً `setDate`).

### الوقت كرقم (Timestamp)

التاريخ جواه رقم: **عدد الملي ثانية** من 1 يناير 1970:

```js
const t = Date.now();
console.log(typeof t);
```

```out
number
```

وده سر حساب الفروق:

```js
const start = new Date(2025, 2, 1);
const end = new Date(2025, 2, 10);

const diffMs = end - start;
const days = diffMs / (1000 * 60 * 60 * 24);
console.log(days);
```

```out
9
```

(طرح تاريخين بيرجّع الفرق بالملي ثانية. اقسمه على `1000 × 60 × 60 × 24` لتحصل على الأيام.)

### إضافة أيام

```js
const d = new Date(2025, 0, 31);
d.setDate(d.getDate() + 1);

console.log(d.getMonth());
console.log(d.getDate());
```

```out
1
1
```

`31 يناير + 1` بقت **1 فبراير**: JavaScript بتظبط الشهور والسنين لوحدها.

### تاريخ غلط

```js
const bad = new Date("مش تاريخ");
console.log(isNaN(bad));
```

```out
true
```

التاريخ الغلط بيبقى `Invalid Date`، وبتكتشفه بـ `isNaN(date)`.

## 🌍 ٥) تنسيق التاريخ والأرقام بالعربي

بدل ما تركّب النص بإيدك، استخدم التنسيق المحلّي المدمج:

```js
const d = new Date(2025, 0, 15);

console.log(d.toLocaleDateString("en-GB"));
console.log(d.toLocaleDateString("ar-EG"));
console.log(d.toLocaleDateString("ar-EG", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
}));
```

```out
15/01/2025
١٥‏/١‏/٢٠٢٥
الأربعاء، ١٥ يناير ٢٠٢٥
```

ونفس الفكرة للأرقام والعملات:

```js
console.log((1234567.891).toLocaleString("ar-EG"));
console.log(new Intl.NumberFormat("ar-EG", {
  style: "currency",
  currency: "EGP"
}).format(1500));
```

```out
١٬٢٣٤٬٥٦٧٫٨٩١
‏١٬٥٠٠٫٠٠ ج.م.‏
```

> [!tip] متنساش اللغة
> اللغة (`"ar-EG"`) والخيارات بتتحكم في الشكل. شكل الخرج بيعتمد على المتصفح، فاختبر على متصفحاتك لو الشكل بالظبط مهم.

وده مثال حي: عدّاد الأيام لحد تاريخ:

```html live h=180
<p id="out"></p>
<script>
  const today = new Date();
  const target = new Date(today.getFullYear() + 1, 0, 1);
  const days = Math.ceil((target - today) / 86400000);
  const label = target.toLocaleDateString("ar-EG", {
    year: "numeric", month: "long", day: "numeric"
  });
  document.getElementById("out").textContent =
    "فاضل " + days + " يوم على " + label;
</script>
```

## 🛠️ جرّب بنفسك

:::try js title="حفظ واسترجاع" h=320
عندك الكائن `settings`:

1. حوّله لنص JSON وخزّنه في `saved`.
2. حوّل `saved` تاني لكائن وخزّنه في `restored`.
3. غيّر `restored.theme` لـ `"light"` وتأكد إن `settings.theme` لسه `"dark"`.
---starter
const settings = { theme: "dark", fontSize: 16, tags: ["a", "b"] };

// saved

// restored

// غيّر theme في restored
---tests
saved نص JSON :: ev('typeof saved') === 'string' && ev('JSON.parse(saved).fontSize') === 16
restored كائن :: ev('typeof restored') === 'object' && ev('restored.tags.length') === 2
restored.theme = light :: ev('restored.theme') === 'light'
settings ما اتغيّرتش :: ev('settings.theme') === 'dark'
استخدمت stringify وparse :: /JSON\.stringify\s*\(/.test(src.js) && /JSON\.parse\s*\(/.test(src.js)
---solution
const settings = { theme: "dark", fontSize: 16, tags: ["a", "b"] };

const saved = JSON.stringify(settings);

const restored = JSON.parse(saved);

restored.theme = "light";
---hint
`JSON.stringify(settings)` ثم `JSON.parse(saved)` وبعدها `restored.theme = "light";`
:::

:::try js title="parse آمن" h=360
اكتب دالة `safeParse(text)` ترجّع الكائن الناتج من `JSON.parse`، ولو النص غلط ترجّع `null` (بدل ما البرنامج يقف). استخدم `try/catch`.
---starter
function safeParse(text) {
  // اكتب هنا
}
---tests
نص سليم :: ev('safeParse(\'{"a":1}\').a') === 1
نص غلط بيرجّع null :: ev("safeParse('{a:1}')") === null
نص فاضي بيرجّع null :: ev("safeParse('')") === null
استخدمت try وcatch :: /try\s*\{/.test(src.js) && /catch/.test(src.js)
---solution
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}
---hint
حط `return JSON.parse(text);` جوا `try`، و`return null;` جوا `catch`.
:::

:::try js title="الفرق بين تاريخين" h=340
اكتب دالة `daysBetween(a, b)` ترجّع **عدد الأيام** بين تاريخين (`b - a`)، كعدد صحيح بـ `Math.round`. مثال: بين 1 و10 مارس 2025 = `9`.
---starter
function daysBetween(a, b) {
  // اكتب هنا
}

console.log(daysBetween(new Date(2025, 2, 1), new Date(2025, 2, 10)));
---tests
بين 1 و10 مارس = 9 :: ev('daysBetween(new Date(2025, 2, 1), new Date(2025, 2, 10))') === 9
بين 28 فبراير و1 مارس 2025 = 1 :: ev('daysBetween(new Date(2025, 1, 28), new Date(2025, 2, 1))') === 1
نفس اليوم = 0 :: ev('daysBetween(new Date(2025, 5, 5), new Date(2025, 5, 5))') === 0
اتطبع 9 :: logs.length >= 1 && logs[0].trim() === '9'
---solution
function daysBetween(a, b) {
  const ms = b - a;
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

console.log(daysBetween(new Date(2025, 2, 1), new Date(2025, 2, 10)));
---hint
`const ms = b - a;` ثم `return Math.round(ms / (1000 * 60 * 60 * 24));`
:::

## 🔍 أخطاء شائعة

### ١) JSON.parse على كائن مش نص

```js bad
const obj = JSON.parse({ a: 1 });
```

```js good
const obj = JSON.parse('{"a":1}');
```

### ٢) تنصيص مفرد أو مفاتيح من غير تنصيص

```js bad
JSON.parse("{'a': 1}");
JSON.parse("{a: 1}");
```

```js good
JSON.parse('{"a": 1}');
```

### ٣) الشهور من صفر

```js bad
const march = new Date(2025, 3, 1);
```

```js good
const march = new Date(2025, 2, 1);
```

### ٤) الخلط بين getDate و getDay

```js bad
console.log(date.getDay());
```

```js good
console.log(date.getDate());
```

الأولى بترجّع اليوم في الأسبوع، والتانية يوم الشهر.

### ٥) تعديل Date الأصلي لما تقصد تحسب

```js bad
const next = today;
next.setDate(next.getDate() + 7);
```

```js good
const next = new Date(today);
next.setDate(next.getDate() + 7);
```

## ✅ ملخص

+ **JSON** صيغة نصية للبيانات. **`JSON.stringify(obj)`** كائن ← نص (ومعاها `null, 2` للتنسيق)، و**`JSON.parse(text)`** نص ← كائن.
+ JSON صارم: تنصيص **مزدوج** بس، من غير فواصل زيادة أو تعليقات. والـ `undefined` والدوال بتتشال.
+ **`JSON.parse`** على نص غلط بتطلع خطأ، فاحمِها بـ **`try/catch`** مع أي بيانات خارجية.
+ **`structuredClone(obj)`** نسخة عميقة، والـ spread سطحي.
+ **`new Date(y, m, d)`**: **الشهور من صفر**. القراءة بـ `getFullYear/getMonth/getDate/getDay`، والتعديل بـ `setDate` وأخواتها.
+ الطرح بين تاريخين بيرجّع **ملي ثانية**: اقسم على `86400000` لتحصل على أيام.
+ **`toLocaleDateString("ar-EG", {...})`** و**`Intl.NumberFormat`** للتنسيق العربي.

## quiz

### إيه ناتج الكود ده؟
```js
const t = JSON.stringify({ a: 1, b: undefined });
console.log(t);
```
- [ ] `{"a":1,"b":undefined}`
- [x] `{"a":1}`
- [ ] `{a:1}`
- [ ] `undefined`

الـ `undefined` والدوال بتتشال من JSON لأنها مش من القيم المسموحة فيه.

### أنهي نص ده **JSON صحيح**؟
- [ ] `{name: "نور"}`
- [ ] `{'name': 'نور'}`
- [x] `{"name": "نور"}`
- [ ] `{"name": "نور",}`

JSON بيطلب تنصيص مزدوج للمفاتيح والنصوص، وما بيسمحش بفاصلة زيادة في الآخر.

### إيه ناتج الكود ده؟
```js
const d = new Date(2025, 11, 25);
console.log(d.getMonth());
```
- [ ] `12`
- [x] `11`
- [ ] `25`
- [ ] `10`

الشهور بتبدأ من صفر، فديسمبر هو `11`.

### ليه مهم تحط `JSON.parse` جوا `try/catch` مع بيانات جاية من برّا؟
- [ ] لأنها بطيئة
- [x] لأن لو النص مش JSON صحيح بتطلع خطأ يوقف البرنامج
- [ ] لأنها بتغيّر النص الأصلي
- [ ] لأنها بتحتاج إنترنت

أي نص غلط (من مستخدم أو localStorage) هيطلع `SyntaxError`، فالأمان إنك تمسكه.

### إيه الفرق بين `{ ...obj }` و `structuredClone(obj)` لو الكائن فيه كائنات داخلية؟
- [ ] مفيش فرق
- [x] الـ spread بينسخ سطحياً (الداخلي لسه مشترك)، و`structuredClone` بينسخ كل المستويات
- [ ] `structuredClone` بينسخ سطحياً بس
- [ ] الاتنين بيحوّلوا الكائن لنص

بعد spread لو غيّرت كائن داخلي بيتأثر الأصل، أما `structuredClone` فبتعمل نسخة مستقلة بالكامل.
