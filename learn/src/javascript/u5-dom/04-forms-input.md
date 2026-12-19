---
id: forms-input
type: lesson
title: الفورمز والتحقق من المدخلات
summary: بتقرا قيم الخانات وcheckbox وradio وselect، وتتعامل مع إرسال الفورم بـ submit وFormData، وتكتب تحقق (validation) بالـ JavaScript مع رسائل خطأ واضحة، وتعرف متى تعتمد على التحقق المدمج في HTML.
time: 34
level: متوسط
tags: forms, input, value, checked, FormData, validation, submit
---

## 🧭 فكرة الدرس

الفورم هو **باب دخول البيانات** لأي تطبيق: تسجيل، بحث، إضافة مهمة، تعليق. وبرنامجك مسؤول عن حاجتين: **يقرا** اللي كتبه المستخدم، و**يتأكد إنه سليم** قبل ما يستخدمه.

> [!analogy] التشبيه
> الفورم زي **شباك الاستقبال في مستشفى**: الموظف (JavaScript) بياخد الورقة من المريض، يتأكد إن **الاسم مكتوب** والسن منطقي، ولو ناقص حاجة يقوله «ناقص كذا» **قبل ما** يدخّله. مش بعد ما يدخل ويتلخبط كل حاجة.

## 📥 ١) قراءة القيم

كل خانة إدخال ليها خاصية **`value`**:

```html
<input id="name" type="text">
<input id="age" type="number">
<textarea id="bio"></textarea>
<select id="city">
  <option value="cairo">القاهرة</option>
  <option value="giza">الجيزة</option>
</select>
```

```js
const name = document.querySelector("#name").value;
const age = document.querySelector("#age").value;
const city = document.querySelector("#city").value;

console.log(typeof age);
console.log(Number(age) + 1);
```

```out
string
26
```

> [!warn] القيمة دايماً نص
> حتى `type="number"` بترجّع `value` **نص** (`"25"`). لو هتحسب حوّلها: `Number(age)` أو `input.valueAsNumber`. وإلا `"25" + 1` هتبقى `"251"`!

### وتكتب كمان

```js
input.value = "";            // فضّي الخانة
input.value = "قيمة جاهزة";  // املا الخانة
input.focus();               // حط المؤشر فيها
```

## ☑️ ٢) Checkbox و Radio

بدل `value` بنستخدم **`checked`** (`true` أو `false`):

```html
<input type="checkbox" id="agree">

<input type="radio" name="plan" value="free" checked>
<input type="radio" name="plan" value="pro">
```

```js
const agree = document.querySelector("#agree");
console.log(agree.checked);

const plan = document.querySelector('input[name="plan"]:checked');
console.log(plan.value);
```

```out
false
free
```

- **checkbox**: `el.checked` للحالة.
- **radio**: بنختار الخيار المفعّل بـ `input[name="plan"]:checked` وبنقرا `value` بتاعه.
- **`select`**: `select.value` بترجّع `value` الخيار المختار.

## 📤 ٣) حدث الإرسال: submit

الفورم بيتبعت لما المستخدم **يضغط الزرار أو Enter**. بنسمع لحدث `submit` على **الـ `form`** نفسه، ولازم `preventDefault`:

```html live h=210
<form id="form">
  <input id="name" placeholder="اسمك">
  <label><input type="checkbox" id="agree"> موافق</label>
  <button>إرسال</button>
</form>
<p id="out"></p>
<script>
  const form = document.getElementById("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const agree = document.getElementById("agree").checked;
    document.getElementById("out").textContent =
      "الاسم: " + name + " | موافق: " + agree;
  });
</script>
```

الأفضل تسمع لـ `submit` على الفورم (مش `click` على الزرار)، علشان **Enter** كمان يشتغل، وعلشان قارئات الشاشة.

### FormData: اجمع كل الحقول مرة واحدة

لو الفورم فيه ١٠ حقول، مش هتقرا كل واحد لوحده:

```js
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  console.log(data);
});
```

```out
{"name":"نور","plan":"pro","city":"cairo"}
```

الشرط: كل حقل لازم يبقى له **`name`** attribute (مش `id` بس). والـ checkbox غير المفعّل **مبيظهرش** أصلاً. وبعد الإرسال: **`form.reset()`** بتفضّي الفورم.

## ✅ ٤) التحقق (Validation)

**قاعدة ذهبية: متثقش في اللي المستخدم كتبه.** قبل ما تحفظ أو تعرض أي مدخل اتأكد منه:

```js
function validate(name, password) {
  const errors = [];

  if (name.trim() === "") {
    errors.push("الاسم مطلوب");
  }
  if (password.length < 6) {
    errors.push("كلمة السر أقل من 6 حروف");
  }
  return errors;
}

console.log(validate("", "123"));
console.log(validate("نور", "123456"));
```

```out
["الاسم مطلوب","كلمة السر أقل من 6 حروف"]
[]
```

النمط: دالة **`validate`** بترجّع **قايمة الأخطاء**. لو فاضية يبقى كل حاجة تمام. ودي منفصلة عن الـ DOM فتتجرّب بسهولة.

### عرض الأخطاء للمستخدم

```js
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const errors = validate(nameInput.value, passInput.value);
  errorBox.textContent = errors.join(" • ");

  if (errors.length > 0) return;

  console.log("تمام، نكمّل");
});
```

والـ HTML فيه مكان الرسالة:

```html
<p id="error" class="error" role="alert"></p>
```

- **`role="alert"`** بيخلّي قارئ الشاشة يقرا الرسالة أول ما تظهر.
- **`trim()`** ضرورية: `"   "` مش اسم.

### أنماط فحص شائعة

```js
const isEmpty = v => v.trim() === "";
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isNumberInRange = (n, min, max) =>
  Number.isFinite(n) && n >= min && n <= max;

console.log(isEmail("a@b.com"), isEmail("a@b"));
console.log(isNumberInRange(25, 18, 60));
```

```out
true false
true
```

> [!tip] الإيميل
> الـ regex ده فحص **بسيط** (فيه @ ونقطة). مفيش regex بيضمن إن الإيميل موجود فعلاً، والتأكيد الحقيقي بيتم بإرسال رسالة. استخدمه كفحص شكل بس.

وده مثال حي كامل:

```html live h=260
<style> .error { color: #d33; min-height: 1.3em; } </style>
<form id="f">
  <input id="email" placeholder="الإيميل">
  <input id="pass" type="password" placeholder="كلمة السر">
  <button>سجّل</button>
</form>
<p class="error" id="err" role="alert"></p>
<script>
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value;
    const err = document.getElementById("err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      err.textContent = "الإيميل مش صحيح";
    } else if (pass.length < 6) {
      err.textContent = "كلمة السر لازم 6 حروف على الأقل";
    } else {
      err.textContent = "";
      alert("تمام!");
    }
  });
</script>
```

## 🧰 ٥) التحقق المدمج في HTML

المتصفح بيعمل تحقق **بدون JavaScript** لو استخدمت الـ attributes:

```html
<form id="f">
  <input type="email" required>
  <input type="password" minlength="6" required>
  <input type="number" min="18" max="60">
  <button>إرسال</button>
</form>
```

- **`required`** و**`minlength`** و**`pattern`** و**`min`/`max`** و**`type="email"`**.
- المتصفح بيمنع الإرسال ويعرض رسالته. وفي JS: `form.checkValidity()` و`input.validity.valid`.

الأفضل **استخدام الاتنين**: HTML المدمج للأساسيات، وJavaScript لرسايل مخصصة وقواعد خاصة (الباسورد والتأكيد متطابقين مثلاً).

> [!warn] التحقق في المتصفح مش أمان
> أي حد يقدر يتجاوز JavaScript والـ HTML (من أدوات المطوّر). فالتحقق عندك **لراحة المستخدم**، أما **الأمان الحقيقي** فالتحقق **على السيرفر** دايماً.

## 🛠️ جرّب بنفسك

:::try js title="اقرا الفورم" h=340
عند إرسال الفورم `#f`: امنع الإرسال الافتراضي، وبعدين اعرض في `#out` النص: `أهلاً <الاسم>` (الاسم بعد `trim`)، ولو الـ checkbox `#vip` مفعّل ضيف في الآخر ` ⭐`.
---html
<form id="f">
  <input id="name">
  <label><input type="checkbox" id="vip"> VIP</label>
  <button>تم</button>
</form>
<p id="out"></p>
---starter
// اسمع لـ submit على #f
---tests
بعد إرسال علي :: (type('#name', '  علي '), submit('#f'), txt('#out') === 'أهلاً علي')
مع VIP :: (check('#vip'), submit('#f'), txt('#out') === 'أهلاً علي ⭐')
اتمنع الإرسال الافتراضي :: const ev = new Event('submit', { cancelable: true }); $('#f').dispatchEvent(ev); return ev.defaultPrevented === true;
استخدمت حدث submit :: /["']submit["']/.test(src.js)
---solution
const form = document.querySelector("#f");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const vip = document.querySelector("#vip").checked;

  document.querySelector("#out").textContent =
    "أهلاً " + name + (vip ? " ⭐" : "");
});
---hint
`name = ...value.trim()` و`vip = ...checked` ثم `"أهلاً " + name + (vip ? " ⭐" : "")`.
:::

:::try js title="رسائل الخطأ" h=400
عند إرسال `#f`: امنع الإرسال الافتراضي، واكتب في `#err`:

- لو `#user` فاضي (بعد `trim`): `الاسم مطلوب`
- وإلا لو `#pass` أقل من 6 حروف: `كلمة السر قصيرة`
- وإلا امسح الرسالة واكتب `تمام` في `#ok`.
---html
<form id="f">
  <input id="user"><input id="pass" type="password">
  <button>دخول</button>
</form>
<p id="err"></p><p id="ok"></p>
---starter
// اسمع لـ submit وافحص القيم
---tests
الاسم فاضي :: (type('#user', '  '), type('#pass', '123456'), submit('#f'), txt('#err') === 'الاسم مطلوب')
كلمة سر قصيرة :: (type('#user', 'نور'), type('#pass', '123'), submit('#f'), txt('#err') === 'كلمة السر قصيرة')
مفيش نجاح مع خطأ :: txt('#ok') === ''
كله تمام :: (type('#user', 'نور'), type('#pass', '123456'), submit('#f'), txt('#err') === '' && txt('#ok') === 'تمام')
---solution
const form = document.querySelector("#f");
const err = document.querySelector("#err");
const ok = document.querySelector("#ok");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  ok.textContent = "";

  const user = document.querySelector("#user").value.trim();
  const pass = document.querySelector("#pass").value;

  if (user === "") {
    err.textContent = "الاسم مطلوب";
  } else if (pass.length < 6) {
    err.textContent = "كلمة السر قصيرة";
  } else {
    err.textContent = "";
    ok.textContent = "تمام";
  }
});
---hint
افحص بالترتيب `if` ثم `else if` ثم `else`. متنساش تمسح الرسالة القديمة.
:::

:::try js title="FormData" h=360
عند إرسال `#f`: امنع الافتراضي، واجمع الحقول بـ `FormData` و`Object.fromEntries`، واطبعها بـ `console.log`. (الحقول ليها `name`.)
---html
<form id="f">
  <input name="title" value="كتاب">
  <input name="price" value="50">
  <select name="cat"><option value="a">أ</option><option value="b">ب</option></select>
  <button>إرسال</button>
</form>
---starter
// اسمع لـ submit
---tests
اتطبع كائن البيانات :: (submit('#f'), logs.length >= 1 && JSON.parse(logs[logs.length - 1]).title === 'كتاب' && JSON.parse(logs[logs.length - 1]).price === '50')
فيه الحقل cat :: JSON.parse(logs[logs.length - 1]).cat === 'a'
استخدمت FormData :: /new\s+FormData\s*\(/.test(src.js)
اتمنع الافتراضي :: const ev = new Event('submit', { cancelable: true }); $('#f').dispatchEvent(ev); return ev.defaultPrevented === true;
---solution
const form = document.querySelector("#f");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  console.log(data);
});
---hint
`Object.fromEntries(new FormData(form))` جوا الـ listener بعد `e.preventDefault()`.
:::

## 🔍 أخطاء شائعة

### ١) استخدام القيمة كرقم من غير تحويل

```js bad
const total = priceInput.value + 10;
```

```js good
const total = Number(priceInput.value) + 10;
```

### ٢) قراءة القيمة بره الحدث

```js bad
const name = nameInput.value;
form.addEventListener("submit", () => {
  console.log(name);
});
```

```js good
form.addEventListener("submit", () => {
  const name = nameInput.value;
  console.log(name);
});
```

الأولى بتقرا القيمة مرة واحدة وقت تحميل الصفحة (فاضية دايماً).

### ٣) نسيان trim

```js bad
if (name === "") { }
```

```js good
if (name.trim() === "") { }
```

### ٤) نسيان name في الحقول مع FormData

```html bad
<input id="email">
```

```html good
<input id="email" name="email">
```

### ٥) رسالة الخطأ القديمة بتفضل

```js bad
if (invalid) {
  err.textContent = "خطأ";
}
```

```js good
err.textContent = "";
if (invalid) {
  err.textContent = "خطأ";
}
```

## ✅ ملخص

+ **`input.value`** دايماً **نص**. للحساب `Number(...)`. و**`checked`** للـ checkbox والـ radio (`input[name="x"]:checked`).
+ اسمع لـ **`submit` على الفورم** (مش `click` على الزرار) واكتب **`e.preventDefault()`**.
+ **`Object.fromEntries(new FormData(form))`** بتجمع كل الحقول (محتاجة `name` لكل حقل).
+ **التحقق**: `trim()` ثم دالة `validate` بترجّع قايمة أخطاء، واعرض الرسائل في عنصر `role="alert"`، وامسح القديمة.
+ HTML المدمج (`required`, `minlength`, `type="email"`) + JavaScript للقواعد الخاصة.
+ التحقق في المتصفح **لراحة المستخدم بس**، والأمان الحقيقي على **السيرفر**.
+ `form.reset()` لتفضية الفورم، و`input.focus()` لوضع المؤشر.

## quiz

### إيه ناتج الكود ده؟
```js
// <input id="n" value="5">
const v = document.querySelector("#n").value;
console.log(v + 1);
```
- [ ] `6`
- [x] `"51"`
- [ ] `NaN`
- [ ] `undefined`

قيمة الخانة نص، فالجمع مع رقم بيبقى دمج نصوص. لازم `Number(v)` علشان تحصل على `6`.

### إزاي تعرف إن الـ checkbox `#agree` مفعّل؟
- [ ] `agree.value === true`
- [ ] `agree.active`
- [x] `agree.checked`
- [ ] `agree.selected`

الخاصية `checked` بترجّع `true` لو متفعّل، و`false` لو لأ.

### على أنهي عنصر بنسمع لحدث `submit`؟
- [ ] على زرار الإرسال
- [x] على الـ `form` نفسه
- [ ] على أول `input`
- [ ] على `document.body` بس

حدث `submit` بيحصل على الفورم، وبكده Enter كمان بيشتغل مش الضغط على الزرار بس.

### ليه لازم الفحص يتعمل على السيرفر كمان حتى لو عملناه في JavaScript؟
- [ ] لأن JavaScript بطيئة
- [x] لأن أي حد يقدر يتخطى فحص المتصفح من أدوات المطوّر أو يبعت طلب مباشر
- [ ] لأن السيرفر بيمسح الأخطاء
- [ ] لأن الفورم ممنوع يتحقق منه في المتصفح

فحص المتصفح لراحة المستخدم، أما الأمان فلازم يبقى على السيرفر.

### إيه شرط إن `new FormData(form)` تلاقي الحقل؟
- [ ] لازم يبقى له `id`
- [ ] لازم يبقى `required`
- [x] لازم يبقى له `name`
- [ ] لازم يبقى `type="text"`

`FormData` بتجمع الحقول اللي ليها `name` بس.
