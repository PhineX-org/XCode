---
id: register-login-page
type: project
title: صفحة تسجيل حساب ودخول
summary: بتبني صفحة دخول وإنشاء حساب في صفحة واحدة بتبويبات من CSS لوحده، وحقول بعناوين عايمة، وتحقّق بالألوان، وأنيميشن، وثيم داكن، وكل ده من غير JavaScript.
time: 75
level: متوسط
tags: css, forms, variables, has, transitions, animation, dark-mode
---

## about

هتبني صفحة **دخول وإنشاء حساب** بمستوى المواقع الحقيقية، وكلها **CSS لوحده من غير ولا سطر JavaScript**:

- كارت فيه **تبويبين** (تسجيل دخول / حساب جديد) بيتبدّلوا بـ radio مخفي.
- حقول بـ **عنوان عايم (Floating Label)**: العنوان بيبدأ جوه الحقل وبيطلع فوق لما تكتب.
- **تحقّق لحظي بالألوان**: إطار أحمر لو الإيميل غلط، وأخضر لو صح، وتلميح كلمة السر بيبقى أخضر لما تكمل ٨ حروف.
- زرار بيبقى **باهت** لحد ما الفورم تكتمل (بـ `:has(:invalid)`).
- جانب تعريفي بتدرّج لوني على الشاشات العريضة.
- أنيميشن دخول للكارت، وتحية للتقليل من الحركة.
- **ثيم داكن** بسويتش بيغيّر المتغيّرات كلها.

ده المشروع اللي بيجمع اللي اتعلمته في الوحدة: المتغيّرات والـ transitions والأنيميشن و`:has()` والـ media queries.

## skills

- فورم HTML كامل: `label` و`input` و`pattern` و`required` و`autocomplete`
- تبويبات من غير JavaScript بـ radio مخفي و`:checked ~`
- العنوان العايم بـ `:placeholder-shown` و`:focus`
- حالات التحقّق `:valid` و`:invalid` والأب بـ `:has()`
- متغيّرات CSS كنظام ألوان كامل، وثيم داكن بتغيير المتغيّرات
- transitions و`@keyframes` و`prefers-reduced-motion`
- تخطيط متجاوب بـ Grid: موبايل أولاً وبعدين عمودين

## step: الهيكل والجانب التعريفي

نبدأ بالـ HTML. هنبني الصفحة على مراحل: الأول الهيكل والجانب التعريفي (اللي هيظهر على الشاشات العريضة بس)، وبعدين الكارت. اكتب في `index.html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>X Code | الدخول وإنشاء حساب</title>
</head>
<body>
  <main class="auth">
    <aside class="brand">
      <div class="brand-inner">
        <span class="mark">X</span>
        <h2>اتعلّم البرمجة بالعربي</h2>
        <p>دروس بسيطة وتمارين بتتصحّح لوحدها ومشاريع بتبنيها بإيدك.</p>
        <ul class="perks">
          <li>دروس بالمصري</li>
          <li>تمارين فورية</li>
          <li>مشاريع من الصفر</li>
        </ul>
      </div>
    </aside>
    <!-- هنا هنضيف الكارت في الخطوات الجاية -->
  </main>
</body>
</html>
```

- `<main class="auth">` هو الحاوية العامة للصفحة. هتبقى **Grid**: على الموبايل عنصر واحد (الكارت)، وعلى الديسكتوب عمودين.
- `<aside class="brand">` هو الجانب التعريفي: شعار `X` وعنوان وجملة وقايمة ٣ مميزات. الـ `aside` معناه «محتوى جانبي»، وده بالظبط دوره هنا.
- `.brand-inner` صندوق جوّاه بنتحكم في عرضه بعدين.
- لسه مفيش CSS، فالصفحة هتظهر بشكل المتصفح الافتراضي.

:::tests
الملف بيبدأ بـ DOCTYPE وفيه lang و dir و viewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان للصفحة :: txt('title').length >= 8
فيه main.auth جواه aside.brand وجواه brand-inner :: !!$('body > main.auth > aside.brand > .brand-inner')
العلامة X وعنوان ووصف :: txt('.brand-inner > .mark') === 'X' && txt('.brand-inner > h2').length >= 8 && txt('.brand-inner > p').length >= 20
قايمة المميزات فيها ٣ عناصر :: $$('.brand-inner > ul.perks > li').length === 3
:::
:::hint
جوه `body` حط `main class="auth"` وجواه `aside class="brand"` وجواه `div class="brand-inner"` فيه `span class="mark"` و`h2` و`p` و`ul class="perks"` بـ ٣ `li`.
:::

## step: الكارت وفورم الدخول

دلوقتي قلب الصفحة: الكارت (`section.panel`). جواه:

1. **زرارين radio مخفيين** (واحد لكل تبويب).
2. شريط التبويب (`.tabs`) فيه label لكل تبويب.
3. فورم الدخول.

حطّه **بعد** `</aside>` وجوه `<main>`:

```html
    <section class="panel">
      <input type="radio" name="tab" id="tab-login" class="tab-input" checked>
      <input type="radio" name="tab" id="tab-signup" class="tab-input">

      <div class="tabs">
        <label for="tab-login">تسجيل دخول</label>
        <label for="tab-signup">حساب جديد</label>
      </div>

      <form class="form form-login" action="#">
        <h1>أهلاً بعودتك</h1>
        <p class="sub">سجّل دخولك وكمّل من آخر درس وقفت عنده.</p>

        <div class="field">
          <input type="email" id="l-email" placeholder=" "
                 autocomplete="email" required>
          <label for="l-email">البريد الإلكتروني</label>
        </div>

        <div class="field">
          <input type="password" id="l-pass" placeholder=" "
                 autocomplete="current-password" required>
          <label for="l-pass">كلمة السر</label>
        </div>

        <button class="btn" type="submit">دخول</button>
      </form>
      <!-- فورم الحساب الجديد هيتضاف هنا في الخطوة الجاية -->
    </section>
```

الحاجات المهمة هنا:

- **الـ radio قبل الـ tabs والفورمين** في نفس الأب. ده شرط علشان نقدر نكتب في CSS `#tab-login:checked ~ .form-signup` (العلامة `~` معناها «الأخ اللي جاي بعد»). الأول `checked` علشان الصفحة تفتح على تبويب الدخول.
- كل `label` في `.tabs` فيه `for` بيشاور على الـ radio بتاعه. فدوسة على الـ label بتعلّم الـ radio.
- **ترتيب الحقل: الـ `input` الأول وبعده الـ `label`.** عكس العادة! علشان نقدر نستخدم `input:focus + label` (الأخ اللي بعد) في العنوان العايم.
- **`placeholder=" "`** (مسافة واحدة): مش لإظهار نص، لكن علشان الـ CSS يعرف الحقل فاضي ولا فيه كلام عن طريق `:placeholder-shown`. من غيره الحيلة مش هتشتغل.
- `autocomplete` بيساعد المتصفح يملى الإيميل وكلمة السر لوحده. (`current-password` للدخول، و`new-password` للتسجيل.)

:::tests
فيه section.panel بعد الجانب التعريفي :: !!$('main.auth > aside.brand + section.panel')
زرارين radio بنفس الاسم والأول معلّم :: $$('.panel > input.tab-input[type="radio"][name="tab"]').length === 2 && $('#tab-login').checked && !$('#tab-signup').checked
الـ radio قبل الـ tabs والفورم (علشان العلامة ~) :: !!$('#tab-login ~ .tabs') && !!$('#tab-signup ~ form.form-login')
الـ labels مربوطة بالـ radios :: $$('.tabs > label').map(l => l.getAttribute('for')).join() === 'tab-login,tab-signup'
فورم الدخول فيه عنوان وجملة :: txt('.form-login > h1').length >= 5 && txt('.form-login > p.sub').length >= 15
حقلين، والـ input قبل الـ label ومربوطين :: $$('.form-login .field').length === 2 && $$('.form-login .field').every(f => f.firstElementChild.tagName === 'INPUT' && f.lastElementChild.tagName === 'LABEL' && f.lastElementChild.htmlFor === f.firstElementChild.id)
الـ placeholder مسافة واحدة وكل حقل إجباري :: $$('.form-login input').every(i => i.getAttribute('placeholder') === ' ' && i.required)
أنواع الحقول وـ autocomplete :: $('#l-email').type === 'email' && $('#l-pass').type === 'password' && $('#l-pass').autocomplete === 'current-password'
زرار الدخول :: txt('.form-login > button.btn[type="submit"]').length >= 3
:::
:::hint
`section.panel` فيه بالترتيب: radioين، و`div.tabs` فيه labelين، وبعدين `form.form.form-login` فيه `h1` و`p.sub` وحقلين (`div.field` فيه `input` وبعده `label`) وزرار `button.btn`.
:::

## step: فورم الحساب الجديد

فورم التسجيل بيجي **بعد** فورم الدخول وقبل `</section>` مباشرة. فيه ٣ حقول وتلميح وموافقة على الشروط:

```html
      <form class="form form-signup" action="#">
        <h1>ابدأ مجاناً</h1>
        <p class="sub">حساب واحد يفتحلك كل الكورسات والمشاريع.</p>

        <div class="field">
          <input type="text" id="s-name" placeholder=" "
                 autocomplete="name" pattern=".{3,}" required>
          <label for="s-name">الاسم</label>
        </div>

        <div class="field">
          <input type="email" id="s-email" placeholder=" "
                 autocomplete="email" required>
          <label for="s-email">البريد الإلكتروني</label>
        </div>

        <div class="field">
          <input type="password" id="s-pass" placeholder=" "
                 autocomplete="new-password" pattern=".{8,}" required>
          <label for="s-pass">كلمة السر</label>
          <small class="hint">٨ حروف على الأقل</small>
        </div>

        <label class="terms">
          <input type="checkbox" required>
          موافق على الشروط وسياسة الخصوصية
        </label>

        <button class="btn" type="submit">إنشاء الحساب</button>
      </form>
```

- **`pattern=".{3,}"`**: تعبير نمطي معناه «أي حروف، ٣ أو أكتر». بيخلّي الحقل `:invalid` لحد ما تكتب ٣ حروف. نفس الفكرة لكلمة السر بـ `.{8,}` (٨ أو أكتر).
- ليه `pattern` مش `minlength`؟ لأن `minlength` مبيتفحصش إلا لما المستخدم **يكتب بإيده**، لكن `pattern` بيشتغل دايماً.
- `<small class="hint">` تلميح تحت كلمة السر. هنخليه أخضر لما الكلمة تبقى صح.
- `label.terms` بتلفّ الـ checkbox والنص مع بعض: الدوس على النص بيعلّم الـ checkbox. وهو `required` فمحدش يسجّل من غير ما يوافق.

:::tests
فورم الحساب الجديد بعد فورم الدخول :: !!$('.panel > .form-login + .form-signup')
٣ حقول بأنواعها :: $$('.form-signup .field').length === 3 && $('#s-name').type === 'text' && $('#s-email').type === 'email' && $('#s-pass').type === 'password'
كلها إجبارية وفيها pattern للاسم وكلمة السر :: $$('.form-signup .field input').every(i => i.required) && $('#s-name').pattern === '.{3,}' && $('#s-pass').pattern === '.{8,}'
الـ label بعد الـ input ومربوط بيه :: $$('.form-signup .field').every(f => !!f.querySelector('input + label') && f.querySelector('label').htmlFor === f.querySelector('input').id)
تلميح كلمة السر :: txt('#s-pass ~ small.hint').length >= 5
الموافقة على الشروط :: !!$('.form-signup > label.terms > input[type="checkbox"][required]')
زرار إنشاء الحساب :: txt('.form-signup > button.btn[type="submit"]').length >= 5
مفيش id مكرّر :: new Set($$('[id]').map(e => e.id)).size === $$('[id]').length
الكارت فيها فورمين بس :: $$('.panel > form').length === 2
:::
:::hint
نفس شكل فورم الدخول: `h1` و`p.sub` وـ `div.field` لكل حقل (`input` وبعده `label`)، وبعد كلمة السر `small.hint`، ثم `label.terms` فيه checkbox و`button.btn`.
:::

## step: ربط الـ CSS ونظام الألوان

خلّصنا الـ HTML. دلوقتي التنسيق، ونبدأ بالأساس: **متغيّرات الألوان**. اربط الملف في `<head>`:

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css` اكتب:

```css
:root {
  --bg: #eef2ff;
  --card: #ffffff;
  --text: #0f172a;
  --muted: #64748b;
  --line: #cbd5e1;
  --brand: #4f46e5;
  --brand-2: #7c3aed;
  --danger: #ef4444;
  --ok: #16a34a;
  --radius: 14px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Segoe UI", Tahoma, Arial, sans-serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
}
```

- كل ألوان الصفحة **متخزّنة في متغيّرات**: الخلفية والكارت والنص والرمادي والخط والنيلي والأحمر والأخضر. وبعد كده أي مكان بيقول `var(--brand)` بدل ما يكرر `#4f46e5`.
- ليه ده مهم؟ لأن الثيم الداكن في آخر المشروع هيكون **تبديل ٥ متغيّرات** بس، من غير ما نلمس ولا قاعدة تانية.
- `* { box-sizing: border-box; }` علشان الـ `padding` والحدّ يتحسبوا جوه العرض (متعلّمينها في الـ Box Model).
- `body` من غير margin، وخط واضح، ولونه وخلفيته من المتغيّرات.

:::tests
فيه link بيربط ملف style.css :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main)
المتغيّرات معرّفة على root :: win.getComputedStyle(doc.documentElement).getPropertyValue('--brand').trim().toLowerCase() === '#4f46e5' && win.getComputedStyle(doc.documentElement).getPropertyValue('--radius').trim() === '14px'
عشرة متغيّرات على الأقل :: (src.css.match(/--[a-z0-9-]+\s*:/g) || []).length >= 10
الـ body من غير margin وبخط واضح :: css('body', 'margin-top') === '0px' && /Segoe|Tahoma|Arial/.test(css('body', 'font-family'))
لون النص والخلفية من المتغيّرات :: colorIs('body', 'color', '#0f172a') && colorIs('body', 'background-color', '#eef2ff')
استخدمت var(--text) و var(--bg) :: /var\(--text\)/.test(src.css) && /var\(--bg\)/.test(src.css)
الـ border-box للكل :: css('.panel', 'box-sizing') === 'border-box' && css('.field', 'box-sizing') === 'border-box'
:::
:::hint
عرّف المتغيّرات في `:root { ... }` بشرطتين قبل كل اسم (`--brand`)، واستخدم `var(--text)` في الـ `body`.
:::

## step: تخطيط الصفحة (موبايل أولاً)

نبدأ **للموبايل**: الكارت في نص الشاشة، والجانب التعريفي مخفي (مفيش مكان ليه على شاشة صغيرة):

```css
.auth {
  display: grid;
  place-items: center;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 24px 16px;
}

.brand {
  display: none;
}
```

- `.auth` Grid وبـ `place-items: center` الكارت بيتوسّط **أفقياً ورأسياً** في سطرين.
- `min-height: 100vh` وبعدها `min-height: 100dvh`: سطرين لنفس الخاصية. المتصفح القديم اللي مبيفهمش `dvh` بيتجاهل التاني ويفضل على `vh`، والحديث بياخد التاني (اللي بيراعي شريط العنوان في الموبايل). دي حيلة **fallback** معروفة.
- `.brand { display: none }`: هنظهره في الخطوة ١٣ بـ media query.

:::tests
الـ auth شبكة وفي النص :: css('.auth', 'display') === 'grid' && css('.auth', 'place-items') === 'center'
الارتفاع الأدنى بارتفاع الشاشة مع fallback :: /min-height:\s*100vh/.test(src.css) && /min-height:\s*100dvh/.test(src.css)
حشو الصفحة 24px 16px :: css('.auth', 'padding-top') === '24px' && css('.auth', 'padding-left') === '16px'
الجانب التعريفي مخفي على الموبايل :: css('.brand', 'display') === 'none'
:::
:::hint
`.auth { display: grid; place-items: center; min-height: 100vh; min-height: 100dvh; padding: 24px 16px; }` و`.brand { display: none; }`.
:::

## step: شكل الكارت

الكارت أبيض بحواف مدوّرة وظل، وعرضه مرن:

```css
.panel {
  width: min(100%, 440px);
  padding: 28px 24px;
  background: var(--card);
  border-radius: 20px;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.12);
}

.form h1 {
  margin: 0 0 4px;
  font-size: 1.6rem;
  line-height: 1.3;
}

.sub {
  margin: 0 0 20px;
  color: var(--muted);
}
```

- **`width: min(100%, 440px)`**: العرض ١٠٠٪ على الموبايل، ومايزيدش عن ٤٤٠ على الشاشة الكبيرة. حاوية متجاوبة في سطر واحد من غير media query.
- الخلفية `var(--card)` من المتغيّرات.
- `.form h1` و`.sub`: عنوان الفورم والجملة الرمادية تحته.

:::tests
الكارت أبيض بأركان 20px وظل :: colorIs('.panel', 'background-color', '#ffffff') && css('.panel', 'border-top-left-radius') === '20px' && css('.panel', 'box-shadow') !== 'none'
حشو الكارت 28px 24px :: css('.panel', 'padding-top') === '28px' && css('.panel', 'padding-left') === '24px'
على الموبايل الكارت بعرض الشاشة ناقص الحشو @400 :: Math.round(rect('.panel').width) === 368
على الشاشة العريضة الكارت 440 @1000 :: Math.round(rect('.panel').width) === 440
الكارت في نص الصفحة أفقياً @1000 :: Math.abs((rect('.panel').left + rect('.panel').right) / 2 - doc.documentElement.clientWidth / 2) < 1.5
عنوان الفورم 1.6rem :: css('.form h1', 'font-size') === '25.6px' && css('.form h1', 'margin-bottom') === '4px'
الجملة الفرعية رمادية :: colorIs('.sub', 'color', '#64748b') && css('.sub', 'margin-bottom') === '20px'
الخلفية من المتغيّر --card :: /var\(--card\)/.test(src.css)
:::
:::hint
`.panel { width: min(100%, 440px); padding: 28px 24px; background: var(--card); border-radius: 20px; box-shadow: ... }`.
:::

## step: شريط التبويب

نصمّم التبويبين. كل واحد فيه خط تحتاني بيظهر على التبويب الفعّال. هنعمل الخط بـ `::after` وهو **مختفي** (`scaleX(0)`) وبعدين نكبّره في الخطوة الجاية:

```css
.tabs {
  display: flex;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--line);
}

.tabs label {
  position: relative;
  flex: 1;
  padding: 10px 0;
  text-align: center;
  font-weight: 700;
  color: var(--muted);
  cursor: pointer;
  transition: color 0.25s;
}

.tabs label::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: -1px;
  height: 3px;
  background: var(--brand);
  border-radius: 3px 3px 0 0;
  transform: scaleX(0);
  transition: transform 0.25s ease-out;
}
```

- `.tabs` فلكس والتبويبين بـ `flex: 1` (نفس العرض)، وتحتهم خط رفيع بلون `--line`.
- الـ `label` بـ `position: relative` علشان الـ `::after` يتحط بالنسبة ليه.
- الـ `::after`: خط بعرض التبويب كله (`inset-inline: 0` يعني يمين وشمال صفر) وارتفاعه ٣ بكسل، ملزوق في أسفل الشريط (`bottom: -1px` علشان يغطّي خط الشريط الرفيع).
- **`transform: scaleX(0)`**: عرضه صفر، يعني مختفي. وفي الخطوة الجاية لما نخليه `scaleX(1)` هيتمدّد من النص بنعومة بسبب الـ `transition`.
- الـ `transition` على اللون وعلى الـ `transform`.

:::tests
شريط التبويب فلكس وتحته خط رفيع :: css('.tabs', 'display') === 'flex' && css('.tabs', 'border-bottom-width') === '1px' && colorIs('.tabs', 'border-bottom-color', '#cbd5e1')
التبويبين بنفس العرض :: Math.abs(rect('.tabs label:nth-child(1)').width - rect('.tabs label:nth-child(2)').width) < 1
نص التبويب في النص وسميك ورمادي :: css('.tabs label', 'text-align') === 'center' && Number(css('.tabs label', 'font-weight')) >= 700 && colorIs('.tabs label', 'color', '#64748b')
مؤشر إيد على التبويب :: css('.tabs label', 'cursor') === 'pointer'
الخط التحتاني (after) مخفي بـ scaleX(0) :: getComputedStyle($('.tabs label'), '::after').content === '""' && getComputedStyle($('.tabs label'), '::after').transform === 'matrix(0, 0, 0, 1, 0, 0)'
سمك الخط 3px بلون البراند :: getComputedStyle($('.tabs label'), '::after').height === '3px' && rgb(getComputedStyle($('.tabs label'), '::after').backgroundColor) === rgb('#4f46e5')
الانتقال 0.25 ثانية على التبويب وعلى الخط :: parseFloat(css('.tabs label', 'transition-duration')) === 0.25 && parseFloat(getComputedStyle($('.tabs label'), '::after').transitionDuration) === 0.25
:::
:::hint
`.tabs label::after` لازم يكون فيه `content: ""` و`position: absolute` و`transform: scaleX(0)`. و`.tabs label` فيه `position: relative`.
:::

## step: تبديل التبويبات بدون JavaScript

دلوقتي السحر. نخبّي الـ radio ونخلّي حالته (`:checked`) هي اللي تتحكم في كل حاجة:

```css
.tab-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

#tab-login:checked ~ .tabs label[for="tab-login"],
#tab-signup:checked ~ .tabs label[for="tab-signup"] {
  color: var(--brand);
}

#tab-login:checked ~ .tabs label[for="tab-login"]::after,
#tab-signup:checked ~ .tabs label[for="tab-signup"]::after {
  transform: scaleX(1);
}

#tab-login:checked ~ .form-signup,
#tab-signup:checked ~ .form-login {
  display: none;
}

#tab-login:focus-visible ~ .tabs label[for="tab-login"],
#tab-signup:focus-visible ~ .tabs label[for="tab-signup"] {
  outline: 3px solid #a5b4fc;
  outline-offset: -3px;
}
```

- **`.tab-input`**: مخفي بـ `opacity: 0` (مش `display: none`، علشان الكيبورد وقارئ الشاشة يفضلوا يشتغلوا عليه).
- التبويب الفعّال (اللي الـ radio بتاعه `:checked`): لونه نيلي، والخط بتاعه `scaleX(1)` فيتمدّد.
- **`#tab-login:checked ~ .form-signup { display: none }`**: لو تبويب الدخول مختار، اخفي فورم التسجيل. والعكس بالعكس. هي دي كل حكاية التبويبات: **حالة محفوظة في radio، وCSS بيقراها**.
- آخر قاعدة **`:focus-visible`** علشان مستخدم الكيبورد (بيتنقل بالأسهم بين الـ radio) يشوف حلقة على التبويب اللي واقف عليه.

جرّب دلوقتي تدوس على «حساب جديد».

:::tests
الـ radio مخفي :: css('.tab-input', 'opacity') === '0' && css('.tab-input', 'position') === 'absolute'
تبويب الدخول هو المفتوح: فورمه ظاهرة والتانية مخفية :: css('.form-login', 'display') !== 'none' && css('.form-signup', 'display') === 'none'
التبويب الفعّال لونه نيلي وخطه ظاهر :: colorIs('.tabs label[for="tab-login"]', 'color', '#4f46e5') && getComputedStyle($('.tabs label[for="tab-login"]'), '::after').transform === 'matrix(1, 0, 0, 1, 0, 0)'
التبويب التاني رمادي وخطه متقلّص :: colorIs('.tabs label[for="tab-signup"]', 'color', '#64748b') && getComputedStyle($('.tabs label[for="tab-signup"]'), '::after').transform === 'matrix(0, 0, 0, 1, 0, 0)'
لما نختار حساب جديد الفورمين بيتبدّلوا :: check('#tab-signup', true); return css('.form-signup', 'display') !== 'none' && css('.form-login', 'display') === 'none'
والتبويب الفعّال بيتغيّر :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); return colorIs('.tabs label[for="tab-signup"]', 'color', '#4f46e5') && colorIs('.tabs label[for="tab-login"]', 'color', '#64748b')
فيه قاعدة تركيز الكيبورد للتبويبين :: /tab-login:focus-visible/.test(src.css) && /tab-signup:focus-visible/.test(src.css)
:::
:::hint
`#tab-login:checked ~ .form-signup, #tab-signup:checked ~ .form-login { display: none; }` وللتبويب الفعّال: `#tab-login:checked ~ .tabs label[for="tab-login"]` (والـ `::after` بتاعه).
:::

## step: شكل الحقول

الحقول: صندوق بإطار فيه الـ `input`، والـ `label` **فوقه** (متثبّتة جواه) كأنها placeholder:

```css
.field {
  position: relative;
  margin-bottom: 16px;
}

.field input {
  width: 100%;
  padding: 22px 14px 8px;
  font: inherit;
  color: var(--text);
  background: transparent;
  border: 2px solid var(--line);
  border-radius: var(--radius);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.field label {
  position: absolute;
  top: 14px;
  right: 14px;
  color: var(--muted);
  pointer-events: none;
  transform-origin: right top;
  transition: transform 0.2s, color 0.2s;
}
```

- `.field` بـ `position: relative` علشان الـ label (absolute) تتحط جواه.
- الـ `input`: عرضه ١٠٠٪، وحشو فوق **كبير** (`22px`) علشان نسيب مكان للـ label لما تطلع، وإطار ٢ بكسل بلون `--line` وأركان مدوّرة. `outline: none` علشان هنعمل focus مخصوص بدل الافتراضي. و`font: inherit` علشان الحقل ياخد خط الصفحة (الـ input بياخد خط النظام بشكل افتراضي).
- الـ `label`: `position: absolute` فوق يمين جوه الحقل، ومبتاخدش دوسات (`pointer-events: none`) علشان الضغط ينزل على الـ input اللي تحتها.
- **`transform-origin: right top`**: لما الـ label تصغّر، تصغر ناحية اليمين-فوق (الصفحة عربي) فتفضل ملزوقة في ركنها.
- الـ transitions على الإطار والظل (للـ input) وعلى الـ transform واللون (للـ label).

:::tests
الحقل relative ومسافة 16px تحته :: css('.field', 'position') === 'relative' && css('.field', 'margin-bottom') === '16px'
الإدخال بعرض الحقل كله :: Math.round(rect('.form-login input').width) === Math.round(rect('.form-login .field').width)
حشو الإدخال 22px 14px 8px :: css('.field input', 'padding-top') === '22px' && css('.field input', 'padding-right') === '14px' && css('.field input', 'padding-bottom') === '8px'
حدّ الإدخال 2px رمادي وأركان 14px :: css('.field input', 'border-top-width') === '2px' && colorIs('.field input', 'border-top-color', '#cbd5e1') && css('.field input', 'border-top-left-radius') === '14px'
خلفية شفافة ومن غير outline وبخط الصفحة :: css('.field input', 'background-color') === 'rgba(0, 0, 0, 0)' && css('.field input', 'outline-style') === 'none' && css('.field input', 'font-family') === css('body', 'font-family')
الـ label متثبّتة فوق يمين جوه الحقل :: css('.field label', 'position') === 'absolute' && Math.round(rect('.form-login label').top - rect('.form-login .field').top) === 14 && Math.round(rect('.form-login .field').right - rect('.form-login label').right) === 14
الـ label مبتاخدش دوسات ولونها رمادي :: css('.field label', 'pointer-events') === 'none' && colorIs('.field label', 'color', '#64748b')
نقطة ارتكاز الـ label من فوق اليمين :: parseFloat(css('.field label', 'transform-origin').split(' ')[0]) > 0 && css('.field label', 'transform-origin').split(' ')[1] === '0px'
الانتقالات على الإدخال والـ label :: /border-color/.test(css('.field input', 'transition-property')) && /box-shadow/.test(css('.field input', 'transition-property')) && /transform/.test(css('.field label', 'transition-property'))
:::
:::hint
`.field { position: relative; }`، والـ `input` بحشو `22px 14px 8px` وحدّ `2px solid var(--line)`، والـ `label` بـ `position: absolute; top: 14px; right: 14px; pointer-events: none;`.
:::

## step: العنوان العايم وإطار التركيز

الجزء الممتع. لما المستخدم **يدوس في الحقل أو يكتب** فيه، العنوان يطلع لفوق ويصغّر:

```css
.field input:focus {
  border-color: var(--brand);
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.15);
}

.field input:focus + label,
.field input:not(:placeholder-shown) + label {
  transform: translateY(-9px) scale(0.78);
}

.field input:focus + label {
  color: var(--brand);
}
```

- **`input:focus + label`**: الـ label اللي بعد الـ input اللي في focus (وعلشان كده رتّبناهم input ثم label!).
- **`input:not(:placeholder-shown) + label`**: الـ label اللي بعد input **فيه كلام**. `:placeholder-shown` بتتطابق لما الـ placeholder ظاهر (يعني الحقل فاضي)، وبما إن الـ placeholder مسافة، الحيلة دي شغّالة، و`:not()` بتعكسها: الحقل مش فاضي.
- اتجمّعوا في قاعدة واحدة بفاصلة: الحالتين ليهم نفس الشكل (`translateY(-9px) scale(0.78)`): ترتفع ٩ بكسل وتصغر لـ ٧٨٪.
- لو الحقل **مفيهوش كلام ومش في focus**، العنوان بيرجع مكانه تلقائياً، والـ transition اللي كتبناه في الخطوة اللي فاتت بيخلّي الحركة ناعمة.
- إطار الـ focus: لون نيلي مع **هالة** (`box-shadow` بدون blur) حوالين الحقل: دي بدل الـ outline الافتراضي اللي شلناه.

جرّب تكتب في الحقل وشوف العنوان وهو بيطلع.

:::tests
قاعدة focus بإطار نيلي وهالة :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /^\.field input:focus$/.test((r.selectorText || '').trim()) && /border-color:\s*var\(--brand\)/.test(r.cssText) && /0(px)? 0(px)? 0(px)? 4px/.test(r.style.boxShadow))
لما نكتب في الحقل العنوان بيطلع ويصغر :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); type('#l-email', 'a'); const m = new DOMMatrix(css('.form-login label', 'transform')); return Math.abs(m.a - 0.78) < 0.01 && Math.round(m.f) === -9
ولما الحقل يفضى العنوان يرجع :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); type('#l-email', 'a'); type('#l-email', ''); return css('.form-login label', 'transform') === 'none'
لون العنوان نيلي وقت الـ focus :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /^\.field input:focus \+ label$/.test((r.selectorText || '').trim()) && r.style.color === 'var(--brand)')
استخدمت :not(:placeholder-shown) :: /:not\(:placeholder-shown\)\s*\+\s*label/.test(src.css)
:::
:::hint
`.field input:focus + label, .field input:not(:placeholder-shown) + label { transform: translateY(-9px) scale(0.78); }` والعلامة `+` معناها «الأخ اللي بعده مباشرةً».
:::

## step: التحقّق بالألوان

دلوقتي الفورم تتفاعل مع الصح والغلط **لحظياً** من غير JavaScript:

```css
.field input:not(:placeholder-shown):invalid {
  border-color: var(--danger);
}

.field input:not(:placeholder-shown):valid {
  border-color: var(--ok);
}

.hint {
  display: block;
  margin: 4px 4px 0;
  font-size: 0.85rem;
  color: var(--muted);
}

.field:has(input:valid) .hint {
  color: var(--ok);
}
```

- **`:invalid`** و**`:valid`**: حالات بيحسبها المتصفح لوحده من `required` و`type="email"` و`pattern`.
- ليه `:not(:placeholder-shown)` قبلهم؟ علشان **متخوّفش المستخدم بإطار أحمر والحقل لسه فاضي** (قبل ما يكتب حاجة). الإطار الأحمر أو الأخضر بيظهر **بعد** ما يكتب.
- التلميح `.hint` رمادي افتراضياً.
- وهنا **`:has()`**: `.field:has(input:valid) .hint` معناها «التلميح اللي جوه حقل **جواه** input صحيح». فلما كلمة السر تتخطّى ٨ حروف، التلميح بيتحوّل لأخضر. من غير JavaScript، ومن غير class إضافية.

جرّب تكتب في الإيميل «abc» (أحمر) وبعدين «a@b.com» (أخضر).

:::tests
الحقل الفاضي حدّه عادي :: colorIs('#s-pass', 'border-top-color', '#cbd5e1')
كلمة سر قصيرة: الحدّ أحمر :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); type('#s-pass', 'abc'); return colorIs('#s-pass', 'border-top-color', '#ef4444')
كلمة سر ٨ حروف: الحدّ والتلميح أخضر :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); type('#s-pass', '12345678'); return colorIs('#s-pass', 'border-top-color', '#16a34a') && colorIs('.hint', 'color', '#16a34a')
والتلميح يرجع رمادي لو الكلمة قصرت :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); type('#s-pass', 'abc'); return colorIs('.hint', 'color', '#64748b')
إيميل غلط أحمر وإيميل صح أخضر :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); type('#s-email', 'abc'); const bad = colorIs('#s-email', 'border-top-color', '#ef4444'); type('#s-email', 'a@b.co'); return bad && colorIs('#s-email', 'border-top-color', '#16a34a')
شكل التلميح :: css('.hint', 'display') === 'block' && css('.hint', 'font-size') === '13.6px'
استخدمت :has لتلوين التلميح :: /\.field:has\(input:valid\)\s*\.hint/.test(src.css)
:::
:::hint
`.field input:not(:placeholder-shown):invalid { border-color: var(--danger); }` وبعده `:valid` بالأخضر، و`.field:has(input:valid) .hint { color: var(--ok); }`.
:::

## step: الأزرار والموافقة

الزرار الأساسي بتدرّج، وبيتفاعل مع الماوس، وبيبقى **باهت** لحد ما الفورم تكمل:

```css
.btn {
  display: block;
  width: 100%;
  padding: 13px;
  font: inherit;
  font-weight: 700;
  color: #ffffff;
  background: linear-gradient(135deg, var(--brand), var(--brand-2));
  border: 0;
  border-radius: var(--radius);
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.2s, opacity 0.2s;
}

.btn:hover {
  box-shadow: 0 10px 20px rgba(79, 70, 229, 0.35);
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0);
}

.form:has(:invalid) .btn {
  opacity: 0.55;
  cursor: not-allowed;
}

.terms {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 16px;
  font-size: 0.95rem;
}

.terms input {
  width: 18px;
  height: 18px;
  accent-color: var(--brand);
}
```

- `.btn`: زرار بعرض الفورم كله، بتدرّج من `--brand` لـ `--brand-2`، من غير حدّ.
- **`:hover`**: بيطلع ٢ بكسل (`translateY(-2px)`) وبيتحط تحته ظل ملوّن. و**`:active`** (لما تدوس) بيرجع مكانه فتحس إنه «اتضغط».
- **`.form:has(:invalid) .btn`**: «الزرار اللي جوه فورم **فيها أي حقل غلط**» بيبقى باهت (`opacity: 0.55`) ومؤشر الماوس «ممنوع». أول ما كل الحقول تتظبط، الباهت بيروح. (الزرار لسه بيشتغل لو دوست عليه، والمتصفح هو اللي بيمنع الإرسال ويقول للمستخدم إيه الغلط، ده تحسين بصري بس.)
- `.terms`: صف فلكس فيه الـ checkbox والنص، و`accent-color` بيلوّن الـ checkbox بلون البراند من غير أي شغل زيادة.

:::tests
الزرار بعرض الفورم كله :: css('.form-login .btn', 'display') === 'block' && Math.round(rect('.form-login .btn').width) === Math.round(rect('.form-login').width)
خلفية متدرّجة ونص أبيض سميك من غير حدّ :: /linear-gradient/.test(css('.btn', 'background-image')) && colorIs('.btn', 'color', '#ffffff') && Number(css('.btn', 'font-weight')) >= 700 && css('.btn', 'border-top-width') === '0px'
أركان الزرار 14px ومؤشر إيد :: css('.btn', 'border-top-left-radius') === '14px' && [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => (r.selectorText || '').trim() === '.btn' && r.style.cursor === 'pointer')
الانتقال على transform وبوكس شادو وopacity :: ['transform', 'box-shadow', 'opacity'].every(p => css('.btn', 'transition-property').includes(p))
الـ hover بيرفع الزرار 2px وبيحط ظل :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /^\.btn:hover$/.test((r.selectorText || '').trim()) && /rgba\(79, 70, 229/.test(r.style.boxShadow) && /translateY\(-2px\)/.test(r.style.transform))
الـ active بيرجّع الزرار :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /^\.btn:active$/.test((r.selectorText || '').trim()) && /translateY\(0/.test(r.style.transform))
الفورم الناقصة: الزرار باهت ومؤشره ممنوع :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); return css('.form-login .btn', 'opacity') === '0.55' && css('.form-login .btn', 'cursor') === 'not-allowed'
لما الفورم تكمل الزرار يتفعّل :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); type('#l-email', 'a@b.co'); type('#l-pass', 'secret'); return css('.form-login .btn', 'opacity') === '1'
صف الموافقة وـ checkbox بلون البراند :: css('.terms', 'display') === 'flex' && css('.terms', 'column-gap') === '8px' && css('.terms input', 'width') === '18px' && colorIs('.terms input', 'accent-color', '#4f46e5')
:::
:::hint
`.form:has(:invalid) .btn { opacity: 0.55; cursor: not-allowed; }`. وللـ hover: `box-shadow` و`transform: translateY(-2px)`. وللـ checkbox: `accent-color: var(--brand)`.
:::

## step: الجانب التعريفي على الشاشات العريضة

دلوقتي بنزوّد للشاشات الكبيرة (منهج **الموبايل أولاً**). الأول تنسيق محتوى الجانب (ده ممكن يتكتب برّه الـ media لأنه مش ظاهر على الموبايل أصلاً)، وبعدين الـ media query اللي بتظهره:

```css
.mark {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 16px;
  font-size: 1.8rem;
  font-weight: 800;
  background: rgba(255, 255, 255, 0.18);
  border-radius: 16px;
}

.brand-inner {
  max-width: 360px;
}

.brand h2 {
  margin: 0 0 8px;
  font-size: 1.8rem;
  line-height: 1.3;
}

.brand p {
  margin: 0 0 20px;
  opacity: 0.9;
}

.perks {
  margin: 0;
  padding: 0;
  list-style: none;
}

.perks li {
  padding-block: 6px;
}

.perks li::before {
  content: "✓";
  margin-inline-end: 8px;
  font-weight: 700;
}

@media (min-width: 900px) {
  .auth {
    grid-template-columns: 1fr 1fr;
    padding: 0;
  }

  .brand {
    display: grid;
    place-items: center;
    align-self: stretch;
    justify-self: stretch;
    padding: 48px;
    color: #ffffff;
    background: linear-gradient(160deg, var(--brand), var(--brand-2));
  }

  .panel {
    padding: 36px 32px;
  }
}
```

- `.mark`: مربع ٥٦ بالعلامة `X` في النص (بـ `place-items: center` اللي اتعلمناها) بخلفية بيضا شفافة.
- `.perks li::before`: علامة ✓ قبل كل ميزة بـ **pseudo-element**، و`margin-inline-end` مسافة بعدها تتبع الاتجاه.
- **`@media (min-width: 900px)`**:
  - `.auth` بقى **عمودين متساويين** (`1fr 1fr`) من غير حشو.
  - `.brand` ظهر (`display: grid`) وبيمتد الارتفاع كله (`align-self: stretch`) بتدرّج لوني ونص أبيض.
  - الكارت حشوه زاد شوية.

> [!tip] لاحظ
> الصفحة على الموبايل متغيّرتش خالص: الجانب لسه مخفي والكارت بيملى الشاشة. التحسين **اتضاف** للشاشات الكبيرة من غير ما يلمس الأساس.

:::tests
على الموبايل الجانب لسه مخفي والكارت بعرض 368 @400 :: css('.brand', 'display') === 'none' && Math.round(rect('.panel').width) === 368
على الشاشة العريضة عمودين متساويين @1000 :: const c = css('.auth', 'grid-template-columns').split(' '); return c.length === 2 && c[0] === c[1]
الجانب ظاهر بتدرّج ونص أبيض @1000 :: css('.brand', 'display') === 'grid' && /linear-gradient/.test(css('.brand', 'background-image')) && colorIs('.brand', 'color', '#ffffff')
الجانب بيملى الارتفاع كله @1000 :: Math.round(rect('.brand').top) === 0 && rect('.brand').height >= rect('.panel').height
الجانب والكارت جنب بعض @1000 :: rect('.brand').right <= rect('.panel').left + 1 || rect('.panel').right <= rect('.brand').left + 1
العلامة X مربع 56 @1000 :: Math.round(rect('.mark').width) === 56 && Math.round(rect('.mark').height) === 56 && css('.mark', 'border-top-left-radius') === '16px'
قايمة المميزات من غير نقط وقبل كل بند علامة صح :: css('.perks', 'list-style-type') === 'none' && css('.perks', 'padding-left') === '0px' && getComputedStyle($('.perks li'), '::before').content === '"✓"'
الحشو على الديسكتوب @1000 :: css('.panel', 'padding-top') === '36px' && css('.auth', 'padding-top') === '0px'
فيه media query بـ min-width 900px :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /min-width:\s*900px/.test(r.media.mediaText))
:::
:::hint
جوه `@media (min-width: 900px)`: `.auth { grid-template-columns: 1fr 1fr; padding: 0; }` و`.brand { display: grid; ... align-self: stretch; ... }`.
:::

## step: أنيميشن الدخول وتقليل الحركة

الكارت يطلع بنعومة لما الصفحة تفتح، والفورم تظهر بحركة لما نبدّل التبويب:

```css
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes fade {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.panel {
  animation: rise 0.6s ease-out both;
}

.form {
  animation: fade 0.35s ease-out both;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

- **`rise`**: الكارت بيظهر من شفاف وهو تحت بـ ٢٤ بكسل لحد ما يطلع مكانه. و`both` علشان يبقى شفاف قبل البداية.
- **`fade`**: الفورم بتظهر بحركة أصغر. وبما إن الفورم بتتحوّل من `display: none` لـ `block` عند تبديل التبويب، الأنيميشن **بيشتغل من الأول** في كل مرة، فتحس إن الفورم الجديدة «دخلت».
- **`prefers-reduced-motion`**: لو المستخدم طالب تقليل الحركة، بنخلّي كل الحركات والانتقالات ١٪ من الثانية (مش `none` علشان أحداث انتهاء الأنيميشن تفضل تشتغل). `!important` هنا مقبولة لأن تفضيل المستخدم أهم من أي ستايل.

:::tests
الكارت بأنيميشن rise :: css('.panel', 'animation-name') === 'rise' && parseFloat(css('.panel', 'animation-duration')) === 0.6 && css('.panel', 'animation-fill-mode') === 'both'
الفورم بأنيميشن fade :: css('.form-login', 'animation-name') === 'fade' && parseFloat(css('.form-login', 'animation-duration')) === 0.35
الـ keyframes rise و fade موجودين بمحطتين :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return ['rise', 'fade'].every(n => R.some(r => r.name === n && r.cssRules.length === 2))
بداية الاتنين شفافة :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return ['rise', 'fade'].every(n => R.some(r => r.name === n && [...r.cssRules].some(k => k.keyText === '0%' && k.style.opacity === '0')))
فيه قاعدة تقليل الحركة للأنيميشن :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /prefers-reduced-motion:\s*reduce/.test(r.media.mediaText) && [...r.cssRules].some(x => /\*/.test(x.selectorText || '') && x.style.animationDuration === '0.01ms'))
وللانتقالات كمان :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /prefers-reduced-motion:\s*reduce/.test(r.media.mediaText) && [...r.cssRules].some(x => x.style.transitionDuration === '0.01ms'))
:::
:::hint
`@keyframes rise` و`fade` (من `opacity: 0` لـ `1`)، وبعدين `.panel { animation: rise 0.6s ease-out both; }` و`.form { animation: fade 0.35s ease-out both; }`.
:::

## step: الثيم الداكن

آخر خطوة، وأحلى مكافأة لنظام المتغيّرات. هنضيف **سويتش** في الصفحة، ولما يتعلّم **كل الألوان تتبدّل**:

أولاً الـ HTML: حط السويتش مباشرةً بعد `<body>`:

```html
  <label class="theme-toggle">
    <input type="checkbox" id="dark-toggle">
    ثيم داكن
  </label>
```

وبعدين في `style.css`:

```css
:root:has(#dark-toggle:checked) {
  color-scheme: dark;
  --bg: #0b1020;
  --card: #151b2e;
  --text: #e2e8f0;
  --muted: #94a3b8;
  --line: #334155;
}

.theme-toggle {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 10;
  display: flex;
  gap: 6px;
  align-items: center;
  padding: 6px 14px;
  font-size: 0.85rem;
  color: var(--text);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 999px;
  cursor: pointer;
}

.theme-toggle input {
  accent-color: var(--brand);
}
```

- **`:root:has(#dark-toggle:checked)`**: «عنصر الـ `html` (اللي جواه) الـ checkbox ده معلّم». ودي قوة `:has()`: الأب الأعلى في الصفحة بيتأثر بحالة checkbox جواه.
- جوّاها بنعيد تعريف **٥ متغيّرات بس**: الخلفية والكارت والنص والرمادي والخط. وده كفاية علشان الصفحة كلها (الحقول والتبويبات والتلميحات) تتحوّل لداكنة، لأن كل قاعدة بتقرا من المتغيّرات. أما ألوان البراند والأخضر والأحمر فهي مناسبة للثيمين فمش محتاجة تتغيّر.
- **`color-scheme: dark`** بتقول للمتصفح يخلّي عناصره الداخلية (شريط السكرول مثلاً) داكنة كمان.
- `.theme-toggle` شريحة ثابتة (`position: fixed`) فوق يسار الصفحة بلونها من المتغيّرات فهي كمان بتتحوّل.

> [!note] ملاحظة
> لو عايز الصفحة تبدأ داكنة **تلقائياً** لو جهاز المستخدم على الوضع الداكن، تقدر تكرّر نفس المتغيّرات جوه `@media (prefers-color-scheme: dark)`. سبناها برّه المشروع علشان التمارين تفضل ثابتة على كل الأجهزة.

كده خلّصت! جرّب الصفحة: بدّل التبويبين، واكتب إيميل غلط وبعدين صح، وعدّي بالماوس على الزرار، وفعّل الثيم الداكن، وصغّر النافذة وكبّرها. وده مشروع تقدر تحطه في معرض أعمالك.

:::tests
السويتش أول عنصر في الـ body وفيه checkbox :: !!$('body > label.theme-toggle > input#dark-toggle[type="checkbox"]') && $('body').firstElementChild.classList.contains('theme-toggle')
الثيم الافتراضي فاتح :: !$('#dark-toggle').checked && colorIs('body', 'background-color', '#eef2ff') && colorIs('.panel', 'background-color', '#ffffff')
لما نفعّل الداكن الخلفية والكارت والنص يتبدّلوا :: doc.head.appendChild(Object.assign(doc.createElement('style'), { textContent: '*, *::before, *::after { transition: none !important; }' })); check('#dark-toggle', true); return colorIs('body', 'background-color', '#0b1020') && colorIs('.panel', 'background-color', '#151b2e') && colorIs('body', 'color', '#e2e8f0')
والرمادي وإطار الحقول كمان :: return colorIs('.sub', 'color', '#94a3b8') && colorIs('.field input', 'border-top-color', '#334155')
ألوان البراند فضلت زي ما هي :: colorIs('.tabs label[for="tab-login"]', 'color', '#4f46e5')
المتصفح يعرف إنه داكن :: css('html', 'color-scheme') === 'dark'
السويتش ثابت فوق الصفحة :: css('.theme-toggle', 'position') === 'fixed' && css('.theme-toggle', 'top') === '12px'
لما نفكّ التعليم يرجع فاتح :: check('#dark-toggle', false); return colorIs('body', 'background-color', '#eef2ff') && css('html', 'color-scheme') !== 'dark'
:::
:::hint
قاعدة `:root:has(#dark-toggle:checked) { ... }` بتعيد تعريف `--bg` و`--card` و`--text` و`--muted` و`--line`. والـ checkbox لازم يكون جوه الـ `body` علشان `:has` تشوفه.
:::
