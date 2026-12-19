---
id: contact-form
type: project
title: فورم اتصل بينا
summary: بتبني فورم تواصل كامل من الصفر: اسم وإيميل وموبايل وموضوع ورسالة وطريقة الرد وموافقة، بتحقق مدمج وربط صح للـ labels.
time: 40
level: مبتدئ
tags: html, form, input, select, textarea, validation
---

## about

هتبني **فورم «اتصل بينا»** زي اللي في أي موقع شركة. المستخدم يكتب اسمه وإيميله وموضوع رسالته والرسالة نفسها، ويختار يحب نرد عليه إزاي، ويوافق على الخصوصية ويبعت.

المشروع ده بيجمّع كل اللي اتعلمته عن الفورمز: `form` و`label` و`input` بأنواعه و`select` و`textarea` و`fieldset`، مع التحقق الجاهز من المتصفح (`required` و`minlength` و`pattern`). كل خطوة بتضيف حقل واحد، وبتتختبر لحظياً.

## skills

- كتابة `form` بـ `action` و`method` صح
- ربط كل حقل بـ `label` عن طريق `for` و`id`
- اختيار نوع الحقل المناسب (`email` و`tel` و`select` و`textarea`)
- التحقق من البيانات بـ `required` و`minlength` و`pattern` و`title`
- تجميع الخيارات بـ `fieldset` و`legend`

## step: هيكل الصفحة

ابدأ بالهيكل الأساسي في `index.html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>اتصل بينا</title>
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
نفس هيكل أي صفحة: `head` فيه `meta` و`title`، و`body` فاضي لسه.
:::

## step: العنوان والفورم

جوه `<body>` هنحط `<main>` وفيه العنوان وجملة ترحيب، وبعدهم وسم الفورم نفسه:

```html
<main>
  <h1>اتصل بينا</h1>
  <p>عندك سؤال أو اقتراح؟ ابعتلنا وهنرد عليك في أقرب وقت.</p>
  <form action="/contact" method="post">
  </form>
</main>
```

الـ `action` بيقول يتبعت فين، والـ `method="post"` لأن الفورم فيه بيانات شخصية (ومينفعش تظهر في العنوان).

:::tests
فيه main فيه h1 :: !!$('main > h1') && txt('h1').length > 2
فيه فقرة ترحيب (15 حرف على الأقل) :: txt('main > p').length >= 15
فيه form جوه main :: !!$('main > form')
الفورم بيستخدم post :: !!$('form') && $('form').method === 'post'
الفورم ليه action :: !!$('form') && ($('form').getAttribute('action') || '').length > 0
:::
:::hint
`main` فيه `h1` ثم `p` ثم `form`. الـ `method` و`action` جوه وسم فتح الفورم.
:::

## step: حقل الاسم

أول حقل: الاسم. كل حقل بنعمله بنفس النمط: `label` مربوط بالـ `id`، و`input` له `name`:

```html
<p>
  <label for="name">الاسم بالكامل</label><br>
  <input type="text" id="name" name="name" required minlength="3">
</p>
```

حطه جوه `<form>`. لاحظ:

- `for="name"` في الـ label بتساوي `id="name"` في الحقل. ده الربط.
- `required` يعني مينفعش يتسيب فاضي، و`minlength="3"` أقل 3 حروف.

:::tests
فيه input اسمه name جوه الفورم :: !!$('form input[name="name"]')
الحقل مطلوب :: !!$('input[name="name"]') && $('input[name="name"]').required
الحقل ليه id وlabel بيشاور عليه :: !!$('input[name="name"]') && !!$('input[name="name"]').id && !!doc.querySelector('label[for="' + $('input[name="name"]').id + '"]')
الـ label فيه نص :: !!$('label[for="name"]') && txt('label[for="name"]').length > 2
حقل الاسم فاضي مش صحيح :: !!$('input[name="name"]') && $('input[name="name"]').checkValidity() === false
:::
:::hint
الـ `id` في الـ `input` والـ `for` في الـ `label` لازم يبقوا نفس الكلمة بالظبط.
:::

## step: حقل الإيميل

نفس الفكرة بس بنوع `email`، والمتصفح هيتأكد لوحده إن فيه `@`. وبنضيف `placeholder` كمثال:

```html
<p>
  <label for="email">الإيميل</label><br>
  <input type="email" id="email" name="email" required
         placeholder="name@example.com">
</p>
```

:::tests
فيه input من نوع email اسمه email :: !!$('form input[type="email"][name="email"]')
حقل الإيميل مطلوب :: !!$('input[name="email"]') && $('input[name="email"].required, input[name="email"][required]') !== null
الـ label مربوط بالحقل :: !!$('input[name="email"]') && !!doc.querySelector('label[for="' + $('input[name="email"]').id + '"]') && $('input[name="email"]').id !== ''
إيميل غلط مش صحيح وإيميل سليم صحيح :: return (() => { const i = $('input[name="email"]'); i.value = 'abc'; const bad = i.checkValidity(); i.value = 'a@b.com'; return bad === false && i.checkValidity() === true })()
فيه placeholder :: !!$('input[name="email"]') && ($('input[name="email"]').placeholder || '').length > 3
:::
:::hint
`type="email"` بيعمل التحقق لوحده. فاكر `for` و`id`؟
:::

## step: رقم الموبايل

الموبايل اختياري (من غير `required`) لكن لو اتكتب لازم يبقى بصيغة صح. بنستخدم `tel` و`pattern`، ومعاهم `title` عشان رسالة الخطأ تبقى مفهومة:

```html
<p>
  <label for="phone">رقم الموبايل (اختياري)</label><br>
  <input type="tel" id="phone" name="phone" pattern="01[0-9]{9}"
         title="11 رقم يبدأ بـ 01" autocomplete="tel">
</p>
```

`autocomplete="tel"` بيخلّي المتصفح يقترح رقمك المحفوظ.

:::tests
فيه input من نوع tel اسمه phone :: !!$('form input[type="tel"][name="phone"]')
الحقل مش مطلوب (اختياري) :: !!$('input[name="phone"]') && $('input[name="phone"]').required === false
معاه pattern و title :: !!$('input[name="phone"]') && !!$('input[name="phone"]').pattern && !!$('input[name="phone"]').title
رقم مظبوط صحيح ورقم غلط مش صحيح :: return (() => { const i = $('input[name="phone"]'); i.value = '01012345678'; const ok = i.checkValidity(); i.value = '123'; return ok === true && i.checkValidity() === false })()
الحقل مربوط بـ label :: !!$('input[name="phone"]') && $('input[name="phone"]').id !== '' && !!doc.querySelector('label[for="' + $('input[name="phone"]').id + '"]')
:::
:::hint
`pattern="01[0-9]{9}"` معناها: 01 وبعدها 9 أرقام.
:::

## step: موضوع الرسالة

دلوقتي قايمة منسدلة `<select>` عشان المستخدم يختار موضوع الرسالة. أول خيار فاضي بيجبره يختار بنفسه (ومعاه `required`):

```html
<p>
  <label for="topic">موضوع الرسالة</label><br>
  <select id="topic" name="topic" required>
    <option value="">-- اختار الموضوع --</option>
    <option value="support">دعم فني</option>
    <option value="sales">مبيعات واستفسار</option>
    <option value="feedback">اقتراح أو ملاحظة</option>
  </select>
</p>
```

:::tests
فيه select اسمها topic :: !!$('form select[name="topic"]')
فيها 4 خيارات (الأول فاضي + 3) على الأقل :: !!$('select[name="topic"]') && $('select[name="topic"]').options.length >= 4
أول خيار قيمته فاضية :: !!$('select[name="topic"]') && $('select[name="topic"]').options[0].value === ''
الـ select مطلوبة ومربوطة بـ label :: !!$('select[name="topic"]') && $('select[name="topic"]').required && !!doc.querySelector('label[for="' + $('select[name="topic"]').id + '"]')
اختيار الفاضي مش صحيح :: !!$('select[name="topic"]') && $('select[name="topic"]').checkValidity() === false
:::
:::hint
أول `option` بيبقى `value=""`، وباقي الخيارات ليها `value` ونص.
:::

## step: نص الرسالة

الرسالة طويلة، فمحتاجين `<textarea>`. نخلّيها مطلوبة وأقل طول 10 حروف عشان محدش يبعت «.»:

```html
<p>
  <label for="message">رسالتك</label><br>
  <textarea id="message" name="message" rows="5" required
            minlength="10"></textarea>
</p>
```

افتكر إن `textarea` ليها وسم قفل ومبتاخدش `value`.

:::tests
فيه textarea اسمها message :: !!$('form textarea[name="message"]')
عندها rows بـ 4 على الأقل :: !!$('textarea') && $('textarea').rows >= 4
الرسالة مطلوبة :: !!$('textarea') && $('textarea').required
عندها minlength بـ 10 :: !!$('textarea') && $('textarea').minLength === 10
مربوطة بـ label :: !!$('textarea') && $('textarea').id !== '' && !!doc.querySelector('label[for="' + $('textarea').id + '"]')
:::
:::hint
`<textarea ...></textarea>` من غير أي نص بينهم.
:::

## step: طريقة الرد

اختيار من حاجتين: نرد بالإيميل ولا بالتليفون؟ ده يتعمل بـ `radio`. وعشان الـ radios ليها سؤال مشترك بنلفها في `fieldset` بـ `legend`:

```html
<fieldset>
  <legend>تحب نرد عليك إزاي؟</legend>
  <label><input type="radio" name="reply" value="email" checked> بالإيميل</label>
  <label><input type="radio" name="reply" value="phone"> بالتليفون</label>
</fieldset>
```

نفس الـ `name` على الاتنين، وأول واحد `checked` كاختيار افتراضي.

:::tests
فيه fieldset فيها legend فيه نص :: !!$('form fieldset legend') && txt('fieldset legend').length > 3
فيه اتنين radio جوه الـ fieldset :: $$('fieldset input[type="radio"]').length >= 2
الـ radios ليهم نفس الاسم :: $$('fieldset input[type="radio"]').length >= 2 && new Set($$('fieldset input[type="radio"]').map(r => r.name)).size === 1
كل radio ليه value مختلف :: $$('fieldset input[type="radio"]').length >= 2 && new Set($$('fieldset input[type="radio"]').map(r => r.value)).size === $$('fieldset input[type="radio"]').length
واحد منهم متحدد من الأول :: $$('fieldset input[type="radio"]').filter(r => r.checked).length === 1
:::
:::hint
الـ `legend` أول حاجة جوه `fieldset`. و`checked` من غير قيمة.
:::

## step: الموافقة وزرار الإرسال

آخر حاجة: checkbox للموافقة (مطلوب، فمينفعش يبعت من غير ما يوافق)، وزرار الإرسال:

```html
<p>
  <label>
    <input type="checkbox" name="agree" required>
    موافق على سياسة الخصوصية
  </label>
</p>
<button type="submit">إرسال الرسالة</button>
```

الزرار لازم يبقى **جوه** `<form>`. بالخطوة دي الفورم كمل!

:::tests
فيه checkbox اسمه agree ومطلوب :: !!$('form input[type="checkbox"][name="agree"]') && $('input[name="agree"]').required
الـ checkbox جوه label فيه نص :: !!$('label input[name="agree"]') && $('input[name="agree"]').closest('label').textContent.trim().length > 5
فيه زرار submit جوه الفورم :: !!$('form button[type="submit"]')
الزرار فيه نص :: !!$('form button[type="submit"]') && txt('form button[type="submit"]').length > 2
الفورم كله مش صحيح دلوقتي (حقول مطلوبة فاضية) :: !!$('form') && $('form').checkValidity() === false
:::
:::hint
الـ `checkbox` بنلفّه في `label` والزرار بيتحط بعده، كله جوه `<form>`.
:::
