---
id: validation
type: lesson
title: التحقق من البيانات (Validation)
summary: تخلّي المتصفح يتأكد من صحة بيانات الفورم قبل الإرسال بـ required و minlength و maxlength و min و max و step و pattern، وتفهم حدود التحقق في المتصفح.
time: 18
level: مبتدئ
tags: validation, required, minlength, pattern, min, max, novalidate
---

## 🧭 فكرة الدرس

المستخدمين بيغلطوا: بيسيبوا حقل فاضي، أو بيكتبوا إيميل ناقص، أو بيحطوا عمر «-5». لو سبناهم يبعتوا الغلط ده للسيرفر، السيرفر هيتعب والمستخدم هيستنى ثانيتين عشان يتفاجئ برسالة خطأ.

الأحسن إننا **نراجع البيانات قبل الإرسال**. ولحسن الحظ HTML بتعمل ده **من غير ولا سطر JavaScript**، بس بـ attributes بسيطة. وده اسمه **Validation**.

> [!analogy] التشبيه
> الـ validation زي **موظف الشباك في البنك** اللي بيراجع الاستمارة قبل ما ياخدها منك: «ناسي التوقيع»، «رقم البطاقة 13 رقم بس»، «ناقص خانة». بتصلّح وانت لسه واقف قدامه، بدل ما تتصل بيك بعد أسبوع.

## ✅ الحقل المطلوب: required

```html live h=160
<form>
  <label>الاسم: <input type="text" name="name" required></label>
  <button type="submit">إرسال</button>
</form>
```

دوس «إرسال» من غير ما تكتب. المتصفح هيوقّف الإرسال ويقولك «املأ هذا الحقل» (بالعربي حسب لغة المتصفح) ويحط المؤشر في الحقل. `required` من غير قيمة، وجوده بس بيفعّله.

> [!note] ملحوظة
> في المعاينة هنا رسالة المتصفح بتظهر عادي. المنصة بتمنع الإرسال الفعلي بعد ما التحقق ينجح بس.

## 📏 الطول: minlength و maxlength

```html
<input type="text" name="username" minlength="3" maxlength="15" required>
<input type="password" name="pw" minlength="8" required>
```

+ `minlength`: أقل عدد حروف مسموح.
+ `maxlength`: أكبر عدد حروف. وده بيمنع المستخدم من الكتابة أصلاً بعد الحد.

## 🔢 القيم الرقمية: min و max و step

```html live h=180
<form>
  <label>العمر: <input type="number" name="age" min="18" max="60" required></label>
  <button>تأكيد</button>
</form>
```

جرّب تكتب 10 أو 99، المتصفح هيرفض. `min` و`max` بتشتغل مع `number` و`range` و`date` كمان (تاريخ أقل وأكبر).

+ `step`: الخطوة المسموحة. `step="5"` معناها 0 و5 و10... و`step="0.01"` عشان القروش.

## 🧩 الشكل المطلوب: pattern

لما التحقق الجاهز مش كفاية (زي «لازم 11 رقم يبدأوا بـ 01»)، بنكتب **نمط** بـ Regular Expression:

```html
<input type="tel" name="phone"
       pattern="01[0-9]{9}"
       title="رقم موبايل مصري: 11 رقم يبدأ بـ 01"
       required>
```

:::terms
pattern :: تعبير نمطي. `01` يعني يبدأ بـ 01، `[0-9]` أي رقم، `{9}` تسع مرات. يعني 11 رقم بالمجموع.
title :: الجملة اللي بتظهر للمستخدم في رسالة الخطأ، فاكتب فيها **المطلوب بوضوح**.
:::

الـ Regex موضوع كبير، بس دلوقتي كفاية تعرف إن `pattern` بتفرض صيغة. ومتحطش `^` و`$` في الأول والآخر لأن HTML بتعمل كده تلقائياً.

بعض الأنواع بتتحقق تلقائياً من غير `pattern`: `type="email"` بيراجع وجود `@`، و`type="url"` بيراجع الصيغة.

## 🔕 إيقاف التحقق: novalidate

أحياناً عايز تعمل التحقق بنفسك (بـ JavaScript لاحقاً)، فبتطفّي تحقق المتصفح:

```html
<form novalidate>...</form>
```

أو عشان زرار معيّن متحققش (زي «حفظ كمسودة»): `formnovalidate` على الـ button.

## ⚠️ أهم تحذير: التحقق في المتصفح مش كفاية

> [!warn] خطير
> تحقق المتصفح **للراحة بس، مش للأمان**. أي حد يقدر يفتح أدوات المطوّر ويشيل `required` أو يبعت الطلب من برنامج تاني. لازم السيرفر يتحقق من كل حاجة تاني. اعتبر HTML validation طبقة أولى لتحسين التجربة، مش حماية.

والمعلومة التانية: **اكتب رسائل واضحة** (`title` مثلاً)، لأن المستخدم لو جاله خطأ مش مفهوم هيزهق.

## 🔍 شكل الحقول وهي صح ولا غلط

المتصفح بيدّي كل حقل حالة: `valid` (صحيح) أو `invalid` (غلط). تقدر بعدين تلوّن الحقول الغلط بـ CSS (باستخدام `:invalid`). وكمان في JavaScript تقدر تسأل: `input.checkValidity()` ترجّع `true` أو `false`. والمنصة هنا بتستخدم نفس الطريقة في الاختبارات.

## 🛠️ جرّب بنفسك

:::try html title="فورم تسجيل بتحقق" h=340
عدّل الحقول دي بإضافة attributes للتحقق:

1. حقل الاسم `username`: مطلوب، و`minlength="3"`.
2. حقل العمر `age`: مطلوب، `min="18"` و`max="65"`.
3. حقل الموبايل `phone`: `pattern="01[0-9]{9}"` ومعاه `title`، ومطلوب.
---starter
<form>
  <input type="text" name="username">
  <input type="number" name="age">
  <input type="tel" name="phone">
  <button>تسجيل</button>
</form>
---tests
حقل الاسم مطلوب :: $('input[name="username"]').required === true
الاسم minlength بـ 3 :: $('input[name="username"]').minLength === 3
حقل العمر مطلوب وبين 18 و65 :: $('input[name="age"]').required && $('input[name="age"]').min === '18' && $('input[name="age"]').max === '65'
عمر 10 مش صحيح و30 صحيح :: return (() => { const i = $('input[name="age"]'); i.value = '10'; const a = i.checkValidity(); i.value = '30'; return a === false && i.checkValidity() === true })()
الموبايل ليه pattern و title و مطلوب :: !!$('input[name="phone"]').pattern && !!$('input[name="phone"]').title && $('input[name="phone"]').required
موبايل 01012345678 صحيح و12345 غلط :: return (() => { const i = $('input[name="phone"]'); i.value = '01012345678'; const a = i.checkValidity(); i.value = '12345'; return a === true && i.checkValidity() === false })()
---solution
<form>
  <input type="text" name="username" required minlength="3">
  <input type="number" name="age" required min="18" max="65">
  <input type="tel" name="phone" required pattern="01[0-9]{9}" title="11 رقم يبدأ بـ 01">
  <button>تسجيل</button>
</form>
---hint
كل الـ attributes بتتحط في وسم الفتح بتاع الـ `input`. `required` من غير قيمة.
:::

## 🔍 أخطاء شائعة

### ١) الاعتماد على validation المتصفح وحده

لازم السيرفر يتحقق تاني. المتصفح ممكن يتخطّى.

### ٢) pattern من غير title

```html bad
<input pattern="[0-9]{4}">
```

```html good
<input pattern="[0-9]{4}" title="4 أرقام">
```

من غير `title` الرسالة بتبقى «طابق التنسيق المطلوب» وده مش مفيد.

### ٣) min و max على نص

`min` و`max` للأرقام والتواريخ. لطول النص استخدم `minlength` و`maxlength`.

### ٤) الظن إن maxlength بتعمل خطأ

`maxlength` بتمنع الكتابة بعد الحد، فمفيش خطأ هيظهر. لو عايز المستخدم يشوف رسالة، كمّلها بعدّاد حروف (JavaScript).

## ✅ ملخص

+ `required` للحقل المطلوب، و`minlength` و`maxlength` للطول.
+ `min` و`max` و`step` للأرقام والتواريخ.
+ `pattern` + `title` لصيغة معينة.
+ `novalidate` يطفّي تحقق المتصفح.
+ التحقق في المتصفح للراحة، والسيرفر هو الأمان.

## quiz

### إيه الـ attribute اللي بيمنع إرسال حقل فاضي؟
- [ ] `needed`
- [x] `required`
- [ ] `notempty`
- [ ] `validate`

`required` بيخلّي الحقل إجباري.

### حقل `type="number"` مع `min="18"`، المستخدم كتب 10. إيه اللي هيحصل؟
- [ ] هيتبعت عادي
- [x] المتصفح هيرفض الإرسال ويظهر رسالة
- [ ] هيتحوّل لـ 18 لوحده
- [ ] الصفحة هتقفل

القيمة أقل من `min` فمش صحيحة.

### ليه لازم السيرفر يتحقق من البيانات تاني؟
- [ ] لأن المتصفح بطيء
- [ ] عشان الصفحة تتحمّل أسرع
- [x] لأن تحقق المتصفح ممكن يتخطّاه أي حد بسهولة
- [ ] مش لازم

الـ validation في المتصفح للتجربة مش للأمان.

### إيه وظيفة `title` مع `pattern`؟
- [ ] عنوان التاب
- [x] نص بيظهر في رسالة الخطأ يوضّح الصيغة المطلوبة
- [ ] اسم الحقل للسيرفر
- [ ] لا حاجة

بيشرح للمستخدم المطلوب بوضوح.
