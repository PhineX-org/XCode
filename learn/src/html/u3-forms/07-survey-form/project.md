---
id: survey-form
type: project
title: استبيان رأي
summary: تبني استبيان رأي كامل بكل أنواع الحقول: radio و checkbox و select و number و range و datalist و textarea و email وحقل مخفي، مع تحقق مدمج.
time: 45
level: مبتدئ
tags: html, form, radio, checkbox, select, datalist, validation
---

## about

هتبني **استبيان رأي** عن كورس: تقييم من 1 لـ 5، واختيارات متعددة للحاجات اللي عجبت المستخدم، وجهاز التعلّم، والسن، وساعات المذاكرة، والمدينة، واقتراح مكتوب، وإيميل اختياري.

في المشروع ده هتستخدم تقريباً **كل أنواع الحقول** اللي اتعلمتها: `radio` و`checkbox` و`select` و`number` و`range` و`datalist` و`textarea` و`email` و`hidden`. وكل خطوة بتضيف سؤال واحد.

## skills

- مجموعات `radio` و`checkbox` بـ `fieldset` و`legend`
- `select` و`number` و`range` بحدود `min` و`max`
- `input` مع `datalist` لاقتراحات المدن
- `textarea` بـ `maxlength`
- حقل `hidden` وزراير `submit` و`reset`

## step: هيكل الصفحة

اكتب الهيكل الأساسي في `index.html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>استبيان رأيك في الكورس</title>
</head>
<body>
</body>
</html>
```

:::tests
الملف بيبدأ بـ doctype :: /^\s*<!doctype html>/i.test(src.main)
وسم html فيه lang وdir صح :: document.documentElement.lang === 'ar' && document.documentElement.dir === 'rtl'
فيه meta charset :: !!$('meta[charset]')
فيه title فيه نص :: doc.title.trim().length > 2
:::
:::hint
نفس الهيكل اللي بتكتبه في أي صفحة.
:::

## step: العنوان والفورم

جوه `<body>` اعمل `<main>` فيه العنوان وجملة تشجيع والفورم:

```html
<main>
  <h1>رأيك يهمنا</h1>
  <p>جاوب على الأسئلة دي في دقيقة، وساعدنا نخلّي الكورس أحسن.</p>
  <form action="/survey" method="post">
  </form>
</main>
```

الباقي كله هيتضاف جوه الـ `<form>` خطوة خطوة.

:::tests
فيه h1 فيه نص جوه main :: !!$('main > h1') && txt('h1').length > 2
فيه فقرة تشجيع (15 حرف على الأقل) :: txt('main > p').length >= 15
فيه form جوه main بـ post :: !!$('main > form') && $('form').method === 'post'
الفورم ليه action :: !!$('form') && ($('form').getAttribute('action') || '').length > 0
:::
:::hint
نفس فكرة فورم «اتصل بينا»: `main` فيه `h1` و`p` و`form`.
:::

## step: تقييم الكورس (radio)

أول سؤال: تقييم من 1 لـ 5. اختيار واحد بس، يعني `radio`. هنلفهم في `fieldset` بـ `legend`، وكلهم بنفس الـ `name`:

```html
<fieldset>
  <legend>تقييمك العام للكورس</legend>
  <label><input type="radio" name="rating" value="1" required> 1</label>
  <label><input type="radio" name="rating" value="2"> 2</label>
  <label><input type="radio" name="rating" value="3"> 3</label>
  <label><input type="radio" name="rating" value="4"> 4</label>
  <label><input type="radio" name="rating" value="5"> 5</label>
</fieldset>
```

كفاية تحط `required` على **واحد** من الـ radios، وبيبقى المجموعة كلها مطلوبة.

:::tests
فيه fieldset فيها legend :: !!$('form fieldset legend') && txt('fieldset legend').length > 3
فيه 5 radios بنفس الاسم :: $$('input[type="radio"][name="rating"]').length === 5
كل radio ليه value مختلف :: new Set($$('input[type="radio"][name="rating"]').map(r => r.value)).size === 5
التقييم مطلوب (واحد منهم required) :: $$('input[name="rating"]').some(r => r.required)
كل radio جوه label :: $$('input[name="rating"]').length === 5 && $$('input[name="rating"]').every(r => r.closest('label'))
:::
:::hint
نفس `name="rating"` على الخمسة، و`value` من 1 لـ 5.
:::

## step: إيه اللي عجبك؟ (checkbox)

السؤال التاني: الحاجات اللي عجبت المستخدم، وممكن يختار أكتر من واحدة. ده شغل `checkbox`. لو بنفس الـ `name`، السيرفر بيستلم كل المختارين:

```html
<fieldset>
  <legend>إيه الحاجات اللي عجبتك؟ (اختار أكتر من واحدة)</legend>
  <label><input type="checkbox" name="liked" value="explain"> الشرح</label>
  <label><input type="checkbox" name="liked" value="projects"> المشاريع</label>
  <label><input type="checkbox" name="liked" value="quizzes"> الاختبارات</label>
  <label><input type="checkbox" name="liked" value="design"> التصميم</label>
</fieldset>
```

:::tests
فيه 4 checkboxes بنفس الاسم على الأقل :: $$('input[type="checkbox"][name="liked"]').length >= 4
كل checkbox ليه value مختلف :: new Set($$('input[type="checkbox"][name="liked"]').map(c => c.value)).size >= 4
الـ checkboxes جوه fieldset تانية فيها legend :: !!$('fieldset:nth-of-type(2) legend') && !!$('fieldset:nth-of-type(2) input[type="checkbox"]')
كل checkbox جوه label :: $$('input[name="liked"]').length >= 4 && $$('input[name="liked"]').every(c => c.closest('label'))
:::
:::hint
الـ checkbox ممكن تتكرر بنفس `name` عادي، وبتفرّق بين الخيارات بالـ `value`.
:::

## step: الجهاز (select)

السؤال التالت: المستخدم بيتعلم من إيه؟ خيارات قليلة بس عايزين قايمة منسدلة. هنخليها `required` وأول خيار فاضي:

```html
<p>
  <label for="device">بتتعلم من إيه؟</label><br>
  <select id="device" name="device" required>
    <option value="">-- اختار --</option>
    <option value="mobile">موبايل</option>
    <option value="laptop">لابتوب</option>
    <option value="tablet">تابلت</option>
  </select>
</p>
```

:::tests
فيه select اسمها device :: !!$('form select[name="device"]')
فيها 4 خيارات على الأقل وأولها فاضي :: !!$('select[name="device"]') && $('select[name="device"]').options.length >= 4 && $('select[name="device"]').options[0].value === ''
الـ select مطلوبة :: !!$('select[name="device"]') && $('select[name="device"]').required
مربوطة بـ label :: !!$('select[name="device"]') && $('select[name="device"]').id !== '' && !!doc.querySelector('label[for="' + $('select[name="device"]').id + '"]')
:::
:::hint
نفس نمط الـ select في فورم «اتصل بينا».
:::

## step: السن وساعات التعلّم (number و range)

سؤالين رقميين: السن (`number` بحدود)، وساعات المذاكرة في الأسبوع (`range` شريط). كل واحد له `label`:

```html
<p>
  <label for="age">سنّك</label><br>
  <input type="number" id="age" name="age" min="10" max="80" required>
</p>
<p>
  <label for="hours">ساعات التعلّم في الأسبوع (من 0 لـ 20)</label><br>
  <input type="range" id="hours" name="hours" min="0" max="20" value="5">
</p>
```

:::tests
فيه number اسمه age بحدود 10 و80 :: !!$('input[type="number"][name="age"]') && $('input[name="age"]').min === '10' && $('input[name="age"]').max === '80'
السن مطلوب ورقم 5 مش صحيح :: return (() => { const i = $('input[name="age"]'); if (!i) return false; i.value = '5'; return i.required && i.checkValidity() === false })()
فيه range اسمه hours من 0 لـ 20 :: !!$('input[type="range"][name="hours"]') && $('input[name="hours"]').min === '0' && $('input[name="hours"]').max === '20'
الـ range ليه قيمة ابتدائية :: !!$('input[name="hours"]') && $('input[name="hours"]').getAttribute('value') !== null
الاتنين مربوطين بـ label :: !!$('input[name="age"]') && !!$('input[name="hours"]') && !!doc.querySelector('label[for="' + $('input[name="age"]').id + '"]') && !!doc.querySelector('label[for="' + $('input[name="hours"]').id + '"]')
:::
:::hint
`number` و`range` بياخدوا `min` و`max`. الـ `range` معاه `value` بيحدد مكان البداية.
:::

## step: المدينة (datalist)

المدينة ممكن تبقى أي حاجة، فمش هنجبر المستخدم يختار من قايمة. هنقترح عليه بـ `datalist` وهو يكتب براحته:

```html
<p>
  <label for="city">مدينتك</label><br>
  <input list="cities" id="city" name="city">
  <datalist id="cities">
    <option value="القاهرة">
    <option value="الجيزة">
    <option value="الإسكندرية">
    <option value="المنصورة">
  </datalist>
</p>
```

:::tests
فيه input اسمه city مربوط بـ datalist :: !!$('input[name="city"]') && $('input[name="city"]').list === $('datalist')
الـ datalist فيها 3 اقتراحات على الأقل :: !!$('datalist') && $('datalist').options.length >= 3
الحقل مربوط بـ label :: !!$('input[name="city"]') && $('input[name="city"]').id !== '' && !!doc.querySelector('label[for="' + $('input[name="city"]').id + '"]')
:::
:::hint
`list` في الـ `input` لازم تساوي `id` الـ `datalist`.
:::

## step: اقتراح مكتوب (textarea)

مساحة نص للاقتراحات. اختيارية (من غير `required`) لكن بحد أقصى 300 حرف عشان متطولش:

```html
<p>
  <label for="suggestion">عندك اقتراح؟ (اختياري)</label><br>
  <textarea id="suggestion" name="suggestion" rows="4"
            maxlength="300"></textarea>
</p>
```

:::tests
فيه textarea اسمها suggestion :: !!$('form textarea[name="suggestion"]')
مش مطلوبة (اختيارية) :: !!$('textarea[name="suggestion"]') && $('textarea[name="suggestion"]').required === false
عندها maxlength بـ 300 :: !!$('textarea[name="suggestion"]') && $('textarea[name="suggestion"]').maxLength === 300
مربوطة بـ label :: !!$('textarea[name="suggestion"]') && $('textarea[name="suggestion"]').id !== '' && !!doc.querySelector('label[for="' + $('textarea[name="suggestion"]').id + '"]')
:::
:::hint
`maxlength="300"` بتمنع الكتابة بعد 300 حرف.
:::

## step: الإيميل والحقل المخفي

حقل إيميل اختياري لو المستخدم عايزنا نتواصل معاه، وحقل مخفي (`hidden`) بيحدد رقم الاستبيان للسيرفر من غير ما المستخدم يشوفه:

```html
<p>
  <label for="email">إيميلك لو عايزنا نتواصل معاك (اختياري)</label><br>
  <input type="email" id="email" name="email">
</p>
<input type="hidden" name="survey_id" value="course-2026">
```

:::tests
فيه email اسمه email مش مطلوب :: !!$('input[type="email"][name="email"]') && $('input[name="email"]').required === false
الإيميل مربوط بـ label :: !!$('input[name="email"]') && $('input[name="email"]').id !== '' && !!doc.querySelector('label[for="' + $('input[name="email"]').id + '"]')
فيه حقل hidden اسمه survey_id :: !!$('input[type="hidden"][name="survey_id"]')
الحقل المخفي ليه قيمة :: !!$('input[name="survey_id"]') && $('input[name="survey_id"]').value.length > 0
إيميل غلط مش صحيح :: return (() => { const i = $('input[name="email"]'); if (!i) return false; i.value = 'abc'; return i.checkValidity() === false })()
:::
:::hint
الحقل المخفي: `type="hidden"` مع `name` و`value`. مفيش `label` ليه لأن المستخدم مش بيشوفه.
:::

## step: أزرار الإرسال

آخر حاجة: زرار إرسال وزرار مسح. الاتنين جوه الفورم:

```html
<button type="submit">ابعت الاستبيان</button>
<button type="reset">امسح الإجابات</button>
```

وبكده الاستبيان كمل! جرّب في المعاينة: سيب حاجات فاضية وادوس إرسال، وشوف المتصفح بيقولك إيه.

:::tests
فيه زرار submit جوه الفورم فيه نص :: !!$('form button[type="submit"]') && txt('form button[type="submit"]').length > 2
فيه زرار reset جوه الفورم فيه نص :: !!$('form button[type="reset"]') && txt('form button[type="reset"]').length > 2
الفورم مش صحيح وهو فاضي (فيه حقول مطلوبة) :: !!$('form') && $('form').checkValidity() === false
:::
:::hint
`type="submit"` بيبعت و`type="reset"` بيرجّع الحقول لقيمها الأولى.
:::
