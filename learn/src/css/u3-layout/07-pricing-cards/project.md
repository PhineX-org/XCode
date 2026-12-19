---
id: pricing-cards
type: project
title: صفحة باقات الأسعار بـ Grid
summary: بتبني صفحة أسعار بـ CSS Grid من الصفر: ٣ باقات بتتوزّع تلقائي من ٣ أعمدة لواحد على الموبايل، زرار كل باقة في آخرها، قايمة مميزات بعلامات صح، وباقة مميّزة بشارة «الأكثر طلباً».
time: 50
level: متوسط
tags: html, css, grid, auto-fit, pricing, position, responsive
---

## about

هتبني **صفحة باقات الأسعار** (Pricing) اللي بتلاقيها في أي موقع خدمات: ٣ باقات (مجانية، احترافية، للفرق) بشكل كروت جنب بعض، الباقة الوسطى مميّزة بشارة «الأكثر طلباً» وإطار ملوّن، وكل كارت فيه اسم الباقة والسعر ووصف وقايمة مميزات بعلامة ✓ وزرار.

التخطيط كله بـ **CSS Grid**: الباقات على شبكة متجاوبة بـ `auto-fit` و`minmax` بتتحوّل من ٣ أعمدة لعمودين لعمود واحد على الموبايل من غير media queries، وجوه كل كارت Grid تاني بصفوف محددة علشان زرار الباقة دايماً في آخر الكارت حتى لو القايمة قصيرة. والشارة بـ `position: absolute` فوق الكارت.

مفيش صور ولا مكتبات: HTML وCSS صافي.

## skills

- شبكة متجاوبة بـ `repeat(auto-fit, minmax(260px, 1fr))` و`gap`
- Grid داخل Grid: `grid-template-rows: auto auto auto 1fr auto` علشان الزرار يفضل تحت
- شارة بـ `position: absolute` جوه كارت `position: relative`
- قايمة مميزات من غير نقط وبعلامة ✓ بـ `::before`
- تنسيق الأسعار والنصوص (أحجام وأوزان وألوان)
- التأكد إن الصفحة شغالة على موبايل ٣٢٠ بكسل

## step: هيكل الصفحة والباقة الأولى

نبدأ بـ `index.html`: الهيكل، ومقدمة الصفحة، وحاوية الباقات، وأول باقة (المجانية):

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>باقات الأسعار</title>
</head>
<body>
  <main class="pricing">
    <header class="intro">
      <h1>اختار الباقة المناسبة</h1>
      <p>ابدأ مجاناً وغيّر باقتك في أي وقت من غير التزام.</p>
    </header>
    <div class="plans">
      <article class="plan">
        <h2 class="plan-name">المجانية</h2>
        <p class="price">
          <span class="amount">0</span>
          <span class="period">ج.م / شهر</span>
        </p>
        <p class="desc">للي لسه بيبدأ ويحب يجرّب.</p>
        <ul class="features">
          <li>كل دروس HTML</li>
          <li>٣ تمارين كل يوم</li>
          <li>مجتمع الدعم</li>
        </ul>
        <a class="plan-btn" href="#">ابدأ مجاناً</a>
      </article>
    </div>
  </main>
</body>
</html>
```

- `<main class="pricing">`: المحتوى الأساسي. جواه مقدمة (`header.intro`) وحاوية الباقات (`div.plans`).
- كل باقة `article.plan` بنفس الترتيب: اسم (`h2`) ثم السعر (`p.price` فيه رقم `.amount` وفترة `.period`) ثم وصف قصير ثم قايمة المميزات ثم زرار.
- قسمنا السعر لـ `span`ين علشان نكبّر الرقم ونصغّر «ج.م / شهر» بالـ CSS.
- الزرار `a.plan-btn` رابط (بيودّي لصفحة الاشتراك)، مش `button`.

:::tests
الملف بيبدأ بـ DOCTYPE وفيه lang و dir و viewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه main.pricing وجواه header.intro فيه h1 :: txt('main.pricing > header.intro > h1').length > 5
فيه حاوية .plans جوه main :: !!$('main.pricing > div.plans')
فيه باقة article.plan في الحاوية :: $$('.plans > article.plan').length >= 1
الباقة فيها اسم وسعر (amount و period) ووصف :: txt('.plan-name').length >= 3 && txt('.price .amount').length >= 1 && txt('.price .period').length >= 3 && txt('.plan .desc').length > 10
الباقة فيها ٣ مميزات على الأقل وزرار برابط :: $$('.plan .features > li').length >= 3 && !!$('.plan > a.plan-btn[href]')
:::
:::hint
جوه `main`: `header.intro` ثم `div.plans` وفيه `article.plan` فيه `h2` و`p.price` (فيه `span.amount` و`span.period`) و`p.desc` و`ul.features` و`a.plan-btn`.
:::

## step: باقي الباقات والشارة

ضيف باقتين جوه `div.plans` بعد الأولى. الباقة الوسطى (الاحترافية) ليها class إضافي `featured` وشارة `span.ribbon` في آخرها:

```html
      <article class="plan featured">
        <h2 class="plan-name">الاحترافية</h2>
        <p class="price">
          <span class="amount">149</span>
          <span class="period">ج.م / شهر</span>
        </p>
        <p class="desc">لو جاد وعايز تحترف.</p>
        <ul class="features">
          <li>كل الكورسات والمشاريع</li>
          <li>تمارين من غير حدود</li>
          <li>شهادات إتمام</li>
          <li>مراجعة كودك</li>
          <li>دعم أولوية</li>
        </ul>
        <a class="plan-btn" href="#">اشترك دلوقتي</a>
        <span class="ribbon">الأكثر طلباً</span>
      </article>
```

والباقة التالتة (للفرق) بنفس الشكل: اسم «للفرق» وسعر `499` و٤ مميزات وزرار «كلّمنا».

- **عدد المميزات مختلف عمداً** (٣ و٥ و٤): ده اللي هيخلّينا نشوف بعدين إزاي الزرار يفضل في آخر كل الكروت.
- `featured` class إضافي علشان نميّز الباقة دي بالـ CSS (إطار وخلفية مختلفة).
- الشارة في **آخر** الكارت. هنخرجها من الترتيب العادي بـ `position: absolute` وتطلع على حرف الكارت العلوي.

:::tests
فيه ٣ باقات :: $$('.plans > article.plan').length === 3
باقة واحدة بس هي المميّزة وفيها شارة :: $$('.plan.featured').length === 1 && txt('.featured .ribbon').length >= 5
كل باقة فيها اسم وسعر ورقمه مكتوب وزرار :: $$('.plan').every(p => p.querySelector('.plan-name') && /\d/.test(p.querySelector('.amount').textContent) && p.querySelector('a.plan-btn'))
المميزات: ٣ و٥ و٤ :: $$('.plan').map(p => p.querySelectorAll('.features li').length).join() === '3,5,4'
الباقة المميّزة هي الوسطى :: $('.plans').children[1].classList.contains('featured')
:::
:::hint
الباقة التانية `class="plan featured"` وفيها `span.ribbon`. والتالتة `article.plan` عادية فيها ٤ مميزات.
:::

## step: ربط الـ CSS والأساسيات

**أولاً: الربط.** جوه `<head>` بعد `<title>`:

```html
  <link rel="stylesheet" href="style.css">
```

**ثانياً: الأساس** في `style.css`:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 48px 16px;
  font-family: "Segoe UI", Tahoma, Arial, sans-serif;
  line-height: 1.7;
  color: #1e293b;
  background: #f1f5f9;
}

.pricing {
  max-width: 1000px;
  margin: 0 auto;
}
```

- `padding: 48px 16px` على الـ `body`: مسافة فوق وتحت، و١٦ جنب علشان الكروت ميلزقوش في حروف الموبايل.
- `.pricing`: حاوية المحتوى بأقصى عرض ١٠٠٠ ومتوسّطة. على الشاشة الكبيرة الباقات متتمدّدش جداً، وعلى الصغيرة بتاخد العرض المتاح.

:::tests
فيه link بيربط ملف style.css :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main)
الكل border-box :: ['body', '.plan', '.plan-name'].every(s => css(s, 'box-sizing') === 'border-box')
الـ body من غير margin وفيه padding 48px 16px :: css('body', 'margin-top') === '0px' && css('body', 'padding-top') === '48px' && css('body', 'padding-left') === '16px'
خلفية الصفحة #f1f5f9 :: colorIs('body', 'background-color', '#f1f5f9')
.pricing أقصى عرض 1000px ومتوسّطة @1400 :: css('.pricing', 'max-width') === '1000px' && Math.abs(rect('.pricing').left - (doc.documentElement.clientWidth - rect('.pricing').right)) < 2
:::
:::hint
الـ `link` بعد `title`. وفي الـ CSS قواعد: `*` و`body` و`.pricing`.
:::

## step: مقدمة الصفحة

ننسّق العنوان والجملة اللي تحته:

```css
.intro {
  margin-bottom: 40px;
  text-align: center;
}

.intro h1 {
  margin: 0 0 8px;
  font-size: 2rem;
}

.intro p {
  margin: 0;
  color: #64748b;
}
```

- المقدمة في النص ومسافة ٤٠ تحتها تفصلها عن الباقات.
- الـ `h1` له هامش افتراضي من المتصفح فبنصفّره ونحط ٨ بس تحته.
- الجملة الفرعية رمادي مزرق باهت (`#64748b`) علشان تبان ثانوية جنب العنوان.

:::tests
المقدمة في النص ومسافة 40px تحتها :: css('.intro', 'text-align') === 'center' && css('.intro', 'margin-bottom') === '40px'
العنوان 32px وهامشه العلوي صفر :: css('.intro h1', 'font-size') === '32px' && css('.intro h1', 'margin-top') === '0px'
المسافة تحت العنوان 8px :: css('.intro h1', 'margin-bottom') === '8px'
الجملة الفرعية لونها #64748b :: colorIs('.intro p', 'color', '#64748b') && css('.intro p', 'margin-top') === '0px'
:::
:::hint
تلات قواعد: `.intro` و`.intro h1` و`.intro p`.
:::

## step: شبكة الباقات

دلوقتي أهم خطوة: نحوّل `.plans` لشبكة متجاوبة:

```css
.plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}
```

اقرأ السطر الأوسط كده: «اعمل أكبر عدد أعمدة ممكن، **كل عمود على الأقل ٢٦٠ بكسل**، ولو فيه مساحة زيادة وزّعها بالتساوي (`1fr`)».

- في شاشة عريضة (٣ باقات × ٢٦٠ + الفراغات) = **٣ أعمدة** متساوية.
- في تابلت متوسط = **عمودين**، والتالتة تنزل صف جديد.
- في موبايل = **عمود واحد** والباقات تحت بعض.

كل ده **من غير media query واحدة**: المتصفح بيحسب لوحده كام عمود بيتحمّل. جرّب تغيّر عرض نافذة المعاينة وتفرّج.

والـ `gap: 24px` مسافة بين الباقات (أفقياً ورأسياً) من غير ما نحط هامش على أي كارت.

:::tests
الحاوية شبكة :: css('.plans', 'display') === 'grid'
المسافة بين الباقات 24px :: css('.plans', 'column-gap') === '24px' && css('.plans', 'row-gap') === '24px'
٣ باقات في صف على الشاشة العريضة @1000 :: rect('.plan:nth-child(1)').top === rect('.plan:nth-child(3)').top && rect('.plan:nth-child(2)').top === rect('.plan:nth-child(3)').top
الباقات متساوية العرض @1000 :: Math.abs(rect('.plan:nth-child(1)').width - rect('.plan:nth-child(2)').width) < 1 && Math.abs(rect('.plan:nth-child(2)').width - 306.67) < 1
على التابلت عمودين والتالتة تحت @700 :: rect('.plan:nth-child(1)').top === rect('.plan:nth-child(2)').top && rect('.plan:nth-child(3)').top > rect('.plan:nth-child(1)').bottom
على الموبايل عمود واحد @400 :: rect('.plan:nth-child(2)').top >= rect('.plan:nth-child(1)').bottom
:::
:::hint
على `.plans`: `display: grid` و`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` و`gap: 24px`.
:::

## step: شكل الكارت والشارة

كل باقة (`.plan`) هتبقى **Grid صغيرة** بصفوف محددة، وشكل كارت حقيقي:

```css
.plan {
  position: relative;
  display: grid;
  grid-template-rows: auto auto auto 1fr auto;
  gap: 12px;
  padding: 28px 24px;
  background: #ffffff;
  border: 2px solid #e2e8f0;
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
}

.ribbon {
  position: absolute;
  top: -14px;
  right: 24px;
  padding: 2px 14px;
  background: #f59e0b;
  color: #ffffff;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
}
```

- **`grid-template-rows: auto auto auto 1fr auto`**: خمس صفوف لخمس عناصر (الاسم، السعر، الوصف، القايمة، الزرار). الرابع (**القايمة**) هو `1fr`: ياخد **كل المساحة الفاضية**، فبيزق الخامس (**الزرار**) لآخر الكارت. وبما إن كل الكروت في الصف الواحد بنفس الارتفاع، الأزرار كلها هتبقى على نفس الخط حتى لو قايمة مميزاتها أقصر.
- **`position: relative`** على الكارت: علشان الشارة (اللي `absolute`) تتحدد بالنسبة له هو مش بالنسبة للصفحة.
- الشارة: `top: -14px` يعني **طالعة فوق** حرف الكارت بـ ١٤ بكسل، و`right: 24px` من اليمين. والـ `absolute` بتخرجها من ترتيب الشبكة، فمش بتاخد صف.
- باقي خصائص الكارت (padding وborder وradius وshadow) اتعلمناهم قبل كده.

:::tests
الكارت position relative وgrid :: css('.plan', 'position') === 'relative' && css('.plan', 'display') === 'grid'
الكارت أبيض بحد 2px وأركان 20px :: colorIs('.plan', 'background-color', '#ffffff') && css('.plan', 'border-top-width') === '2px' && css('.plan', 'border-top-left-radius') === '20px'
الـ padding 28px 24px وفيه ظل :: css('.plan', 'padding-top') === '28px' && css('.plan', 'padding-left') === '24px' && css('.plan', 'box-shadow') !== 'none'
الأزرار كلها على نفس الخط من تحت @1000 :: Math.abs(rect('.plan:nth-child(1) .plan-btn').bottom - rect('.plan:nth-child(2) .plan-btn').bottom) < 1 && Math.abs(rect('.plan:nth-child(3) .plan-btn').bottom - rect('.plan:nth-child(2) .plan-btn').bottom) < 1
الشارة absolute وطالعة فوق الكارت :: css('.ribbon', 'position') === 'absolute' && rect('.ribbon').top < rect('.featured').top
الشارة مش واخدة صف: اسم الباقة المميّزة لسه في أول الكارت @1000 :: rect('.featured .plan-name').top - rect('.featured').top < 60
الشارة كبسولة برتقالي :: colorIs('.ribbon', 'background-color', '#f59e0b') && parseFloat(css('.ribbon', 'border-top-left-radius')) >= 100
:::
:::hint
الـ `.plan` فيها `position: relative` و`display: grid` و`grid-template-rows` بخمس قيم (الرابعة `1fr`). والشارة `.ribbon` فيها `position: absolute` و`top: -14px`.
:::

## step: الاسم والسعر والوصف

نظبّط الأحجام والألوان بحيث السعر هو بطل الكارت:

```css
.plan-name {
  margin: 0;
  font-size: 1.25rem;
}

.price {
  margin: 0;
}

.amount {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
}

.period {
  color: #64748b;
  font-size: 0.9rem;
}

.desc {
  margin: 0;
  color: #64748b;
}
```

- الهوامش الافتراضية للعناصر (`h2` و`p`) اتصفّرت علشان المسافات تتحكم فيها الـ `gap` اللي في الـ Grid (١٢ بكسل بين كل صف).
- **`.amount`** هو الأهم بصرياً: ٤٠ بكسل (`2.5rem`) وسميك جداً (`800`). والـ `line-height: 1` بتشيل المسافة الزايدة حوالين الرقم الكبير علشان يبقى ملزوق في كلمة «ج.م / شهر».
- `.period` والوصف رمادي مزرق باهت لأنهم تفاصيل ثانوية.

:::tests
اسم الباقة 20px من غير هوامش :: css('.plan-name', 'font-size') === '20px' && css('.plan-name', 'margin-top') === '0px' && css('.plan-name', 'margin-bottom') === '0px'
الرقم 40px وسميك جداً :: css('.amount', 'font-size') === '40px' && Number(css('.amount', 'font-weight')) >= 800
ارتفاع سطر الرقم 1 :: css('.amount', 'line-height') === '40px'
نص "ج.م / شهر" رمادي وصغير :: colorIs('.period', 'color', '#64748b') && css('.period', 'font-size') === '14.4px'
الوصف رمادي ومن غير هوامش :: colorIs('.desc', 'color', '#64748b') && css('.desc', 'margin-top') === '0px'
السعر من غير هامش :: css('.price', 'margin-top') === '0px' && css('.price', 'margin-bottom') === '0px'
:::
:::hint
`.amount` بـ `2.5rem` و`800` و`line-height: 1`. وصفّر `margin` في `.plan-name` و`.price` و`.desc`.
:::

## step: قايمة المميزات

حوّل القايمة من نقط لقايمة بعلامات ✓ خضرا:

```css
.features {
  margin: 0;
  padding: 16px 0 0;
  list-style: none;
  border-top: 1px solid #e2e8f0;
}

.features li {
  padding: 6px 0;
}

.features li::before {
  content: "✓";
  margin-inline-end: 8px;
  color: #16a34a;
  font-weight: 800;
}
```

- `list-style: none` بتشيل النقط، و`padding: 16px 0 0` بتشيل الحشو الجانبي الافتراضي للقوايم (ومعاه ١٦ فوق لفصل الخط).
- **`border-top`** خط رفيع فاصل بين الوصف والمميزات.
- **`::before` مع `content: "✓"`**: علامة صح قبل كل بند من غير ما نكتبها في الـ HTML (زي ما اتعلمنا في درس الـ pseudo-elements).
- **`margin-inline-end: 8px`**: مسافة بين العلامة والنص، بالاتجاه المنطقي: فبتشتغل صح في العربي (يسار العلامة) والإنجليزي (يمينها).

:::tests
القايمة من غير نقط ومن غير حشو جانبي :: css('.features', 'list-style-type') === 'none' && css('.features', 'padding-left') === '0px' && css('.features', 'padding-right') === '0px'
فوق القايمة خط فاصل 1px :: css('.features', 'border-top-width') === '1px' && css('.features', 'border-top-style') === 'solid'
بنود القايمة فيها padding 6px فوق وتحت :: css('.features li', 'padding-top') === '6px' && css('.features li', 'padding-bottom') === '6px'
قبل كل بند علامة صح :: getComputedStyle($('.features li'), '::before').content.indexOf('✓') >= 0
العلامة خضرا وسميكة :: rgb(getComputedStyle($('.features li'), '::before').color) === rgb('#16a34a') && Number(getComputedStyle($('.features li'), '::before').fontWeight) >= 800
:::
:::hint
`list-style: none` للنقط، و`.features li::before` مع `content: "✓"`. و`margin-inline-end` للمسافة بين العلامة والنص.
:::

## step: زراير الباقات

نخلّي الرابط يبان زرار بعرض الكارت كله:

```css
.plan-btn {
  display: block;
  padding: 12px;
  text-align: center;
  font-weight: 700;
  text-decoration: none;
  color: #4f46e5;
  border: 2px solid #4f46e5;
  border-radius: 12px;
}

.plan-btn:hover {
  background: #eef2ff;
}
```

- `display: block` بتخلّي الرابط ياخد **عرض الكارت كله** (وهو بيتحط في آخر صف الشبكة)، والـ `padding` بيشتغل كامل.
- زرار «outline»: حد نيلي ونص نيلي من غير تعبئة. ده الشكل الهادي للباقات العادية، وهنعمل الباقة المميّزة بتعبئة كاملة في الخطوة الجاية علشان تبقى بارزة.
- `:hover` بيملّا خلفية خفيفة لما الماوس يعدّي.

:::tests
الزرار block وبعرض الكارت من جوه @1000 :: css('.plan-btn', 'display') === 'block' && Math.abs(rect('.plan:nth-child(1) .plan-btn').width - (rect('.plan:nth-child(1)').width - 52)) < 1
الـ padding 12px والنص في النص :: css('.plan-btn', 'padding-top') === '12px' && css('.plan-btn', 'text-align') === 'center'
مفيش خط تحت الرابط وهو سميك :: css('.plan-btn', 'text-decoration-line') === 'none' && Number(css('.plan-btn', 'font-weight')) >= 700
الحد 2px نيلي والأركان 12px :: css('.plan-btn', 'border-top-width') === '2px' && colorIs('.plan-btn', 'border-top-color', '#4f46e5') && css('.plan-btn', 'border-top-left-radius') === '12px'
لون النص نيلي :: colorIs('.plan:nth-child(1) .plan-btn', 'color', '#4f46e5')
فيه .plan-btn:hover بيغيّر الخلفية :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return R.some(r => /\.plan-btn:hover/.test(r.selectorText || '') && !!r.style.backgroundColor)
:::
:::hint
`display: block` علشان ياخد العرض، و`border: 2px solid #4f46e5`، و`text-decoration: none`، وقاعدة `:hover` منفصلة.
:::

## step: الباقة المميّزة والموبايل

آخر لمسة: نخلّي الباقة الوسطى تلفت النظر. ضيف في آخر `style.css`:

```css
.featured {
  border-color: #6366f1;
  background: linear-gradient(160deg, #eef2ff, #ffffff);
  box-shadow: 0 16px 40px rgba(99, 102, 241, 0.25);
}

.featured .plan-btn {
  background: #4f46e5;
  color: #ffffff;
}
```

- `.featured` بتغيّر **الألوان بس** (إطار نيلي وخلفية متدرّجة وظل ملوّن أكبر). باقي الشكل بيورّثه من `.plan`، فمنكرّرش الكود. لاحظ إننا كتبنا `.featured` بعد `.plan` (نفس القوة)، فالأخير بيكسب.
- الزرار في الباقة المميّزة بقى **معبّأ** بالنيلي بنص أبيض. الـ selector `.featured .plan-btn` أقوى من `.plan-btn` لوحده فبيكسب.
- جرّب تصغّر المعاينة: الباقات بتنزل واحدة تحت التانية، والشارة لسه بتطلع فوق الكارت من غير ما تتقطع.

مبروك! عندك صفحة أسعار كاملة بتتأقلم لوحدها. جرّب تضيف باقة رابعة وشوف الشبكة بتتصرف إزاي.

:::tests
الباقة المميّزة إطارها نيلي :: colorIs('.featured', 'border-top-color', '#6366f1')
خلفية الباقة المميّزة تدرّج وظل ملوّن :: /linear-gradient/.test(css('.featured', 'background-image')) && css('.featured', 'box-shadow') !== 'none'
زرار المميّزة معبّأ بنص أبيض :: colorIs('.featured .plan-btn', 'background-color', '#4f46e5') && colorIs('.featured .plan-btn', 'color', '#ffffff')
الباقات العادية لسه بأزرار فاضية الخلفية :: css('.plan:nth-child(1) .plan-btn', 'background-color') === 'rgba(0, 0, 0, 0)'
على موبايل 320 مفيش scroll أفقي @320 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
على موبايل 320 الباقات تحت بعض @320 :: rect('.plan:nth-child(2)').top >= rect('.plan:nth-child(1)').bottom && rect('.plan:nth-child(3)').top >= rect('.plan:nth-child(2)').bottom
على موبايل 320 كل باقة جوه الشاشة والشارة ظاهرة @320 :: $$('.plan').every(p => p.getBoundingClientRect().left >= 0 && p.getBoundingClientRect().right <= doc.documentElement.clientWidth) && rect('.ribbon').top >= 0
:::
:::hint
قاعدتين: `.featured` للألوان والظل، و`.featured .plan-btn` للزرار المعبّأ.
:::
