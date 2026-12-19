---
id: profile-card
type: project
title: كارت تعريف شخصي
summary: بتبني كارت تعريف أنيق من الصفر في ملفين: صورة دايرية بتدرّج، اسم ومسمّى ونبذة، شارات مهارات بشكل كبسولة، وزرار تواصل بظل ناعم، من غير أي صور خارجية.
time: 35
level: مبتدئ
tags: html, css, box-model, border-radius, box-shadow, gradient
---

## about

هتبني **كارت تعريف شخصي** (Profile Card) زي اللي بتشوفه في المواقع والمنصات: كارت أبيض بحواف مدوّرة وظل ناعم في نص الصفحة، وفوقه صورة دايرية بتدرّج لوني فيها أول حرف من الاسم، وتحتها الاسم والمسمّى الوظيفي ونبذة قصيرة بخط فاصل رفيع، وبعدها شارات المهارات على شكل كبسولات، وفي الآخر زرار «تواصل معايا».

ده التطبيق العملي لكل اللي اتعلمته في وحدة الأساسيات: الألوان والوحدات والخطوط والـ Box Model والخلفيات والحدود والظلال. هتبدأ من ملفين فاضيين (`index.html` و`style.css`) وكل خطوة بتضيف حاجة تتشاف قدامك. من غير صور ولا مكتبات، وكل حاجة CSS صافي، والكارت بيشتغل كويس على الموبايل.

## skills

- بناء هيكل صفحة HTML كاملة وربط ملف CSS خارجي
- الـ Box Model عملياً: `padding` و`margin` و`border` و`box-sizing`
- توسيط كارت بـ `max-width` و`margin: 0 auto`
- دايرة بـ `border-radius: 50%` وتدرّج لوني `linear-gradient`
- تنسيق النصوص: الحجم والسُمك والألوان وارتفاع السطر
- كبسولات وزرار بـ `display: inline-block` وظلال `box-shadow`

## step: هيكل الصفحة والكارت

نبدأ من ملف `index.html` الفاضي. اكتب الهيكل الأساسي، وجواه الكارت: صورة (حرف الاسم)، واسم، ومسمّى وظيفي:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كارت تعريف</title>
</head>
<body>
  <article class="card">
    <div class="avatar" aria-hidden="true">س</div>
    <h1 class="name">سارة محمود</h1>
    <p class="job">مصمّمة ومطوّرة واجهات مواقع</p>
  </article>
</body>
</html>
```

- `lang="ar" dir="rtl"`: الصفحة عربية واتجاهها من اليمين لليسار.
- `<meta name="viewport" ...>`: بتخلّي الموبايل يعرض الصفحة بعرض شاشته الحقيقي، وبدونها التصميم المتجاوب مبيشتغلش.
- `<article class="card">`: الصندوق اللي هنبني جواه الكارت. اخترنا `article` لأنه محتوى مستقل يتفهم لوحده. والـ `class="card"` هو اللي هنربط بيه التنسيق بعد شوية.
- `<div class="avatar">`: الدايرة اللي هتبقى الصورة. فيها حرف واحد، و`aria-hidden="true"` بتخلّي قارئ الشاشة يتجاهلها لأنها زخرفة بس والاسم مكتوب تحتها.
- `<h1 class="name">` للاسم، و`<p class="job">` للمسمّى الوظيفي.

لسه مفيش CSS خالص، فالصفحة هتظهر بشكل المتصفح الافتراضي. ده طبيعي: الجمال كله جاي.

:::tests
الملف بيبدأ بـ DOCTYPE :: /^\s*<!doctype html>/i.test(src.main)
وسم html فيه lang="ar" و dir="rtl" :: document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl'
فيه meta charset و meta viewport وعنوان title فيه نص :: !!$('meta[charset]') && /device-width/.test(($('meta[name="viewport"]') || {}).content || '') && txt('title').length > 2
فيه article بالكلاس card :: !!$('body > article.card')
جوه الكارت avatar فيه حرف واحد أو اتنين :: txt('.card > .avatar').length >= 1 && txt('.card > .avatar').length <= 2
جوه الكارت h1 للاسم وفقرة للمسمّى بعده :: txt('.card > h1.name').length > 3 && !!$('.card > h1.name + p.job') && txt('.job').length > 3
:::
:::hint
الهيكل: `html` فيه `head` و`body`. جوه `body` حط `article class="card"` وجواه `div class="avatar"` ثم `h1 class="name"` ثم `p class="job"`.
:::

## step: باقي المحتوى

كمّل الكارت بالنبذة والمهارات وزرار التواصل. ضيف الأسطر دي جوه `<article>` بعد `<p class="job">`:

```html
    <p class="bio">
      بحب أحوّل الأفكار لصفحات بسيطة وسريعة وشكلها حلو.
      بشتغل على واجهات المواقع من أكتر من ٣ سنين.
    </p>
    <ul class="tags">
      <li>HTML</li>
      <li>CSS</li>
      <li>تصميم</li>
    </ul>
    <a class="btn" href="#">تواصل معايا</a>
```

- `<p class="bio">` فقرة النبذة الشخصية.
- `<ul class="tags">` قايمة المهارات. بنستخدم قايمة لأن دي فعلاً مجموعة عناصر متشابهة، وده أحسن لقارئ الشاشة من مجموعة `span`. وهنحوّلها بالـ CSS لكبسولات جنب بعض.
- `<a class="btn" href="#">` رابط شكله هيبقى زرار. الـ `href="#"` مجرد مكان مؤقت دلوقتي (في موقع حقيقي هتحط فيه لينك واتساب أو إيميل).

الصفحة دلوقتي خام: كلام ورا بعضه بشكل المتصفح العادي.

:::tests
فيه فقرة النبذة bio جوه الكارت فيها نص حقيقي :: txt('.card > p.bio').length > 30
فيه قايمة tags فيها 3 عناصر على الأقل :: $$('.card > ul.tags > li').length >= 3
كل عنصر في القايمة فيه نص :: $$('.tags li').every(li => txt(li).length >= 2)
فيه رابط btn جوه الكارت وليه href ونص :: !!$('.card > a.btn[href]') && txt('a.btn').length > 3
ترتيب العناصر: المسمّى ثم النبذة ثم المهارات ثم الزرار :: !!$('.job + .bio + .tags + .btn')
:::
:::hint
الترتيب جوه الـ `article`: `div.avatar` ثم `h1.name` ثم `p.job` ثم `p.bio` ثم `ul.tags` ثم `a.btn`.
:::

## step: ربط الـ CSS وأساس الصفحة

نربط ملف التنسيق بالصفحة، ونكتب الأساس اللي باقي التصميم بيتبني عليه.

**أولاً: الربط.** في `index.html` ضيف السطر ده جوه `<head>` بعد `<title>`:

```html
  <link rel="stylesheet" href="style.css">
```

من غير الربط ده المتصفح مش هيشوف الملف أصلاً. لو كتبت CSS ومفيش حاجة اتغيّرت، دور على الربط الأول.

**ثانياً: الأساس.** اكتب في `style.css`:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 40px 16px;
  min-height: 100vh;
  font-family: "Segoe UI", Tahoma, Arial, sans-serif;
  line-height: 1.7;
  color: #1e293b;
  background: #eef2ff;
}
```

- `box-sizing: border-box` على كل العناصر (النجمة): من هنا ورايح أي `width` بنكتبها هي العرض النهائي شامل الـ padding والـ border.
- `margin: 0`: المتصفح بيحط للـ `body` هامش 8 بكسل من نفسه، فبنصفّره ونتحكم إحنا.
- `padding: 40px 16px`: ٤٠ فوق وتحت، و١٦ يمين وشمال. الـ ١٦ دي هي اللي بتمنع الكارت يلزق في حرف الشاشة على الموبايل.
- `min-height: 100vh`: الخلفية تملا الشاشة كلها حتى لو المحتوى قصير.
- باقي السطور: الخط (مع بدائل)، وارتفاع السطر المريح للعربي، ولون النص (أزرق غامق جداً أشيك من الأسود)، وخلفية بنفسجي فاتح جداً.

:::tests
فيه link جوه الـ head بيربط ملف style.css :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main)
العناصر كلها بقت box-sizing border-box :: ['body', '.card', '.name', '.tags li'].every(s => css(s, 'box-sizing') === 'border-box')
الـ body من غير margin وفيه padding جانبي :: css('body', 'margin-top') === '0px' && parseFloat(css('body', 'padding-left')) >= 8
الـ body طوله على الأقل طول الشاشة :: rect('body').height >= win.innerHeight - 1
خلفية الصفحة بنفسجي فاتح #eef2ff :: colorIs('body', 'background-color', '#eef2ff')
الخط sans-serif بدل الافتراضي :: /sans-serif|segoe|tahoma|arial/i.test(css('body', 'font-family'))
:::
:::hint
في `index.html` السطر `<link rel="stylesheet" href="style.css">` بعد `<title>`. وفي `style.css` قاعدة للنجمة `*` وقاعدة للـ `body`.
:::

## step: الكارت

نحوّل الـ `article` لكارت حقيقي: أبيض، بحواف مدوّرة وظل، وفي نص الصفحة. ضيف في آخر `style.css`:

```css
.card {
  max-width: 360px;
  margin: 0 auto;
  padding: 32px 28px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.12);
  text-align: center;
}
```

- `max-width: 360px`: الكارت عرضه الطبيعي ٣٦٠ بكسل، لكن لو الشاشة أضيق (موبايل) بيصغر معاها. ده أحسن من `width` ثابت اللي كان هيطلع برّه الشاشة.
- `margin: 0 auto`: صفر فوق وتحت، و`auto` يمين وشمال، فالمتصفح يقسم المساحة الفاضية بالتساوي والكارت يبقى في النص.
- `padding: 32px 28px`: مسافة جوه الكارت بين الحد والمحتوى.
- `border-radius: 20px` للأركان، و`box-shadow` ظل **خفيف وواسع** (شفافية ٠.١٢ وتغبيش ٤٠) علشان الكارت يبان طالع من الصفحة.
- `text-align: center`: كل الكلام جوه الكارت في النص، والأبناء بيورّثوها.

:::tests
خلفية الكارت بيضا :: colorIs('.card', 'background-color', '#ffffff')
أقصى عرض للكارت 360px :: css('.card', 'max-width') === '360px' && rect('.card').width <= 360
الكارت في نص الصفحة :: Math.abs(rect('.card').left - (doc.documentElement.clientWidth - rect('.card').right)) < 2 && rect('.card').left > 20
الـ padding: 32 فوق و28 جنب :: css('.card', 'padding-top') === '32px' && css('.card', 'padding-left') === '28px'
الأركان مدوّرة 20px :: css('.card', 'border-top-left-radius') === '20px'
فيه ظل :: css('.card', 'box-shadow') !== 'none'
الكلام في النص :: css('.card', 'text-align') === 'center'
:::
:::hint
قاعدة `.card` واحدة فيها: `max-width` و`margin: 0 auto` و`padding` و`background` و`border-radius` و`box-shadow` و`text-align`.
:::

## step: الصورة الدايرية

نخلّي الـ `.avatar` دايرة بتدرّج لوني والحرف جواها في النص. ضيف:

```css
.avatar {
  width: 96px;
  height: 96px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  color: #ffffff;
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 96px;
}
```

- `width` و`height` متساويين (٩٦) علشان يبقى مربع. و`border-radius: 50%` على المربع بيعمل **دايرة كاملة**.
- `margin: 0 auto 16px`: فوق صفر، يمين وشمال `auto` (توسيط الدايرة جوه الكارت)، وتحت ١٦ بكسل مسافة قبل الاسم.
- `background: linear-gradient(135deg, ...)`: تدرّج بزاوية ١٣٥ درجة من النيلي للوردي. التدرّج بيتحط في `background` مش `background-color`.
- `line-height: 96px`: خدعة ذكية! لما ارتفاع السطر يساوي ارتفاع العنصر بالظبط، الحرف بيتوسّط **رأسياً** من غير أي أدوات تانية.
- اللون الأبيض والحجم والسُمك للحرف.

:::tests
الصورة 96 في 96 :: rect('.avatar').width === 96 && rect('.avatar').height === 96
الصورة دايرة (50%) :: css('.avatar', 'border-top-left-radius') === '50%'
الخلفية تدرّج لوني :: /linear-gradient/.test(css('.avatar', 'background-image'))
الصورة في نص الكارت :: Math.abs((rect('.avatar').left + rect('.avatar').right) / 2 - (rect('.card').left + rect('.card').right) / 2) < 2
الحرف أبيض وكبير (40px) :: colorIs('.avatar', 'color', '#ffffff') && css('.avatar', 'font-size') === '40px'
الحرف في النص رأسياً (line-height = 96px) :: css('.avatar', 'line-height') === '96px'
مسافة 16px تحت الصورة :: css('.avatar', 'margin-bottom') === '16px'
:::
:::hint
`border-radius: 50%` للدايرة، و`margin: 0 auto 16px` للتوسيط، و`line-height: 96px` يساوي الارتفاع علشان الحرف ينزل في النص.
:::

## step: الاسم والمسمّى والنبذة

نظبّط النصوص التلاتة. الـ `h1` عنده هامش افتراضي كبير من المتصفح، فهنصفّره ونتحكم في المسافات بإيدينا:

```css
.name {
  margin: 0 0 4px;
  font-size: 1.5rem;
}

.job {
  margin: 0 0 16px;
  font-size: 0.95rem;
  font-weight: 600;
  color: #6366f1;
}

.bio {
  margin: 0 0 20px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
  color: #475569;
}
```

- `.name`: حجم `1.5rem` (٢٤ بكسل) ومسافة صغيرة تحته (٤) علشان المسمّى يبقى قريب منه كأنهم وحدة واحدة.
- `.job`: أصغر شوية وأتقل (`600`) وبنفس لون التدرّج النيلي، علشان تحس إنه تابع للاسم.
- `.bio`: لون رمادي مزرق هادي، وفوقها **خط فاصل رفيع** (`border-top: 1px solid`) ومسافة `padding-top` بينه وبين النص. الخط بيفصل «هوية الشخص» عن «تفاصيله».
- لاحظ إننا بنستخدم نفس مجموعة الألوان: النيلي للتمييز، والرمادي المزرق (slate) للنصوص والحدود. استخدام عيلتين بس بيخلّي التصميم متناسق.

:::tests
حجم الاسم 24px وبدون هامش علوي :: css('.name', 'font-size') === '24px' && css('.name', 'margin-top') === '0px'
المسافة تحت الاسم 4px :: css('.name', 'margin-bottom') === '4px'
المسمّى لونه نيلي #6366f1 وسُمكه 600 :: colorIs('.job', 'color', '#6366f1') && css('.job', 'font-weight') === '600'
المسمّى أصغر من الاسم :: parseFloat(css('.job', 'font-size')) < parseFloat(css('.name', 'font-size'))
النبذة فوقها خط فاصل 1px متصل :: css('.bio', 'border-top-width') === '1px' && css('.bio', 'border-top-style') === 'solid'
النبذة فيها مسافة 20px بين الخط والنص :: css('.bio', 'padding-top') === '20px'
لون النبذة رمادي مزرق #475569 :: colorIs('.bio', 'color', '#475569')
:::
:::hint
`.bio` بتاخد `border-top: 1px solid #e2e8f0` و`padding-top: 20px`. والـ `margin: 0 0 4px` معناها صفر فوق ويمين وشمال، و٤ تحت.
:::

## step: كبسولات المهارات

القايمة `ul` دلوقتي بنقط وشكلها قايمة عادية. هنحوّلها لكبسولات ملوّنة جنب بعض:

```css
.tags {
  margin: 0 0 24px;
  padding: 0;
  list-style: none;
}

.tags li {
  display: inline-block;
  margin: 4px;
  padding: 4px 14px;
  background: #eef2ff;
  color: #4338ca;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}
```

- `list-style: none` بتشيل النقط. و`padding: 0` بتشيل الحشو الافتراضي اللي المتصفح بيحطه للقوايم (حوالي ٤٠ بكسل).
- **`display: inline-block`** خاصية جديدة: بتخلّي العنصر **يقف جنب غيره في نفس السطر** (زي الكلام)، وفي نفس الوقت **يقبل** `padding` و`margin` رأسي وعرض وارتفاع زي الصناديق. العنصر `li` افتراضياً بيبقى سطر لوحده، فبـ inline-block بقوا جنب بعض. (هنتعمق في `display` في وحدة الـ Layout.)
- `border-radius: 999px`: رقم كبير جداً يخلّي الأركان نص دايرة كاملة، فبتطلع **كبسولة** (pill) مهما كان الطول.
- الخلفية نيلي فاتح جداً والنص نيلي غامق: تباين مريح وشكل متناسق.

:::tests
القايمة من غير نقط :: css('.tags', 'list-style-type') === 'none'
القايمة من غير padding وليها مسافة 24px تحتها :: css('.tags', 'padding-left') === '0px' && css('.tags', 'padding-right') === '0px' && css('.tags', 'margin-bottom') === '24px'
العناصر inline-block :: $$('.tags li').every(li => getComputedStyle(li).display === 'inline-block')
أول عنصرين في نفس السطر :: rect('.tags li:nth-child(1)').top === rect('.tags li:nth-child(2)').top
شكل كبسولة :: parseFloat(css('.tags li', 'border-top-left-radius')) >= 100
الخلفية نيلي فاتح والنص نيلي غامق :: colorIs('.tags li', 'background-color', '#eef2ff') && colorIs('.tags li', 'color', '#4338ca')
الـ padding 4px 14px :: css('.tags li', 'padding-top') === '4px' && css('.tags li', 'padding-left') === '14px'
:::
:::hint
شيل النقط بـ `list-style: none`، وخلّي الـ `li` بـ `display: inline-block` علشان يقفوا جنب بعض، و`border-radius: 999px` للكبسولة.
:::

## step: زرار التواصل

الرابط `a.btn` لسه شكله رابط عادي بخط تحته. نحوّله لزرار:

```css
.btn {
  display: inline-block;
  padding: 12px 32px;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: #ffffff;
  font-weight: 700;
  text-decoration: none;
  border-radius: 999px;
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.35);
}
```

- `display: inline-block` تاني: الرابط `a` عنصر inline، والـ inline **بيتجاهل** الـ padding الرأسي (مبيزوّدش ارتفاعه). بـ inline-block الـ `padding: 12px 32px` بيشتغل صح ويطلع الزرار بحجم مريح للضغط بالإصبع.
- `text-decoration: none` بتشيل الخط اللي تحت الرابط.
- تدرّج نيلي مع نص أبيض غامق، وأركان كبسولة زي المهارات.
- الظل هنا **ملوّن** (نيلي شفاف) مش أسود، وده بيدّي إحساس إن الزرار منوّر. جرّب تغيّر الأرقام وشوف الفرق.

:::tests
الزرار inline-block :: css('.btn', 'display') === 'inline-block'
مفيش خط تحت الرابط :: css('.btn', 'text-decoration-line') === 'none'
النص أبيض وسميك :: colorIs('.btn', 'color', '#ffffff') && Number(css('.btn', 'font-weight')) >= 700
الخلفية تدرّج لوني :: /linear-gradient/.test(css('.btn', 'background-image'))
شكل كبسولة وجواه padding 12px 32px :: parseFloat(css('.btn', 'border-top-left-radius')) >= 100 && css('.btn', 'padding-top') === '12px' && css('.btn', 'padding-left') === '32px'
فيه ظل :: css('.btn', 'box-shadow') !== 'none'
الزرار ارتفاعه أكبر من 40px :: rect('.btn').height >= 40
:::
:::hint
الرابط `inline` بيتجاهل الـ padding الرأسي، فلازم `display: inline-block`. وشيل الخط بـ `text-decoration: none`.
:::

## step: اللمسة الأخيرة والموبايل

آخر خطوة: لمستين صغيرين بيفرقوا كتير، وبعدين نتأكد إن الكارت شغال على موبايل صغير.

**١) شريط ملوّن في أول الكارت.** جوه قاعدة `.card` ضيف:

```css
  border-top: 6px solid #6366f1;
```

**٢) حلقة حوالين الصورة.** جوه قاعدة `.avatar` ضيف:

```css
  box-shadow: 0 0 0 4px #c7d2fe, 0 8px 20px rgba(99, 102, 241, 0.35);
```

- الشريط: `border-top` بس من جهة واحدة، بسُمك ٦ بكسل ولون النيلي، فبيدّي الكارت هوية.
- الظل الأول `0 0 0 4px` معناه: من غير إزاحة ولا تغبيش، لكن بـ**تمدّد (spread)** ٤ بكسل، فبيطلع كأنه **حلقة** حوالين الدايرة. والظل التاني ظل عادي ناعم تحتها. تقدر تحط أكتر من ظل بفاصلة.
- الكارت أصلاً متجاوب: `max-width` بدل `width`، والـ `padding: 16px` على الـ body. جرّب تصغّر نافذة المعاينة وشوف إنه بيصغر بدل ما يطلع scroll أفقي.

مبروك! بنيت كارت كامل بالـ Box Model والخلفيات والحدود والظلال. الخطوة الجاية: جرّب تغيّر الاسم والألوان وتخلّيه كارتك إنت.

:::tests
شريط الكارت العلوي 6px نيلي :: css('.card', 'border-top-width') === '6px' && css('.card', 'border-top-style') === 'solid' && colorIs('.card', 'border-top-color', '#6366f1')
حلقة حوالين الصورة (ظل بتمدّد 4px) :: /0px 0px 0px 4px/.test(css('.avatar', 'box-shadow'))
الصورة لسه ليها ظل تاني ناعم :: (css('.avatar', 'box-shadow').match(/rgba?\(/g) || []).length >= 2
على موبايل 320px مفيش scroll أفقي @320 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
على موبايل 320px الكارت جوه الشاشة وعرضه معقول @320 :: rect('.card').width > 250 && rect('.card').left >= 0 && rect('.card').right <= doc.documentElement.clientWidth
على موبايل 320px الكارت لسه متوسّط @320 :: Math.abs(rect('.card').left - (doc.documentElement.clientWidth - rect('.card').right)) < 2
:::
:::hint
الشريط سطر واحد جوه `.card`: `border-top: 6px solid #6366f1`. والحلقة ظل أول بـ `0 0 0 4px` بلون فاتح، وبعده فاصلة وظل تاني.
:::
