---
id: restaurant-page
type: project
title: موقع مطعم احترافي
summary: مشروع HTML ختامي: موقع مطعم كامل بـ SEO وإمكانية وصول وهيكل دلالي وجدول منيو ومعرض صور وفورم حجز بتحقق، على ١٢ خطوة.
time: 70
level: متوسط
tags: html, semantic, seo, accessibility, form, table, images
---

## about

ده **مشروع الـ HTML الختامي**. هتبني صفحة موقع مطعم كاملة بنفس جودة المواقع الحقيقية: بيانات SEO ومشاركة، ورابط تخطي وقايمة تنقل مفهومة لقارئ الشاشة، وهيكل دلالي، وجدول منيو، ومعرض صور خفيف، وفورم حجز بتحقق كامل، وتذييل بمعلومات التواصل.

في المشروع ده هتستخدم **كل حاجة اتعلمتها في الـ 4 وحدات**، ومفيش حاجة جديدة، بس تجميع كله في صفحة واحدة بمعايير احترافية. الصفحة بتتبني على ١٢ خطوة، وكل خطوة بتتختبر.

## skills

- ضبط الـ `head`: `title` و`description` و`viewport` و Open Graph
- إمكانية الوصول: رابط تخطي و`aria-label` و`alt` و`label` لكل حقل
- هيكل دلالي كامل: `header` و`nav` و`main` و`section` و`aside` و`footer`
- جدول بيانات كامل و`dl` للمواعيد
- صور بـ `width` و`height` و`loading="lazy"` مع `figure`
- فورم حجز: `date` و`time` و`number` و`select` و`textarea` و`checkbox` مع تحقق

## step: الهيكل وبيانات الـ SEO

ابدأ بالهيكل الأساسي، ومعاه **بيانات الصفحة المهمة** في الـ `head`: `viewport` عشان الموبايل، و`title` مميز، ووصف للصفحة (`description`) بيظهر في نتايج Google:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مطعم النيل | أكل مصري بيتي في القاهرة</title>
  <meta name="description"
        content="مطعم النيل: كشري وملوخية وحمام محشي بطعم البيت، مع حجز طاولة أونلاين.">
</head>
<body>
</body>
</html>
```

:::tests
الملف بيبدأ بـ doctype :: /^\s*<!doctype html>/i.test(src.main)
وسم html فيه lang وdir صح :: document.documentElement.lang === 'ar' && document.documentElement.dir === 'rtl'
فيه charset وviewport صح :: !!$('meta[charset]') && !!$('meta[name="viewport"]') && /width\s*=\s*device-width/.test($('meta[name="viewport"]').content)
عنوان الصفحة 15 حرف على الأقل :: doc.title.trim().length >= 15
فيه وصف للصفحة 40 حرف على الأقل :: !!$('meta[name="description"]') && $('meta[name="description"]').content.length >= 40
:::
:::hint
كلهم جوه `<head>`. الـ `viewport` قيمته `width=device-width, initial-scale=1`.
:::

## step: كارت المشاركة (Open Graph)

لما حد يبعت لينك المطعم في واتساب، هيظهر **كارت** بعنوان ووصف. ده بيتحكم فيه Open Graph. وكمان `theme-color` بيلوّن شريط المتصفح على الموبايل:

```html
<meta property="og:title" content="مطعم النيل">
<meta property="og:description" content="أكل مصري بيتي واحجز طاولتك أونلاين.">
<meta property="og:type" content="website">
<meta name="theme-color" content="#b45309">
```

حطهم جوه `<head>` بعد وصف الصفحة. لاحظ إن Open Graph بيستخدم `property` مش `name`.

:::tests
فيه og:title فيه نص :: !!$('meta[property="og:title"]') && $('meta[property="og:title"]').content.length > 2
فيه og:description فيه نص :: !!$('meta[property="og:description"]') && $('meta[property="og:description"]').content.length > 10
فيه og:type :: !!$('meta[property="og:type"]')
فيه theme-color بقيمة لون hex :: !!$('meta[name="theme-color"]') && /^#[0-9a-f]{3,8}$/i.test($('meta[name="theme-color"]').content)
:::
:::hint
نفس وسم `meta` بس بـ `property="og:..."` والقيمة في `content`.
:::

## step: رابط التخطي والتنقل

دلوقتي الجزء الأول من الـ body: **رابط تخطي** للي بيستخدموا الكيبورد، وبعده الـ `header` فيه اسم المطعم و`nav` بقايمة روابط. الـ `nav` ياخد `aria-label` عشان قارئ الشاشة يعرف اسمه:

```html
<a href="#main">انتقل للمحتوى الرئيسي</a>
<header>
  <p>🍽️ مطعم النيل</p>
  <nav aria-label="القائمة الرئيسية">
    <ul>
      <li><a href="#about">عن المطعم</a></li>
      <li><a href="#menu">المنيو</a></li>
      <li><a href="#gallery">الصور</a></li>
      <li><a href="#book">احجز</a></li>
    </ul>
  </nav>
</header>
```

:::tests
أول عنصر في الـ body رابط تخطي لـ main :: !!doc.body.firstElementChild && doc.body.firstElementChild.tagName === 'A' && doc.body.firstElementChild.getAttribute('href') === '#main'
فيه header فيه nav :: !!$('body > header nav')
الـ nav ليه aria-label فيه نص :: !!$('nav') && ($('nav').getAttribute('aria-label') || '').length > 3
فيه قايمة ul فيها 4 روابط داخلية على الأقل :: $$('nav ul li a').length >= 4 && $$('nav ul li a').every(a => (a.getAttribute('href') || '').startsWith('#'))
:::
:::hint
رابط التخطي لازم يبقى قبل `<header>` مباشرة. وقايمة التنقل `ul` جوه `nav`.
:::

## step: المحتوى الرئيسي وصورة الغلاف

بعد الـ header بنفتح `<main id="main">` (نفس الـ id بتاع رابط التخطي)، وأول قسم فيه **عنوان الصفحة h1** وجملة وصف وصورة الغلاف:

```html
<main id="main">
  <section>
    <h1>أحلى أكل مصري بيتي</h1>
    <p>طبخ على نار هادية ومكوّنات طازة كل يوم، زي ما أمك بتعمل.</p>
    <img alt="طبق شهي من الأكل المصري على طاولة" width="800" height="300"
         src="...">
  </section>
</main>
```

الصورة هنا رسمة SVG جاهزة في المحرر. اللي يهمنا: `alt` مفيد، و`width` و`height`، و**مفيش `loading="lazy"`** لأنها أول صورة بتظهر للمستخدم.

:::tests
فيه main بـ id اسمه main :: !!$('main#main') && $$('main').length === 1
فيه h1 واحد بس جوه main :: $$('h1').length === 1 && !!$('main h1')
فيه فقرة وصف بعد الـ h1 :: txt('main section p').length > 15
صورة الغلاف معاها alt وwidth وheight :: !!$('main img') && ($('main img').getAttribute('alt') || '').length > 5 && !!$('main img').getAttribute('width') && !!$('main img').getAttribute('height')
صورة الغلاف مش lazy :: !!$('main img') && $('main img').getAttribute('loading') !== 'lazy'
:::
:::hint
اكتب `<main id="main">` بعد `</header>`. وأقفله آخر الكود لحد ما نكمّل باقي الأقسام جواه.
:::

## step: عن المطعم

أول قسم بعد الغلاف: `section` ليه `id="about"` (الرابط في الـ nav بيشاور عليه). فيه فقرتين وجملة مقتبسة:

```html
<section id="about">
  <h2>عن المطعم</h2>
  <p>بدأنا سنة <strong>1998</strong> بمطبخ صغير في حي الدقي،
     واليوم بنقدّم أكتر من <em>ألف وجبة</em> كل أسبوع.</p>
  <p>بنشتري الخضار من الصبح، ونطبخ كل حاجة في يومها.</p>
  <blockquote>
    <p>الأكل الحلو هو اللي يخلّيك ترجع تاني.</p>
  </blockquote>
</section>
```

:::tests
فيه section بـ id about جوه main :: !!$('main > section#about')
فيها h2 :: !!$('#about h2') && txt('#about h2').length > 2
فيها فقرتين على الأقل :: $$('#about > p').length >= 2
فيها strong و em :: !!$('#about strong') && !!$('#about em')
فيها blockquote فيه فقرة :: !!$('#about blockquote p')
:::
:::hint
القسم بيتحط جوه `main` بعد القسم الأول. الـ `id` بيتكتب في وسم الفتح.
:::

## step: جدول المنيو

الأسعار بيانات ليها صفوف وأعمدة، فنستخدم **جدول** كامل: `caption` و`thead` و`tbody`، وعناوين الأعمدة والصفوف بـ `th` و`scope`:

```html
<section id="menu">
  <h2>المنيو</h2>
  <table>
    <caption>أسعار الأطباق الرئيسية (بالجنيه)</caption>
    <thead>
      <tr>
        <th scope="col">الطبق</th>
        <th scope="col">الوصف</th>
        <th scope="col">السعر</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">كشري</th>
        <td>رز وعدس ومكرونة وصلصة</td>
        <td>45</td>
      </tr>
      ... (كمّل 3 أطباق تانية)
    </tbody>
  </table>
</section>
```

:::tests
فيه section بـ id menu فيها جدول :: !!$('section#menu table')
أول ابن في الجدول caption فيه نص :: !!$('#menu table') && $('#menu table').firstElementChild.tagName === 'CAPTION' && txt('#menu caption').length > 5
فيه thead فيه 3 عناوين أعمدة بـ scope col :: $$('#menu thead th[scope="col"]').length >= 3
فيه 4 صفوف أطباق على الأقل في tbody :: $$('#menu tbody tr').length >= 4
كل صف فيه عنوان صف th بـ scope row :: $$('#menu tbody tr').length >= 4 && $$('#menu tbody tr').every(r => !!r.querySelector('th[scope="row"]'))
كل صف فيه خليتين بيانات td :: $$('#menu tbody tr').length >= 4 && $$('#menu tbody tr').every(r => r.querySelectorAll('td').length === 2)
:::
:::hint
الصف: `th scope="row"` (اسم الطبق) وبعده `td` (الوصف) و`td` (السعر).
:::

## step: مواعيد العمل

المواعيد معلومة جانبية مرتبطة بالمنيو بس مش جزء منه، فالوسم الأنسب `<aside>`. وشكلها «يوم ومواعيده» فبنستخدم `dl`:

```html
<aside>
  <h2>مواعيد العمل</h2>
  <dl>
    <dt>السبت إلى الخميس</dt>
    <dd>12 ظهراً حتى 12 منتصف الليل</dd>
    <dt>الجمعة</dt>
    <dd>2 عصراً حتى 1 صباحاً</dd>
  </dl>
</aside>
```

حطه جوه `main` بعد قسم المنيو.

:::tests
فيه aside جوه main :: !!$('main > aside')
الـ aside فيه عنوان h2 :: !!$('aside h2') && txt('aside h2').length > 2
فيه dl فيها مصطلحين على الأقل :: $$('aside dl dt').length >= 2
كل dt ليه dd :: $$('aside dl dd').length >= $$('aside dl dt').length && $$('aside dl dt').length > 0
:::
:::hint
نفس `dl` اللي استخدمتها في مشروع الوصفة: `dt` لليوم و`dd` للمواعيد.
:::

## step: معرض الصور

3 صور للأكل في `figure` لكل صورة تعليق. المرة دي الصور **تحت الشاشة**، فنستخدم `loading="lazy"` عشان تتحمّل لما المستخدم يوصل لها:

```html
<section id="gallery">
  <h2>من مطبخنا</h2>
  <figure>
    <img alt="طبق كشري بالصلصة" width="300" height="200" loading="lazy"
         src="...">
    <figcaption>كشري بالصلصة الحارة</figcaption>
  </figure>
  ... (اتنين تانيين)
</section>
```

:::tests
فيه section بـ id gallery فيها h2 :: !!$('section#gallery h2')
فيه 3 figure على الأقل :: $$('#gallery figure').length >= 3
كل صورة معاها alt وwidth وheight :: $$('#gallery figure img').length >= 3 && $$('#gallery figure img').every(i => (i.getAttribute('alt') || '').length > 3 && i.getAttribute('width') && i.getAttribute('height'))
كل صورة lazy :: $$('#gallery figure img').length >= 3 && $$('#gallery figure img').every(i => i.getAttribute('loading') === 'lazy')
كل figure فيها figcaption :: $$('#gallery figure').length >= 3 && $$('#gallery figure').every(f => !!f.querySelector('figcaption') && f.querySelector('figcaption').textContent.trim().length > 2)
:::
:::hint
كل `figure` فيها `img` و`figcaption`. الـ `lazy` بيتكتب في وسم الـ `img`.
:::

## step: فورم الحجز: البيانات الشخصية

وصلنا لأهم جزء: **فورم الحجز**. هنبنيه على 3 خطوات. الأولى: قسم `id="book"` والفورم وبيانات الشخص: الاسم والموبايل (بنمط) والإيميل الاختياري. كل حقل بـ `label` مربوط و`autocomplete`:

```html
<section id="book">
  <h2>احجز طاولتك</h2>
  <form action="/book" method="post">
    <p>
      <label for="name">الاسم</label><br>
      <input type="text" id="name" name="name" required minlength="3"
             autocomplete="name">
    </p>
    <p>
      <label for="phone">رقم الموبايل</label><br>
      <input type="tel" id="phone" name="phone" required
             pattern="01[0-9]{9}" title="11 رقم يبدأ بـ 01"
             autocomplete="tel">
    </p>
    ... (حقل الإيميل: type="email" وبدون required)
  </form>
</section>
```

:::tests
فيه section بـ id book فيها form بـ post :: !!$('section#book form') && $('#book form').method === 'post'
حقل الاسم مطلوب ومربوط بـ label :: !!$('input[name="name"]') && $('input[name="name"]').required && !!doc.querySelector('label[for="' + $('input[name="name"]').id + '"]') && $('input[name="name"]').id !== ''
حقل الموبايل tel مطلوب بـ pattern و title :: !!$('input[type="tel"][name="phone"]') && $('input[name="phone"]').required && !!$('input[name="phone"]').pattern && !!$('input[name="phone"]').title
الموبايل 01012345678 صحيح و123 غلط :: return (() => { const i = $('input[name="phone"]'); if (!i) return false; i.value = '01012345678'; const ok = i.checkValidity(); i.value = '123'; return ok && !i.checkValidity() })()
حقل الإيميل اختياري ومربوط بـ label :: !!$('input[type="email"][name="email"]') && !$('input[name="email"]').required && $('input[name="email"]').id !== '' && !!doc.querySelector('label[for="' + $('input[name="email"]').id + '"]')
:::
:::hint
كل حقل في `<p>` فيه `label` ثم `<br>` ثم `input`. الفورم بيتقفل في آخر الكود.
:::

## step: فورم الحجز: التفاصيل

دلوقتي تفاصيل الحجز: التاريخ والساعة (بحدود) وعدد الأفراد ومكان الجلوس:

```html
<p>
  <label for="date">التاريخ</label><br>
  <input type="date" id="date" name="date" required min="2026-01-01">
</p>
<p>
  <label for="time">الساعة</label><br>
  <input type="time" id="time" name="time" required min="12:00" max="23:30">
</p>
<p>
  <label for="guests">عدد الأفراد</label><br>
  <input type="number" id="guests" name="guests" required
         min="1" max="12" value="2">
</p>
<p>
  <label for="area">مكان الجلوس</label><br>
  <select id="area" name="area" required>
    <option value="">-- اختار --</option>
    <option value="indoor">جوه</option>
    <option value="garden">الجنينة</option>
    <option value="terrace">التراس</option>
  </select>
</p>
```

حطهم جوه الفورم بعد حقول البيانات الشخصية.

:::tests
فيه حقل date و حقل time مطلوبين :: !!$('input[type="date"][name="date"]') && !!$('input[type="time"][name="time"]') && $('input[name="date"]').required && $('input[name="time"]').required
حقل عدد الأفراد number بين 1 و12 :: !!$('input[type="number"][name="guests"]') && $('input[name="guests"]').min === '1' && $('input[name="guests"]').max === '12'
عدد الأفراد 20 غلط و4 صحيح :: return (() => { const i = $('input[name="guests"]'); if (!i) return false; i.value = '20'; const bad = i.checkValidity(); i.value = '4'; return !bad && i.checkValidity() })()
فيه select اسمها area فيها 4 خيارات وأولها فاضي :: !!$('select[name="area"]') && $('select[name="area"]').options.length >= 4 && $('select[name="area"]').options[0].value === ''
كل الحقول الأربعة مربوطة بـ label :: return ['date', 'time', 'guests', 'area'].every(n => { const e = doc.querySelector('[name="' + n + '"]'); return !!e && e.id !== '' && !!doc.querySelector('label[for="' + e.id + '"]') })
:::
:::hint
نفس الأنماط اللي اتعلمتها: `type` مناسب لكل حقل، و`min` و`max` للحدود، و`label` مربوط.
:::

## step: الملاحظات والتأكيد

آخر الفورم: ملاحظات اختيارية (`textarea`)، وموافقة على السياسة (`checkbox` مطلوب)، وزرار تأكيد الحجز:

```html
<p>
  <label for="notes">ملاحظات (اختياري)</label><br>
  <textarea id="notes" name="notes" rows="3" maxlength="200"></textarea>
</p>
<p>
  <label>
    <input type="checkbox" name="agree" required>
    أوافق على سياسة الحجز والإلغاء
  </label>
</p>
<button type="submit">أكّد الحجز</button>
```

:::tests
فيه textarea اسمها notes مش مطلوبة بـ maxlength 200 :: !!$('textarea[name="notes"]') && !$('textarea[name="notes"]').required && $('textarea[name="notes"]').maxLength === 200
الـ textarea مربوطة بـ label :: !!$('textarea[name="notes"]') && $('textarea[name="notes"]').id !== '' && !!doc.querySelector('label[for="' + $('textarea[name="notes"]').id + '"]')
فيه checkbox اسمه agree مطلوب جوه label :: !!$('label input[type="checkbox"][name="agree"]') && $('input[name="agree"]').required
فيه زرار submit جوه الفورم فيه نص :: !!$('#book form button[type="submit"]') && txt('#book form button[type="submit"]').length > 2
الفورم غير صحيح وهو فاضي :: !!$('#book form') && $('#book form').checkValidity() === false
:::
:::hint
كل ده جوه `<form>`، آخر حاجة فيه الزرار.
:::

## step: التذييل

آخر خطوة: تذييل الصفحة. فيه العنوان وروابط التواصل (`tel:` و`mailto:`) ورابط خارجي بـ `rel` آمن وحقوق النشر ورابط الرجوع لأول الصفحة. التذييل **بعد** `</main>` مش جواه:

```html
<footer>
  <p>العنوان: 12 شارع النيل، الدقي، الجيزة</p>
  <p>
    للحجز بالتليفون: <a href="tel:+201001234567">0100 123 4567</a><br>
    أو ابعتلنا إيميل:
    <a href="mailto:hello@nile-restaurant.example">hello@nile-restaurant.example</a>
  </p>
  <p>
    تابعنا على
    <a href="https://example.com/nile" target="_blank"
       rel="noopener noreferrer">فيسبوك</a>
  </p>
  <p>&copy; 2026 مطعم النيل. <a href="#main">ارجع لأول الصفحة</a></p>
</footer>
```

وبكده موقعك كمل! جرّب تدوس على كل روابط القايمة في المعاينة وتشوف إنها بتنزّل على الأقسام.

:::tests
فيه footer بعد main مش جواه :: !!$('footer') && !$('main footer') && !!($('main').compareDocumentPosition($('footer')) & 4)
فيه رابط tel ورابط mailto :: !!$('footer a[href^="tel:"]') && !!$('footer a[href^="mailto:"]')
الرابط الخارجي بيفتح في تاب جديد وبـ rel آمن :: !!$('footer a[target="_blank"]') && /noopener/.test($('footer a[target="_blank"]').rel)
فيه علامة حقوق النشر ورابط رجوع لـ main :: txt('footer').includes('©') && !!$('footer a[href="#main"]')
كل روابط القايمة بتشاور على عناصر موجودة :: $$('nav a').length >= 4 && $$('nav a').every(a => !!doc.getElementById(a.getAttribute('href').slice(1)))
:::
:::hint
الـ `footer` بيتحط بعد `</main>`. والروابط `tel:` و`mailto:` بنكتبها زي ما اتعلمنا في درس الروابط.
:::
