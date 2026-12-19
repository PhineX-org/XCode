---
id: portfolio-site
type: project
title: مشروع التخرّج: موقع Portfolio احترافي
summary: بتبني موقع Portfolio كامل في ١٦ خطوة: طبقات @layer ومتغيّرات وتصميم متجاوب وثيم داكن من غير JavaScript وإتاحة كاملة وحركة بتحترم تفضيلات المستخدم.
time: 120
level: متقدم
tags: css, layers, architecture, responsive, accessibility, dark-mode, portfolio
---

## about

ده **مشروع تخرّجك** من وحدة «احترف الـ CSS». هتبني موقع Portfolio كامل لمطوّرة خيالية اسمها «نور سامي»، من أول `<!DOCTYPE>` لحد ما يبقى موقع تقدر تنشره وتعرضه بفخر.

الفرق بين المشروع ده وأي مشروع قبله إنك هتبنيه **بطريقة المحترفين**:

- **هيكل HTML دلالي**: `header` و`nav` و`main` و`section` و`article` و`footer`، ورابط «تخطّى للمحتوى» لمستخدمي الكيبورد.
- **طبقات `@layer`**: `reset` ثم `base` ثم `components` ثم `utilities`. الترتيب هو اللي بيحسم الصراع، مش الـ specificity ولا الـ `!important`.
- **تصميم متجاوب Mobile-first**: عرض مرن بـ `min()` و`clamp()` وشبكة `auto-fit`، وـ media queries في مكانين بس.
- **مكوّنات بتسمية BEM**: `project__title` و`btn--primary` وغيرهم، وكلهم كلاس واحد.
- **خط زمني (Timeline)** بـ `::before` وخصائص منطقية، فبيشتغل مظبوط في العربي والإنجليزي.
- **ثيم داكن من غير JavaScript**: checkbox مخفي و`:root:has(...:checked)` بيبدّل المتغيّرات كلها مرة واحدة.
- **إتاحة (Accessibility)**: تباين ألوان مفحوص في الثيمين، وأهداف لمس ٤٤ بكسل، و`:focus-visible`، و`sr-only`.
- **حركة محترمة**: دخول بالتتابع، وتقليل الحركة لمن يطلبه، وستايل طباعة.

كل خطوة بتبني فوق اللي قبلها، واختباراتها بتفحص الشغل في **مقاسات شاشة حقيقية** (٣٢٠ و٤٠٠ و٧٠٠ و١٠٠٠ و١٤٠٠) مش بس الكود.

## skills

- هيكل صفحة دلالي ورابط تخطّي ومعلومات `meta`
- `@layer` وترتيب الطبقات، وتفوّق الـ utilities على المكوّنات
- Reset حديث ومتغيّرات CSS للألوان والمسافات
- `min()` و`clamp()` و`repeat(auto-fit, minmax())` و`aspect-ratio`
- Flexbox وGrid مع `gap` و`margin-top: auto` لتثبيت عناصر في آخر الكارت
- pseudo-elements وخصائص منطقية (`inset-inline-start`, `padding-inline-start`)
- `color-mix()` لألوان مشتقّة من لون واحد
- `position: sticky` و`scroll-margin-top` والتنقّل بين الأقسام
- الثيم الداكن بـ `:has()` وبدون JavaScript
- `:focus-visible` و`prefers-reduced-motion` و`@media (hover: hover)` و`@media print`

## step: هيكل الصفحة والهيدر

نبدأ بالـ HTML. اكتب في `index.html` الهيكل الأساسي وهيدر الموقع. المحتوى نفسه هييجي في الخطوات الجاية:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="معرض أعمال نور سامي، مطوّرة واجهات ويب">
  <title>نور سامي | مطوّرة واجهات ويب</title>
</head>
<body>
  <a class="skip-link" href="#main">تخطّى للمحتوى</a>

  <header class="site-header">
    <div class="container site-header__bar">
      <a class="site-header__logo" href="#top">نور<span>.</span></a>
      <nav class="nav" aria-label="القايمة الرئيسية">
        <a class="nav__link" href="#about">عنّي</a>
        <a class="nav__link" href="#projects">أعمالي</a>
        <a class="nav__link" href="#experience">الخبرة</a>
        <a class="nav__link" href="#contact">تواصل</a>
      </nav>
      <label class="theme-btn" for="theme-toggle">
        🌓
        <span class="sr-only">تبديل الثيم الداكن</span>
      </label>
    </div>
  </header>

  <main id="main">
  </main>
</body>
</html>
```

- **`lang="ar" dir="rtl"`**: بيعرّفوا المتصفح وقارئ الشاشة باللغة واتجاه الكتابة.
- **`viewport` و`description`**: الأولى ضرورية للموبايل، والتانية بتظهر في نتائج البحث.
- **رابط التخطّي `.skip-link`**: أول حاجة في الصفحة. مستخدم الكيبورد أول ما يدوس Tab يلاقيه، ويقدر يقفز مباشرة لـ `#main` من غير ما يعدّي على كل روابط القايمة. هنخفيه بصرياً في آخر خطوة.
- **`header` > `.container.site-header__bar`**: الحاوية (`.container`) والشريط (`.site-header__bar`) على نفس العنصر. ده معناه إننا بنركّب **كلاسين على عنصر واحد**: واحد للتخطيط العام وواحد للمكوّن.
- **تسمية BEM**: `site-header__logo` معناها «اللوجو بتاع المكوّن site-header». الاسم نفسه بيقولك مكانه.
- **`nav` بـ `aria-label`**: لو في الصفحة أكتر من قايمة، قارئ الشاشة يعرف دي إيه.
- **`label.theme-btn`**: زرار الثيم. هو `label` مربوط بـ `theme-toggle` (الـ checkbox هييجي في خطوة ١٥). جواه النص `sr-only` علشان الزرار اللي فيه إيموجي بس يتقرأ صح. هيشتغل في آخر المشروع.
- **`main#main`**: المحتوى الرئيسي، وهو هدف رابط التخطّي.

:::tests
الملف بيبدأ بـ DOCTYPE وفيه lang وdir وviewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان للصفحة ووصف للـ SEO :: txt('title').length >= 8 && (($('meta[name="description"]') || {}).content || '').length >= 20
أول عنصر في الـ body هو رابط التخطّي :: !!$('body > a.skip-link[href="#main"]') && document.body.firstElementChild === $('.skip-link') && txt('.skip-link').length >= 5
الهيدر فيه لوجو وقايمة بـ ٤ روابط للأقسام :: !!$('header.site-header > .container.site-header__bar > a.site-header__logo[href="#top"]') && $$('.site-header nav.nav > a.nav__link').map(a => a.getAttribute('href')).join() === '#about,#projects,#experience,#contact'
القايمة ليها aria-label :: ($('nav.nav').getAttribute('aria-label') || '').length >= 5
زرار الثيم label مربوط بـ theme-toggle وفيه نص للقارئ :: !!$('label.theme-btn[for="theme-toggle"]') && txt('.theme-btn .sr-only').length >= 5
فيه main بـ id=main بعد الهيدر مباشرة :: !!$('header.site-header + main#main')
:::
:::hint
الجسم: `a.skip-link` ثم `header.site-header` فيه `div.container.site-header__bar` وجواه `a.site-header__logo` و`nav.nav` (٤ روابط `a.nav__link` لـ `#about` و`#projects` و`#experience` و`#contact`) و`label.theme-btn[for="theme-toggle"]`. بعد الهيدر `main#main`.
:::

## step: قسم الهيرو

أول قسم يشوفه الزائر: **الهيرو (Hero)**. حطّه جوه `<main>`:

```html
    <section class="hero" id="top">
      <div class="container hero__grid">
        <div class="hero__text">
          <p class="hero__eyebrow">أهلاً، أنا نور 👋</p>
          <h1 class="hero__title">
            بصمّم وببرمج <span class="hero__accent">واجهات ويب</span>
            بتحبها الناس
          </h1>
          <p class="hero__lead">
            مطوّرة واجهات من القاهرة. بحب التفاصيل الصغيرة والصفحات
            السريعة اللي بتشتغل حلو على أي شاشة.
          </p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="#projects">شوف أعمالي</a>
            <a class="btn btn--ghost" href="#contact">كلّمني</a>
          </div>
        </div>
        <div class="hero__art" aria-hidden="true">
          <div class="avatar">ن</div>
        </div>
      </div>
    </section>
```

- **`section.hero#top`**: الـ `id="top"` هو هدف لوجو الهيدر.
- **`h1` واحد بس في الصفحة**: عنوان الصفحة الأساسي. بقية الأقسام هتستخدم `h2`، وجواها `h3`. ترتيب العناوين ده هو اللي بيبني «خريطة» الصفحة لقارئ الشاشة.
- **`span.hero__accent`**: بيحيط الكلمات اللي هنلوّنها بلون مميّز من غير ما نكسر الجملة.
- **زرارين، لكنهم روابط (`a`)**: لأنهم بيودّوا لمكان تاني في الصفحة. الزرار الحقيقي (`button`) بيعمل فعل. وبنفرّق بينهم بالشكل بكلاسات: `btn--primary` و`btn--ghost`.
- **`.hero__art[aria-hidden="true"]`**: الأفاتار زخرفة بس، فبنخفيه عن قارئ الشاشة علشان مايتقرأش «ن» من غير معنى.

:::tests
القسم الأول hero بـ id=top جوه main :: !!$('main#main > section.hero#top > .container.hero__grid')
فيه h1 واحد بس في الصفحة وجواه span بالكلمات المميّزة :: $$('h1').length === 1 && !!$('h1.hero__title > span.hero__accent') && txt('.hero__accent').length >= 5
فيه سطر تعريفي وفقرة وصف :: txt('.hero__eyebrow').length >= 8 && txt('.hero__lead').length >= 40
زرارين روابط: واحد primary للأعمال وواحد ghost للتواصل :: $('.hero__actions > a.btn.btn--primary').getAttribute('href') === '#projects' && $('.hero__actions > a.btn.btn--ghost').getAttribute('href') === '#contact'
الأفاتار زخرفة فمخفي عن قارئ الشاشة :: $('.hero__art').getAttribute('aria-hidden') === 'true' && !!$('.hero__art > .avatar')
:::
:::hint
`section.hero#top` > `div.container.hero__grid` > (`div.hero__text` فيه `p.hero__eyebrow` و`h1.hero__title` و`p.hero__lead` و`div.hero__actions`) + (`div.hero__art[aria-hidden="true"]` فيه `div.avatar`).
:::

## step: قسم عنّي والمهارات

بعد الهيرو يجي قسم «عنّي». ضيفه بعد الهيرو داخل `<main>`:

```html
    <section class="section" id="about">
      <div class="container">
        <h2 class="section__title">عنّي</h2>
        <div class="about">
          <p class="about__text">
            بدأت أتعلّم الويب من ٣ سنين بدافع الفضول، ودلوقتي ببني
            مواقع بتتحمّل بسرعة وبتتفتح من أي جهاز. بشتغل بـ HTML وCSS
            وJavaScript، وبهتم جداً إن الموقع يكون مفهوم لكل الناس.
          </p>
          <ul class="chips" aria-label="مهاراتي">
            <li class="chips__item">HTML</li>
            <li class="chips__item">CSS</li>
            <li class="chips__item">JavaScript</li>
            <li class="chips__item">Responsive</li>
            <li class="chips__item">Accessibility</li>
            <li class="chips__item">Git</li>
          </ul>
        </div>
      </div>
    </section>
```

- **تكرار نمط القسم**: كل قسم هو `section.section` > `.container` > `h2.section__title`. النمط ده هيتكرر ٤ مرات، وعشان كده هنكتب CSS الحاوية والقسم **مرة واحدة** وتنطبق على الكل.
- **المهارات في `ul`**: دي قايمة فعلاً، فالـ `ul` هو العنصر الصح (قارئ الشاشة بيقول «قايمة فيها ٦ عناصر»). الشكل «الشرايح» هنعمله بالـ CSS بعدين.
- **`aria-label` على القايمة**: بيدّيها اسم («مهاراتي») من غير عنوان ظاهر.

:::tests
قسم عنّي بعنوان h2 :: !!$('main > section.section#about > .container > h2.section__title') && txt('#about h2').length >= 2
فقرة تعريف طويلة بما يكفي :: txt('.about > p.about__text').length >= 60
قايمة المهارات ul.chips ليها aria-label وفيها ٦ عناصر على الأقل :: !!$('ul.chips[aria-label]') && $$('ul.chips > li.chips__item').length >= 6
كل مهارة li مش div (قايمة حقيقية) :: $$('.chips__item').every(e => e.tagName === 'LI')
:::
:::hint
`section.section#about` > `div.container` > `h2.section__title` + `div.about` (فيه `p.about__text` و`ul.chips[aria-label]` بـ ٦ عناصر `li.chips__item`).
:::

## step: قسم الأعمال

دلوقتي المشاريع. كل مشروع هو **`article`** لأنه محتوى مستقل ينفع يتفهم لوحده. ضيف القسم بعد «عنّي»:

```html
    <section class="section section--alt" id="projects">
      <div class="container">
        <h2 class="section__title">أعمالي</h2>
        <div class="projects">
          <article class="project">
            <div class="project__thumb" aria-hidden="true">🛒</div>
            <div class="project__body">
              <h3 class="project__title">متجر إلكتروني</h3>
              <p class="project__text">
                واجهة متجر بسلة وفلاتر وصفحات منتجات متجاوبة.
              </p>
              <a class="project__link" href="#">شوف المشروع</a>
            </div>
          </article>
          <article class="project">
            <div class="project__thumb" aria-hidden="true">✅</div>
            <div class="project__body">
              <h3 class="project__title">تطبيق مهام</h3>
              <p class="project__text">
                تطبيق بيحفظ مهامك ويدعم الثيم الداكن.
              </p>
              <a class="project__link" href="#">شوف المشروع</a>
            </div>
          </article>
          <article class="project">
            <div class="project__thumb" aria-hidden="true">🍽️</div>
            <div class="project__body">
              <h3 class="project__title">موقع مطعم</h3>
              <p class="project__text">
                موقع لمطعم بقايمة طعام وحجز ونموذج تواصل.
              </p>
              <a class="project__link" href="#">شوف المشروع</a>
            </div>
          </article>
        </div>
      </div>
    </section>
```

- **`section--alt`**: نسخة بخلفية مختلفة، علشان الأقسام تتميّز لما نبدّل بينها. ده **modifier** في BEM: نفس القسم بتعديل بسيط.
- **`.project__thumb[aria-hidden="true"]`**: الإيموجي مكان صورة المشروع. بنخفيه عن قارئ الشاشة لأنه زخرفة.
- **`h3` جوه كل كارت**: الترتيب `h2` (أعمالي) ثم `h3` (اسم المشروع) سليم.
- **نص الرابط واضح**: «شوف المشروع» أحسن من «اضغط هنا». لأن قارئ الشاشة بيقرا قايمة بكل الروابط من غير سياقها.

:::tests
قسم الأعمال section--alt بـ id=projects :: !!$('section.section.section--alt#projects h2.section__title')
تلات كروت article جوه div.projects :: $$('.projects > article.project').length === 3
كل كارت: صورة مخفية وعنوان h3 وفقرة ورابط :: $$('.project').every(p => !!p.querySelector('.project__thumb[aria-hidden="true"]') && !!p.querySelector('.project__body > h3.project__title') && p.querySelector('.project__text').textContent.trim().length >= 15 && !!p.querySelector('a.project__link[href]'))
نص روابط المشاريع واضح (مش «اضغط هنا») :: $$('.project__link').every(a => a.textContent.trim().length >= 8)
:::
:::hint
`section.section.section--alt#projects` > `div.container` > `h2` + `div.projects` فيه ٣ `article.project`، كل واحد: `div.project__thumb[aria-hidden="true"]` و`div.project__body` (فيه `h3.project__title` و`p.project__text` و`a.project__link`).
:::

## step: الخبرة والتواصل والفوتر

آخر شغل HTML. قسم «الخبرة» (قايمة مرتّبة)، وقسم «التواصل» (فورم)، وبعدها الفوتر. ضيف القسمين جوه `<main>` بعد الأعمال:

```html
    <section class="section" id="experience">
      <div class="container narrow">
        <h2 class="section__title">الخبرة</h2>
        <ol class="timeline">
          <li class="timeline__item">
            <span class="timeline__date">٢٠٢٥ - الآن</span>
            <h3 class="timeline__role">مطوّرة واجهات | استوديو ويب</h3>
            <p class="timeline__text">
              بنيت واجهات لأكتر من ١٠ مشاريع وركّزت على السرعة والتصميم
              المتجاوب.
            </p>
          </li>
          <li class="timeline__item">
            <span class="timeline__date">٢٠٢٣ - ٢٠٢٥</span>
            <h3 class="timeline__role">مطوّرة مستقلة | فريلانس</h3>
            <p class="timeline__text">
              نفّذت مواقع لشركات صغيرة ومتاجر إلكترونية.
            </p>
          </li>
          <li class="timeline__item">
            <span class="timeline__date">٢٠٢٢</span>
            <h3 class="timeline__role">بداية الرحلة | كورسات ومشاريع</h3>
            <p class="timeline__text">
              اتعلمت HTML وCSS وبنيت أول ٥ مشاريع.
            </p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section section--alt" id="contact">
      <div class="container narrow">
        <h2 class="section__title">تواصل معايا</h2>
        <form class="contact" action="#">
          <div class="field">
            <label class="field__label" for="c-name">الاسم</label>
            <input class="field__input" id="c-name" type="text"
                   autocomplete="name" required>
          </div>
          <div class="field">
            <label class="field__label" for="c-email">الإيميل</label>
            <input class="field__input" id="c-email" type="email"
                   autocomplete="email" required>
          </div>
          <div class="field">
            <label class="field__label" for="c-msg">رسالتك</label>
            <textarea class="field__input" id="c-msg" rows="4"
                      required></textarea>
          </div>
          <button class="btn btn--primary" type="submit">
            ابعت الرسالة
          </button>
        </form>
      </div>
    </section>
```

وبعد `</main>` ضيف الفوتر:

```html
  <footer class="site-footer">
    <div class="container">
      <p>© ٢٠٢٦ نور سامي. اتبنى بـ HTML وCSS بس 💜</p>
    </div>
  </footer>
```

- **`ol` مش `ul`**: الخبرة مرتّبة بالزمن، فالـ `ol` هو الصح.
- **`container narrow`**: الحاوية بتاخد كلاس إضافي `narrow` للأقسام اللي عايزينها أضيق (نص مقروء وفورم). الكلاس ده هيبقى **utility**.
- **كل حقل: `label` + `input` مربوطين بـ `for` و`id`**: ده بيخلّي الضغط على الليبل يركّز الحقل، وقارئ الشاشة يقول اسم الحقل.
- **`type="email"` و`autocomplete`**: المتصفح بيقترح الاسم والإيميل المحفوظين وبيفتح كيبورد الإيميل على الموبايل.
- **`required`**: تحقّق أساسي مجاني من المتصفح.
- **الفوتر خارج `<main>`**: عشان هو `contentinfo` مش محتوى رئيسي.

:::tests
قسم الخبرة بقايمة مرتّبة ol.timeline فيها ٣ عناصر :: $$('#experience .container.narrow > ol.timeline > li.timeline__item').length === 3
كل عنصر: تاريخ ودور h3 ووصف :: $$('.timeline__item').every(li => !!li.querySelector('span.timeline__date') && !!li.querySelector('h3.timeline__role') && !!li.querySelector('p.timeline__text'))
قسم التواصل فيه فورم بـ ٣ حقول وكل حقل ليه label مربوط :: return $$('form.contact .field').length === 3 && $$('.field').every(f => { const i = f.querySelector('.field__input'); const l = f.querySelector('label.field__label'); return !!i && !!l && !!i.id && l.htmlFor === i.id; })
أنواع الحقول صح وكلهم required :: $('#c-name').type === 'text' && $('#c-email').type === 'email' && $('#c-msg').tagName === 'TEXTAREA' && $$('.field__input').every(i => i.required)
الحقول فيها autocomplete والزرار submit :: $('#c-name').autocomplete === 'name' && $('#c-email').autocomplete === 'email' && $('.contact > button.btn.btn--primary').type === 'submit'
الفوتر خارج main وفيه جملة حقوق :: !!$('body > footer.site-footer .container > p') && txt('.site-footer p').length >= 15 && !$('main').contains($('.site-footer'))
كل h3 جوه قسم فيه h2 (ترتيب العناوين سليم) :: $$('h3').every(h => !!h.closest('section').querySelector('h2'))
فيه ٤ أقسام كل واحد بـ h2 :: $$('main > section h2.section__title').length === 4 && $$('h2').length === 4
:::
:::hint
الخبرة: `section.section#experience` > `div.container.narrow` > `h2` + `ol.timeline` (٣ `li.timeline__item` فيهم `span.timeline__date` و`h3.timeline__role` و`p.timeline__text`). التواصل: `section.section.section--alt#contact` > `div.container.narrow` > `h2` + `form.contact` (٣ `div.field` بـ `label.field__label` و`.field__input` بـ id و`for` متطابقين، وزرار `submit`).
:::

## step: الطبقات والـ Reset والمتغيّرات

الـ HTML خلص، ودلوقتي الـ CSS. الأول اربط الملف في `<head>` (بعد `<title>` مباشرة):

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css` ابدأ بـ **ترتيب الطبقات** و**الـ reset**:

```css
/* الطبقات بالترتيب: اللي بييجي آخر الكل بيكسب */
@layer reset, base, components, utilities;

@layer reset {
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
  }

  ul[class],
  ol[class] {
    padding: 0;
    list-style: none;
  }

  img,
  svg {
    display: block;
    max-width: 100%;
  }

  input,
  button,
  textarea {
    font: inherit;
  }
}
```

بعدها **المتغيّرات**: الألوان والمسافات كلها في مكان واحد:

```css
/* الألوان والمسافات في مكان واحد: متغيّرات على :root */
@layer base {
  :root {
    --bg: #ffffff;
    --bg-alt: #f1f5f9;
    --text: #0f172a;
    --muted: #475569;
    --line: #e2e8f0;
    --card: #ffffff;
    --brand: #4f46e5;
    --brand-ink: #4338ca;
    --on-brand: #ffffff;
    --radius: 16px;
    --space-2: 0.5rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --space-8: 2rem;
    --shadow: 0 10px 30px -12px rgb(15 23 42 / 0.25);
    --header-h: 64px;
  }
}
```

وآخر حاجة، **أساس الصفحة** (`base`):

```css
@layer base {
  html {
    color-scheme: light;
  }

  body {
    font-family: system-ui, "Segoe UI", Tahoma, Arial, sans-serif;
    line-height: 1.7;
    background: var(--bg);
    color: var(--text);
  }

  h1,
  h2,
  h3 {
    line-height: 1.25;
  }
}
```

- **`@layer reset, base, components, utilities;`**: السطر ده بيعلن الطبقات **بالترتيب**. الطبقة اللي بتيجي بعد التانية بتكسب عليها، حتى لو الـ specificity أقل. وده معناه إنك مش هتحتاج `!important` ولا محدّدات طويلة.
- **الـ reset**: `box-sizing: border-box` (العرض يشمل الحشو والحدّ)، ومسح الـ `margin` الافتراضي، وإلغاء النقط والحشو من القوائم اللي ليها كلاس (`ul[class]`)، والصور `display: block` ومش بتكبر برّا حاويتها. وعناصر الفورم `font: inherit` لأنها مش بتورّث الخط تلقائياً.
- **المتغيّرات على `:root`**: ٣ مجموعات: ألوان (`--bg`, `--text`, `--brand`…)، وأبعاد (`--radius`, `--space-*`)، و`--header-h` لارتفاع الهيدر. في الخطوة ١٥ هنبدّل قيم الألوان بس، والموقع كله يتغيّر.
- **`--on-brand`**: لون النص اللي فوق اللون المميّز. مش دايماً أبيض: في الثيم الداكن اللون المميّز فاتح، فالنص عليه لازم يبقى غامق.
- **`base`**: `color-scheme: light` بيعرّف المتصفح إن الصفحة فاتحة (فشريط التمرير وعناصر الفورم تتلوّن مناسب). الخلفية واللون من المتغيّرات، مش أرقام ثابتة.

:::tests
الـ link بيربط style.css جوه head :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && [...doc.styleSheets].length >= 1
ترتيب الطبقات متعلّن في أول الملف :: return /^\s*(?:\/\*[\s\S]*?\*\/\s*)*@layer\s+reset\s*,\s*base\s*,\s*components\s*,\s*utilities\s*;/.test(src.css)
كل القواعد جوه طبقات (مفيش حاجة برّاها) :: const top = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return top.length >= 3 && top.every(r => /CSSLayer/.test(r.constructor.name))
الـ reset: border-box وmargin صفر :: css('.hero__title', 'box-sizing') === 'border-box' && css('.field__input', 'box-sizing') === 'border-box' && css('h1', 'margin-top') === '0px' && css('p', 'margin-bottom') === '0px'
القوائم من غير نقط وحشو :: css('.chips', 'list-style-type') === 'none' && css('.chips', 'padding-right') === '0px' && css('.timeline', 'list-style-type') === 'none' && css('.timeline', 'padding-right') === '0px'
عناصر الفورم بتورّث الخط :: css('.field__input', 'font-family') === css('body', 'font-family') && css('.field__input', 'font-size') === css('body', 'font-size') && css('button', 'font-size') === css('body', 'font-size')
المتغيّرات على root بالقيم الأساسية :: const v = n => win.getComputedStyle(doc.documentElement).getPropertyValue(n).trim().toLowerCase(); return v('--bg') === '#ffffff' && v('--text') === '#0f172a' && v('--brand') === '#4f46e5' && v('--brand-ink') === '#4338ca' && v('--radius') === '16px' && v('--header-h') === '64px'
فيه ١٥ متغيّر على الأقل ومعرّفين جوه طبقة base :: (src.css.match(/--[a-z0-9-]+\s*:/g) || []).length >= 15 && /@layer\s+base\s*\{[\s\S]*?:root\s*\{[\s\S]*?--brand\s*:/.test(src.css)
الـ body خلفية بيضا ونص غامق وسطر ١.٧ :: colorIs('body', 'background-color', '#ffffff') && colorIs('body', 'color', '#0f172a') && css('body', 'line-height') === '27.2px' && css('html', 'color-scheme') === 'light'
الخلفية والنص من المتغيّرات مش ألوان ثابتة :: /background:\s*var\(--bg\)/.test(src.css) && /color:\s*var\(--text\)/.test(src.css)
العناوين بسطر ضيّق ١.٢٥ :: css('h2', 'line-height') === '30px'
:::
:::hint
أول سطر `@layer reset, base, components, utilities;`. وبعدين `@layer reset { *, *::before, *::after { box-sizing: border-box; } * { margin: 0; } ... }` وفي `@layer base { :root { --bg: #ffffff; ... } }` وبلوك `base` تاني فيه `html` و`body` و`h1, h2, h3`.
:::

## step: الحاوية والأقسام والـ utilities

الصفحة دلوقتي أبيض في أبيض. نبدأ بالتخطيط العام: الحاوية، والقسم، وعنوان القسم. وبعدين أول **utilities**:

```css
@layer components {
  .container {
    width: min(100% - 2rem, 1100px);
    margin-inline: auto;
  }

  .section {
    padding-block: clamp(3rem, 8vw, 5rem);
  }

  .section--alt {
    background: var(--bg-alt);
  }

  .section__title {
    font-size: clamp(1.6rem, 5vw, 2.25rem);
    margin-block-end: var(--space-6);
  }
}

@layer utilities {
  .narrow {
    width: min(100% - 2rem, 720px);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}
```

- **`.container`**: `width: min(100% - 2rem, 1100px)` يعني «١٠٠٪ من الشاشة ناقص ٣٢ بكسل (١٦ من كل جنب)، ولكن ماتزيدش عن ١١٠٠». سطر واحد بيحل الموبايل والديسكتوب، ومن غير media query. و`margin-inline: auto` بيوسّطها.
- **`.section`**: الحشو الرأسي بـ `clamp(3rem, 8vw, 5rem)`: يبدأ من ٤٨ بكسل، ويكبر مع عرض الشاشة (٨٪ منها)، ويقف عند ٨٠.
- **`.section__title`**: نفس الفكرة بـ `clamp(1.6rem, 5vw, 2.25rem)`.
- **`@layer components`** للمكوّنات و**`@layer utilities`** للأدوات: `.narrow` و`.sr-only`.
- **ليه الـ utilities في طبقة آخر؟** `.narrow` بتتحط على نفس عنصر `.container` (اللي معرّف جوه `components`). بما إن `utilities` بعد `components`، `.narrow` **بتكسب دايماً** من غير ما نعتمد على ترتيب الكتابة ولا نكبّر الـ specificity. ده بالظبط سبب وجود الطبقات.
- **`.sr-only`**: بتخفي العنصر **بصرياً** (١ بكسل مقصوص) وهو لسه موجود لقارئ الشاشة. استخدمناها في نص زرار الثيم، وهنستخدمها للـ checkbox.

:::tests
الحاوية على الموبايل ٣٦٨ @400 :: Math.round(rect('.hero .container').width) === 368 && Math.round(rect('.hero .container').left) === 16
الحاوية على الشاشة الكبيرة ١١٠٠ وفي النص @1400 :: Math.round(rect('.hero .container').width) === 1100 && Math.abs(rect('.hero .container').left - (doc.documentElement.clientWidth - rect('.hero .container').right)) < 1
الحاوية الضيّقة ٧٢٠ في النص مهما كبرت الشاشة @1400 :: Math.round(rect('#experience .container').width) === 720 && Math.abs(rect('#experience .container').left - (doc.documentElement.clientWidth - rect('#experience .container').right)) < 1
الحاوية الضيّقة على الموبايل بتتبع الشاشة @400 :: Math.round(rect('#experience .container').width) === 368
حشو القسم ٤٨ على الموبايل @400 :: css('.section', 'padding-top') === '48px' && css('.section', 'padding-bottom') === '48px'
حشو القسم بيكبر بسلاسة ٥٦ على عرض ٧٠٠ @700 :: css('.section', 'padding-top') === '56px'
حشو القسم بيقف عند ٨٠ على الشاشة الكبيرة @1000 :: css('.section', 'padding-top') === '80px'
القسم البديل رمادي فاتح والعادي شفّاف :: colorIs('.section--alt', 'background-color', '#f1f5f9') && css('#about', 'background-color') === 'rgba(0, 0, 0, 0)'
عنوان القسم ٢٥.٦ على الموبايل @400 :: css('.section__title', 'font-size') === '25.6px' && css('.section__title', 'margin-bottom') === '24px'
عنوان القسم بيقف عند ٣٦ على الشاشة الكبيرة @1000 :: css('.section__title', 'font-size') === '36px'
sr-only بتخفي بصرياً وبس :: css('.theme-btn .sr-only', 'position') === 'absolute' && rect('.theme-btn .sr-only').width === 1 && rect('.theme-btn .sr-only').height === 1 && css('.theme-btn .sr-only', 'overflow') === 'hidden' && txt('.theme-btn .sr-only').length >= 5
المكوّنات في طبقة components والأدوات في طبقة utilities :: /@layer\s+components\s*\{[\s\S]*?\.container\s*\{/.test(src.css) && /@layer\s+utilities\s*\{[\s\S]*?\.narrow\s*\{[\s\S]*?\.sr-only\s*\{/.test(src.css)
:::
:::hint
`.container { width: min(100% - 2rem, 1100px); margin-inline: auto; }` و`.section { padding-block: clamp(3rem, 8vw, 5rem); }` جوه `@layer components`. وفي `@layer utilities`: `.narrow { width: min(100% - 2rem, 720px); }` و`.sr-only` بـ `position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);`.
:::

## step: الهيدر والقايمة

مكوّن الهيدر. على الموبايل: اللوجو وزرار الثيم في صف، والقايمة في صف لوحدها تحتهم:

```css
@layer components {
  .site-header {
    background: var(--bg);
    border-block-end: 1px solid var(--line);
  }

  .site-header__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2) var(--space-4);
    min-height: var(--header-h);
    padding-block: var(--space-2);
  }

  .site-header__logo {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-size: 1.4rem;
    font-weight: 800;
    text-decoration: none;
  }

  .site-header__logo span {
    color: var(--brand);
  }

  .nav {
    order: 3;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }

  .nav__link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding-inline: 0.75rem;
    border-radius: 999px;
    color: var(--muted);
    font-weight: 600;
    text-decoration: none;
  }

  .nav__link:hover {
    background: var(--bg-alt);
    color: var(--text);
  }

  .theme-btn {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: var(--card);
    font-size: 1.2rem;
    cursor: pointer;
  }
}
```

- **`.site-header__bar`**: فلكس بـ `flex-wrap: wrap` و`justify-content: space-between` و`gap` بقيمتين (`row column`). اللوجو في أول الصف وزرار الثيم في آخره.
- **`.nav` بـ `order: 3` و`width: 100%`**: القايمة بتتحط **بصرياً** آخر حاجة (`order` أكبر) وبتاخد الصف كله، فبتنزل لسطر لوحدها. الـ HTML ماتغيّرش: الترتيب في الكود (لوجو، قايمة، زرار) هو ترتيب التبويب (Tab) الطبيعي، والـ `order` بيغيّر الشكل بس.
- **`.nav` بـ `flex-wrap: wrap`**: شبكة أمان: لو الشاشة ضيّقة جداً (٣٢٠) والروابط ماسعتش في صف، تنزل لسطر ثاني بدل ما تعمل scroll أفقي. الـ `gap` المنطقي أحسن من الـ margins.
- **أهداف لمس ٤٤ بكسل**: `min-height: 44px` على الروابط واللوجو، والزرار ٤٤×٤٤. ده أقل مقاس مريح للإصبع (WCAG بتوصي بـ ٢٤ كحد أدنى، وApple/Google بتوصي بـ ٤٤-٤٨).
- **`.nav__link:hover`**: لون الخلفية بيتغيّر. (الـ hover الحقيقي للماوس بنتعامل معاه أحسن في خطوات جاية.)
- **`.theme-btn`**: دايرة قطرها ٤٤، والإيموجي في نصها بـ `display: grid; place-items: center`.

:::tests
الهيدر خلفية من المتغيّر وخط سفلي رفيع :: colorIs('.site-header', 'background-color', '#ffffff') && css('.site-header', 'border-bottom-width') === '1px' && colorIs('.site-header', 'border-bottom-color', '#e2e8f0')
شريط الهيدر فلكس بيلفّ والعناصر في النص :: css('.site-header__bar', 'display') === 'flex' && css('.site-header__bar', 'flex-wrap') === 'wrap' && css('.site-header__bar', 'justify-content') === 'space-between' && css('.site-header__bar', 'align-items') === 'center'
أقل ارتفاع للشريط ٦٤ ومسافاته :: css('.site-header__bar', 'min-height') === '64px' && css('.site-header__bar', 'padding-top') === '8px' && css('.site-header__bar', 'row-gap') === '8px' && css('.site-header__bar', 'column-gap') === '16px'
على الموبايل القايمة في صف لوحدها تحت اللوجو @400 :: rect('.nav').top >= rect('.site-header__logo').bottom - 1 && Math.round(rect('.nav').width) === 368 && css('.nav', 'order') === '3'
اللوجو وزرار الثيم في نفس الصف @400 :: Math.abs(rect('.site-header__logo').top - rect('.theme-btn').top) < 2
روابط القايمة هدف لمس ٤٤ ومن غير خط تحت :: css('.nav__link', 'min-height') === '44px' && Math.round(rect('.nav__link').height) >= 44 && css('.nav__link', 'text-decoration-line') === 'none' && colorIs('.nav__link', 'color', '#475569') && Number(css('.nav__link', 'font-weight')) >= 600
القايمة ماتخرجش برّا الشاشة على ٣٢٠ @320 :: return $$('.nav__link').every(a => { const r = a.getBoundingClientRect(); return r.left >= -0.5 && r.right <= 320.5; }) && doc.documentElement.scrollWidth <= 320
اللوجو بنقطة بلون التمييز :: colorIs('.site-header__logo span', 'color', '#4f46e5') && Number(css('.site-header__logo', 'font-weight')) >= 800 && css('.site-header__logo', 'text-decoration-line') === 'none'
الـ hover على روابط القايمة معرّف :: /\.nav__link:hover\s*\{[^}]*background/.test(src.css)
زرار الثيم دايرة ٤٤ في النص :: Math.round(rect('.theme-btn').width) === 44 && Math.round(rect('.theme-btn').height) === 44 && css('.theme-btn', 'border-top-left-radius') === '50%' && css('.theme-btn', 'cursor') === 'pointer' && css('.theme-btn', 'display') === 'grid'
:::
:::hint
جوه `@layer components`: `.site-header__bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-2) var(--space-4); min-height: var(--header-h); padding-block: var(--space-2); }` و`.nav { order: 3; width: 100%; display: flex; flex-wrap: wrap; }`.
:::

## step: الهيرو والأزرار والأفاتار

دلوقتي الهيرو. على الموبايل عمود واحد (النص ثم الأفاتار)، والعرض الكبير هنعمله في خطوة ١٤:

```css
@layer components {
  .hero {
    padding-block: clamp(2.5rem, 8vw, 5rem);
  }

  .hero__grid {
    display: grid;
    gap: var(--space-8);
    align-items: center;
  }

  .hero__eyebrow {
    color: var(--brand-ink);
    font-weight: 700;
  }

  .hero__title {
    margin-block: var(--space-2) var(--space-4);
    font-size: clamp(2rem, 7vw, 3.5rem);
  }

  .hero__accent {
    color: var(--brand);
  }

  .hero__lead {
    max-width: 38rem;
    color: var(--muted);
    font-size: clamp(1.05rem, 2.5vw, 1.25rem);
  }

  .hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    margin-block-start: var(--space-6);
  }

  .hero__art {
    display: grid;
    place-items: center;
  }

  .avatar {
    display: grid;
    place-items: center;
    width: 160px;
    aspect-ratio: 1;
    border-radius: 50%;
    background: linear-gradient(
      135deg,
      var(--brand),
      color-mix(in srgb, var(--brand) 60%, #ec4899)
    );
    color: var(--on-brand);
    font-size: 4rem;
    font-weight: 800;
  }
}
```

وبعدين نظام **الأزرار**: كلاس أساسي `.btn` ونسختين `--primary` و`--ghost`:

```css
@layer components {
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0.6rem 1.5rem;
    border: 2px solid transparent;
    border-radius: 999px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    transition: transform 0.15s, background-color 0.2s;
  }

  .btn--primary {
    background: var(--brand);
    color: var(--on-brand);
  }

  .btn--ghost {
    border-color: var(--brand);
    background: transparent;
    color: var(--brand-ink);
  }

  /* الـ hover للأجهزة اللي فيها ماوس بس */
  @media (hover: hover) {
    .btn:hover {
      transform: translateY(-2px);
    }

    .btn--primary:hover {
      background: var(--brand-ink);
    }
  }
}
```

- **العنوان `clamp(2rem, 7vw, 3.5rem)`**: بيبدأ ٣٢ بكسل على الموبايل ويكبر لحد ٥٦.
- **الأفاتار بـ `aspect-ratio: 1`**: بتكتب العرض بس (`160px`) والارتفاع بيتحسب مربّع تلقائياً. مع `border-radius: 50%` بقى دايرة.
- **`linear-gradient` مع `color-mix`**: التدرّج بيبدأ من `--brand` وينتهي بنسخة متخلّطة منه مع الوردي، وفي الثيم الداكن هيتغيّر لوحده لأنه من المتغيّر.
- **`.btn`**: الشكل المشترك (كبسولة بحدّ شفّاف بسُمك ٢)، و`.btn--primary` بيضيف الألوان بس. **ليه الحدّ ٢ بكسل شفّاف في الأساسي؟** علشان الزرار الشفّاف (`ghost`) له حدّ ٢ ملوّن، ولو الأساسي من غير حدّ يبقى ارتفاعهم مختلف. كده الاتنين نفس المقاس بالظبط.
- **`@media (hover: hover)`**: حركة الـ hover (الارتفاع ٢ بكسل) بتتطبّق **بس** على الأجهزة اللي فيها ماوس. على الموبايل الـ hover «بيلزق» بعد اللمس وده مزعج.
- **`transition`** بخاصيتين محدّدتين (`transform` و`background-color`) مش `all`: أخف على المتصفح وأوضح.

:::tests
حشو الهيرو ٤٠ على الموبايل @400 :: css('.hero', 'padding-top') === '40px'
حشو الهيرو ٨٠ على الشاشة الكبيرة @1000 :: css('.hero', 'padding-top') === '80px'
عنوان الهيرو ٣٢ على الموبايل @400 :: css('.hero__title', 'font-size') === '32px'
عنوان الهيرو بيقف عند ٥٦ على الشاشة الكبيرة @1000 :: css('.hero__title', 'font-size') === '56px'
الهيرو grid بمسافة ٣٢ :: css('.hero__grid', 'display') === 'grid' && css('.hero__grid', 'row-gap') === '32px' && css('.hero__grid', 'align-items') === 'center'
الكلمات المميّزة والسطر التعريفي بألوانهم :: colorIs('.hero__accent', 'color', '#4f46e5') && colorIs('.hero__eyebrow', 'color', '#4338ca') && Number(css('.hero__eyebrow', 'font-weight')) >= 700
الوصف رمادي وعرضه محدود ٣٨rem @1000 :: colorIs('.hero__lead', 'color', '#475569') && Math.round(rect('.hero__lead').width) === 608
صف الأزرار فلكس بيلفّ بمسافة ١٦ :: css('.hero__actions', 'display') === 'flex' && css('.hero__actions', 'flex-wrap') === 'wrap' && css('.hero__actions', 'column-gap') === '16px' && css('.hero__actions', 'margin-top') === '24px'
الزرار الأساسي نيلي بنص أبيض وشكل كبسولة :: colorIs('.btn--primary', 'background-color', '#4f46e5') && colorIs('.btn--primary', 'color', '#ffffff') && css('.btn--primary', 'border-top-left-radius') === '999px' && css('.btn--primary', 'min-height') === '44px' && Number(css('.btn--primary', 'font-weight')) >= 700 && css('.btn--primary', 'text-decoration-line') === 'none'
الزرار الشفّاف بحدّ ٢px وخلفية شفّافة :: css('.btn--ghost', 'border-top-width') === '2px' && colorIs('.btn--ghost', 'border-top-color', '#4f46e5') && css('.btn--ghost', 'background-color') === 'rgba(0, 0, 0, 0)' && colorIs('.btn--ghost', 'color', '#4338ca')
الزرارين نفس الارتفاع :: Math.round(rect('.btn--primary').height) === Math.round(rect('.btn--ghost').height) && rect('.btn--primary').height >= 44
الانتقال على transform ولون الخلفية بس :: css('.btn', 'transition-property') === 'transform, background-color'
الـ hover جوه media (hover: hover) :: /@media\s*\(hover:\s*hover\)\s*\{[\s\S]*?\.btn:hover\s*\{[^}]*translateY\(-2px\)/.test(src.css)
الأفاتار مربّع ودايرة بتدرّج @400 :: Math.round(rect('.avatar').width) === 160 && Math.round(rect('.avatar').height) === 160 && css('.avatar', 'border-radius') === '50%' && /^linear-gradient/.test(css('.avatar', 'background-image')) && css('.avatar', 'font-size') === '64px'
الأفاتار في نص الشاشة @400 :: Math.abs((rect('.avatar').left + rect('.avatar').right) / 2 - 200) < 1
الأفاتار بـ aspect-ratio من غير ارتفاع ثابت :: /aspect-ratio:\s*1\b/.test(src.css) && !/\.avatar\s*\{[^}]*\bheight\s*:/.test(src.css)
:::
:::hint
`.hero__grid { display: grid; gap: var(--space-8); align-items: center; }` و`.hero__title { font-size: clamp(2rem, 7vw, 3.5rem); }` و`.avatar { width: 160px; aspect-ratio: 1; border-radius: 50%; }`. الأزرار: `.btn { display: inline-flex; min-height: 44px; border: 2px solid transparent; border-radius: 999px; }` والـ hover جوه `@media (hover: hover)`.
:::

## step: قسم عنّي والشرايح

الفقرة والمهارات. الشرايح (Chips) بتاخد لونها من `--brand` بـ `color-mix`:

```css
@layer components {
  .about {
    display: grid;
    gap: var(--space-6);
  }

  .about__text {
    max-width: 60ch;
    font-size: 1.1rem;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    align-content: start;
    gap: var(--space-2);
  }

  .chips__item {
    padding: 0.35rem 0.9rem;
    border: 1px solid color-mix(in srgb, var(--brand) 30%, var(--bg));
    border-radius: 999px;
    background: color-mix(in srgb, var(--brand) 12%, var(--bg));
    color: var(--brand-ink);
    font-size: 0.95rem;
    font-weight: 600;
  }
}
```

- **`.about`**: شبكة (`grid`) بعمود واحد وبينهم ٢٤ بكسل. على الديسكتوب هنخلّيها عمودين (خطوة ١٤).
- **`max-width: 60ch`**: سطر النص ماينفعش يزيد عن حوالي ٦٠ حرف. الأسطر الطويلة بتتعب العين. الوحدة `ch` هي عرض حرف «0» في الخط الحالي.
- **`.chips`**: `flex-wrap: wrap` علشان الشرايح تنزل لسطر تاني لوحدها لما الصف يتملّي. والـ `gap` ٨ بيدّي المسافات من غير margins.
- **`color-mix(in srgb, var(--brand) 12%, var(--bg))`**: «١٢٪ من لون التمييز و٨٨٪ من لون الخلفية». النتيجة نيلي باهت. **الحلو إن الخلفية بتتحسب من `--bg`**: في الثيم الداكن هتطلع نيلي غامق من غير ما نكتب سطر زيادة.
- **التباين**: نص `--brand-ink` (#4338ca) على الخلفية الباهتة فوق ٤.٥:١، وده الحد الأدنى لنص عادي حسب WCAG AA. الاختبار بيحسبه فعلاً.

:::tests
قسم عنّي: شبكة بمسافة ٢٤ :: css('.about', 'display') === 'grid' && css('.about', 'row-gap') === '24px'
الفقرة أكبر شوية وعرضها محدود :: css('.about__text', 'font-size') === '17.6px' && /max-width:\s*60ch/.test(src.css)
الشرايح فلكس بيلفّ بمسافة ٨ :: css('.chips', 'display') === 'flex' && css('.chips', 'flex-wrap') === 'wrap' && css('.chips', 'column-gap') === '8px'
شكل الشريحة كبسولة بحشو صغير :: css('.chips__item', 'border-top-left-radius') === '999px' && css('.chips__item', 'padding-top') === '5.6px' && css('.chips__item', 'padding-left') === '14.4px' && css('.chips__item', 'font-size') === '15.2px'
لون الشريحة نيلي غامق على خلفية نيلي باهتة :: colorIs('.chips__item', 'color', '#4338ca') && colorIs('.chips__item', 'background-color', '#eae9fc')
خلفية الشريحة من color-mix على متغيّر :: /\.chips__item\s*\{[^}]*color-mix\(in srgb,\s*var\(--brand\)[^}]*var\(--bg\)/.test(src.css)
التباين بين نص الشريحة وخلفيتها ٤.٥ على الأقل :: const lum = c => { const v = rgb(c).match(/\d+/g).slice(0, 3).map(n => { n /= 255; return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }; const a = lum(css('.chips__item', 'color')), b = lum(css('.chips__item', 'background-color')); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5
الشرايح بتنزل لسطرين على الموبايل @400 :: new Set($$('.chips__item').map(c => Math.round(c.getBoundingClientRect().top))).size >= 2
الشرايح جوه الشاشة على ٣٢٠ @320 :: return $$('.chips__item').every(c => { const r = c.getBoundingClientRect(); return r.left >= -0.5 && r.right <= 320.5; })
:::
:::hint
`.about { display: grid; gap: var(--space-6); }` و`.chips { display: flex; flex-wrap: wrap; gap: var(--space-2); }` و`.chips__item { border-radius: 999px; color: var(--brand-ink); background: color-mix(in srgb, var(--brand) 12%, var(--bg)); }`.
:::

## step: كروت المشاريع

الجزء اللي بيوضّح قوة Grid: **شبكة بتتأقلم لوحدها** من غير media queries، وكروت بنفس الارتفاع والرابط في آخرها:

```css
@layer components {
  .projects {
    display: grid;
    gap: var(--space-6);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  }

  .project {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--card);
    box-shadow: var(--shadow);
  }

  .project__thumb {
    display: grid;
    place-items: center;
    aspect-ratio: 16 / 9;
    background: color-mix(in srgb, var(--brand) 14%, var(--card));
    font-size: 3rem;
  }

  .project__body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-4) var(--space-6) var(--space-6);
  }

  .project__title {
    font-size: 1.2rem;
  }

  .project__text {
    color: var(--muted);
  }

  .project__link {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    min-height: 44px;
    margin-block-start: auto;
    color: var(--brand-ink);
    font-weight: 700;
    text-decoration: none;
  }

  .project__link::after {
    content: " ←";
  }

  @media (hover: hover) {
    .project {
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .project:hover {
      transform: translateY(-4px);
      box-shadow: 0 18px 36px -14px rgb(15 23 42 / 0.35);
    }

    .project__link:hover {
      text-decoration: underline;
    }
  }
}
```

- **`repeat(auto-fit, minmax(min(100%, 280px), 1fr))`**: معناها «حط أكبر عدد أعمدة بحيث كل عمود مايقلش عن ٢٨٠ بكسل». على ٤٠٠ ← عمود، وعلى ٧٠٠ ← عمودين، وعلى ١٠٠٠ ← ٣ أعمدة. ومن غير media query واحدة. (والـ `min(100%, 280px)` بتمنع العمود من تخطّي الشاشة على الموبايلات الصغيرة.)
- **`.project` فلكس بـ `column`**: الصورة فوق والجسم تحت. و`overflow: hidden` بيقصّ زوايا الصورة بنفس استدارة الكارت.
- **الكروت في الصف بتتمدّد لنفس الارتفاع** تلقائياً (الـ `align-items: stretch` الافتراضي في Grid).
- **الحيلة: `flex: 1` على `.project__body` و`margin-block-start: auto` على الرابط**. الجسم بياخد كل المساحة الفاضية، والرابط بيتزق لآخره. النتيجة: كل الروابط على **خط واحد** حتى لو الأوصاف مختلفة الطول.
- **`aspect-ratio: 16 / 9`** للصورة المصغّرة: نسبة ثابتة من غير ارتفاع ثابت.
- **`::after` بسهم**: `content: " ←"`. في RTL السهم اللي لليسار بيدلّ على «الأمام».
- **الـ hover داخل `@media (hover: hover)`** كمان: الكارت بيطلع ٤ بكسل وظلّه بيكبر.

:::tests
الشبكة auto-fit بمسافة ٢٤ :: css('.projects', 'display') === 'grid' && css('.projects', 'row-gap') === '24px' && /repeat\(\s*auto-fit\s*,\s*minmax\(\s*min\(100%,\s*280px\)\s*,\s*1fr\s*\)\s*\)/.test(src.css)
على الموبايل كارت تحت كارت @400 :: const t = $$('.project').map(p => Math.round(p.getBoundingClientRect().top)); return t[0] < t[1] && t[1] < t[2]
على عرض ٧٠٠ عمودين @700 :: const t = $$('.project').map(p => Math.round(p.getBoundingClientRect().top)); return t[0] === t[1] && t[2] > t[1]
على عرض ١٠٠٠ تلات أعمدة @1000 :: const t = $$('.project').map(p => Math.round(p.getBoundingClientRect().top)); return t[0] === t[1] && t[1] === t[2]
الكروت في الصف نفس الارتفاع @1000 :: const h = $$('.project').map(p => Math.round(p.getBoundingClientRect().height)); return h[0] === h[1] && h[1] === h[2]
الروابط كلها على خط سفلي واحد @1000 :: const b = $$('.project__link').map(a => Math.round(a.getBoundingClientRect().bottom)); return b[0] === b[1] && b[1] === b[2]
شكل الكارت حدّ وزوايا ١٦ وظل وقصّ :: css('.project', 'display') === 'flex' && css('.project', 'flex-direction') === 'column' && css('.project', 'overflow') === 'hidden' && css('.project', 'border-top-left-radius') === '16px' && colorIs('.project', 'border-top-color', '#e2e8f0') && css('.project', 'box-shadow') !== 'none'
الصورة المصغّرة ١٦ على ٩ بإيموجي كبير @1000 :: Math.abs(rect('.project__thumb').width / rect('.project__thumb').height - 16 / 9) < 0.02 && css('.project__thumb', 'font-size') === '48px'
جسم الكارت بيتمدّد وله حشو :: css('.project__body', 'flex-grow') === '1' && css('.project__body', 'padding-top') === '16px' && css('.project__body', 'padding-left') === '24px' && css('.project__body', 'padding-bottom') === '24px'
الرابط هدف لمس ٤٤ وبيبدأ من بداية الكارت @1000 :: Math.round(rect('.project__link').height) >= 44 && /start/.test(css('.project__link', 'align-self')) && Math.abs(rect('.project__link').right - (rect('.project__body').right - 24)) < 1
سهم بعد الرابط بـ pseudo-element :: getComputedStyle($('.project__link'), '::after').content.includes('←')
الـ hover للأجهزة اللي فيها ماوس بس :: /@media\s*\(hover:\s*hover\)\s*\{[\s\S]*?\.project:hover\s*\{[^}]*translateY\(-4px\)/.test(src.css)
مفيش scroll أفقي على ٣٢٠ @320 :: doc.documentElement.scrollWidth <= 320
:::
:::hint
`.projects { display: grid; gap: var(--space-6); grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }` و`.project { display: flex; flex-direction: column; overflow: hidden; }` و`.project__body { flex: 1; display: flex; flex-direction: column; }` و`.project__link { margin-block-start: auto; align-self: flex-start; }`.
:::

## step: الخط الزمني

أحلى جزء في الموقع شكلاً: خط رأسي ونقط على اللي بتمثّل الخبرات. كله بـ `::before` من غير أي عنصر زيادة في الـ HTML:

```css
@layer components {
  .timeline {
    position: relative;
    padding-inline-start: var(--space-8);
  }

  /* الخط الرأسي */
  .timeline::before {
    content: "";
    position: absolute;
    inset-block: 0;
    inset-inline-start: 7px;
    width: 2px;
    background: var(--line);
  }

  .timeline__item {
    position: relative;
    padding-block-end: var(--space-6);
  }

  .timeline__item:last-child {
    padding-block-end: 0;
  }

  /* النقطة: بتقعد على الخط بالظبط */
  .timeline__item::before {
    content: "";
    position: absolute;
    inset-block-start: 0.55rem;
    inset-inline-start: calc(-1 * var(--space-8) + 1px);
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--brand);
    box-shadow: 0 0 0 4px var(--bg);
  }

  .timeline__date {
    color: var(--brand-ink);
    font-size: 0.9rem;
    font-weight: 700;
  }

  .timeline__role {
    font-size: 1.15rem;
  }

  .timeline__text {
    color: var(--muted);
  }
}
```

- **`.timeline` بـ `position: relative`**: علشان الخط (`::before`) المطلق يتمركز بالنسبة له.
- **الخصائص المنطقية** (`padding-inline-start`, `inset-inline-start`, `inset-block`): بدل `right` و`left`. «البداية» هي اليمين في العربي واليسار في الإنجليزي. فلو غيّرت `dir` الصفحة بتتقلب كلها صح. `inset-block: 0` بتساوي `top: 0; bottom: 0`، فالخط بيمتد على طول القايمة.
- **حسبة النقطة**: القايمة ليها حشو بداية `2rem` (٣٢ بكسل). الخط على بُعد ٧ بكسل وعرضه ٢، يعني **منتصفه على ٨ بكسل**. النقطة عرضها ١٤ ومنتصفها لازم يبقى على ٨ برضه. العنصر (`li`) بيبدأ بعد الحشو، فنزيح النقطة للخلف بـ `-2rem` ونرجّعها `+1px`: يعني `calc(-1 * var(--space-8) + 1px)`. وده بيخلّي حافتها على ١ بكسل من حافة القايمة، فمنتصفها (١ + ٧) = ٨. الاختبار بيحسبها بالأرقام.
- **ليه `calc()` مع المتغيّر وماكتبناش `-31px`؟** لو غيّرت `--space-8` لقيمة تانية، النقطة تفضل على الخط تلقائياً.
- **`box-shadow: 0 0 0 4px var(--bg)`**: حلقة بلون الخلفية حوالين النقطة «بتقطع» الخط وراها، فتبان طايرة فوقه.
- **`:last-child { padding-block-end: 0 }`**: آخر عنصر مايحتاجش مسافة تحته.

:::tests
الخط الزمني position relative وحشو البداية ٣٢ :: css('.timeline', 'position') === 'relative' && css('.timeline', 'padding-right') === '32px' && css('.timeline__item', 'position') === 'relative'
الخط الرأسي عرضه ٢ على بُعد ٧ وبطول القايمة :: const l = getComputedStyle($('.timeline'), '::before'); return l.content === '""' && l.position === 'absolute' && l.width === '2px' && l.right === '7px' && l.top === '0px' && Math.abs(parseFloat(l.height) - rect('.timeline').height) < 1 && rgb(l.backgroundColor) === rgb('#e2e8f0')
النقطة ١٤ في ١٤ دايرة بلون التمييز :: const d = getComputedStyle($('.timeline__item'), '::before'); return d.content === '""' && d.position === 'absolute' && d.width === '14px' && d.height === '14px' && d.borderTopLeftRadius === '50%' && rgb(d.backgroundColor) === rgb('#4f46e5')
النقطة متوسّطة على الخط بالظبط :: const d = getComputedStyle($('.timeline__item'), '::before'), l = getComputedStyle($('.timeline'), '::before'); const pad = parseFloat(css('.timeline', 'padding-right')); return Math.abs((pad + parseFloat(d.right) + parseFloat(d.width) / 2) - (parseFloat(l.right) + parseFloat(l.width) / 2)) < 0.5
مكان النقطة محسوب من متغيّر المسافة :: /inset-inline-start:\s*calc\(\s*-1\s*\*\s*var\(--space-8\)\s*\+\s*1px\s*\)/.test(src.css)
آخر عنصر من غير مسافة تحته :: css('.timeline__item:last-child', 'padding-bottom') === '0px' && css('.timeline__item:first-child', 'padding-bottom') === '24px'
التاريخ والدور والوصف :: colorIs('.timeline__date', 'color', '#4338ca') && css('.timeline__date', 'font-size') === '14.4px' && css('.timeline__role', 'font-size') === '18.4px' && colorIs('.timeline__text', 'color', '#475569')
الخط الزمني جوه الشاشة على ٣٢٠ @320 :: rect('.timeline').right <= 320.5 && rect('.timeline').left >= -0.5 && doc.documentElement.scrollWidth <= 320
:::
:::hint
`.timeline { position: relative; padding-inline-start: var(--space-8); }` و`.timeline::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: 7px; width: 2px; }` و`.timeline__item::before { content: ""; position: absolute; inset-inline-start: calc(-1 * var(--space-8) + 1px); width: 14px; height: 14px; border-radius: 50%; }`.
:::

## step: الفورم والفوتر

الحقول بتاخد نفس نظام الألوان، وبتتمدّد بعرض الحاوية:

```css
@layer components {
  .contact {
    display: grid;
    justify-items: start;
    gap: var(--space-4);
  }

  .field {
    display: grid;
    gap: 0.35rem;
    width: 100%;
  }

  .field__label {
    font-weight: 700;
  }

  .field__input {
    width: 100%;
    min-height: 44px;
    padding: 0.6rem 0.9rem;
    border: 1px solid var(--muted);
    border-radius: 12px;
    background: var(--card);
    color: var(--text);
    resize: vertical;
  }

  .site-footer {
    padding-block: var(--space-8);
    border-block-start: 1px solid var(--line);
    color: var(--muted);
    text-align: center;
  }
}
```

- **`.contact` شبكة بـ `justify-items: start`**: كل الصفوف بتتمدّد، إلا الزرار بيفضل بمقاسه الطبيعي في البداية (اليمين). ولازم الحقل (`.field`) ياخد `width: 100%` علشان يتمدّد برغم `justify-items`.
- **`.field`**: شبكة صغيرة (ليبل فوق وحقل تحت) بمسافة `0.35rem`.
- **`.field__input`**: حدّه بلون `--muted` مش `--line`. **ليه؟** حدود الحقول لازم تبان بتباين ٣:١ على الأقل (WCAG 1.4.11). اللون الفاتح `--line` مش كفاية، وبيصلح للفواصل الزخرفية بس.
- **`min-height: 44px`**: هدف لمس مريح. و`font: inherit` من الـ reset خلّى حجم الخط ١٦ بكسل، وده كمان بيمنع iOS من تكبير الصفحة أوتوماتيك عند التركيز على الحقل (بيحصل لما الخط أقل من ١٦).
- **`resize: vertical`**: تغيير مقاس الـ `textarea` رأسياً بس، علشان ماتكسرش التخطيط بالعرض.
- **الألوان من `--card` و`--text`**: في الثيم الداكن الحقول هتتحوّل لوحدها.
- **الفوتر**: وسط، رمادي، وحدّ علوي.

:::tests
الفورم grid بمسافة ١٦ وبيبدأ من البداية :: css('.contact', 'display') === 'grid' && css('.contact', 'row-gap') === '16px' && /start/.test(css('.contact', 'justify-items'))
كل حقل: الليبل فوق والـ input بعرض كامل @400 :: rect('.field__label').bottom <= rect('.field__input').top + 1 && Math.round(rect('.field__input').width) === 368 && Math.round(rect('.field').width) === 368
الليبل عريض والمسافة بينه وبين الحقل ٥.٦ :: Number(css('.field__label', 'font-weight')) >= 700 && css('.field', 'row-gap') === '5.6px'
الحقل: ارتفاع ٤٤ وحدّ غامق وزوايا ١٢ :: css('.field__input', 'min-height') === '44px' && Math.round(rect('#c-name').height) >= 44 && css('.field__input', 'border-top-width') === '1px' && colorIs('.field__input', 'border-top-color', '#475569') && css('.field__input', 'border-top-left-radius') === '12px' && css('.field__input', 'padding-top') === '9.6px' && css('.field__input', 'padding-left') === '14.4px'
ألوان الحقل من المتغيّرات :: colorIs('.field__input', 'background-color', '#ffffff') && colorIs('.field__input', 'color', '#0f172a') && /var\(--card\)/.test(src.css)
الـ textarea بتتمدّد رأسياً بس :: css('#c-msg', 'resize') === 'vertical'
زرار الإرسال مش بيتمدّد وبيقعد في البداية :: rect('.contact > .btn').width < rect('.contact').width - 100 && Math.abs(rect('.contact > .btn').right - rect('.contact').right) < 1
الفوتر في النص ورمادي وبحدّ علوي :: css('.site-footer', 'text-align') === 'center' && colorIs('.site-footer', 'color', '#475569') && css('.site-footer', 'border-top-width') === '1px' && css('.site-footer', 'padding-top') === '32px'
الحقول على ٣٢٠ بعرض ٢٨٨ من غير scroll @320 :: doc.documentElement.scrollWidth <= 320 && Math.round(rect('.field__input').width) === 288
:::
:::hint
`.contact { display: grid; justify-items: start; gap: var(--space-4); }` و`.field { display: grid; gap: 0.35rem; width: 100%; }` و`.field__input { width: 100%; min-height: 44px; border: 1px solid var(--muted); border-radius: 12px; background: var(--card); color: var(--text); }`.
:::

## step: التصميم المتجاوب

كل اللي فات بيشتغل كويس على الموبايل. دلوقتي نحسّن الشاشات الأوسع بـ media queries **mobile-first** (`min-width`): نبدأ بالأبسط ونزوّد:

```css
@layer components {
  @media (min-width: 700px) {
    .hero__grid {
      grid-template-columns: 1.3fr 1fr;
    }

    .avatar {
      width: 220px;
    }
  }

  @media (min-width: 900px) {
    .site-header {
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .site-header__bar {
      flex-wrap: nowrap;
    }

    .nav {
      order: 0;
      width: auto;
    }

    .about {
      grid-template-columns: 1.4fr 1fr;
      align-items: start;
    }
  }
}
```

- **عند ٧٠٠**: الهيرو عمودين (`1.3fr 1fr`: النص أعرض من الأفاتار بنسبة ١.٣) والأفاتار أكبر (٢٢٠).
- **عند ٩٠٠**: الهيدر **صف واحد**، و«عنّي» عمودين.
- **ليه الهيدر لازق (`sticky`) من ٩٠٠ بس؟** على الموبايل الهيدر طالع بصفّين (حوالي ١١٠ بكسل) وده تلت الشاشة. لو لزق هياكل مساحة القراءة. على الشاشة العريضة بيبقى ٦٤ بكسل بس، وينفع يفضل ظاهر.
- **`position: sticky; top: 0`** بيخلّي الهيدر يتحرّك مع السكرول لحد ما يوصل فوق ويلزق. و`z-index: 10` علشان الكروت (اللي بتتحرّك بـ transform) ماتغطّيهوش.
- **`.nav { order: 0; width: auto }`**: بنرجّع القايمة لمكانها الطبيعي بين اللوجو والزرار.
- **الـ media queries جوه `@layer components`**: بتتحسب جزء من الطبقة، فبتكسب على القواعد اللي قبلها فيها بس بسبب إنها **بعدها** في الكود (نفس الـ specificity).
- **مفيش `max-width` في أي media query**: لو بنبني mobile-first، الاستثناءات بتتكتب بـ `min-width` بس. أسهل في القراءة.

:::tests
الموبايل أولاً: الـ media بـ min-width وبس :: /@media\s*\(min-width:\s*700px\)/.test(src.css) && /@media\s*\(min-width:\s*900px\)/.test(src.css) && !/@media[^{]*max-width/.test(src.css)
على الموبايل الهيرو عمود واحد والأفاتار تحت النص @400 :: rect('.avatar').top >= rect('.hero__text').bottom - 1 && css('.avatar', 'width') === '160px'
من ٧٠٠ الهيرو عمودين والأفاتار أكبر @700 :: rect('.hero__art').top < rect('.hero__text').bottom && css('.avatar', 'width') === '220px'
على ١٠٠٠ النص أعرض من الأفاتار بنسبة ١.٣ @1000 :: Math.abs(rect('.hero__text').width / rect('.hero__art').width - 1.3) < 0.05 && rect('.hero__art').right <= rect('.hero__text').left
الهيدر على الموبايل ساكن مش لازق @400 :: css('.site-header', 'position') === 'static' && Math.round(rect('.site-header__bar').height) > 64
الهيدر من ٩٠٠ صف واحد بارتفاع ٦٤ @1000 :: Math.round(rect('.site-header__bar').height) === 64 && css('.site-header__bar', 'flex-wrap') === 'nowrap' && css('.nav', 'order') === '0' && Math.abs((rect('.nav').top + rect('.nav').height / 2) - (rect('.site-header__logo').top + rect('.site-header__logo').height / 2)) < 2
الهيدر لازق فوق ويفضل ظاهر مع السكرول @1000 :: win.scrollTo({ top: 900, behavior: 'instant' }); await wait(80); const ok = win.scrollY > 300 && Math.round(rect('.site-header').top) === 0 && css('.site-header', 'position') === 'sticky' && css('.site-header', 'z-index') === '10'; win.scrollTo(0, 0); return ok
قسم عنّي عمودين من ٩٠٠ والمهارات من فوق @1000 :: rect('.chips').right <= rect('.about__text').left + 1 && Math.abs(rect('.chips').top - rect('.about__text').top) < 2
على الموبايل المهارات تحت الفقرة @400 :: rect('.chips').top >= rect('.about__text').bottom - 1
مفيش scroll أفقي على ٣٢٠ @320 :: doc.documentElement.scrollWidth <= 320
ولا على ٧٠٠ @700 :: doc.documentElement.scrollWidth <= 700
:::
:::hint
جوه `@layer components`: `@media (min-width: 700px) { .hero__grid { grid-template-columns: 1.3fr 1fr; } .avatar { width: 220px; } }` و`@media (min-width: 900px) { .site-header { position: sticky; top: 0; z-index: 10; } .site-header__bar { flex-wrap: nowrap; } .nav { order: 0; width: auto; } .about { grid-template-columns: 1.4fr 1fr; align-items: start; } }`.
:::

## step: الثيم الداكن

الوقت اللي بتحصد فيه تعب المتغيّرات. زرار الثيم بيشتغل بـ **checkbox مخفي** و`:has()`، من غير سطر JavaScript. أول حاجة الـ checkbox في الـ HTML. حطّه في شريط الهيدر **قبل** الـ `label`:

```html
      <input type="checkbox" id="theme-toggle" class="sr-only">
```

وفي الـ CSS، لما الـ checkbox يتفعّل نبدّل قيم المتغيّرات:

```css
/* الثيم الداكن: بنبدّل قيم المتغيّرات بس */
@layer base {
  :root:has(#theme-toggle:checked) {
    color-scheme: dark;
    --bg: #0b1020;
    --bg-alt: #101733;
    --text: #e2e8f0;
    --muted: #94a3b8;
    --line: #26304d;
    --card: #151b2e;
    --brand: #818cf8;
    --brand-ink: #a5b4fc;
    --on-brand: #0b1020;
    --shadow: 0 10px 30px -12px rgb(0 0 0 / 0.6);
  }
}
```

وبما إن الـ checkbox مخفي (`sr-only`) ومتركّز بالكيبورد، حلقة التركيز لازم تظهر على الزرار المرئي:

```css
@layer components {
  /* الـ checkbox مخفي، فحلقة التركيز بتظهر على الزرار */
  :root:has(#theme-toggle:focus-visible) .theme-btn {
    outline: 3px solid var(--brand);
    outline-offset: 3px;
  }
}
```

- **`:root:has(#theme-toggle:checked)`**: «الجذر اللي جواه checkbox متفعّل». بنكتبه على `:root` لأن المتغيّرات اللي بنبدّلها هي بتاعة الجذر، فتتوارث لكل الصفحة.
- **ليه مش بنكتب CSS للأزرار والكروت والحقول؟** لأنهم كلهم بيستخدموا `var(--bg)` و`var(--card)` و`var(--brand)`. اتبدّلت القيم، اتبدّل كل شيء. ده الفايدة الحقيقية من المتغيّرات وتصميم النظام (Design Tokens).
- **`color-scheme: dark`**: بيحوّل شريط التمرير وعناصر الفورم الافتراضية للداكن.
- **الألوان الداكنة**: مش مجرد «اقلب الأبيض أسود». اللون المميّز بيفتح (`#818cf8`) علشان يبان على الخلفية الغامقة، ولون النص عليه (`--on-brand`) بيبقى غامق.
- **التباين لازم يفضل ٤.٥:١ في الثيمين**: الاختبار بيحسبه لـ ٦ أزواج لون في الوضعين.
- **الـ checkbox جوه الهيدر** (وليس أول الـ body): علشان ترتيب التبويب يبقى سليم: رابط التخطّي أولاً، ثم اللوجو، ثم القايمة، ثم زرار الثيم.
- **ملاحظة**: لو عايز الثيم يتبع إعداد الجهاز تلقائياً، ممكن تضيف `@media (prefers-color-scheme: dark)` بنفس القيم. هنا اخترنا زرار يدوي.

:::tests
الـ checkbox جوه شريط الهيدر ومخفي بـ sr-only :: !!$('.site-header__bar > input#theme-toggle[type="checkbox"].sr-only') && $('.theme-btn').control === $('#theme-toggle')
الافتراضي فاتح :: !$('#theme-toggle').checked && colorIs('body', 'background-color', '#ffffff')
الضغط على الزرار بيبدّل الثيم :: click('.theme-btn'); const on = $('#theme-toggle').checked && colorIs('body', 'background-color', '#0b1020'); click('.theme-btn'); return on && !$('#theme-toggle').checked && colorIs('body', 'background-color', '#ffffff')
في الداكن الخلفية والنص والقسم البديل :: check('#theme-toggle'); const ok = colorIs('body', 'background-color', '#0b1020') && colorIs('body', 'color', '#e2e8f0') && colorIs('.section--alt', 'background-color', '#101733') && css('html', 'color-scheme') === 'dark'; check('#theme-toggle', false); return ok
المكوّنات بتتبع من غير CSS إضافي :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*,*::before,*::after{transition:none !important;}' })); check('#theme-toggle'); const ok = colorIs('.btn--primary', 'background-color', '#818cf8') && colorIs('.btn--primary', 'color', '#0b1020') && colorIs('.project', 'background-color', '#151b2e') && colorIs('.field__input', 'background-color', '#151b2e') && colorIs('.field__input', 'color', '#e2e8f0') && colorIs('.chips__item', 'color', '#a5b4fc') && colorIs('.site-header', 'background-color', '#0b1020'); check('#theme-toggle', false); return ok
المتغيّرات بتتبدّل على root وترجع :: const v = n => win.getComputedStyle(doc.documentElement).getPropertyValue(n).trim().toLowerCase(); const a = v('--brand'); check('#theme-toggle'); const b = v('--brand'), c = v('--line'); check('#theme-toggle', false); return a === '#4f46e5' && b === '#818cf8' && c === '#26304d' && v('--brand') === '#4f46e5'
التباين ٤.٥ على الأقل في الثيمين :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*,*::before,*::after{transition:none !important;}' })); const lum = c => { const v = rgb(c).match(/\d+/g).slice(0, 3).map(n => { n /= 255; return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }; const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }; const pairs = () => [[css('body', 'color'), css('body', 'background-color')], [css('.hero__lead', 'color'), css('body', 'background-color')], [css('.section__title', 'color'), css('.section--alt', 'background-color')], [css('.btn--primary', 'color'), css('.btn--primary', 'background-color')], [css('.chips__item', 'color'), css('.chips__item', 'background-color')], [css('.nav__link', 'color'), css('.site-header', 'background-color')]]; const light = pairs().every(p => cr(p[0], p[1]) >= 4.5); check('#theme-toggle'); const dark = pairs().every(p => cr(p[0], p[1]) >= 4.5); check('#theme-toggle', false); return light && dark
قاعدة الداكن بـ :has جوه طبقة base :: /@layer\s+base\s*\{[^{]*:root:has\(\s*#theme-toggle:checked\s*\)/.test(src.css)
حلقة التركيز على الزرار المرئي :: /:root:has\(\s*#theme-toggle:focus-visible\s*\)\s*\.theme-btn\s*\{[^}]*outline:\s*3px\s+solid/.test(src.css)
:::
:::hint
HTML: `<input type="checkbox" id="theme-toggle" class="sr-only">` قبل الـ `label`. CSS: `@layer base { :root:has(#theme-toggle:checked) { color-scheme: dark; --bg: #0b1020; --bg-alt: #101733; --text: #e2e8f0; --muted: #94a3b8; --line: #26304d; --card: #151b2e; --brand: #818cf8; --brand-ink: #a5b4fc; --on-brand: #0b1020; } }`.
:::

## step: اللمسات النهائية

آخر خطوة: الفرق بين موقع «شغّال» وموقع «محترم». الأول: حلقة التركيز لمستخدمي الكيبورد والسكرول الناعم:

```css
@layer base {
  :focus-visible {
    outline: 3px solid var(--brand);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }
}
```

ورابط التخطّي، وتعويض الهيدر اللاصق، وأنيميشن دخول الهيرو بالتتابع:

```css
@layer components {
  .skip-link {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: var(--space-4);
    z-index: 100;
    padding: 0.75rem 1.25rem;
    border-radius: 0 0 12px 12px;
    background: var(--brand);
    color: var(--on-brand);
    font-weight: 700;
    text-decoration: none;
    transform: translateY(-120%);
  }

  .skip-link:focus-visible {
    transform: none;
  }

  /* الهيدر لازق فوق، فاللينكات تقف تحته */
  @media (min-width: 900px) {
    [id] {
      scroll-margin-top: calc(var(--header-h) + 1rem);
    }
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(16px);
    }

    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .hero__text > * {
      animation: rise 0.6s ease-out both;
    }

    .hero__text > :nth-child(2) {
      animation-delay: 0.1s;
    }

    .hero__text > :nth-child(3) {
      animation-delay: 0.2s;
    }

    .hero__text > :nth-child(4) {
      animation-delay: 0.3s;
    }
  }
}
```

وأخيراً: الطباعة، وتقليل الحركة:

```css
/* الطباعة: من غير هيدر ولا فورم */
@layer utilities {
  @media print {
    .site-header,
    .skip-link,
    .hero__art,
    .contact {
      display: none;
    }

    .section {
      padding-block: 1rem;
    }
  }
}

/* اللي بيطلب تقليل الحركة: نوقف كل حاجة */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

- **`:focus-visible`**: حلقة التركيز بتظهر لمستخدم الكيبورد بس (مش لما تضغط بالماوس). **مهم: ماتكتبش `outline: none` أبداً** من غير بديل، لأن ده بيعمي مستخدمي الكيبورد. الاختبار بيتأكد إن مفيش `outline: none` في الملف.
- **رابط التخطّي**: مخفي فوق الشاشة بـ `translateY(-120%)`، وأول ما ياخد التركيز بالكيبورد (`:focus-visible`) ينزل ويظهر. مش `display: none` لأن ده بيشيله من الـ Tab.
- **`scroll-margin-top`**: لما تدوس رابط القايمة، المتصفح بيسكرول للقسم. من غير الخاصية دي الهيدر اللاصق هيغطّي عنوان القسم. بنحطها `calc(var(--header-h) + 1rem)` (٨٠ بكسل) **من ٩٠٠ بس**، لأن الهيدر مش لازق على الموبايل.
- **الحركة بالطريقة الصح (opt-in)**: السكرول الناعم وأنيميشن الدخول جوه `@media (prefers-reduced-motion: no-preference)`: يعني **ما بتشتغلش إلا لو المستخدم ماطلبش تقليل الحركة**.
- **`animation: rise 0.6s ease-out both`**: `both` بتخلّي العنصر شفّاف قبل ما يبدأ (فترة التأخير)، وتثبّته في الشكل النهائي بعد ما يخلص. والتأخير بيزيد ٠.١ ثانية لكل عنصر علشان يظهروا ورا بعض.
- **بلوك تقليل الحركة (opt-out)**: الأزرار والكروت الـ `transition` بتاعتها دايماً شغّالة. فلمن يطلب تقليل الحركة، بنوقف كل حاجة بـ `!important`. وده **الاستخدام المشروع الوحيد** لـ `!important` في المشروع (٣ مرات بالظبط). ولاحظ إنه **برّا الطبقات**: الـ `!important` غير المطبّق على طبقة بيتصرّف بشكل مختلف، فبنحطه في آخر الملف علشان يكون واضح.
- **`@media print`**: في الطباعة بنشيل الهيدر والفورم والأفاتار (ملهمش لزوم على الورق). وبنحطه في طبقة `utilities` علشان يكسب على المكوّنات.

بالخطوة دي **خلّصت المشروع**! افتحه على موبايلك وعلى الكمبيوتر، بدّل الثيم، واتنقّل بالـ Tab، وجرّب الطباعة. ده موقع حقيقي تقدر تنشره وتحط اسمك مكان «نور».

:::tests
رابط التخطّي مخفي فوق الشاشة @400 :: css('.skip-link', 'position') === 'absolute' && rect('.skip-link').bottom <= 0 && colorIs('.skip-link', 'background-color', '#4f46e5')
بيظهر لما ياخد التركيز بالكيبورد :: /\.skip-link:focus-visible\s*\{[^}]*transform:\s*none/.test(src.css)
حلقة التركيز العامة ٣px بعيدة ٣px :: /:focus-visible\s*\{[^}]*outline:\s*3px\s+solid\s+var\(--brand\)[^}]*outline-offset:\s*3px/.test(src.css)
مفيش مكان اتمسح فيه الـ outline :: !/outline\s*:\s*(none|0)\b/.test(src.css)
الروابط الداخلية بتقف تحت الهيدر اللاصق @1000 :: css('#projects', 'scroll-margin-top') === '80px' && css('#contact', 'scroll-margin-top') === '80px'
ومش بتتطبّق على الموبايل لأن الهيدر مش لازق @400 :: css('#projects', 'scroll-margin-top') === '0px'
سكرول ناعم لمن مطلبش تقليل الحركة :: css('html', 'scroll-behavior') === 'smooth' && /@media\s*\(prefers-reduced-motion:\s*no-preference\)/.test(src.css)
أنيميشن دخول الهيرو بالتتابع :: css('.hero__eyebrow', 'animation-name') === 'rise' && css('.hero__eyebrow', 'animation-fill-mode') === 'both' && css('.hero__title', 'animation-delay') === '0.1s' && css('.hero__lead', 'animation-delay') === '0.2s' && css('.hero__actions', 'animation-delay') === '0.3s'
الـ keyframes بتتحرّك من شفّاف ومنزاح لتحت :: const all = rs => [...rs].flatMap(r => [r, ...(r.cssRules ? all(r.cssRules) : [])]); const k = all([...doc.styleSheets].flatMap(s => [...s.cssRules])).find(r => r.name === 'rise'); return !!k && /opacity:\s*0/.test(k.cssText) && /translateY\(16px\)/.test(k.cssText)
اللي بيطلب تقليل الحركة: كل الحركات واقفة :: /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?animation:\s*none\s*!important[\s\S]*?transition:\s*none\s*!important/.test(src.css)
الطباعة من غير هيدر وفورم :: /@media\s+print\s*\{[\s\S]*?\.site-header[\s\S]*?\.contact[\s\S]*?display:\s*none/.test(src.css)
الـ !important بس في بلوك الحركة (٣ مرات) :: (src.css.match(/!important/g) || []).length === 3
كل القواعد في طبقات ما عدا بلوك تقليل الحركة :: const top = [...doc.styleSheets].flatMap(s => [...s.cssRules]); const out = top.filter(r => !/CSSLayer/.test(r.constructor.name)); return out.length === 1 && /prefers-reduced-motion/.test(out[0].conditionText || '')
هيكل الصفحة سليم: h1 واحد وlandmarks وكل حقل بـ label :: $$('h1').length === 1 && !!$('header') && !!$('nav[aria-label]') && !!$('main#main') && !!$('footer') && $$('.field__input').every(i => !!doc.querySelector('label[for="' + i.id + '"]'))
الصفحة كلها على ٣٢٠ من غير scroll أفقي @320 :: doc.documentElement.scrollWidth <= 320
:::
:::hint
`:focus-visible { outline: 3px solid var(--brand); outline-offset: 3px; }` في `base`. وفي `components`: `.skip-link { position: absolute; transform: translateY(-120%); }` و`.skip-link:focus-visible { transform: none; }` و`@keyframes rise` و`@media (prefers-reduced-motion: no-preference) { .hero__text > * { animation: rise 0.6s ease-out both; } }`. وفي آخر الملف بلوك `reduce` بـ `animation: none !important` و`transition: none !important` و`scroll-behavior: auto !important`.
:::
