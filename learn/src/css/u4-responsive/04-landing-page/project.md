---
id: landing-page
type: project
title: Landing Page متجاوبة (موبايل أولاً)
summary: بتبني صفحة هبوط كاملة بمنهج الموبايل أولاً في ١٨ خطوة، بقايمة همبرجر من غير JavaScript وهيرو ومميزات وأسئلة وفوتر، وكلها بتتأقلم مع الموبايل والتابلت والديسكتوب.
time: 90
level: متوسط
tags: html, css, responsive, mobile-first, media-queries, grid, flexbox, clamp
---

## about

دي أكبر خطوة في الوحدة: هتبني **Landing Page** كاملة زي اللي بتشوفها لأي منتج أو منصة، وبمنهج **الموبايل أولاً**: بتكتب الشكل الأساسي للموبايل الأول، وبعدين بتزوّد تحسينات للتابلت والديسكتوب بـ media queries.

الصفحة فيها: هيدر بقايمة تنقل بتتحوّل لأيقونة همبرجر على الموبايل (**من غير ولا سطر JavaScript**، بحيلة الـ checkbox)، وقسم رئيسي (Hero) بنص وكارت كود، وقسم مميزات، وقسم «إزاي تبدأ» بـ ٣ خطوات، وأسئلة شائعة بـ `details`، وشريط دعوة للتسجيل، وفوتر بأعمدة.

بتستخدم تقريباً كل اللي اتعلمته في الكورس: Flexbox وGrid وـ`clamp()` والخطوط المرنة والـ pseudo-classes والـ media queries. والتصميم كله بدون صور خارجية.

## skills

- منهج **الموبايل أولاً** وبعدين `@media (min-width: ...)` للتابلت والديسكتوب
- حاوية مرنة بـ `width: min(100% - 32px, 1100px)` و`margin-inline: auto`
- خطوط مرنة بـ `clamp()` من غير media queries
- قايمة همبرجر بـ CSS صافي: checkbox مخفي و`:checked ~ .menu`
- شبكات متجاوبة بـ Grid (عمود لعمودين لـ ٣ أعمدة)
- شريط ثابت بـ `position: sticky` و`scroll-margin-top` للروابط الداخلية
- `details` و`summary` وتنسيق حالة `[open]`
- احترام تفضيلات المستخدم: `prefers-reduced-motion` وتنسيق الطباعة

## step: الهيكل والهيدر

نبدأ بـ `index.html`. اكتب الهيكل الأساسي وهيدر الموقع، بما فيه **زرار الهمبرجر** اللي هيشتغل بـ CSS:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>X Code | اتعلّم البرمجة بالعربي</title>
</head>
<body>
  <header class="site-header">
    <div class="container bar">
      <a class="logo" href="#">X Code</a>
      <input type="checkbox" id="nav-toggle" class="nav-toggle">
      <label for="nav-toggle" class="burger" aria-label="القايمة">☰</label>
      <nav class="menu">
        <a href="#features">المميزات</a>
        <a href="#steps">إزاي تبدأ</a>
        <a href="#faq">أسئلة</a>
        <a class="btn btn-small" href="#">ابدأ مجاناً</a>
      </nav>
    </div>
  </header>

  <main>
  </main>
</body>
</html>
```

- **حيلة الهمبرجر:** الـ `<input type="checkbox">` هو «الزرار الفعلي» (المتصفح بيفتكر حالته: معلّم ولا لأ)، والـ `<label for="nav-toggle">` هو اللي المستخدم بيدوس عليه (☰). الضغط على الـ label بيعلّم الـ checkbox. وبـ CSS هنخلّي القايمة تظهر لما الـ checkbox يتعلّم، من غير JavaScript.
- ترتيب العناصر مهم: الـ checkbox **قبل** الـ `nav` علشان نقدر نستخدم `~` في الـ CSS (الأخ اللي بعده).
- `aria-label` علشان قارئ الشاشة يعرف إن الأيقونة دي «القايمة».
- الـ `<main>` فاضي دلوقتي، وهنملاه خطوة خطوة.
- الـ `class="container"` هنستخدمه على كل قسم علشان نحدد عرض المحتوى.

:::tests
الملف بيبدأ بـ DOCTYPE وفيه lang و dir و viewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان title :: txt('title').length >= 5
فيه header.site-header وجواه حاوية bar :: !!$('body > header.site-header > .container.bar')
الشعار والـ checkbox والـ label جوه الـ bar :: !!$('.bar > a.logo') && !!$('.bar > input#nav-toggle[type="checkbox"]') && !!$('.bar > label.burger[for="nav-toggle"]')
الـ checkbox قبل الـ nav (علشان الـ ~) :: !!$('input#nav-toggle ~ nav.menu')
القايمة فيها ٣ روابط وزرار btn-small :: $$('nav.menu > a').length >= 4 && !!$('nav.menu > a.btn.btn-small')
فيه main بعد الهيدر :: !!$('header.site-header + main')
:::
:::hint
جوه `header` حاوية `div.container.bar` فيها بالترتيب: `a.logo` ثم `input#nav-toggle` ثم `label.burger` ثم `nav.menu` (فيها ٣ روابط وزرار `a.btn.btn-small`).
:::

## step: قسم الهيرو

جوه `<main>` اكتب القسم الرئيسي: العنوان الكبير، ووصف، وزرارين، وكارت بيمثّل نافذة كود:

```html
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-text">
          <p class="eyebrow">مجاني بالكامل</p>
          <h1>اتعلّم البرمجة بالعربي, <span class="accent">من الصفر</span></h1>
          <p class="lead">
            دروس بسيطة بالمصري، وتمارين بتتصحّح لوحدها،
            ومشاريع بتبنيها بإيدك خطوة خطوة.
          </p>
          <div class="hero-actions">
            <a class="btn" href="#">ابدأ دلوقتي</a>
            <a class="btn btn-ghost" href="#features">اعرف أكتر</a>
          </div>
        </div>
        <div class="code-card" aria-hidden="true">
          <div class="code-top"><span></span><span></span><span></span></div>
<pre><code>&lt;h1&gt;أهلاً يا عالم!&lt;/h1&gt;
&lt;p&gt;دي أول صفحة ليّا&lt;/p&gt;
&lt;button&gt;ابدأ&lt;/button&gt;</code></pre>
        </div>
      </div>
    </section>
```

- القسم فيه عمودين منطقيين: `.hero-text` (الكلام) و`.code-card` (الصورة التوضيحية). على الموبايل هيبقوا فوق بعض، وعلى الديسكتوب جنب بعض.
- `<span class="accent">` علشان نلوّن «من الصفر» بلون مختلف.
- زرارين: واحد أساسي `.btn` وواحد بحد `.btn-ghost`.
- في الكارت: ٣ نقط (`span`) بتبقى دواير ملوّنة زي نوافذ النظام، وكود جوه `<pre><code>`. علامات `&lt;` و`&gt;` علشان `<` و`>` يتعرضوا كنص مش كوسوم.
- `aria-hidden="true"`: الكارت زخرفة، قارئ الشاشة يتجاهله.

:::tests
فيه قسم hero فيه حاوية hero-grid :: !!$('main > section.hero > .container.hero-grid')
جوه hero-text: eyebrow و h1 فيه span.accent و lead :: txt('.hero-text > p.eyebrow').length >= 3 && !!$('.hero-text > h1 > span.accent') && txt('.hero-text > p.lead').length > 30
زرارين: أساسي و ghost :: $$('.hero-actions > a.btn').length === 2 && !!$('.hero-actions > a.btn.btn-ghost')
فيه code-card مخفي عن قارئ الشاشة :: $('.hero-grid > .code-card').getAttribute('aria-hidden') === 'true'
في الكارت ٣ نقط وكود :: $$('.code-card > .code-top > span').length === 3 && $('.code-card pre code').textContent.indexOf('<h1>') >= 0
:::
:::hint
`section.hero` فيه `div.container.hero-grid` فيه `div.hero-text` و`div.code-card`. والكود جوه `pre` و`code`، والرموز `<` و`>` بتتكتب `&lt;` و`&gt;`.
:::

## step: قسم المميزات

بعد الهيرو، ضيف قسم المميزات: ٣ كروت:

```html
    <section class="features" id="features">
      <div class="container">
        <h2 class="section-title">ليه X Code؟</h2>
        <div class="feature-grid">
          <article class="feature">
            <span class="icon" aria-hidden="true">📘</span>
            <h3>دروس بالعربي</h3>
            <p>شرح مبسّط بالمصري وأمثلة بتشتغل قدام عينك.</p>
          </article>
          <!-- ضيف كارتين كمان: تمارين فورية ⚡ ومشاريع حقيقية 🏗️ -->
        </div>
      </div>
    </section>
```

كمّل الكارتين التانيين بنفس الشكل: «تمارين فورية» (⚡) بجملة «اكتب الكود واعرف صح ولا غلط في نفس اللحظة»، و«مشاريع حقيقية» (🏗️) بجملة «ابني صفحات كاملة من الصفر وضيفها لمعرض أعمالك».

- الـ `id="features"` هو اللي بيخلّي رابط `#features` في الهيدر يوصّل للقسم ده.
- الأيقونات إيموجي جوه `span` (زخرفة، فـ `aria-hidden`)، ومن غير ملفات صور.

:::tests
فيه قسم features بالـ id وعنوان :: !!$('main > section#features.features') && txt('#features .section-title').length >= 4
جوه feature-grid ٣ كروت feature :: $$('#features .feature-grid > article.feature').length === 3
كل كارت فيه icon و h3 و p :: $$('.feature').every(f => f.querySelector('.icon') && f.querySelector('h3') && f.querySelector('p'))
كل كارت فيه عنوان ووصف حقيقيين :: $$('.feature').every(f => f.querySelector('h3').textContent.length >= 5 && f.querySelector('p').textContent.length >= 20)
:::
:::hint
`section#features.features` فيه `div.container` فيه `h2.section-title` و`div.feature-grid` فيه ٣ `article.feature` (كل واحد: `span.icon` و`h3` و`p`).
:::

## step: خطوات البداية وقسم الأسئلة

ضيف قسمين بعد المميزات: «إزاي تبدأ» (قايمة مرقّمة) و«أسئلة شائعة»:

```html
    <section class="steps" id="steps">
      <div class="container">
        <h2 class="section-title">إزاي تبدأ؟</h2>
        <ol class="step-list">
          <li>
            <span class="num">1</span>
            <div>
              <h3>اختار الكورس</h3>
              <p>ابدأ بـ HTML لو لسه جديد.</p>
            </div>
          </li>
          <!-- الخطوتين 2 و 3 بنفس الشكل -->
        </ol>
      </div>
    </section>

    <section class="faq" id="faq">
      <div class="container narrow">
        <h2 class="section-title">أسئلة شائعة</h2>
        <details>
          <summary>هل الموقع مجاني فعلاً؟</summary>
          <p>أيوه، كل الدروس والتمارين والمشاريع مجانية بالكامل.</p>
        </details>
        <!-- سؤالين كمان: محتاج خبرة؟ / أتعلّم من الموبايل؟ -->
      </div>
    </section>
```

- الخطوات `ol` (قايمة مرتّبة) وكل `li` فيه رقم `span.num` وصندوق فيه عنوان ووصف. الخطوة 2: «اتعلّم وجرّب»، والخطوة 3: «ابني مشروعك».
- الأسئلة بـ `<details>` و`<summary>`: وسوم HTML جاهزة بتعمل **أكورديون** (يفتح ويقفل) من غير JavaScript. الـ `summary` هو السؤال اللي بيتضغط عليه، وباقي المحتوى بيظهر لما يتفتح.
- كتب سؤالين: «محتاج خبرة قبل ما أبدأ؟» (لأ، بنبدأ من الصفر) و«أقدر أتعلّم من الموبايل؟» (طبعاً).
- الـ `class="narrow"` هنضيّق بيه قسم الأسئلة (النص العريض مبيتقراش كويس).

:::tests
فيه قسم steps فيه قايمة مرتّبة بـ ٣ خطوات :: $$('#steps ol.step-list > li').length === 3
كل خطوة فيها رقم وعنوان ووصف :: $$('.step-list > li').every((li, i) => li.querySelector('.num').textContent.trim() === String(i + 1) && li.querySelector('h3') && li.querySelector('p'))
فيه قسم faq بحاوية narrow :: !!$('main > section#faq.faq > .container.narrow')
في الأسئلة ٣ details :: $$('#faq details').length === 3
كل details فيه summary وإجابة :: $$('#faq details').every(d => d.querySelector('summary').textContent.length >= 8 && d.querySelector('p').textContent.length >= 15)
:::
:::hint
`section#steps` فيه `ol.step-list` (٣ `li`: `span.num` و`div` فيه `h3` و`p`). و`section#faq` فيه `div.container.narrow` فيه ٣ `details`.
:::

## step: شريط الدعوة والفوتر

آخر أجزاء الـ HTML: الشريط الملوّن الأخير (CTA)، وبعده الفوتر. الشريط جوه `<main>` بعد الأسئلة، والفوتر **بعد** `</main>`:

```html
    <section class="cta-band">
      <div class="container">
        <h2>جاهز تبدأ؟</h2>
        <p>أول درس بياخد دقايق بس.</p>
        <a class="btn btn-light" href="#">ابدأ أول درس</a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <a class="logo" href="#">X Code</a>
        <p>منصة تعليم برمجة بالعربي، مجانية وبسيطة.</p>
      </div>
      <nav>
        <h4>الموقع</h4>
        <a href="#features">المميزات</a>
        <a href="#steps">إزاي تبدأ</a>
        <a href="#faq">أسئلة شائعة</a>
      </nav>
      <nav>
        <h4>تواصل</h4>
        <a href="#">فيسبوك</a>
        <a href="#">يوتيوب</a>
        <a href="#">جيت هاب</a>
      </nav>
    </div>
    <p class="copy">© 2026 X Code. كل الحقوق محفوظة.</p>
  </footer>
```

(لو كنت كتبت `</main>` فاضية في الخطوة الأولى، حطّ الشريط جواها قبل الإغلاق.)

- الفوتر فيه ٣ أعمدة منطقية: تعريف بالموقع، وقايمتين روابط، كل واحدة جوه `nav` بعنوان `h4`.
- `.copy` فقرة حقوق النشر تحت الأعمدة.
- كده الـ HTML خلص بالكامل: ٦ أقسام كاملة. دلوقتي وقت التنسيق.

:::tests
فيه شريط cta-band فيه عنوان ووصف وزرار btn-light :: txt('main > section.cta-band h2').length >= 5 && txt('.cta-band p').length >= 10 && !!$('.cta-band a.btn.btn-light')
الفوتر بعد الـ main :: !!$('main + footer.site-footer')
في الفوتر footer-grid فيه ٣ أعمدة :: $('.site-footer .footer-grid').children.length === 3
العمود الأول فيه الشعار ووصف :: !!$('.footer-grid > div:first-child > a.logo') && txt('.footer-grid > div:first-child p').length >= 10
الأعمدة التانية nav فيها h4 وروابط :: $$('.footer-grid > nav').length === 2 && $$('.footer-grid > nav').every(n => n.querySelector('h4') && n.querySelectorAll('a').length >= 3)
فيه فقرة حقوق النشر :: /©/.test(txt('.site-footer > p.copy'))
:::
:::hint
`section.cta-band` جوه `main`. وبعد `</main>`: `footer.site-footer` فيه `div.container.footer-grid` (٣ أولاد) وبعده `p.copy`.
:::

## step: ربط الـ CSS والأساسيات

نبدأ التنسيق، **للموبايل الأول**. اربط الملف جوه `<head>`:

```html
  <link rel="stylesheet" href="style.css">
```

واكتب الأساس والمكوّنات المشتركة في `style.css`:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Segoe UI", Tahoma, Arial, sans-serif;
  line-height: 1.7;
  color: #1e293b;
  background: #ffffff;
}

a {
  text-decoration: none;
}

.container {
  width: min(100% - 32px, 1100px);
  margin-inline: auto;
}

.section-title {
  margin: 0 0 28px;
  text-align: center;
  font-size: clamp(1.5rem, 5vw, 2.25rem);
  line-height: 1.3;
}

.btn {
  display: inline-block;
  padding: 12px 28px;
  background: #4f46e5;
  color: #ffffff;
  font-weight: 700;
  border-radius: 999px;
}
```

- **`.container`**: أهم مكوّن. `min(100% - 32px, 1100px)` يعني «العرض كله ناقص ١٦ بكسل من كل جنب، لكن مايعدّيش ١١٠٠». على الموبايل ياخد العرض تقريباً كله، وعلى الشاشة الكبيرة بيتوقف عند ١١٠٠ ويتوسّط بـ `margin-inline: auto`. ده حاوية متجاوبة في قاعدة واحدة من غير media query.
- **`.section-title`**: `clamp(1.5rem, 5vw, 2.25rem)` عنوان بيكبر بسلاسة من ٢٤ لـ ٣٦ بكسل مع الشاشة.
- **`.btn`**: الزرار الأساسي (كبسولة نيلي)، وهنستخدمه في كذا مكان بالتعديلات (`btn-ghost` و`btn-light` و`btn-small`).
- `a { text-decoration: none }` بتشيل الخط من كل الروابط، علشان نتحكم في شكلهم.

:::tests
فيه link بيربط ملف style.css :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main)
الكل border-box والـ body من غير margin :: css('.container', 'box-sizing') === 'border-box' && css('body', 'margin-top') === '0px' && colorIs('body', 'color', '#1e293b')
الحاوية على الموبايل أصغر من الشاشة بـ 32 @400 :: rect('.container').width === 368
الحاوية على الشاشة الكبيرة 1100 ومتوسّطة @1400 :: rect('.container').width === 1100 && Math.abs(rect('.container').left - 150) < 1
عنوان القسم على موبايل ضيق 24px @320 :: css('.section-title', 'font-size') === '24px'
عنوان القسم على شاشة 1000 يكبر لـ 36px @1000 :: css('.section-title', 'font-size') === '36px'
الزرار نيلي inline-block بكبسولة :: colorIs('.btn', 'background-color', '#4f46e5') && css('.btn', 'display') === 'inline-block' && parseFloat(css('.btn', 'border-top-left-radius')) >= 100
الروابط من غير خط وزرار نصه أبيض سميك :: css('.logo', 'text-decoration-line') === 'none' && colorIs('.btn', 'color', '#ffffff') && Number(css('.btn', 'font-weight')) >= 700
:::
:::hint
القواعد: `*` و`body` و`a` و`.container` و`.section-title` و`.btn`. وحاوية: `width: min(100% - 32px, 1100px)` مع `margin-inline: auto`.
:::

## step: الهيدر على الموبايل

دلوقتي الهيدر. على الموبايل: الشعار على جنب والهمبرجر على الجنب التاني، والقايمة **مخفية** (هتظهر في الخطوة الجاية):

```css
.site-header {
  background: #0f172a;
  color: #ffffff;
}

.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding-block: 12px;
}

.logo {
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 800;
}

.burger {
  padding: 0 8px;
  font-size: 1.75rem;
  cursor: pointer;
}

.nav-toggle {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.menu {
  display: none;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding: 12px 0;
}

.menu a:not(.btn) {
  padding: 8px 0;
  color: #cbd5e1;
}

.btn-small {
  align-self: flex-start;
  padding: 6px 20px;
  font-size: 0.9rem;
}
```

- **`.bar`**: Flexbox بـ `space-between` (الشعار على طرف والهمبرجر على الطرف التاني)، و`flex-wrap: wrap` علشان القايمة (لما تظهر) تنزل صف جديد بدل ما تتزاحم.
- **`.nav-toggle`** (الـ checkbox): بنخفيه بـ `opacity: 0` و`position: absolute` (من غير `display: none` علشان يفضل متاح للكيبورد) و`pointer-events: none` علشان ميستقبلش الضغط، لأن المستخدم بيدوس على الـ label.
- **`.menu`**: `display: none` على الموبايل، وجاهزة تبقى عمود (`column`) بعرض `100%` (ياخد صف كامل تحت الشعار).
- **`.menu a:not(.btn)`**: كل الروابط **ما عدا** الزرار، بلون رمادي فاتح. استخدمنا `:not()` علشان زرار «ابدأ مجاناً» يفضل بلونه الأبيض.
- `.btn-small`: نسخة أصغر من الزرار.

:::tests
الهيدر داكن :: colorIs('.site-header', 'background-color', '#0f172a')
الـ bar flex بـ wrap و space-between :: css('.bar', 'display') === 'flex' && css('.bar', 'flex-wrap') === 'wrap' && css('.bar', 'justify-content') === 'space-between'
الشعار أبيض 24px وسميك :: colorIs('.logo', 'color', '#ffffff') && css('.logo', 'font-size') === '24px' && Number(css('.logo', 'font-weight')) >= 800
الشعار على طرف والهمبرجر على الطرف التاني @400 :: Math.abs(rect('.logo').right - rect('.bar').right) < 2 && Math.abs(rect('.burger').left - rect('.bar').left) < 2
الهمبرجر كبير وبمؤشر إيد :: css('.burger', 'font-size') === '28px' && css('.burger', 'cursor') === 'pointer'
الـ checkbox مخفي بس موجود :: css('.nav-toggle', 'opacity') === '0' && css('.nav-toggle', 'position') === 'absolute'
القايمة مخفية على الموبايل @400 :: css('.menu', 'display') === 'none'
روابط القايمة رمادي فاتح والزرار لسه أبيض :: colorIs('.menu a:not(.btn)', 'color', '#cbd5e1') && colorIs('.btn-small', 'color', '#ffffff')
الزرار الصغير فيه padding 6px 20px :: css('.btn-small', 'padding-top') === '6px' && css('.btn-small', 'padding-left') === '20px'
:::
:::hint
`.bar` فيه `display: flex` و`flex-wrap: wrap` و`justify-content: space-between`. و`.menu` فيه `display: none` على الموبايل.
:::

## step: قايمة الهمبرجر من غير JavaScript

الحيلة المفضّلة: لما الـ checkbox يتعلّم، نظهر القايمة. ضيف في آخر الملف:

```css
.nav-toggle:checked ~ .menu {
  display: flex;
}

.nav-toggle:focus-visible + .burger {
  outline: 3px solid #a5b4fc;
  border-radius: 8px;
}
```

- **`.nav-toggle:checked ~ .menu`**: اقراها: «أي `.menu` جاي **بعد** `.nav-toggle` (نفس الأب) وهو في حالة `:checked`». علامة `~` (الأخ العام) هي اللي بتعدّي على الـ label اللي بينهم.
- لما المستخدم يدوس ☰ ← الـ label بيعلّم الـ checkbox ← الـ CSS بيغيّر القايمة لـ `display: flex` ← تظهر. ويدوس تاني ← تتقفل. كده عملنا **حالة (state)** بـ CSS لوحده.
- **`:focus-visible + .burger`**: لو المستخدم بيتنقل بالكيبورد وركّز على الـ checkbox (المخفي)، بنعمل حلقة واضحة حوالين الهمبرجر المرئي علشان يعرف هو فين. من غيرها التركيز غير مرئي.

> [!tip] جرّب
> صغّر نافذة المعاينة لحجم موبايل واضغط على ☰: القايمة بتنزل تحت الشعار. اضغط تاني: بتختفي.

:::tests
القايمة مخفية بشكل افتراضي @400 :: css('.menu', 'display') === 'none'
لما نعلّم الـ checkbox القايمة بتظهر @400 :: check('#nav-toggle', true); return css('.menu', 'display') === 'flex'
القايمة المفتوحة بتاخد صف كامل تحت الشعار @400 :: check('#nav-toggle', true); return rect('.menu').width === rect('.bar').width && rect('.menu').top >= rect('.logo').bottom - 1
الروابط تحت بعض لما القايمة تتفتح @400 :: check('#nav-toggle', true); return rect('.menu a:nth-child(2)').top >= rect('.menu a:nth-child(1)').bottom - 1
لما نشيل العلامة القايمة تتقفل تاني @400 :: check('#nav-toggle', true); check('#nav-toggle', false); return css('.menu', 'display') === 'none'
فيه قاعدة تركيز الكيبورد على الهمبرجر :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /nav-toggle:focus-visible\s*\+\s*\.burger/.test(r.selectorText || ''))
:::
:::hint
القاعدة `.nav-toggle:checked ~ .menu { display: flex; }`. العلامة `~` معناها «الأخ اللي جاي بعد». وده سبب إن الـ checkbox لازم يكون قبل `.menu` في الـ HTML.
:::

## step: قسم الهيرو على الموبايل

ننسّق الهيرو للموبايل: عمود واحد، النص فوق والكارت تحت:

```css
.hero {
  padding: 48px 0;
  background: linear-gradient(160deg, #eef2ff, #ffffff);
}

.hero-grid {
  display: grid;
  gap: 32px;
}

.eyebrow {
  display: inline-block;
  margin: 0 0 12px;
  padding: 2px 14px;
  background: #e0e7ff;
  color: #4338ca;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
}

.hero h1 {
  margin: 0 0 12px;
  font-size: clamp(2rem, 8vw, 3.25rem);
  line-height: 1.2;
}

.accent {
  color: #4f46e5;
}

.lead {
  max-width: 52ch;
  margin: 0 0 24px;
  font-size: 1.1rem;
  color: #475569;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-ghost {
  padding: 10px 26px;
  background: transparent;
  color: #4f46e5;
  border: 2px solid #4f46e5;
}
```

- `.hero-grid` Grid بعمود واحد (من غير `grid-template-columns` فبياخد عمود) و`gap: 32px`. العنصرين (النص والكارت) تحت بعض. وعلى الديسكتوب هنضيف عمودين.
- **عنوان مرن**: `clamp(2rem, 8vw, 3.25rem)` من ٣٢ لـ ٥٢ بكسل. على موبايل ٣٢٠ بيبقى ٣٢ (ميصغرش أكتر من كده)، وعلى الشاشة الكبيرة ٥٢.
- `.lead`: `max-width: 52ch` يحدد عرض الفقرة بـ ٥٢ حرف تقريباً لقراءة مريحة.
- `.hero-actions`: Flexbox مع `wrap` علشان لو الزرارين مش هيتحملوا جنب بعض (موبايل ضيق) واحد ينزل.
- `.btn-ghost` بيعدّل على `.btn`: خلفية شفافة وحد بدل التعبئة. الـ padding بقى `10px 26px` (أقل بـ ٢ بكسل) علشان الحد (٢ بكسل) يزوّد حجمه ويفضل بنفس ارتفاع الزرار التاني.

:::tests
الهيرو خلفيته تدرّج وفيه padding 48px :: /linear-gradient/.test(css('.hero', 'background-image')) && css('.hero', 'padding-top') === '48px'
الـ hero-grid شبكة بمسافة 32px :: css('.hero-grid', 'display') === 'grid' && css('.hero-grid', 'row-gap') === '32px'
على الموبايل النص فوق والكارت تحته @400 :: rect('.hero-text').bottom <= rect('.code-card').top
الـ eyebrow كبسولة بخلفية #e0e7ff :: colorIs('.eyebrow', 'background-color', '#e0e7ff') && colorIs('.eyebrow', 'color', '#4338ca') && css('.eyebrow', 'display') === 'inline-block'
العنوان على موبايل ضيق 32px @320 :: css('.hero h1', 'font-size') === '32px'
العنوان على شاشة 600 بيكبر 48px @600 :: css('.hero h1', 'font-size') === '48px'
العنوان على شاشة 1000 يقف عند 52px @1000 :: css('.hero h1', 'font-size') === '52px'
كلمة "من الصفر" بلون النيلي :: colorIs('.accent', 'color', '#4f46e5')
وصف الهيرو أقصى عرض 52ch ورمادي :: css('.lead', 'max-width') !== 'none' && colorIs('.lead', 'color', '#475569')
زرارين الهيرو flex بـ wrap ومسافة 12px :: css('.hero-actions', 'display') === 'flex' && css('.hero-actions', 'flex-wrap') === 'wrap' && css('.hero-actions', 'column-gap') === '12px'
زرار ghost شفاف بحد 2px نيلي :: css('.btn-ghost', 'background-color') === 'rgba(0, 0, 0, 0)' && css('.btn-ghost', 'border-top-width') === '2px' && colorIs('.btn-ghost', 'border-top-color', '#4f46e5')
:::
:::hint
`.hero-grid` شبكة عمود واحد، و`.hero h1` بـ `clamp(2rem, 8vw, 3.25rem)`، و`.btn-ghost` بخلفية `transparent` وحد `2px solid`.
:::

## step: كارت الكود

نحوّل الـ `.code-card` لنافذة كود شيك:

```css
.code-card {
  overflow: hidden;
  direction: ltr;
  text-align: left;
  background: #0f172a;
  color: #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.25);
}

.code-top {
  display: flex;
  gap: 6px;
  padding: 12px 14px;
  background: #1e293b;
}

.code-top span {
  width: 12px;
  height: 12px;
  background: #ef4444;
  border-radius: 50%;
}

.code-top span:nth-child(2) {
  background: #f59e0b;
}

.code-top span:nth-child(3) {
  background: #22c55e;
}

.code-card pre {
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  font-family: Consolas, "Courier New", monospace;
  font-size: 0.9rem;
  line-height: 1.8;
}
```

- **`direction: ltr; text-align: left`**: الكود دايماً بيتكتب من الشمال لليمين حتى في صفحة عربية، فبنعكس الاتجاه جوه الكارت بس.
- **`overflow: hidden`** مع `border-radius`: بيقص أي حاجة تطلع برّه الأركان المدوّرة (زي شريط العنوان).
- **نقط النافذة**: ٣ `span` كل واحد دايرة ١٢ بكسل. الأول أحمر، والتاني والتالت بنغيّر لونهم بـ `:nth-child(2)` و`:nth-child(3)`. بدل ما نكتب class لكل نقطة.
- **`pre`**: خط `monospace` (كل الحروف بنفس العرض)، و`overflow-x: auto` علشان لو سطر كود طويل يظهر scroll داخل الكارت بدل ما يوسّع الصفحة ويعمل scroll أفقي عليها كلها.

:::tests
الكارت داكن بأركان 16px ومقصوص :: colorIs('.code-card', 'background-color', '#0f172a') && css('.code-card', 'border-top-left-radius') === '16px' && css('.code-card', 'overflow') === 'hidden'
اتجاه الكود من الشمال لليمين :: css('.code-card', 'direction') === 'ltr' && css('.code-card', 'text-align') === 'left'
شريط النافذة flex بخلفية #1e293b :: css('.code-top', 'display') === 'flex' && colorIs('.code-top', 'background-color', '#1e293b')
النقط دواير 12 في 12 :: $$('.code-top span').every(s => s.getBoundingClientRect().width === 12 && s.getBoundingClientRect().height === 12) && css('.code-top span', 'border-top-left-radius') === '50%'
ألوان النقط: أحمر وأصفر وأخضر :: colorIs('.code-top span:nth-child(1)', 'background-color', '#ef4444') && colorIs('.code-top span:nth-child(2)', 'background-color', '#f59e0b') && colorIs('.code-top span:nth-child(3)', 'background-color', '#22c55e')
الكود بخط monospace وـ padding 16px :: /monospace|consolas|courier/i.test(css('.code-card pre', 'font-family')) && css('.code-card pre', 'padding-top') === '16px' && css('.code-card pre', 'margin-top') === '0px'
الكارت فيه ظل :: css('.code-card', 'box-shadow') !== 'none'
على موبايل 320 مفيش scroll أفقي للصفحة @320 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
:::
:::hint
`.code-top span` للدواير (وـ `:nth-child(2)` و`:nth-child(3)` لألوان تانية). و`.code-card pre` فيه `overflow-x: auto` و`font-family` monospace.
:::

## step: قسم المميزات على الموبايل

كروت المميزات: عمود واحد تحت بعض:

```css
.features {
  padding: 56px 0;
}

.feature-grid {
  display: grid;
  gap: 16px;
}

.feature {
  padding: 24px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
}

.icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  font-size: 1.5rem;
  background: #e0e7ff;
  border-radius: 12px;
}

.feature h3 {
  margin: 12px 0 6px;
}

.feature p {
  margin: 0;
  color: #475569;
}
```

- `.feature-grid`: عمود واحد بمسافة ١٦. (على التابلت ٢ وعلى الديسكتوب ٣ بـ media queries في الخطوات الجاية.)
- `.icon`: مربع ٤٨ بزوايا مدوّرة، وبـ **`display: grid; place-items: center`** الإيموجي بيتوسّط جواه بأقل كود (Grid عمل في سطرين اللي كان محتاج حيل).
- الباقي (كارت بحد خفيف وخلفية فاتحة) زي اللي عملناه قبل كده.

:::tests
القسم فيه padding 56px :: css('.features', 'padding-top') === '56px' && css('.features', 'padding-bottom') === '56px'
الشبكة بمسافة 16px :: css('.feature-grid', 'display') === 'grid' && css('.feature-grid', 'row-gap') === '16px'
على الموبايل الكروت تحت بعض @400 :: rect('.feature:nth-child(2)').top >= rect('.feature:nth-child(1)').bottom && rect('.feature:nth-child(3)').top >= rect('.feature:nth-child(2)').bottom
الكارت بخلفية #f8fafc وحد وأركان 16px :: colorIs('.feature', 'background-color', '#f8fafc') && css('.feature', 'border-top-width') === '1px' && css('.feature', 'border-top-left-radius') === '16px' && css('.feature', 'padding-top') === '24px'
الأيقونة مربع 48 بأركان 12px :: rect('.icon').width === 48 && rect('.icon').height === 48 && css('.icon', 'border-top-left-radius') === '12px' && colorIs('.icon', 'background-color', '#e0e7ff')
الإيموجي في نص الأيقونة :: css('.icon', 'display') === 'grid' && css('.icon', 'place-items') === 'center'
عنوان الكارت ووصفه :: css('.feature h3', 'margin-top') === '12px' && css('.feature p', 'margin-top') === '0px' && colorIs('.feature p', 'color', '#475569')
:::
:::hint
`.feature-grid` شبكة عمود واحد بـ `gap: 16px`. و`.icon` بـ `display: grid` و`place-items: center` علشان الإيموجي في النص.
:::

## step: قسم إزاي تبدأ

الخطوات التلاتة: رقم في دايرة جنب العنوان والوصف:

```css
.steps {
  padding: 56px 0;
  background: #f1f5f9;
}

.step-list {
  display: grid;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.step-list li {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.num {
  display: grid;
  place-items: center;
  flex: 0 0 44px;
  height: 44px;
  background: #4f46e5;
  color: #ffffff;
  border-radius: 50%;
  font-weight: 800;
}

.step-list h3 {
  margin: 0 0 4px;
}

.step-list p {
  margin: 0;
  color: #475569;
}
```

- `.step-list`: قايمة `ol` اتحوّلت لـ **Grid** بمسافة ٢٠ بين الخطوات، وشلنا الأرقام والحشو الافتراضي (`list-style: none` و`padding: 0`) علشان إحنا عملنا الأرقام بإيدينا في `.num`.
- كل `li` **Flexbox**: الرقم (الدايرة) جنب النص. و`align-items: flex-start` علشان الدايرة تفضل فوق جنب العنوان.
- **`flex: 0 0 44px`** على `.num`: عرض ٤٤ ثابت، ميتمدّدش ولا ينكمش، فتفضل دايرة بالظبط حتى لو النص طويل. والارتفاع ٤٤ + `border-radius: 50%` = دايرة كاملة.

:::tests
القسم خلفيته #f1f5f9 وفيه padding 56px :: colorIs('.steps', 'background-color', '#f1f5f9') && css('.steps', 'padding-top') === '56px'
قايمة الخطوات شبكة من غير نقط وحشو :: css('.step-list', 'display') === 'grid' && css('.step-list', 'list-style-type') === 'none' && css('.step-list', 'padding-left') === '0px' && css('.step-list', 'padding-right') === '0px'
المسافة بين الخطوات 20px :: css('.step-list', 'row-gap') === '20px'
كل خطوة flex بمسافة 16px والمحاذاة من فوق :: css('.step-list li', 'display') === 'flex' && css('.step-list li', 'column-gap') === '16px' && /start/.test(css('.step-list li', 'align-items'))
الرقم دايرة 44 في 44 @400 :: rect('.num').width === 44 && rect('.num').height === 44 && css('.num', 'border-top-left-radius') === '50%'
الرقم نيلي بنص أبيض في النص :: colorIs('.num', 'background-color', '#4f46e5') && colorIs('.num', 'color', '#ffffff') && css('.num', 'place-items') === 'center'
الرقم جنب النص من فوق @400 :: Math.abs(rect('.step-list li:nth-child(1) .num').top - rect('.step-list li:nth-child(1) > div').top) < 2
الخطوات تحت بعض على الموبايل @400 :: rect('.step-list li:nth-child(2)').top >= rect('.step-list li:nth-child(1)').bottom
:::
:::hint
`.step-list` شبكة بدون نقط، و`.step-list li` فلكس، و`.num` دايرة بـ `flex: 0 0 44px` و`height: 44px` و`border-radius: 50%`.
:::

## step: الأسئلة الشائعة

تنسيق الأكورديون (`details`):

```css
.faq {
  padding: 56px 0;
}

.narrow {
  width: min(100% - 32px, 720px);
}

details {
  margin-bottom: 12px;
  padding: 14px 18px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

summary {
  cursor: pointer;
  font-weight: 700;
}

details[open] {
  background: #f8fafc;
  border-color: #6366f1;
}

details p {
  margin: 10px 0 0;
  color: #475569;
}
```

- **`.narrow`**: نفس فكرة `.container` بس أضيق (٧٢٠). وبما إنها جاية **بعد** `.container` في الملف ونفس قوتها (نفس الـ HTML عنصر واحد له الكلاسين)، `width` بتاعها هي اللي بتكسب. (ده تطبيق عملي لدرس الـ cascade!)
- **`details`** بتتنسّق زي أي عنصر: حد وأركان وحشو. و`cursor: pointer` على الـ `summary` علشان المستخدم يعرف إنه قابل للضغط.
- **`details[open]`**: **attribute selector**! المتصفح بيحط attribute اسمه `open` على الـ `details` لما يتفتح، فبنستخدمه نغيّر الخلفية ولون الحد. من غير JavaScript.

:::tests
القسم فيه padding 56px :: css('.faq', 'padding-top') === '56px'
الحاوية الضيقة عرضها 720 على الشاشة الكبيرة @1000 :: rect('.narrow').width === 720
الحاوية الضيقة على الموبايل بتتأقلم @400 :: rect('.narrow').width === 368
الأسئلة بحد خفيف وأركان 12px وـ padding :: css('details', 'border-top-width') === '1px' && css('details', 'border-top-left-radius') === '12px' && css('details', 'padding-top') === '14px' && css('details', 'padding-left') === '18px'
المسافة بين الأسئلة 12px :: css('details', 'margin-bottom') === '12px'
السؤال سميك ومؤشره إيد :: Number(css('summary', 'font-weight')) >= 700 && css('summary', 'cursor') === 'pointer'
لما السؤال يتفتح الحد يبقى نيلي والخلفية تتغيّر :: $('details').open = true; return colorIs('details', 'border-top-color', '#6366f1') && colorIs('details', 'background-color', '#f8fafc')
السؤال المقفول حده رمادي :: $('details').open = false; return colorIs('details', 'border-top-color', '#e2e8f0')
الإجابة رمادية :: colorIs('details p', 'color', '#475569') && css('details p', 'margin-top') === '10px'
:::
:::hint
قاعدة `.narrow` بعد `.container` في الملف. وقاعدة `details[open]` بتغيّر `background` و`border-color`.
:::

## step: شريط الدعوة والفوتر

نلوّن آخر قسمين:

```css
.cta-band {
  padding: 56px 0;
  text-align: center;
  color: #ffffff;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
}

.cta-band h2 {
  margin: 0 0 8px;
  font-size: clamp(1.5rem, 5vw, 2.25rem);
}

.cta-band p {
  margin: 0 0 20px;
  color: #e0e7ff;
}

.btn-light {
  background: #ffffff;
  color: #4f46e5;
}

.site-footer {
  padding: 40px 0 24px;
  background: #0f172a;
  color: #94a3b8;
}

.footer-grid {
  display: grid;
  gap: 24px;
}

.site-footer h4 {
  margin: 0 0 8px;
  color: #ffffff;
}

.site-footer nav a {
  display: block;
  padding: 2px 0;
  color: #94a3b8;
}

.copy {
  margin: 32px 0 0;
  text-align: center;
  font-size: 0.9rem;
}
```

- الشريط: خلفية متدرّجة ونص أبيض في النص، والزرار `.btn-light` معكوس الألوان (خلفية بيضا ونص نيلي) علشان يبان على الخلفية الملوّنة.
- الفوتر: داكن، وعلى الموبايل `footer-grid` عمود واحد بمسافة ٢٤ (الأعمدة التلاتة تحت بعض).
- روابط الفوتر `display: block` علشان كل رابط في سطر، و`.copy` في النص بمسافة فوقها.
- خلّصنا التنسيق الأساسي للموبايل!

:::tests
الشريط متدرّج ونصه أبيض في النص :: /linear-gradient/.test(css('.cta-band', 'background-image')) && colorIs('.cta-band', 'color', '#ffffff') && css('.cta-band', 'text-align') === 'center'
عنوان الشريط 24px على موبايل ضيق @320 :: css('.cta-band h2', 'font-size') === '24px'
زرار الشريط أبيض بنص نيلي :: colorIs('.btn-light', 'background-color', '#ffffff') && colorIs('.btn-light', 'color', '#4f46e5')
الفوتر داكن ورمادي النص بـ padding 40px 0 24px :: colorIs('.site-footer', 'background-color', '#0f172a') && colorIs('.site-footer', 'color', '#94a3b8') && css('.site-footer', 'padding-top') === '40px' && css('.site-footer', 'padding-bottom') === '24px'
أعمدة الفوتر شبكة بمسافة 24px :: css('.footer-grid', 'display') === 'grid' && css('.footer-grid', 'row-gap') === '24px'
على الموبايل أعمدة الفوتر تحت بعض @400 :: rect('.footer-grid > :nth-child(2)').top >= rect('.footer-grid > :nth-child(1)').bottom && rect('.footer-grid > :nth-child(3)').top >= rect('.footer-grid > :nth-child(2)').bottom
عناوين الفوتر بيضا وروابطه block :: colorIs('.site-footer h4', 'color', '#ffffff') && css('.site-footer nav a', 'display') === 'block'
حقوق النشر في النص بمسافة 32px فوقها :: css('.copy', 'text-align') === 'center' && css('.copy', 'margin-top') === '32px'
على موبايل 320 مفيش scroll أفقي @320 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
:::
:::hint
`.cta-band` متدرّج مع `.btn-light`. و`.site-footer` داكن مع `.footer-grid` شبكة بعمود واحد (دلوقتي).
:::

## step: تحسينات التابلت (٦٤٠ وأكتر)

وصلنا للجزء الجميل: **منهج الموبايل أولاً بيظهر هنا**. كل اللي كتبناه لحد دلوقتي بيشتغل على الموبايل. دلوقتي بنزوّد للشاشات الأكبر بـ `min-width`. قبل `@media` اللي هنكتبه، لازم يكون الأساس كله اتكتب (وده حاصل).

أولاً: لو عايز تضيف لمسات تفاعل (حاجة صغيرة، مش جزء من التابلت)، ممكن ننتظر الخطوة ١٧. اكتب دلوقتي في آخر الملف:

```css
@media (min-width: 640px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .step-list {
    grid-template-columns: repeat(3, 1fr);
  }

  .step-list li {
    flex-direction: column;
  }

  .footer-grid {
    grid-template-columns: 2fr 1fr 1fr;
  }
}
```

- بدل ما نكرّر الأساس، **بنغيّر بس** اللي محتاج يتغيّر: عدد الأعمدة.
- **المميزات**: عمودين (والكارت التالت ينزل صف جديد).
- **الخطوات**: ٣ أعمدة جنب بعض، وكل خطوة بقت `flex-direction: column` (الرقم فوق والنص تحته) علشان العرض ضيق في العمود.
- **الفوتر**: ٣ أعمدة، الأول (التعريف) ضعف عرض الباقيين (`2fr 1fr 1fr`).
- الهيدر والهيرو لسه على شكل الموبايل، لأن مفيش مساحة كفاية لتحسينهم إلا من ٩٠٠.

:::tests
فيه media query بـ min-width 640px :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /min-width:\s*640px/.test(r.media.mediaText))
على الموبايل (400) المميزات لسه عمود واحد @400 :: rect('.feature:nth-child(2)').top >= rect('.feature:nth-child(1)').bottom
على التابلت (700) المميزات عمودين @700 :: rect('.feature:nth-child(1)').top === rect('.feature:nth-child(2)').top
على التابلت الكارت التالت نزل صف جديد @700 :: rect('.feature:nth-child(3)').top > rect('.feature:nth-child(1)').bottom
على التابلت الخطوات ٣ أعمدة @700 :: rect('.step-list li:nth-child(1)').top === rect('.step-list li:nth-child(3)').top
على التابلت الرقم فوق نص الخطوة @700 :: rect('.step-list li:nth-child(1) > div').top >= rect('.step-list li:nth-child(1) .num').bottom - 1
على التابلت الفوتر ٣ أعمدة والأول أعرض @700 :: rect('.footer-grid > :nth-child(1)').top === rect('.footer-grid > :nth-child(2)').top && rect('.footer-grid > :nth-child(1)').width > rect('.footer-grid > :nth-child(2)').width * 1.5
على التابلت الهيدر لسه موبايل (الهمبرجر ظاهر) @700 :: css('.burger', 'display') !== 'none'
:::
:::hint
جوه `@media (min-width: 640px)`: `.feature-grid` بـ `repeat(2, 1fr)`، و`.step-list` بـ `repeat(3, 1fr)` مع `li` بـ `column`، و`.footer-grid` بـ `2fr 1fr 1fr`.
:::

## step: تحسينات الديسكتوب (٩٠٠ وأكتر)

دلوقتي الشاشة العريضة. أضف في آخر الملف (**بعد** الـ query اللي قبله):

```css
@media (min-width: 900px) {
  .burger {
    display: none;
  }

  .menu {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 24px;
    width: auto;
    padding: 0;
  }

  .btn-small {
    align-self: auto;
  }

  .hero {
    padding: 88px 0;
  }

  .hero-grid {
    grid-template-columns: 1.1fr 0.9fr;
    align-items: center;
  }

  .feature-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

- **الهيدر**: الهمبرجر **يختفي** (`display: none`)، والقايمة تبقى **صف أفقي** دايماً (`display: flex` + `row`) بعرض تلقائي بدل `100%`، فتقعد جنب الشعار في نفس السطر. كل ده بتغيير قيم الأساس.
- **الهيرو**: عمودين بنسبة `1.1fr 0.9fr` (النص أعرض شوية من الكارت)، ومحاذاة رأسية في النص. وحشو أكبر.
- **المميزات**: ٣ أعمدة في صف واحد.
- لاحظ إن `@media (min-width: 900px)` جاي **بعد** `640px`: الأكبر بيكسب عند التعارض (زي `.feature-grid` اللي عمودين بقى ٣). الترتيب من الأصغر للأكبر هو قلب منهج الموبايل أولاً.

:::tests
فيه media query بـ min-width 900px :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /min-width:\s*900px/.test(r.media.mediaText))
على الديسكتوب الهمبرجر اختفى @1000 :: css('.burger', 'display') === 'none'
على الديسكتوب القايمة ظاهرة بدون ما نضغط على حاجة @1000 :: css('.menu', 'display') === 'flex' && rect('.menu').height > 0
روابط القايمة في صف واحد @1000 :: rect('.menu a:nth-child(1)').top === rect('.menu a:nth-child(2)').top && rect('.menu a:nth-child(2)').top === rect('.menu a:nth-child(3)').top
الشعار على طرف والقايمة على الطرف التاني @1000 :: Math.abs(rect('.logo').right - rect('.bar').right) < 2 && Math.abs(rect('.menu').left - rect('.bar').left) < 2
الهيرو عمودين: النص أعرض من الكارت @1000 :: rect('.hero-text').width > rect('.code-card').width && Math.abs(rect('.hero-text').top - rect('.code-card').top) < 200 && rect('.hero-text').bottom > rect('.code-card').top
الهيرو جنب بعض: النص يمين والكارت شمال @1000 :: rect('.hero-text').left > rect('.code-card').left
المميزات ٣ أعمدة @1000 :: rect('.feature:nth-child(1)').top === rect('.feature:nth-child(3)').top
على التابلت الهيرو لسه عمود واحد @700 :: rect('.code-card').top >= rect('.hero-text').bottom
:::
:::hint
جوه `@media (min-width: 900px)`: خبّي `.burger`، و`.menu` يبقى `display: flex` بـ `flex-direction: row`، و`.hero-grid` عمودين `1.1fr 0.9fr`، و`.feature-grid` ٣ أعمدة. ولازم يتكتب **بعد** الـ query اللي بـ 640.
:::

## step: لمسات التفاعل والهيدر الثابت

دلوقتي اللمسات الأخيرة اللي بتفرّق بين صفحة «شغالة» وصفحة «محترمة». اكتب القواعد دي **قبل** الـ `@media` اللي كتبناهم (علشان الأساس يفضل قبل الـ queries):

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
}

[id] {
  scroll-margin-top: 72px;
}

.btn:hover {
  background: #4338ca;
}

.btn-ghost:hover {
  background: #eef2ff;
}

.btn-light:hover {
  background: #e0e7ff;
}

.menu a:not(.btn):hover,
.site-footer nav a:hover {
  color: #ffffff;
}

a:focus-visible,
summary:focus-visible {
  outline: 3px solid #a5b4fc;
  outline-offset: 3px;
}
```

- **الهيدر الثابت**: `position: sticky; top: 0` بيلزق فوق وانت بتسكرول، و`z-index: 50` علشان يفضل فوق المحتوى.
- **`scroll-margin-top: 72px`** على أي عنصر ليه `id`: لما تضغط على رابط داخلي (مثل «المميزات») الصفحة بتسكرول لحد القسم، والهيدر الثابت **هيغطّي العنوان**. الـ `scroll-margin-top` بيترك مسافة ٧٢ بكسل فوق القسم فمبيتغطّاش.
- تأثيرات **`:hover`** للأزرار والروابط. لاحظ إن `.btn-ghost:hover` و`.btn-light:hover` جاية **بعد** `.btn:hover` علشان يكسبوا (نفس القوة، الأخير بيكسب).
- **`:focus-visible`**: حلقة تركيز واضحة لأي مستخدم كيبورد على الروابط والأسئلة. **إمكانية الوصول (accessibility)** مش اختيارية.

:::tests
الهيدر لازق فوق (sticky وtop 0 وz-index 50) :: css('.site-header', 'position') === 'sticky' && css('.site-header', 'top') === '0px' && css('.site-header', 'z-index') === '50'
الهيدر بيلزق فعلاً عند السكرول @400 :: win.scrollTo({ top: 600, behavior: 'instant' }); return Math.abs(rect('.site-header').top) < 1
الأقسام ليها scroll-margin بـ 72px :: css('#features', 'scroll-margin-top') === '72px'
فيه hover للزرار الأساسي :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /^\.btn:hover$/.test((r.selectorText || '').trim()) && rgb(r.style.backgroundColor || r.style.background) === rgb('#4338ca'))
فيه hover للزراير ghost و light :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.btn-ghost:hover/.test(r.selectorText || '')) && [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.btn-light:hover/.test(r.selectorText || ''))
فيه focus-visible للروابط والأسئلة :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /a:focus-visible/.test(r.selectorText || '') && /summary:focus-visible/.test(r.selectorText || ''))
القواعد الأساسية اتكتبت قبل الـ media queries :: return (() => { const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); const iM = R.findIndex(r => r.media && /min-width:\s*640px/.test(r.media.mediaText)); const iS = R.findIndex(r => /^\.site-header$/.test((r.selectorText || '').trim()) && r.style.position === 'sticky'); return iS >= 0 && iM > iS })()
:::
:::hint
القواعد دي بتتحط **قبل** `@media (min-width: 640px)` في الملف. والـ `scroll-margin-top` بتتكتب على `[id]` (أي عنصر له id).
:::

## step: تفضيلات المستخدم والتسليم

آخر خطوة. نحترم تفضيلات المستخدم ونجهّز الصفحة للطباعة. ضيف في **آخر** الملف:

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}

@media print {
  .site-header,
  .cta-band {
    display: none;
  }
}
```

- **`scroll-behavior: smooth`**: لما المستخدم يدوس على رابط داخلي، الصفحة بتنزلق بنعومة بدل ما تقفز. لكن حطيناها جوه `prefers-reduced-motion: no-preference`: يعني **بس** لو المستخدم **مش** مفعّل «تقليل الحركة» في جهازه. ناس كتير بيحسّوا بدوخة من الحركة، واحترام تفضيلهم جزء من التصميم الجيد.
- **`@media print`**: لو حد طبع الصفحة، نخفي الهيدر الثابت وشريط الدعوة لأنهم مالهمش لازمة على ورق.

وكده خلّصت! جرّب الصفحة دلوقتي على كل الأحجام: موبايل صغير، تابلت، ديسكتوب. وجرّب تضغط ☰ على الموبايل، وتفتح الأسئلة، وتضغط على الروابط الداخلية. ده مشروع تقدر تحطه في معرض أعمالك، وغيّر النصوص والألوان واسمه علشان يبقى بتاعك.

:::tests
فيه قاعدة scroll-behavior smooth جوه no-preference :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /prefers-reduced-motion:\s*no-preference/.test(r.media.mediaText) && [...r.cssRules].some(x => /^html$/.test((x.selectorText || '').trim()) && x.style.scrollBehavior === 'smooth'))
فيه قاعدة طباعة بتخفي الهيدر وشريط الدعوة :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /^print$/.test(r.media.mediaText.trim()) && [...r.cssRules].some(x => /site-header/.test(x.selectorText || '') && /cta-band/.test(x.selectorText || '') && x.style.display === 'none'))
على موبايل 320 مفيش scroll أفقي @320 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
على موبايل 390 مفيش scroll أفقي @390 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
على تابلت 768 مفيش scroll أفقي @768 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
على ديسكتوب 1280 مفيش scroll أفقي @1280 :: doc.documentElement.scrollWidth <= doc.documentElement.clientWidth
على موبايل 320 الهمبرجر ظاهر والقايمة مخفية @320 :: css('.burger', 'display') !== 'none' && css('.menu', 'display') === 'none'
على موبايل 320 العنوان الرئيسي جوه الشاشة @320 :: rect('.hero h1').left >= 0 && rect('.hero h1').right <= doc.documentElement.clientWidth
على ديسكتوب 1280 المحتوى بيتوقف عند 1100 ومتوسّط @1280 :: rect('.container').width === 1100 && Math.abs(rect('.container').left - (doc.documentElement.clientWidth - rect('.container').right)) < 1
:::
:::hint
قاعدتين في آخر الملف: `@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth } }` و`@media print { ... }`.
:::
