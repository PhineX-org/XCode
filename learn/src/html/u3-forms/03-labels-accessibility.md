---
id: labels-accessibility
type: lesson
title: الـ label وتنظيم الفورم
summary: تربط كل حقل بـ label صح (for و id أو اللف)، وتجمّع الحقول بـ fieldset و legend، وتستخدم autocomplete، وتفهم ليه الـ placeholder مش بديل للـ label.
time: 16
level: مبتدئ
tags: label, fieldset, legend, autocomplete, placeholder, accessibility
---

## 🧭 فكرة الدرس

تخيّل فورم فيه خانة فاضية من غير أي كلمة جنبها. المستخدم مش هيعرف يكتب إيه. المفروض كل حقل يكون **معاه اسم مكتوب بوضوح**. الاسم ده في HTML وسم اسمه `<label>`، وهو مش مجرد كلام: هو **مربوط بالحقل**.

لما الـ label يتربط صح بيحصل ٣ حاجات حلوة: الضغط على النص بيحط المؤشر في الحقل (وده بيسهّل الضغط على الموبايل جداً)، وقارئ الشاشة بيقول اسم الحقل للمستخدم الكفيف، وبيكبّر منطقة الضغط في الـ checkbox والـ radio.

> [!analogy] التشبيه
> الـ label زي **اسم صاحب الشقة على الجرس**. من غيره بتدوس الجرس وانت مش عارف بتنده على مين. ولما الاسم مربوط بالجرس صح، أي حد يدوس على الاسم يرن نفس الجرس.

## 🏷️ ربط label بحقل: الطريقة الأولى (for و id)

بتديل الحقل `id`، وبتكتب في الـ label `for` بنفس القيمة:

```html live h=140
<form>
  <label for="user-name">اسمك:</label>
  <input type="text" id="user-name" name="username">
</form>
```

جرّب دوس على كلمة «اسمك» في المعاينة، المؤشر هيروح للحقل. ده الربط شغال.

> [!key] نقطة مهمة
> `for` بتاخد **الـ id** بتاع الحقل، مش الـ name. والـ `id` لازم يبقى فريد في الصفحة.

## 🎁 الطريقة التانية: لف الحقل جوه label

```html live h=140
<form>
  <label>
    اسمك:
    <input type="text" name="username">
  </label>
</form>
```

هنا مش محتاج `for` ولا `id` لأن الحقل جوه الـ label فعلاً. دي الطريقة الأسهل في الـ checkbox والـ radio:

```html live h=170
<form>
  <label><input type="checkbox" name="terms"> أوافق على الشروط</label>
</form>
```

الاتنين صح. استخدم اللف للـ checkbox والـ radio والحاجات الصغيرة، و`for` و`id` لما الـ label بعيد عن الحقل في التصميم.

## 🗃️ تجميع الحقول: fieldset و legend

لما الفورم كبير، بتقسّم حقوله لمجموعات. `<fieldset>` بيلف المجموعة (وبيرسم لها إطار تلقائياً)، و`<legend>` هو عنوانها:

```html live h=300
<form>
  <fieldset>
    <legend>اختار حجم الوجبة</legend>
    <label><input type="radio" name="size" value="s"> صغير</label><br>
    <label><input type="radio" name="size" value="m"> وسط</label><br>
    <label><input type="radio" name="size" value="l"> كبير</label>
  </fieldset>
</form>
```

الـ `fieldset` مهم جداً مع مجموعات الـ radio والـ checkbox، لأن قارئ الشاشة بيقرا الـ legend قبل كل خيار («اختار حجم الوجبة: صغير»)، فالمستخدم يفهم السؤال.

## ⚡ autocomplete: وفّر وقت المستخدم

المتصفحات بتحفظ بيانات المستخدم (الاسم والإيميل والعنوان). الـ attribute `autocomplete` بيقول للمتصفح الحقل ده بتاع إيه عشان يقترح القيمة:

```html
<input type="text" name="name" autocomplete="name">
<input type="email" name="email" autocomplete="email">
<input type="tel" name="phone" autocomplete="tel">
<input type="password" name="pw" autocomplete="current-password">
<input type="password" name="new" autocomplete="new-password">
```

وفيه قيم زي `given-name` و`family-name` و`street-address` و`postal-code`. لما بتستخدمها المستخدم بيكمّل الفورم بضغطة واحدة على الموبايل.

## 💭 placeholder: مش بديل للـ label

الـ `placeholder` هو النص الباهت جوه الحقل:

```html
<input type="email" name="email" placeholder="name@example.com">
```

مفيد كـ **مثال** على الصيغة. لكن **متستخدموش بديل للـ label** لأن:

+ بيختفي أول ما المستخدم يبدأ يكتب، فينسى الحقل كان إيه.
+ لونه باهت فصعب يتقرا (تباين ضعيف).
+ قارئات الشاشة مش دايماً بتعامله كاسم للحقل.

القاعدة: **label دايماً، و placeholder كمثال اختياري**.

## ♿ تجربة بسيطة تفهمك ليه الموضوع ده مهم

فيه ناس مبتستخدمش الماوس خالص: مستخدمين بيعتمدوا على الكيبورد بس، أو على قارئ شاشة، أو ببساطة بيتصفحوا من الموبايل بإصبع واحد. الفورم الكويس لازم يشتغل معاهم كلهم. جرّب كده على أي فورم:

:::steps
اضغط زرار Tab :: المؤشر بيتنقل من حقل للتاني بالترتيب. ترتيب الحقول في الكود هو ترتيب التنقل، فرتّبهم منطقياً.
دوس على نص الـ label :: لو الحقل اتحدد، الربط سليم. لو لأ، فيه `for` أو `id` ناقص.
في الـ checkbox، دوس على الكلمة :: لو الـ checkbox اتعلّمت، فالـ label مربوط. ده بيوسّع منطقة الضغط من مربع صغير لكلمة كاملة.
:::

قارئ الشاشة لما بيوصل لحقل مربوط صح بيقول «الإيميل، حقل تعديل نص». ولو مش مربوط بيقول «حقل تعديل نص» وبس، والمستخدم الكفيف ميعرفش بيكتب إيه ولا فين. فربط الـ label جزء مش اختياري من بناء الفورم، مش تحسين شكلي.

وخلّي الـ label **قصير ومحدد**: «الإيميل» أحسن من «من فضلك اكتب هنا عنوان بريدك الإلكتروني الذي تستخدمه». وطبعاً حطه **قبل الحقل** (أو جنبه) عشان القارئ يشوفه الأول.

## 🛠️ جرّب بنفسك

:::try html title="رتّب الفورم" h=360
الفورم ده من غير label. عدّله:

1. حط `label` مربوط بـ `for` و`id` لحقل الإيميل، نصه «الإيميل».
2. لف حقل الباسورد في `label` نصه «الباسورد».
3. لف الـ radios في `fieldset` وليه `legend` نصه «طريقة الدفع».
---starter
<form>
  <input type="email" name="email">
  <input type="password" name="password">
  <input type="radio" name="pay" value="cash"> كاش
  <input type="radio" name="pay" value="card"> كارت
</form>
---tests
في label ليه for بيشاور على id موجود :: $$('label[for]').some(l => doc.getElementById(l.getAttribute('for')))
الـ label المربوط بحقل الإيميل :: !!$('input[type="email"]') && !!doc.querySelector('label[for="' + $('input[type="email"]').id + '"]') && $('input[type="email"]').id !== ''
حقل الباسورد جوه label فيه كلمة الباسورد :: !!$('label input[type="password"]') && $('input[type="password"]').closest('label').textContent.includes('الباسورد')
فيه fieldset فيها radios :: $$('fieldset input[type="radio"]').length >= 2
الـ fieldset فيها legend فيه كلمة الدفع :: txt('fieldset legend').includes('الدفع')
---solution
<form>
  <label for="mail">الإيميل</label>
  <input type="email" id="mail" name="email">
  <label>الباسورد <input type="password" name="password"></label>
  <fieldset>
    <legend>طريقة الدفع</legend>
    <input type="radio" name="pay" value="cash"> كاش
    <input type="radio" name="pay" value="card"> كارت
  </fieldset>
</form>
---hint
الـ `for` في الـ label لازم يساوي الـ `id` في الحقل بالظبط. والـ `legend` بيكون أول حاجة جوه `fieldset`.
:::

## 🔍 أخطاء شائعة

### ١) for و id مش متطابقين

```html bad
<label for="email">الإيميل</label>
<input type="email" id="mail" name="email">
```

```html good
<label for="mail">الإيميل</label>
<input type="email" id="mail" name="email">
```

لو الاتنين مش نفس الكلمة بالظبط (والحروف الكبيرة والصغيرة بتفرق)، الربط مش بيشتغل.

### ٢) استخدام name في for

`for` بتشاور على `id` مش `name`. الـ `name` لسيرفر، والـ `id` للربط.

### ٣) الاعتماد على placeholder بس

```html bad
<input type="text" name="name" placeholder="الاسم">
```

```html good
<label>الاسم <input type="text" name="name"></label>
```

### ٤) radios من غير fieldset

مجموعة الخيارات من غير `legend` بتفقد سؤالها بالنسبة لقارئ الشاشة. لف المجموعة دايماً.

## ✅ ملخص

+ كل حقل لازم label: بـ `for` و`id` أو بلف الحقل جواه.
+ `fieldset` و`legend` لتجميع الخيارات المترابطة.
+ `autocomplete` بيسرّع تعبئة الفورم.
+ `placeholder` مثال بس، ومش بيغني عن الـ label.

## quiz

### إزاي تربط label بحقل؟
- [ ] نفس الـ `name`
- [x] `for` في الـ label بتساوي الـ `id` بتاع الحقل
- [ ] نفس الـ `class`
- [ ] بيترابطوا لوحدهم

`for` بتشاور على `id` الحقل.

### ليه الـ label مفيد على الموبايل؟
- [ ] بيصغّر الحقل
- [x] الضغط على النص بيركّز على الحقل فمنطقة الضغط أكبر
- [ ] بيمنع الكيبورد
- [ ] بيلوّن الحقل

كده الـ checkbox الصغيرة بتبقى سهلة الضغط.

### إيه وسم العنوان جوه `fieldset`؟
- [ ] `<title>`
- [ ] `<caption>`
- [x] `<legend>`
- [ ] `<h1>`

`legend` هو عنوان المجموعة.

### إيه الغلط في الاعتماد على `placeholder` بدل `label`؟
- [ ] مفيش غلط
- [x] بيختفي أول ما المستخدم يكتب ولونه باهت
- [ ] بيمنع الإرسال
- [ ] بيزوّد حجم الصفحة

الـ placeholder مثال مش اسم للحقل.
