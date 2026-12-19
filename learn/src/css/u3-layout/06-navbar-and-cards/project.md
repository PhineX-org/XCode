---
id: navbar-and-cards
type: project
title: صفحة كورسات بشريط تنقل وكروت
summary: بتبني صفحة كاملة بـ Flexbox من الصفر: شريط تنقل ثابت فوق، قسم ترحيبي بخلفية متدرّجة، كروت كورسات بتتحوّل لعمود على الموبايل، وفوتر، وكل ده بأقل CSS.
time: 55
level: متوسط
tags: html, css, flexbox, navbar, cards, sticky, responsive
---

## about

هتبني **صفحة تعريفية لموقع كورسات** زي اللي بتشوفها كل يوم: شريط تنقل داكن فوق فيه الشعار والروابط وزرار «ابدأ مجاناً»، وتحته قسم ترحيبي (Hero) بخلفية متدرّجة وعنوان كبير، وبعده ٣ كروت كورسات جنب بعض، وفي الآخر فوتر.

كل التخطيط بـ **Flexbox**: الشريط (الشعار على طرف والزرار على الطرف التاني والروابط في النص)، والكروت (بتتوزّع بالتساوي وبتنزل صف جديد لوحدها لما الشاشة تضيق)، وجوه كل كارت (زرار «ابدأ الكورس» دايماً في آخر الكارت حتى لو النص أقصر). وفي الآخر هنخلّي الشريط ثابت فوق وهنتأكد إن الصفحة شغالة كويس على موبايل ٣٢٠ بكسل.

مفيش صور خارجية ولا مكتبات: HTML وCSS صافي.

## skills

- تفعيل Flexbox على شريط تنقل وتوزيع العناصر بـ `justify-content` و`align-items`
- التحكم في عناصر الـ flex بـ `flex: 1 1 260px` و`align-self` و`margin-top: auto`
- صف كروت بـ `flex-wrap` و`gap` بيتحوّل لعمود لوحده على الموبايل
- خلفية متدرّجة وتوسيط نص وعنصر بـ `max-width` و`margin: 0 auto`
- شريط ثابت بـ `position: sticky` و`z-index`
- تأثير `:hover` على الكروت

## step: هيكل الصفحة وشريط التنقل

نبدأ من `index.html`. اكتب الهيكل الأساسي وجواه شريط التنقل (`header`): الشعار، وقايمة روابط جوه `nav`، وزرار الدعوة (CTA).

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>X Code | كورسات برمجة</title>
</head>
<body>
  <header class="navbar">
    <a class="logo" href="#">X Code</a>
    <nav class="menu">
      <a href="#">الرئيسية</a>
      <a href="#">الكورسات</a>
      <a href="#">المشاريع</a>
    </nav>
    <a class="cta" href="#">ابدأ مجاناً</a>
  </header>
</body>
</html>
```

- `<header class="navbar">`: الصندوق اللي هيبقى شريط التنقل.
- `<nav class="menu">`: الوسم الدلالي لروابط التنقل الرئيسية، وجواه ٣ روابط `a`.
- الشعار والزرار روابط برضه، بس بـ classes مختلفة (`logo` و`cta`) علشان ننسّقهم بشكل مختلف.
- الـ `<meta name="viewport">` ضرورية علشان الصفحة تتعرض صح على الموبايل.

لسه مفيش CSS، فالروابط هتبان زرقا بخط تحتها ورا بعض في أسطر.

:::tests
الملف بيبدأ بـ DOCTYPE وفيه lang و dir :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl'
فيه meta viewport و meta charset :: !!$('meta[charset]') && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه header بكلاس navbar :: !!$('body > header.navbar')
الشعار رابط جوه الشريط فيه نص :: txt('.navbar > a.logo').length >= 3
قايمة التنقل nav.menu فيها 3 روابط على الأقل :: $$('.navbar > nav.menu > a').length >= 3
زرار الدعوة a.cta جوه الشريط :: txt('.navbar > a.cta').length >= 3
:::
:::hint
جوه `body`: `header` بكلاس `navbar`، وجواه `a.logo` ثم `nav.menu` (فيه ٣ `a`) ثم `a.cta`.
:::

## step: الهيرو والكروت والفوتر

ضيف باقي أقسام الصفحة بعد الـ `header` وقبل `</body>`: القسم الترحيبي، وقسم الكروت (٣ كروت)، والفوتر:

```html
  <section class="hero">
    <h1>اتعلّم البرمجة من الصفر</h1>
    <p>
      دروس عملية بالعربي، وتمارين بتتصحّح لوحدها،
      ومشاريع بتبنيها بإيدك.
    </p>
    <a class="cta big" href="#">ابدأ دلوقتي</a>
  </section>

  <section class="courses">
    <h2 class="section-title">الكورسات</h2>
    <div class="cards">
      <article class="card">
        <span class="level">مبتدئ</span>
        <h3>HTML</h3>
        <p>اتعلّم تبني هيكل أي صفحة ويب من أول وسم.</p>
        <a class="card-link" href="#">ابدأ الكورس</a>
      </article>
      <!-- كارتين زيه: CSS و JavaScript -->
    </div>
  </section>

  <footer class="footer">
    <p>© 2026 X Code — اتعلّم وابني</p>
  </footer>
```

اكتب الـ ٣ كروت (HTML وCSS وJavaScript) بنفس الشكل. خلّي فقرة الكارت التالت **أطول** من الباقي (٣ أسطر مثلاً) لأننا هنحتاج ده بعدين علشان نشوف حل مشكلة شهيرة: زرار الكارت يفضل في الآخر.

- الـ `hero` فيه `h1` ووصف وزرار (نفس `cta` بس بـ class إضافي `big` علشان نكبّره).
- كل كارت `article` فيه: شارة المستوى `span.level` وعنوان `h3` ووصف `p` ورابط `a.card-link`.
- استخدمنا `article` لأن كل كارت محتوى مستقل (كورس) ممكن يتفهم لوحده.

:::tests
فيه hero فيه h1 ووصف وزرار big :: txt('.hero > h1').length > 5 && txt('.hero > p').length > 20 && !!$('.hero > a.cta.big')
فيه قسم courses فيه عنوان section-title :: txt('.courses > h2.section-title').length >= 3
فيه ٣ كروت جوه .cards :: $$('.cards > article.card').length === 3
كل كارت فيه level و h3 و p و card-link :: $$('.card').every(c => c.querySelector('.level') && c.querySelector('h3') && c.querySelector('p') && c.querySelector('a.card-link'))
فقرة الكارت التالت أطول من الأول :: txt('.card:nth-child(3) p').length > txt('.card:nth-child(1) p').length + 20
فيه فوتر فيه نص :: txt('body > footer.footer').length > 10
:::
:::hint
اللي بعد `header`: `section.hero` ثم `section.courses` (فيه `h2.section-title` و`div.cards` فيه ٣ `article.card`) ثم `footer.footer`.
:::

## step: ربط الـ CSS والأساسيات

نربط ملف التنسيق ونكتب الأساس.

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
  font-family: "Segoe UI", Tahoma, Arial, sans-serif;
  line-height: 1.7;
  color: #1e293b;
  background: #f8fafc;
}

a {
  text-decoration: none;
}
```

- `box-sizing: border-box` للكل: أي عرض بنكتبه هو العرض النهائي.
- `margin: 0` للـ `body` علشان الشريط يلزق في حروف الشاشة من غير فراغ أبيض.
- `a { text-decoration: none }` بتشيل الخط من كل الروابط في الصفحة. هنلوّنهم ونحدد شكلهم واحد واحد بعدين.

:::tests
فيه link بيربط ملف style.css :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main)
الكل border-box :: ['body', '.navbar', '.card', '.hero h1'].every(s => css(s, 'box-sizing') === 'border-box')
الـ body من غير margin :: css('body', 'margin-top') === '0px' && css('body', 'margin-left') === '0px'
خلفية الصفحة #f8fafc ولون النص #1e293b :: colorIs('body', 'background-color', '#f8fafc') && colorIs('body', 'color', '#1e293b')
الروابط من غير خط :: css('.logo', 'text-decoration-line') === 'none' && css('.card-link', 'text-decoration-line') === 'none'
:::
:::hint
الـ `link` في الـ `head`. وفي الـ CSS: قاعدة `*` و`body` و`a`.
:::

## step: شريط التنقل بـ Flexbox

دلوقتي أول استخدام لـ Flexbox. الشريط (`.navbar`) هو الأب، والشعار والقايمة والزرار هم الأبناء:

```css
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 24px;
  background: #0f172a;
}

.menu {
  display: flex;
  gap: 20px;
}
```

- **`display: flex`** على `.navbar`: الأبناء التلاتة (الشعار والقايمة والزرار) بقوا في صف واحد جنب بعض بدل ما كانوا تحت بعض.
- **`justify-content: space-between`**: الأول (الشعار) والآخر (الزرار) على الأطراف، والقايمة موزّعة في النص. لاحظ: الصفحة عربية فالشعار على **اليمين** والزرار على الشمال.
- **`align-items: center`**: كل العناصر في نص الشريط رأسياً (من غيرها هتتمدّد وتبان مشوّهة).
- **`gap: 16px`**: مسافة دنيا بينهم، علشان ميلزقوش لو الشريط ضاق.
- **`.menu`** نفسه `display: flex` علشان الروابط التلاتة تبقى جنب بعض، بمسافة `20px` بينهم.

هنا الـ Flexbox شغّال مرتين: مرة على الشريط ومرة على القايمة جواه. ده طبيعي جداً: أي عنصر ممكن يبقى حاوية للي جواه.

:::tests
الشريط flex ومحاذاة رأسية في النص :: css('.navbar', 'display') === 'flex' && css('.navbar', 'align-items') === 'center'
الشريط خلفيته #0f172a وفيه padding 14px 24px :: colorIs('.navbar', 'background-color', '#0f172a') && css('.navbar', 'padding-top') === '14px' && css('.navbar', 'padding-left') === '24px'
الشعار على طرف والزرار على الطرف التاني (space-between) @1000 :: const n = rect('.navbar'), l = rect('.logo'), c = rect('.cta'); return Math.abs(l.right - (n.right - 24)) < 2 && Math.abs(c.left - (n.left + 24)) < 2
القايمة flex والمسافة بين الروابط 20px :: css('.menu', 'display') === 'flex' && css('.menu', 'column-gap') === '20px'
روابط القايمة في صف واحد @1000 :: rect('.menu a:nth-child(1)').top === rect('.menu a:nth-child(2)').top && rect('.menu a:nth-child(2)').top === rect('.menu a:nth-child(3)').top
المسافة بين الروابط 20px فعلاً @1000 :: Math.abs(rect('.menu a:nth-child(1)').left - rect('.menu a:nth-child(2)').right - 20) < 2
:::
:::hint
`display: flex` على الشريط، ومعاه `justify-content: space-between` و`align-items: center`. والقايمة `.menu` كمان `display: flex` مع `gap`.
:::

## step: تنسيق الروابط وزرار الدعوة

نلوّن الشعار والروابط ونحوّل `.cta` لزرار:

```css
.logo {
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 800;
}

.menu a {
  color: #cbd5e1;
}

.menu a:hover {
  color: #ffffff;
}

.cta {
  display: inline-block;
  padding: 8px 20px;
  background: #6366f1;
  color: #ffffff;
  font-weight: 700;
  border-radius: 999px;
}
```

- الشعار أبيض وكبير وسميك.
- روابط القايمة رمادي فاتح، وبتبقى بيضا لما الماوس يعدّي (`:hover`).
- `.cta`: `display: inline-block` علشان الـ padding الرأسي يشتغل، ونفس طريقة الكبسولة اللي عملناها قبل كده بـ `border-radius: 999px`.
- الزرار جوه الشريط عنصر **flex item**، والـ Flexbox بيحوّل أبناءه تلقائياً لـ block (فمش هتلاحظ فرق). لكن الـ `inline-block` هتفرق في الهيرو (الخطوة الجاية)، حيث الزرار مش جوه Flexbox.
- اسم الـ selector `.menu a` معناه «أي رابط جوه القايمة»، فمش هيأثّر على الشعار ولا الزرار.

:::tests
الشعار أبيض 24px وسميك :: colorIs('.logo', 'color', '#ffffff') && css('.logo', 'font-size') === '24px' && Number(css('.logo', 'font-weight')) >= 800
روابط القايمة لونها #cbd5e1 :: colorIs('.menu a', 'color', '#cbd5e1')
فيه a:hover في القايمة بيخلّي اللون أبيض :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return R.some(r => /\.menu a:hover/.test(r.selectorText || '') && rgb(r.style.color) === rgb('#ffffff'))
زرار الدعوة نيلي، وفي الهيرو inline-block :: colorIs('.navbar .cta', 'background-color', '#6366f1') && css('.hero .cta', 'display') === 'inline-block'
الزرار كبسولة وفيه padding 8px 20px :: parseFloat(css('.cta', 'border-top-left-radius')) >= 100 && css('.cta', 'padding-top') === '8px' && css('.cta', 'padding-left') === '20px'
لون نص الزرار أبيض وسميك :: colorIs('.cta', 'color', '#ffffff') && Number(css('.cta', 'font-weight')) >= 700
:::
:::hint
`.menu a` للروابط، و`.menu a:hover` للتأثير في قاعدة منفصلة، و`.cta` بـ `display: inline-block` وكبسولة.
:::

## step: القسم الترحيبي (Hero)

القسم الكبير اللي بيستقبل الزائر:

```css
.hero {
  padding: 72px 24px;
  text-align: center;
  color: #ffffff;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
}

.hero h1 {
  margin: 0 0 12px;
  font-size: 2.25rem;
  line-height: 1.3;
}

.hero p {
  max-width: 520px;
  margin: 0 auto 24px;
  color: #e0e7ff;
}

.cta.big {
  padding: 12px 32px;
  background: #ffffff;
  color: #4f46e5;
}
```

- خلفية **متدرّجة** بزاوية ١٣٥ درجة من نيلي لبنفسجي، ونص أبيض، وكله في النص.
- الـ `h1` له هامش علوي افتراضي كبير، فصفّرناه (`margin: 0 0 12px`) وحددنا إحنا المسافة.
- الفقرة محدودة بـ `max-width: 520px` علشان السطور متبقاش طويلة جداً (القراءة أريح)، و`margin: 0 auto` بتوسّطها.
- `.cta.big` (من غير مسافة بين الكلاسين) معناها «العنصر اللي عليه الكلاسين مع بعض». هيكسب على `.cta` لأن قوته أعلى، فبيبقى زرار أبيض كبير.

:::tests
الهيرو خلفيته تدرّج لوني والنص في النص :: /linear-gradient/.test(css('.hero', 'background-image')) && css('.hero', 'text-align') === 'center'
الـ padding العلوي 72px والنص أبيض :: css('.hero', 'padding-top') === '72px' && colorIs('.hero', 'color', '#ffffff')
العنوان 36px من غير هامش علوي :: css('.hero h1', 'font-size') === '36px' && css('.hero h1', 'margin-top') === '0px'
الفقرة أقصى عرض 520px ومتوسّطة @1000 :: css('.hero p', 'max-width') === '520px' && Math.abs((rect('.hero p').left + rect('.hero p').right) / 2 - (rect('.hero').left + rect('.hero').right) / 2) < 2
زرار الهيرو أبيض بنص نيلي :: colorIs('.cta.big', 'background-color', '#ffffff') && colorIs('.cta.big', 'color', '#4f46e5')
زرار الهيرو أكبر (padding 12px 32px) :: css('.cta.big', 'padding-top') === '12px' && css('.cta.big', 'padding-left') === '32px'
:::
:::hint
الهيرو: `padding` و`text-align: center` والخلفية `linear-gradient`. والفقرة `max-width` و`margin: 0 auto 24px`. والزرار الكبير `.cta.big`.
:::

## step: حاوية الكروت

قبل تنسيق الكارت نفسه، نجهّز الحاوية اللي حواليه ونرصّ الكروت بـ Flexbox:

```css
.courses {
  max-width: 1000px;
  margin: 0 auto;
  padding: 56px 24px;
}

.section-title {
  margin: 0 0 28px;
  text-align: center;
  font-size: 1.75rem;
}

.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
```

- `.courses`: حاوية محتوى بأقصى عرض ١٠٠٠ وفي النص (نفس تكنيك `max-width` + `margin: 0 auto`). و`padding` جانبي علشان الكروت متلزقش في حروف الموبايل.
- العنوان في النص بمسافة تحته.
- `.cards`: **Flexbox مع `flex-wrap: wrap`** و`gap: 20px`. الـ `wrap` هو سر إن الكروت تنزل صف جديد لما العرض يضيق، من غير media queries.

لسه الكروت مش متنسّقة، فمش هتشوف تغيير كبير. الخطوة الجاية بتخليها كروت حقيقية.

:::tests
حاوية الكورسات أقصى عرض 1000px ومتوسّطة @1400 :: css('.courses', 'max-width') === '1000px' && Math.abs(rect('.courses').left - (doc.documentElement.clientWidth - rect('.courses').right)) < 2
الـ padding جنب 24px وفوق 56px :: css('.courses', 'padding-left') === '24px' && css('.courses', 'padding-top') === '56px'
عنوان القسم في النص وحجمه 28px :: css('.section-title', 'text-align') === 'center' && css('.section-title', 'font-size') === '28px'
.cards flex فيه wrap ومسافة 20px :: css('.cards', 'display') === 'flex' && css('.cards', 'flex-wrap') === 'wrap' && css('.cards', 'column-gap') === '20px' && css('.cards', 'row-gap') === '20px'
:::
:::hint
`.courses` بـ `max-width` و`margin: 0 auto`، و`.cards` بـ `display: flex` و`flex-wrap: wrap` و`gap: 20px`.
:::

## step: الكارت

دلوقتي نشكّل الكارت نفسه:

```css
.card {
  flex: 1 1 260px;
  display: flex;
  flex-direction: column;
  padding: 24px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
}

.card h3 {
  margin: 12px 0 8px;
  font-size: 1.25rem;
}

.card p {
  margin: 0 0 20px;
  color: #475569;
}
```

- **`flex: 1 1 260px`** هو المفتاح: الكارت يبدأ بعرض ٢٦٠ (`basis`) ويتمدّد (`grow: 1`) ياخد حصته من المساحة الفاضية، وينكمش (`shrink: 1`) لو لزم. النتيجة: ٣ كروت متساوية على الشاشة الكبيرة، وكل ما تضيق الشاشة ينزل واحد لصف جديد (بفضل `flex-wrap`).
- **`display: flex; flex-direction: column`** على الكارت نفسه: محتواه (الشارة والعنوان والوصف والرابط) بيترتّب في **عمود** وده بيفيدنا في الخطوة الجاية.
- الباقي زي كارت التعريف اللي عملناه: `padding` وخلفية بيضا وحد خفيف وأركان مدوّرة وظل ناعم.
- لاحظ إننا صفّرنا هوامش `h3` و`p` وحددنا بإيدينا.

:::tests
الكروت التلاتة في صف واحد @1000 :: rect('.card:nth-child(1)').top === rect('.card:nth-child(3)').top && rect('.card:nth-child(2)').top === rect('.card:nth-child(3)').top
الكروت متساوية العرض @1000 :: Math.abs(rect('.card:nth-child(1)').width - rect('.card:nth-child(3)').width) < 1 && rect('.card:nth-child(1)').width > 280
الكروت بتنزل صف جديد على الشاشة الضيقة (400) @400 :: rect('.card:nth-child(2)').top > rect('.card:nth-child(1)').bottom
الكارت flex بيرصّ محتواه في عمود :: css('.card', 'display') === 'flex' && css('.card', 'flex-direction') === 'column'
تمدّد وبداية الكارت :: css('.card', 'flex-grow') === '1' && css('.card', 'flex-basis') === '260px'
الكارت أبيض بحد 1px وأركان 16px :: colorIs('.card', 'background-color', '#ffffff') && css('.card', 'border-top-width') === '1px' && css('.card', 'border-top-left-radius') === '16px'
الكارت فيه padding 24px وظل :: css('.card', 'padding-top') === '24px' && css('.card', 'box-shadow') !== 'none'
:::
:::hint
`flex: 1 1 260px` على `.card` (وهو برضه `display: flex` بـ `flex-direction: column` علشان يرصّ محتواه عمودياً).
:::

## step: شارة المستوى وزرار الكارت والـ hover

مشكلة شهيرة: الكروت متساوية الارتفاع (Flexbox بيعمل ده تلقائياً)، لكن الكارت التالت نصه أطول فالزرار بتاعه نازل أكتر من الباقي، والشكل مش مرتّب. نحلّها، ونضيف الشارة وتأثير الـ hover:

```css
.level {
  align-self: flex-start;
  padding: 2px 12px;
  background: #eef2ff;
  color: #4338ca;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
}

.card-link {
  margin-top: auto;
  color: #4f46e5;
  font-weight: 700;
}

.card:hover {
  border-color: #6366f1;
  box-shadow: 0 10px 28px rgba(99, 102, 241, 0.22);
}
```

- **`align-self: flex-start`**: الكارت بقى عمود (`flex-direction: column`) فالمحور المتقاطع هو الأفقي، والشارة افتراضياً بتتمدّد على عرض الكارت كله. بـ `align-self: flex-start` بتاخد حجم نصها بس وتلزق في بداية السطر (اليمين).
- **`margin-top: auto`**: السحر! داخل Flexbox الـ `auto` بياخد **كل المساحة الفاضية**، فبيزق الرابط لآخر الكارت. والنتيجة: روابط «ابدأ الكورس» كلها على خط واحد تحت، حتى مع اختلاف طول النص.
- **`.card:hover`**: لما الماوس يعدّي، الحد والظل بياخدوا لون النيلي.

:::tests
الشارة بتاخد حجم نصها (مش بتتمدّد) @1000 :: rect('.level').width < rect('.card').width / 2
الشارة كبسولة نيلي فاتح :: colorIs('.level', 'background-color', '#eef2ff') && colorIs('.level', 'color', '#4338ca') && parseFloat(css('.level', 'border-top-left-radius')) >= 100
حجم خط الشارة 13.6px وسميك :: css('.level', 'font-size') === '13.6px' && Number(css('.level', 'font-weight')) >= 700
روابط الكروت كلها على نفس الخط من تحت @1000 :: Math.abs(rect('.card:nth-child(1) .card-link').bottom - rect('.card:nth-child(3) .card-link').bottom) < 1 && Math.abs(rect('.card:nth-child(2) .card-link').bottom - rect('.card:nth-child(3) .card-link').bottom) < 1
لون الرابط #4f46e5 وسميك :: colorIs('.card-link', 'color', '#4f46e5') && Number(css('.card-link', 'font-weight')) >= 700
فيه .card:hover بيغيّر الحد والظل :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return R.some(r => /\.card:hover/.test(r.selectorText || '') && !!r.style.borderColor && !!r.style.boxShadow)
:::
:::hint
`margin-top: auto` على `.card-link` بيزقه لآخر الكارت. و`align-self: flex-start` على `.level` بيمنعه يتمدّد.
:::

## step: الفوتر

نخلّي الفوتر داكن زي الشريط، ونقفل الصفحة:

```css
.footer {
  padding: 28px 24px;
  text-align: center;
  background: #0f172a;
  color: #94a3b8;
}

.footer p {
  margin: 0;
}
```

- نفس لون الشريط الداكن علشان الصفحة تبقى مقفولة ومتماسكة (الشريط فوق والفوتر تحت بنفس اللون).
- `margin: 0` على الفقرة علشان مفيش مسافة زيادة في آخر الصفحة.
- النص رمادي مزرق باهت (مش أبيض) لأن الفوتر معلومة ثانوية.

:::tests
الفوتر خلفيته #0f172a ولون النص #94a3b8 :: colorIs('.footer', 'background-color', '#0f172a') && colorIs('.footer', 'color', '#94a3b8')
الفوتر نصه في النص وفيه padding :: css('.footer', 'text-align') === 'center' && css('.footer', 'padding-top') === '28px' && css('.footer', 'padding-left') === '24px'
فقرة الفوتر من غير هامش :: css('.footer p', 'margin-top') === '0px' && css('.footer p', 'margin-bottom') === '0px'
الفوتر بعرض الصفحة كلها @1000 :: rect('.footer').width === doc.documentElement.clientWidth
:::
:::hint
قاعدتين: `.footer` بالخلفية والنص والـ padding، و`.footer p` بـ `margin: 0`.
:::

## step: الشريط الثابت والموبايل

آخر خطوة: نخلّي الشريط **ثابت فوق** وانت بتسكرول، ونخلّيه ينزل على صفين على الشاشات الضيقة بدل ما يطلع برّه. جوه قاعدة `.navbar` ضيف:

```css
  flex-wrap: wrap;
  position: sticky;
  top: 0;
  z-index: 10;
```

- **`position: sticky; top: 0`**: الشريط بيمشي مع الصفحة طبيعي، لحد ما يوصل لحرف الشاشة العلوي وساعتها بيلزق ومبيكمّلش يطلع.
- **`z-index: 10`**: علشان لما الكروت والهيرو يعدّوا تحته وانت بتسكرول، الشريط يفضل **فوقهم** (الـ sticky مهمّته مكانه، والـ z-index طبقته).
- **`flex-wrap: wrap`**: على الموبايل الشعار والقايمة والزرار مش هيتحمّلوا في صف واحد. بـ `wrap` اللي ميتحمّلش بينزل لصف تاني بدل ما يطلع برّه الشاشة أو يتضغط.

جرّب تصغّر نافذة المعاينة وشوف: الشريط بيتكسر لصفين، والكروت بتتحوّل لعمود، والهيرو بيتقلّص، ومفيش scroll أفقي. كل ده من غير media query واحدة! وده الفرق بين التخطيط الذكي (Flexbox مع wrap) والتخطيط الجامد.

مبروك! خلّصت صفحة كاملة بـ Flexbox. جرّب تضيف كارت رابع، وشوف إزاي الصف بيتوزّع لوحده.

:::tests
الشريط لازق فوق (sticky وtop 0) :: css('.navbar', 'position') === 'sticky' && css('.navbar', 'top') === '0px'
الشريط فوق باقي الطبقات (z-index 10) :: css('.navbar', 'z-index') === '10'
الشريط بيلف الصفوف (wrap) :: css('.navbar', 'flex-wrap') === 'wrap'
على موبايل 320 مفيش scroll أفقي @320 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
على موبايل 320 الشريط نزل على صفين أو أكتر @320 :: rect('.navbar').height > 90
على موبايل 320 الكروت تحت بعض @320 :: rect('.card:nth-child(2)').top >= rect('.card:nth-child(1)').bottom - 1 && rect('.card:nth-child(3)').top >= rect('.card:nth-child(2)').bottom - 1
على موبايل 320 كل كارت جوه الشاشة @320 :: $$('.card').every(c => c.getBoundingClientRect().left >= 0 && c.getBoundingClientRect().right <= doc.documentElement.clientWidth)
:::
:::hint
ضيف الأربع خصائص جوه `.navbar`: `flex-wrap: wrap` و`position: sticky` و`top: 0` و`z-index: 10`.
:::
