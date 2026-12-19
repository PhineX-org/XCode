---
id: recipe-page
type: project
title: صفحة وصفة أكل
summary: بتبني صفحة وصفة كشري كاملة بهيكل دلالي: عنوان وصورة ومعلومات ومكوّنات وخطوات وجدول قيم غذائية ونصيحة وتذييل.
time: 40
level: مبتدئ
tags: html, semantic, table, list, figure
---

## about

هتبني **صفحة وصفة أكل** زي اللي بتشوفها في مواقع الطبخ: اسم الأكلة وصورتها ومعلومات سريعة والمكوّنات وخطوات التحضير وجدول القيم الغذائية ونصيحة من الشيف.

المشروع ده بيجمّع كل اللي اتعلمته في أول وحدتين: الوسوم الدلالية والقوائم والجداول والصور والروابط. هتكتب الصفحة من الصفر على ٩ خطوات، وكل خطوة بتتختبر لحظياً.

## skills

- هيكل صفحة دلالي: `header` و`main` و`section` و`aside` و`footer`
- صورة مع تعليق بـ `figure` و`figcaption`
- قائمة تعريفات `dl` وقوائم `ul` و`ol`
- جدول كامل بـ `caption` و`thead` و`tbody` و`scope`
- رابط داخلي بـ `id` والـ entities زي `&copy;`

## step: هيكل الصفحة

ابدأ بالهيكل الأساسي لأي صفحة في `index.html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>وصفة كشري بيتي</title>
</head>
<body>
</body>
</html>
```

الـ `title` هو اللي هيظهر على تاب المتصفح ونتايج البحث، فاكتب فيه اسم الوصفة.

:::tests
الملف بيبدأ بـ doctype :: /^\s*<!doctype html>/i.test(src.main)
وسم html فيه lang وdir صح :: document.documentElement.lang === 'ar' && document.documentElement.dir === 'rtl'
فيه meta charset :: !!$('meta[charset]')
فيه title فيه نص :: doc.title.trim().length > 2
:::
:::hint
الـ `head` جواه `meta` و`title`، و`body` فاضي لسه.
:::

## step: رأس الصفحة

أول حاجة المستخدم بيشوفها: اسم الأكلة ووصف قصير. هنحطهم في `<header>`، ونديله `id="top"` عشان نرجع له من آخر الصفحة بعدين:

```html
<header id="top">
  <h1>كشري بيتي سهل</h1>
  <p>أكلة مصرية أصيلة بتتعمل في ساعة، وتكفي أسرة كاملة.</p>
</header>
```

كل ده جوه `<body>`. افتكر إن `<h1>` مرة واحدة بس في الصفحة.

:::tests
فيه header عليه id اسمه top :: !!$('body > header#top')
فيه h1 واحد بس جوه الـ header :: $$('h1').length === 1 && !!$('header > h1')
الـ h1 فيه نص :: txt('h1').length > 2
فيه فقرة وصف في الـ header (15 حرف على الأقل) :: txt('header p').length >= 15
:::
:::hint
`header` فيه `h1` وبعده `p`. الـ `id` بيتكتب جوه وسم الفتح: `<header id="top">`.
:::

## step: الصورة والمحتوى الرئيسي

بعد الـ header هنفتح `<main>` وهو اللي هيحتوي كل محتوى الصفحة. ومعاه أول حاجة جواه: **صورة الأكلة** بتعليق، في `figure`:

```html
<main>
  <figure>
    <img alt="طبق كشري جاهز للتقديم" width="160" height="120"
      src="data:image/svg+xml,...">
    <figcaption>طبق كشري جاهز للتقديم</figcaption>
  </figure>
</main>
```

الصورة هنا رسمة SVG صغيرة مدمجة في الكود (عشان مفيش ملفات خارجية في المنصة). الكود الكامل بتاعها هتلاقيه في المحرر. المهم عندنا: `alt` يوصف الصورة، و`width` و`height` عشان الصفحة متتنطّطش.

:::tests
فيه main واحد بس :: $$('main').length === 1
الصورة جوه figure جوه main :: !!$('main > figure > img')
الصورة معاها alt وصفه واضح :: ($('img').getAttribute('alt') || '').length > 3
الصورة معاها width و height :: !!$('img').getAttribute('width') && !!$('img').getAttribute('height')
فيه figcaption فيه نص :: txt('figure figcaption').length > 3
:::
:::hint
اكتب `<main>` بعد `</header>`، وجواه `figure` فيه `img` و`figcaption`. اقفل `main` آخر الكود.
:::

## step: معلومات سريعة

أول قسم: ٣ معلومات (وقت التحضير والطبخ وعدد الأفراد). ده شكل «مصطلح وقيمته»، فنستخدم قائمة التعريفات `<dl>`، وكل قسم في `<section>` وله عنوان `<h2>`:

```html
<section>
  <h2>معلومات سريعة</h2>
  <dl>
    <dt>وقت التحضير</dt>
    <dd>20 دقيقة</dd>
    <dt>وقت الطبخ</dt>
    <dd>40 دقيقة</dd>
    <dt>عدد الأفراد</dt>
    <dd>4 أفراد</dd>
  </dl>
</section>
```

حطه جوه `<main>` بعد الـ `figure`.

:::tests
فيه section فيها h2 جوه main :: !!$('main > section > h2')
عنوان القسم فيه كلمة معلومات :: txt('main > section h2').includes('معلومات')
فيه قايمة dl فيها 3 مصطلحات dt على الأقل :: $$('dl dt').length >= 3
كل مصطلح dt ليه شرح dd :: $$('dl dd').length >= $$('dl dt').length
:::
:::hint
`dt` للمصطلح و`dd` للقيمة، وبيتكرروا ورا بعض جوه `dl`.
:::

## step: المكوّنات

القسم التاني: المكوّنات. الترتيب هنا مش مهم فنستخدم قايمة نقطية `<ul>`. وعشان الكميات تبان نكتبها جوه `<strong>`:

```html
<section>
  <h2>المكوّنات</h2>
  <ul>
    <li><strong>2 كوب</strong> رز</li>
    <li><strong>1 كوب</strong> عدس أسود</li>
    <li><strong>1 كوب</strong> مكرونة صغيرة</li>
    <li><strong>1 كوب</strong> حمص مسلوق</li>
    <li><strong>3 حبات</strong> بصل مقلي</li>
    <li>صلصة طماطم بالتوم والخل</li>
  </ul>
</section>
```

:::tests
فيه section عنوانها فيه كلمة المكوّنات :: $$('main > section h2').some(h => h.textContent.includes('المكو'))
فيه قايمة ul فيها 6 بنود على الأقل :: $$('main ul > li').length >= 6
فيه 3 كميات على الأقل جوه strong :: $$('main ul li strong').length >= 3
:::
:::hint
نفس فكرة القسم اللي قبله: `section` فيها `h2` وبعدها `ul` وجواها `li`.
:::

## step: طريقة التحضير

الخطوات ترتيبها مهم، فنستخدم قايمة مرقّمة `<ol>`:

```html
<section>
  <h2>طريقة التحضير</h2>
  <ol>
    <li>اسلق العدس لحد ما يستوي وصفّيه.</li>
    <li>اسلق المكرونة في ميّه وملح وصفّيها.</li>
    <li>اطبخ الرز مع العدس على نار هادية.</li>
    <li>حضّر الصلصة: قلّي التوم والطماطم واضرب الخل.</li>
    <li>رصّ الرز والمكرونة والحمص في الطبق وزوّد الصلصة والبصل المقلي.</li>
  </ol>
</section>
```

لاحظ إننا مرقّمناش الخطوات بإيدينا: المتصفح بيرقّم لوحده.

:::tests
فيه section عنوانها فيه كلمة طريقة :: $$('main > section h2').some(h => h.textContent.includes('طريقة'))
فيه قايمة مرقّمة ol فيها 5 خطوات على الأقل :: $$('main ol > li').length >= 5
كل خطوة فيها نص :: $$('main ol > li').every(l => l.textContent.trim().length > 5)
في الصفحة 3 أقسام section على الأقل :: $$('main > section').length >= 3
:::
:::hint
`ol` بنفس طريقة `ul` بالظبط، بس بيرقّم.
:::

## step: جدول القيم الغذائية

القيم الغذائية بيانات ليها صفوف وأعمدة، يعني **جدول**. هنعمله كامل: عنوان `caption`، ورأس `thead`، وجسم `tbody`، واستخدم `scope` على الـ `th`:

```html
<section>
  <h2>القيم الغذائية</h2>
  <table>
    <caption>القيم لكل طبق (تقريبية)</caption>
    <thead>
      <tr>
        <th scope="col">العنصر</th>
        <th scope="col">الكمية</th>
        <th scope="col">النسبة اليومية</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">سعرات</th>
        <td>520 كالوري</td>
        <td>26%</td>
      </tr>
      ... (اكتب صفين تانيين: بروتين وألياف)
    </tbody>
  </table>
</section>
```

:::tests
فيه جدول جوه section :: !!$('main section table')
أول ابن في الجدول هو caption :: $('table').firstElementChild.tagName === 'CAPTION'
فيه thead فيه 3 th على الأقل :: $$('table thead th').length >= 3
فيه 3 صفوف بيانات على الأقل في tbody :: $$('table tbody tr').length >= 3
عناوين الأعمدة معاها scope col :: $$('thead th[scope="col"]').length >= 3
:::
:::hint
الترتيب جوه `table`: `caption` ثم `thead` ثم `tbody`. العناوين الجانبية `th scope="row"` في أول كل صف.
:::

## step: نصيحة الشيف

دلوقتي هنضيف نصيحة جانبية. هي مرتبطة بالوصفة بس مش جزء منها، فالوسم الأنسب `<aside>`. وهنبرز كلمة مهمة بـ `<mark>`:

```html
<aside>
  <h2>نصيحة الشيف</h2>
  <p>قلّي البصل على نار <mark>متوسطة</mark> عشان يطلع مقرمش.</p>
</aside>
```

حطها جوه `<main>` بعد آخر قسم، وقبل ما تقفل `</main>`.

:::tests
فيه aside جوه main :: !!$('main > aside')
الـ aside فيه عنوان :: !!$('aside h2, aside h3')
فيه mark جوه الـ aside :: !!$('aside mark')
الـ aside فيه فقرة فيها نص :: txt('aside p').length > 15
:::
:::hint
`aside` فيها `h2` و`p`، وجوه الفقرة لف كلمة بـ `mark`.
:::

## step: التذييل والرجوع لفوق

آخر حاجة: تذييل الصفحة. فيه حقوق النشر ورابط بيرجّع المستخدم لأول الصفحة (للـ header اللي عمله `id="top"` في الخطوة ٢). علامة © بنكتبها بـ entity:

```html
<footer>
  <p>&copy; 2026 مطبخ الأصيل — <a href="#top">ارجع لأول الصفحة</a></p>
</footer>
```

الـ `footer` بيتحط بعد `</main>` مش جواه.

:::tests
فيه footer بعد main :: !!($('main').compareDocumentPosition($('footer')) & 4) && !$('main footer')
في الـ footer رابط بيشاور على top :: !!$('footer a[href="#top"]')
الـ footer فيه علامة حقوق النشر :: txt('footer').includes('©')
الـ id المقصود موجود فعلاً في الصفحة :: !!$('#top')
:::
:::hint
اكتب `&copy;` وهتتحول لـ ©. والرابط الداخلي `href="#top"` بيشاور على العنصر اللي id بتاعه `top`.
:::
