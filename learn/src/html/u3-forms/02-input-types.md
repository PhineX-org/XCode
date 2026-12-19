---
id: input-types
type: lesson
title: أنواع الحقول
summary: تتعرف على أنواع input (text و email و password و number و tel و url و date و time و color و range و file و search و hidden و checkbox و radio) وتختار الأنسب لكل معلومة.
time: 18
level: مبتدئ
tags: input, type, email, password, number, date, checkbox, radio, range
---

## 🧭 فكرة الدرس

لما بتكتب رقم تليفونك في موقع على الموبايل، بيظهر لك كيبورد أرقام. ولما بتختار تاريخ ميلادك، بيطلع تقويم. ولما بتكتب باسورد، النقط بتغطي الحروف. كل ده من غير ما المبرمج يكتب سطر JavaScript واحد! السر في attribute واحد: **`type`**.

الوسم `<input>` وسم واحد، لكنه بيتحوّل لشكل وسلوك مختلف خالص حسب الـ `type`. اختيار النوع الصح بيدّي المستخدم تجربة أحسن، وبيدّيك **تحقق مجاني** من المتصفح.

> [!analogy] التشبيه
> `input` زي **سكينة الجيش السويسري**: قطعة واحدة بس بتتحوّل لمقص أو فتّاحة أو مفك حسب الأداة اللي تفتحها. الـ `type` هو الأداة.

## ✍️ حقول النص

```html live h=330
<form>
  <p><input type="text" name="name" placeholder="الاسم"></p>
  <p><input type="email" name="email" placeholder="الإيميل"></p>
  <p><input type="password" name="pw" placeholder="الباسورد"></p>
  <p><input type="tel" name="phone" placeholder="التليفون"></p>
  <p><input type="url" name="site" placeholder="الموقع"></p>
  <p><input type="search" name="q" placeholder="ابحث"></p>
</form>
```

:::terms
text :: نص عادي. ده الافتراضي لو مكتبتش `type`.
email :: إيميل. بيراجع إن فيه `@`، وعلى الموبايل بيظهر كيبورد فيه `@`.
password :: النص بيتخبّى بنقط. مفيهوش تشفير، هو بس إخفاء من على الشاشة.
tel :: رقم تليفون. على الموبايل بيظهر كيبورد أرقام. مبيتحققش من الصيغة.
url :: عنوان موقع. بيراجع إنه بيبدأ بـ `https://` مثلاً.
search :: خانة بحث. شبه text بس بيظهر لها زرار مسح في بعض المتصفحات.
:::

## 🔢 الأرقام والمدى

```html live h=240
<form>
  <p>العمر: <input type="number" name="age" min="1" max="100"></p>
  <p>الصوت: <input type="range" name="vol" min="0" max="10" value="5"></p>
</form>
```

+ **`number`**: يقبل أرقام بس، وفيه أسهم زيادة ونقصان. بنتحكم بـ `min` و`max` و`step` (مقدار الزيادة).
+ **`range`**: شريط تحريك (Slider). مناسب للصوت والسطوع، مش للقيمة اللي لازم تتكتب بالظبط.

لو القيمة رقم تليفون أو رقم بطاقة، **متستخدمش `number`**، استخدم `tel` أو `text`. السبب إن الأرقام دي مش حاجات بتتحسب، والـ `number` ممكن يشيل الأصفار اللي في الأول.

## 📅 التاريخ والوقت واللون

```html live h=260
<form>
  <p>ميلادك: <input type="date" name="bday"></p>
  <p>الميعاد: <input type="time" name="at"></p>
  <p>اللون المفضل: <input type="color" name="fav" value="#ff6b35"></p>
</form>
```

:::terms
date :: يظهر تقويم لاختيار يوم. القيمة بتتبعت بصيغة `2026-12-25`.
time :: اختيار ساعة ودقيقة.
datetime-local :: تاريخ ووقت مع بعض.
month / week :: اختيار شهر أو أسبوع.
color :: منتقي ألوان. القيمة كود hex.
:::

## 📎 الملفات والحقول المخفية

```html
<input type="file" name="photo" accept="image/*">
<input type="hidden" name="user_id" value="42">
```

+ **`file`**: اختيار ملف من الجهاز. `accept` بيحدد النوع المسموح (`image/*` أي صورة، `.pdf` للـ PDF). ولو الفورم فيه ملفات لازم `method="post"` و`enctype="multipart/form-data"` (هنشوفه في مشاريع لاحقة).
+ **`hidden`**: حقل مش بيظهر للمستخدم لكن بيتبعت. بنستخدمه عشان نمرّر معلومة للسيرفر (زي رقم المستخدم).

> [!warn] خلي بالك
> المستخدم الخبير يقدر يعدّل الحقل المخفي من أدوات المطوّر. فمتحطش فيه حاجة سرية، ولا تثق في قيمته عند السيرفر.

## ☑️ الاختيارات: checkbox و radio

دول بيستخدموا لما المستخدم **يختار** من قايمة مش يكتب:

```html live h=330
<form>
  <p>إيه الأكل اللي بتحبه؟ (ممكن أكتر من واحد)</p>
  <label><input type="checkbox" name="food" value="koshari"> كشري</label><br>
  <label><input type="checkbox" name="food" value="fish"> سمك</label><br>

  <p>حجم الوجبة: (واحد بس)</p>
  <label><input type="radio" name="size" value="s"> صغير</label><br>
  <label><input type="radio" name="size" value="m" checked> وسط</label><br>
  <label><input type="radio" name="size" value="l"> كبير</label>
</form>
```

+ **`checkbox`**: مربّع. كل واحد مستقل، تقدر تختار صفر أو واحد أو أكتر.
+ **`radio`**: دايرة. بيتختار **واحد بس** من المجموعة. والـ radios اللي في نفس المجموعة لازم يبقى ليهم **نفس الـ `name`**. ده اللي بيربطهم ببعض.
+ **`value`**: القيمة اللي هتتبعت لو الخيار ده اتحدد.
+ **`checked`**: بيخلّي الخيار متحدد من الأول.

(لف الخيار في `<label>` زي ما شفت هو الأفضل، وهنفصّل في ده في الدرس الجاي.)

## 🗺️ إزاي أختار النوع الصح؟

| المعلومة | النوع |
|---|---|
| اسم، مدينة | `text` |
| إيميل | `email` |
| باسورد | `password` |
| تليفون | `tel` |
| عمر، كمية | `number` |
| تاريخ ميلاد | `date` |
| ملف أو صورة | `file` |
| اختيار واحد من قليل | `radio` |
| اختيار أكتر من واحد أو موافقة | `checkbox` |

## 🛠️ جرّب بنفسك

:::try html title="فورم تسجيل" h=360
اعمل فورم تسجيل فيه حقول بالأنواع دي، وكل حقل له `name` (أي اسم):

1. إيميل (`email`).
2. باسورد (`password`).
3. تاريخ ميلاد (`date`).
4. عمر (`number`) مع `min="10"`.
5. جنس: اتنين `radio` بنفس الـ `name`.
6. موافقة على الشروط (`checkbox`).
---starter
<form>
  <!-- اكتب الحقول هنا -->
</form>
---tests
فيه حقل email :: !!$('form input[type="email"]')
فيه حقل password :: !!$('form input[type="password"]')
فيه حقل date :: !!$('form input[type="date"]')
فيه حقل number فيه min بقيمة 10 :: $('form input[type="number"]') && $('form input[type="number"]').getAttribute('min') === '10'
فيه اتنين radio بنفس الاسم :: $$('input[type="radio"]').length >= 2 && new Set($$('input[type="radio"]').map(r => r.name)).size === 1 && $$('input[type="radio"]')[0].name !== ''
فيه checkbox :: !!$('form input[type="checkbox"]')
كل الحقول ليها name :: $$('form input').every(i => i.name)
---solution
<form>
  <input type="email" name="email">
  <input type="password" name="password">
  <input type="date" name="birthday">
  <input type="number" name="age" min="10">
  <input type="radio" name="gender" value="m">
  <input type="radio" name="gender" value="f">
  <input type="checkbox" name="terms">
</form>
---hint
الـ radios بيتربطوا ببعض لما يبقى ليهم نفس الـ `name`، وبتفرق بينهم بالـ `value`.
:::

## 🔍 أخطاء شائعة

### ١) رقم التليفون كـ number

```html bad
<input type="number" name="phone">
```

```html good
<input type="tel" name="phone">
```

`number` بيشيل الأصفار اللي في الأول وبيحط أسهم ملهاش لازمة مع التليفون.

### ٢) radio من غير نفس الـ name

```html bad
<input type="radio" name="a" value="1">
<input type="radio" name="b" value="2">
```

```html good
<input type="radio" name="size" value="1">
<input type="radio" name="size" value="2">
```

لو الاسم مختلف، هيقدر يختار الاتنين مع بعض، وده مش معنى radio.

### ٣) الاعتماد على password للأمان

النقط على الشاشة بس منع للتلصص. الأمان الحقيقي بيجي من `https` ومعالجة السيرفر.

### ٤) نسيان value في radio و checkbox

لو مفيش `value`، المتصفح هيبعت القيمة `on` لكل اختيار، ومش هتعرف أنهي واحد اتحدد.

## ✅ ملخص

+ `type` بيحدد شكل الحقل وسلوكه والتحقق اللي بيعمله المتصفح.
+ `email` و`tel` و`url` و`number` و`date` و`time` و`color` و`range` و`file` و`hidden`.
+ `checkbox` لاختيارات متعددة، و`radio` لاختيار واحد بنفس الـ `name`.
+ التليفون `tel` مش `number`.

## quiz

### أنهي نوع مناسب لرقم تليفون؟
- [ ] `number`
- [x] `tel`
- [ ] `phone`
- [ ] `text` بس

`tel` بيظهر كيبورد أرقام من غير ما يبوّظ الأصفار.

### إيه اللي بيربط مجموعة radio ببعض؟
- [ ] نفس الـ `id`
- [ ] نفس الـ `value`
- [x] نفس الـ `name`
- [ ] وجودهم جنب بعض

نفس الـ `name` معناه إنهم مجموعة واحدة ويتحدد منها واحد بس.

### أنهي نوع بيسمح باختيار أكتر من خيار؟
- [ ] `radio`
- [x] `checkbox`
- [ ] `range`
- [ ] `hidden`

`checkbox` مستقل لكل خيار.

### إيه اللي بيعمله `type="hidden"`؟
- [ ] بيخفي الفورم كله
- [ ] بيخفي الباسورد
- [x] حقل مش بيظهر للمستخدم لكن بيتبعت مع الفورم
- [ ] بيمنع الإرسال

بنستخدمه نمرّر معلومة للسيرفر.
