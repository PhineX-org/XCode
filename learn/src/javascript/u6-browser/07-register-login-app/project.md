---
id: register-login-app
type: project
title: التسجيل وتسجيل الدخول
summary: نظام حسابات كامل في ١٤ خطوة: تبويبات، تحقق لحظي من المدخلات، مقياس قوة كلمة السر، تجزئة SHA-256 مع salt، حفظ المستخدمين، جلسة دخول، وقفل بعد محاولات فاشلة.
time: 150
level: متقدم
tags: javascript, forms, validation, localstorage, async, crypto, accessibility
---

## about

هتبني **بوابة X**: صفحة فيها **إنشاء حساب** و**تسجيل دخول**، بتتحقق من المدخلات وهي بتكتب، وبتحفظ الحسابات، وبتفتكرك لما ترجع للصفحة.

هيكون فيه:

- **تبويبين** (دخول / حساب جديد) بإتاحة صح (`role="tab"` و`aria-selected`).
- زرار **إظهار / إخفاء** كلمة السر.
- **تحقق لحظي**: الاسم والبريد وكلمة السر وتأكيدها، برسائل واضحة تحت كل حقل.
- **مقياس قوة** كلمة السر (ضعيفة / متوسطة / قوية) وإنت بتكتب.
- **تخزين المستخدمين** في `localStorage` بدوال دفاعية.
- **تجزئة (hash) لكلمة السر** بـ SHA-256 مع **salt** عشوائي، فكلمة السر الأصلية **مش بتتخزّن أبداً**.
- **تسجيل دخول** برسالة خطأ موحّدة، و**جلسة** بتفضل بعد إعادة تحميل الصفحة، وتسجيل خروج.
- **قفل ٣٠ ثانية** بعد ٣ محاولات فاشلة بعدّ تنازلي.

> [!warn] مهم جداً: ده مشروع تعليمي، مش نظام أمان حقيقي
> كل حاجة هنا بتحصل **جوه المتصفح**، وأي حد يفتح أدوات المطوّر يقدر يقرا `localStorage` ويعدّل فيه أو يلغي القفل. الحسابات الحقيقية لازم تتحفظ **على سيرفر**، وتجزئة كلمات السر هناك بخوارزميات مخصّصة بطيئة (زي bcrypt أو Argon2)، والجلسات بكوكيز آمنة. هدفنا هنا نتعلم **الفكرة**: الفورم والتحقق والتخزين والتجزئة وتدفّق الدخول. **متحطّش بيانات حقيقية** في تطبيق زي ده.

## skills

- فورم بإتاحة كاملة: `label` و`aria-describedby` و`aria-invalid` و`autocomplete`
- التحقق بدوال نقية (**pure functions**) ورسائل مفهومة
- أحداث `focusout` و`input` بالتفويض على `document`
- **Unicode** في التعبيرات النمطية: `\p{L}` و`\p{Lu}` بعلامة `u`
- `async/await` مع `crypto.subtle.digest` و`TextEncoder`
- فكرة **الـ salt** ولماذا لا نخزّن كلمة السر نفسها
- تخزين وقراءة وتنظيف بيانات من `localStorage` بدوال دفاعية
- إدارة الجلسة والتبديل بين شاشتين ونقل التركيز
- `setInterval` للقفل المؤقّت، وتصميم **رسالة خطأ موحّدة** (من غير تسريب)

## step: هيكل الصفحة

نبدأ بـ HTML: **كارت** فيه تبويبين، وفورم دخول، وفورم تسجيل، وقسم ترحيب (مخفي) لما المستخدم يدخل. في الأول الفورمين ظاهرين مع بعض علشان ننسّقهم، وبعدين JavaScript تخفي واحد:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>بوابة X | X Code</title>
</head>
<body>
  <main class="auth">
    <header class="auth__head">
      <h1 class="auth__title">🔐 بوابة X</h1>
    </header>

    <section id="guest">
      <p class="auth__sub">سجّل حساب جديد أو ادخل بحسابك</p>

      <div class="tabs" role="tablist" aria-label="اختار العملية">
        <button class="tab is-active" id="tab-login" type="button"
                role="tab" aria-selected="true"
                aria-controls="login-form">دخول</button>
        <button class="tab" id="tab-register" type="button"
                role="tab" aria-selected="false"
                aria-controls="register-form">حساب جديد</button>
      </div>

      <form class="form" id="login-form" novalidate>
        <div class="field">
          <label for="login-email">البريد الإلكتروني</label>
          <input id="login-email" type="email" dir="ltr"
                 autocomplete="email" placeholder="name@example.com"
                 aria-describedby="login-email-error">
          <small class="field__error" id="login-email-error"></small>
        </div>

        <div class="field">
          <label for="login-password">كلمة السر</label>
          <div class="field__pass">
            <input id="login-password" type="password" dir="ltr"
                   autocomplete="current-password"
                   aria-describedby="login-password-error">
            <button class="toggle" type="button" aria-pressed="false"
                    data-target="login-password"
                    aria-label="إظهار كلمة السر">👁</button>
          </div>
          <small class="field__error" id="login-password-error"></small>
        </div>

        <p class="form__msg" id="login-msg" role="status"
           aria-live="polite"></p>
        <button class="btn" id="login-submit" type="submit">دخول</button>
      </form>

      <form class="form" id="register-form" novalidate>
        <div class="field">
          <label for="reg-name">الاسم</label>
          <input id="reg-name" type="text" autocomplete="name"
                 maxlength="40" aria-describedby="reg-name-error">
          <small class="field__error" id="reg-name-error"></small>
        </div>

        <div class="field">
          <label for="reg-email">البريد الإلكتروني</label>
          <input id="reg-email" type="email" dir="ltr"
                 autocomplete="email" placeholder="name@example.com"
                 aria-describedby="reg-email-error">
          <small class="field__error" id="reg-email-error"></small>
        </div>

        <div class="field">
          <label for="reg-password">كلمة السر</label>
          <div class="field__pass">
            <input id="reg-password" type="password" dir="ltr"
                   autocomplete="new-password"
                   aria-describedby="reg-password-error">
            <button class="toggle" type="button" aria-pressed="false"
                    data-target="reg-password"
                    aria-label="إظهار كلمة السر">👁</button>
          </div>
          <small class="field__error" id="reg-password-error"></small>
        </div>

        <div class="field">
          <label for="reg-confirm">تأكيد كلمة السر</label>
          <div class="field__pass">
            <input id="reg-confirm" type="password" dir="ltr"
                   autocomplete="new-password"
                   aria-describedby="reg-confirm-error">
            <button class="toggle" type="button" aria-pressed="false"
                    data-target="reg-confirm"
                    aria-label="إظهار كلمة السر">👁</button>
          </div>
          <small class="field__error" id="reg-confirm-error"></small>
        </div>

        <p class="form__msg" id="register-msg" role="status"
           aria-live="polite"></p>
        <button class="btn" id="register-submit" type="submit">
          إنشاء الحساب
        </button>
      </form>
    </section>

    <section class="welcome" id="welcome" hidden>
      <p class="welcome__emoji" aria-hidden="true">👋</p>
      <h2 class="welcome__title" id="welcome-title" tabindex="-1">
        أهلاً <span id="welcome-name">ضيف</span>!
      </h2>
      <p class="welcome__text" id="welcome-since"></p>
      <button class="btn btn--ghost" id="logout" type="button">
        تسجيل الخروج
      </button>
    </section>
  </main>
</body>
</html>
```

- **التبويبات**: `role="tablist"` و`role="tab"` مع `aria-selected` و`aria-controls` (بيشاور على الفورم اللي بيتحكم فيه). كده قارئ الشاشة بيفهم إنها تبويبات.
- **`novalidate`** على الفورمين: بنقفل رسائل التحقق الافتراضية للمتصفح (بتظهر بشكل ملخبط وبلغة نظام المتصفح) علشان نعرض **رسائلنا إحنا بالعربي** بالتصميم بتاعنا.
- كل حقل: **`label` مربوط بـ `for`** + **`small`** مخصّصة لرسالة الخطأ، و**`aria-describedby`** بيربط الحقل بالرسالة، فقارئ الشاشة يقراها مع الحقل.
- **`autocomplete`** مهم: `new-password` في التسجيل (علشان مدير كلمات السر يقترح كلمة قوية)، و`current-password` في الدخول.
- **`dir="ltr"`** على البريد وكلمة السر: بيتكتبوا بحروف إنجليزي من اليسار لليمين حتى في صفحة عربية.
- أزرار 👁 `type="button"` (علشان متبعتش الفورم) ومعاها `aria-label` و`aria-pressed`.
- **`role="status"` و`aria-live="polite"`** على فقرات الرسائل العامة (`login-msg` و`register-msg`).
- قسم الترحيب عليه **`hidden`** ومعاه `tabindex="-1"` على العنوان علشان نقدر ننقل التركيز له بالكود.

:::tests
الملف HTML كامل: DOCTYPE وlang وdir وviewport وعنوان :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '') && txt('title').length >= 3
عنوان الصفحة h1 في الهيدر :: !!$('main.auth > header.auth__head > h1.auth__title') && txt('.auth__title').length >= 4
تبويبين بأدوارهم وأول واحد مختار :: $$('#guest > .tabs[role="tablist"] > button.tab[role="tab"]').length === 2 && $('#tab-login').getAttribute('aria-selected') === 'true' && $('#tab-register').getAttribute('aria-selected') === 'false' && $$('.tab').every(t => t.type === 'button' && !!doc.getElementById(t.getAttribute('aria-controls')))
فورم الدخول: بريد وكلمة سر وزرار إرسال :: !!$('form#login-form[novalidate]') && $('#login-email').type === 'email' && $('#login-password').type === 'password' && !!$('#login-form button#login-submit[type="submit"]')
فورم التسجيل: ٤ حقول بأنواعها :: !!$('form#register-form[novalidate]') && $('#reg-name').type === 'text' && $('#reg-email').type === 'email' && $('#reg-password').type === 'password' && $('#reg-confirm').type === 'password' && !!$('#register-form button#register-submit[type="submit"]')
كل حقل له label مربوط ورسالة خطأ مربوطة بـ aria-describedby :: $$('input').length === 6 && $$('input').every(i => !!$('label[for="' + i.id + '"]') && !!doc.getElementById(i.getAttribute('aria-describedby')) && doc.getElementById(i.getAttribute('aria-describedby')).tagName === 'SMALL')
قيم autocomplete المناسبة واتجاه البريد :: $('#reg-password').getAttribute('autocomplete') === 'new-password' && $('#reg-confirm').getAttribute('autocomplete') === 'new-password' && $('#login-password').getAttribute('autocomplete') === 'current-password' && $('#login-email').getAttribute('autocomplete') === 'email' && $('#login-email').getAttribute('dir') === 'ltr'
٣ أزرار إظهار كلمة السر بـ aria-label وهدف صح :: $$('button.toggle[data-target]').length === 3 && $$('button.toggle').every(b => b.type === 'button' && (b.getAttribute('aria-label') || '').length > 3 && !!doc.getElementById(b.dataset.target) && b.getAttribute('aria-pressed') === 'false')
فقرات الرسائل العامة بـ role=status :: $('#login-msg').getAttribute('role') === 'status' && $('#register-msg').getAttribute('role') === 'status' && $('#login-msg').getAttribute('aria-live') === 'polite'
قسم الترحيب مخفي وفيه الاسم وزرار الخروج :: $('#welcome').hidden === true && !!$('#welcome #welcome-name') && !!$('#welcome button#logout[type="button"]') && $('#welcome-title').getAttribute('tabindex') === '-1'
:::
:::hint
`main.auth` فيها `header.auth__head` و`section#guest` (فيه `div.tabs[role=tablist]` بزرارين `button.tab[role=tab]` و`form#login-form` و`form#register-form`) و`section#welcome[hidden]`. كل حقل: `div.field` فيه `label[for]` و`input#...` و`small.field__error`، وحقول كلمة السر جوه `div.field__pass` مع `button.toggle`.
:::

## step: ربط CSS وتنسيق الكارت والتبويبات

اربط `style.css` في الـ `head`:

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css`: الأساسيات والكارت والتبويبات:

```css
* {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 0;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  background: #f0fdfa;
  color: #0f172a;
  line-height: 1.6;
}

.auth {
  width: min(92vw, 440px);
  margin: 0 auto;
  padding: 28px 24px;
  background: #fff;
  border-radius: 22px;
  box-shadow: 0 12px 36px rgb(15 118 110 / 0.15);
}

.auth__head {
  margin-bottom: 8px;
  text-align: center;
}

.auth__title {
  margin: 0;
  font-size: 1.7rem;
}

.auth__sub {
  margin: 0 0 20px;
  color: #475569;
  text-align: center;
}

.tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  margin-bottom: 20px;
  background: #f1f5f9;
  border-radius: 14px;
}

.tab {
  min-height: 44px;
  font: inherit;
  font-weight: 700;
  color: #475569;
  background: transparent;
  border: 0;
  border-radius: 11px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.tab.is-active {
  color: #0f766e;
  background: #fff;
  box-shadow: 0 1px 4px rgb(15 23 42 / 0.12);
}

.tab:focus-visible {
  outline: 3px solid #14b8a6;
  outline-offset: 2px;
}
```

- **`[hidden] { display: none !important; }`**: بنحمي خاصية `hidden` من أي قاعدة CSS بتحدد `display` (زي `grid` اللي هنستخدمها للفورم). من غيرها العنصر ممكن يفضل ظاهر رغم `hidden`.
- **`.auth`**: كارت بعرض `min(92vw, 440px)`: على الموبايل ٩٢٪ من الشاشة، وعلى الكمبيوتر ٤٤٠px بالكتير.
- **`.tabs`** في `grid` بعمودين متساويين (`1fr 1fr`)، والتبويب النشط أبيض بحدّ وظل خفيف على خلفية رمادية فاتحة: شكل «المفتاح» المعروف.
- التبويب لازم يكون **ارتفاعه ٤٤px على الأقل**: ده الحد الأدنى المريح للمس بالصباع.
- **`:focus-visible`** حلقة تركيز واضحة لمستخدم الكيبورد.

:::tests
ملف style.css مربوط في الـ head :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && [...doc.styleSheets].length >= 1
خلفية الصفحة وحماية hidden :: colorIs('body', 'background-color', '#f0fdfa') && colorIs('body', 'color', '#0f172a') && /\[hidden\]/.test(src.css) && css('#welcome', 'display') === 'none'
الكارت أبيض ومتوسّط وعرضه لحد 440px :: colorIs('.auth', 'background-color', '#ffffff') && rect('.auth').width <= 440 && rect('.auth').width >= 380 && Math.abs((rect('.auth').left + rect('.auth').right) / 2 - win.innerWidth / 2) < 2
الكارت مدوّر وبظل :: parseFloat(css('.auth', 'border-radius')) >= 16 && css('.auth', 'box-shadow') !== 'none'
العنوان في النص وكبير :: css('.auth__head', 'text-align') === 'center' && parseFloat(css('.auth__title', 'font-size')) >= 24
التبويبات grid بعمودين متساويين :: css('.tabs', 'display') === 'grid' && Math.abs(rect('#tab-login').width - rect('#tab-register').width) < 2 && rect('#tab-login').height >= 44
خلفية رمادية فاتحة ومدوّرة لمجموعة التبويبات :: colorIs('.tabs', 'background-color', '#f1f5f9') && parseFloat(css('.tabs', 'border-radius')) >= 12
التبويب النشط أبيض ونصه تيل والتاني شفاف :: colorIs('.tab.is-active', 'background-color', '#ffffff') && colorIs('.tab.is-active', 'color', '#0f766e') && css('#tab-register', 'background-color') === 'rgba(0, 0, 0, 0)' && colorIs('#tab-register', 'color', '#475569')
التبويب بيرث الخط وفيه focus-visible :: css('.tab', 'font-family') === css('body', 'font-family') && /\.tab:focus-visible/.test(src.css)
مفيش تمرير أفقي على الموبايل @320 :: doc.documentElement.scrollWidth <= 320 && rect('.auth').right <= 320 && rect('.auth').left >= 0
:::
:::hint
`body { background: #f0fdfa; }` و`.auth { width: min(92vw, 440px); margin: 0 auto; padding: 28px 24px; background: #fff; border-radius: 22px; box-shadow: ... }` و`.tabs { display: grid; grid-template-columns: 1fr 1fr; padding: 4px; background: #f1f5f9; border-radius: 14px; }` و`.tab.is-active { background: #fff; color: #0f766e; }`.
:::

## step: تنسيق الحقول والأزرار والرسائل

دلوقتي الفورم نفسه: الحقول، زرار العين جوه حقل كلمة السر، رسائل الخطأ والنجاح، والزرار الأساسي:

```css
.form {
  display: grid;
  gap: 16px;
}

.field {
  display: grid;
  gap: 6px;
}

.field label {
  font-size: 0.95rem;
  font-weight: 700;
}

.field input {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  font: inherit;
  color: #0f172a;
  background: #fff;
  border: 2px solid #cbd5e1;
  border-radius: 12px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.field input::placeholder {
  color: #94a3b8;
}

.field input:focus {
  outline: none;
  border-color: #0f766e;
  box-shadow: 0 0 0 4px rgb(20 184 166 / 0.25);
}

.field__pass {
  position: relative;
}

.field__pass input {
  padding-right: 52px;
}

.toggle {
  position: absolute;
  top: 50%;
  right: 6px;
  width: 40px;
  height: 40px;
  font-size: 1.1rem;
  background: transparent;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  transform: translateY(-50%);
}

.toggle:hover {
  background: #f1f5f9;
}

.toggle:focus-visible {
  outline: 3px solid #14b8a6;
}

.field__error {
  min-height: 1.2em;
  font-size: 0.85rem;
  color: #b91c1c;
}

.form__msg {
  margin: 0;
  font-weight: 700;
}

.form__msg.is-error {
  padding: 10px 14px;
  color: #991b1b;
  background: #fef2f2;
  border: 1px solid #fca5a5;
  border-radius: 10px;
}

.form__msg.is-success {
  padding: 10px 14px;
  color: #065f46;
  background: #ecfdf5;
  border: 1px solid #6ee7b7;
  border-radius: 10px;
}

.btn {
  width: 100%;
  min-height: 50px;
  font: inherit;
  font-weight: 800;
  color: #fff;
  background: #0f766e;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s, opacity 0.2s;
}

.btn:hover:not(:disabled) {
  background: #115e59;
}

.btn:focus-visible {
  outline: 3px solid #14b8a6;
  outline-offset: 3px;
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
```

- **`.form`** و**`.field`** في `grid` بمسافات: تكدّس عمودي نضيف من غير هوامش يدوية.
- **الحقل**: ارتفاع ٤٨px وإطار ٢px بتدرّج لون عند التركيز: `:focus` بنحط **حلقة** (`box-shadow`) بدل الـ `outline` الافتراضي، وبنغيّر لون الإطار (مش بنشيل التركيز من غير بديل!).
- **`font: inherit`**: عناصر الفورم مبتورّثش الخط من الصفحة لوحدها.
- **زرار العين**: الـ `.field__pass` فيها `position: relative` والزرار `position: absolute` على اليمين، وبنوسّطه رأسياً بـ `top: 50%` و`translateY(-50%)`. والحقل عنده `padding-right` علشان النص ميدخلش تحت الزرار.
- **رسائل الخطأ والنجاح** (`.form__msg.is-error` و`.is-success`): الـ padding والحدود **بس** لما يبقى فيه كلاس، فالفقرة الفاضية متاخدش مكان.
- **ألوان الرسائل** مختارة بتباين عالي (نص غامق على خلفية فاتحة): مقروءة لأغلب الناس.
- **`.btn:disabled`**: باهت وشكل المؤشر «ممنوع». هنحتاجه بعد شوية.

:::tests
الفورم grid بمسافات :: css('.form', 'display') === 'grid' && parseFloat(css('.form', 'row-gap')) >= 12 && css('.field', 'display') === 'grid'
اللابل بخط تقيل :: parseInt(css('.field label', 'font-weight')) >= 600
الحقل بيملى عرض الحقل وارتفاعه مريح :: rect('#login-email').width >= rect('.field').width - 2 && rect('#login-email').height >= 44 && parseFloat(css('#login-email', 'border-radius')) >= 10
الحقل بإطار ٢px رمادي وبيورث الخط :: css('#login-email', 'border-top-width') === '2px' && colorIs('#login-email', 'border-top-color', '#cbd5e1') && css('#login-email', 'font-family') === css('body', 'font-family')
حالة التركيز للحقل :: /\.field input:focus/.test(src.css) && /box-shadow/.test(src.css)
زرار العين جوه حقل كلمة السر على اليمين وفي النص رأسياً :: css('.field__pass', 'position') === 'relative' && css('.toggle', 'position') === 'absolute' && rect('.toggle').left >= rect('#login-password').left && rect('.toggle').right <= rect('#login-password').right + 1 && rect('.toggle').right > rect('#login-password').right - 20 && Math.abs((rect('.toggle').top + rect('.toggle').bottom) / 2 - (rect('#login-password').top + rect('#login-password').bottom) / 2) < 3
رسالة الخطأ والنجاح بألوانها :: const m = $('#login-msg'); m.className = 'form__msg is-error'; m.textContent = 'تجربة'; const a = colorIs('#login-msg', 'color', '#991b1b') && colorIs('#login-msg', 'background-color', '#fef2f2'); m.className = 'form__msg is-success'; const b = colorIs('#login-msg', 'color', '#065f46') && colorIs('#login-msg', 'background-color', '#ecfdf5'); m.className = 'form__msg'; m.textContent = ''; return a && b;
الرسالة الفاضية متاخدش مكان :: rect('#login-msg').height < 2
رسالة خطأ الحقل حمرا ومحجوز لها مكان :: colorIs('.field__error', 'color', '#b91c1c') && parseFloat(css('.field__error', 'min-height')) >= 14
الزرار الأساسي تيل ونصه أبيض وعرضه كامل :: colorIs('#login-submit', 'background-color', '#0f766e') && colorIs('#login-submit', 'color', '#ffffff') && rect('#login-submit').width >= rect('.field').width - 2 && rect('#login-submit').height >= 44 && parseFloat(css('#login-submit', 'border-radius')) >= 10
hover وfocus-visible وdisabled للزرار :: /\.btn:hover/.test(src.css) && /\.btn:focus-visible/.test(src.css) && /\.btn:disabled/.test(src.css)
الحقول والأزرار جوه الكارت على الموبايل @320 :: return doc.documentElement.scrollWidth <= 320 && $$('.field input, .btn, .toggle').every(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= 320; });
:::
:::hint
`.form { display: grid; gap: 16px; }` و`.field { display: grid; gap: 6px; }` و`.field input { width: 100%; height: 48px; padding: 0 14px; font: inherit; border: 2px solid #cbd5e1; border-radius: 12px; }` و`.field__pass { position: relative; }` و`.toggle { position: absolute; top: 50%; right: 6px; transform: translateY(-50%); }` و`.btn { width: 100%; min-height: 50px; background: #0f766e; color: #fff; border: 0; border-radius: 12px; }`.
:::

## step: التبديل بين التبويبات

أول JavaScript: التبويبين يبدّلوا بين الفورمين. أولاً في `index.html`: فورم التسجيل يبدأ **مخفي**، واربط `script.js` في آخر الـ body:

```html
      <form class="form" id="register-form" novalidate hidden>
```

```html
  <script src="script.js"></script>
```

وفي `script.js`:

```js
const qs = (selector) => document.querySelector(selector);

// ===== العناصر =====
const loginForm = qs("#login-form");
const registerForm = qs("#register-form");
const tabButtons = {
  login: qs("#tab-login"),
  register: qs("#tab-register"),
};
const forms = { login: loginForm, register: registerForm };

// ===== التبويبات =====
function showTab(name) {
  Object.keys(forms).forEach((key) => {
    const active = key === name;
    forms[key].hidden = !active;
    tabButtons[key].classList.toggle("is-active", active);
    tabButtons[key].setAttribute("aria-selected", String(active));
  });
}

tabButtons.login.addEventListener("click", () => showTab("login"));
tabButtons.register.addEventListener("click", () => showTab("register"));

// ===== التشغيل =====
showTab("login");
```

- **`qs`** اختصار لـ `document.querySelector` بنستخدمه كتير في المشروع.
- بدل `if/else` لكل تبويب، بنحط الفورمات والتبويبات في **كائنين بنفس المفاتيح** (`login` و`register`). كده الدالة `showTab(name)` بتلف على المفاتيح: التبويب المطلوب يتفعّل والباقي يتقفل. لو ضفنا تبويب تالت بعدين مفيش كود يتغيّر.
- **`forms[key].hidden = !active`**: بنخفي الفورم بخاصية `hidden`.
- **`classList.toggle("is-active", active)`**: بتضيف الكلاس أو بتشيله حسب الشرط.
- **`aria-selected`**: لازم **نص** `"true"` أو `"false"`، فبنحوّل بـ `String(active)`. هي دي اللي بتخلّي قارئ الشاشة يعرف التبويب المختار.
- آخر الملف `showTab("login")` بيحط الحالة الابتدائية.

:::tests
script.js مربوط في آخر الـ body :: /<script[^>]+src=["']script\.js["'][^>]*>\s*<\/script>\s*<\/body>/i.test(src.main)
مفيش أخطاء في الـ console :: errors.length === 0
فورم التسجيل مخفي في الـ HTML نفسه :: /id="register-form"[^>]*\bhidden\b/.test(src.main) && $('#register-form').hidden === true && $('#login-form').hidden === false
الضغط على تبويب حساب جديد بيبدّل الفورمين :: click('#tab-register'); const a = $('#register-form').hidden === false && $('#login-form').hidden === true; click('#tab-login'); return a && $('#login-form').hidden === false && $('#register-form').hidden === true;
التبويب النشط بيتعلّم بالكلاس وaria-selected :: click('#tab-register'); const a = $('#tab-register').classList.contains('is-active') && !$('#tab-login').classList.contains('is-active') && $('#tab-register').getAttribute('aria-selected') === 'true' && $('#tab-login').getAttribute('aria-selected') === 'false'; click('#tab-login'); return a && $$('.tab.is-active').length === 1 && $('#tab-login').getAttribute('aria-selected') === 'true';
دالة showTab بتتنادى بالاسم :: ev('showTab("register")'); const a = $('#register-form').hidden === false; ev('showTab("login")'); return a && $('#login-form').hidden === false;
مفيش تكرار: كل تبويب مرتين ميبوّظش حاجة :: click('#tab-register'); click('#tab-register'); const a = $$('.tab.is-active').length === 1 && $('#register-form').hidden === false; click('#tab-login'); return a;
:::
:::hint
`const forms = { login: loginForm, register: registerForm };` و`function showTab(name) { Object.keys(forms).forEach((key) => { const active = key === name; forms[key].hidden = !active; tabButtons[key].classList.toggle("is-active", active); tabButtons[key].setAttribute("aria-selected", String(active)); }); }`
:::

## step: إظهار وإخفاء كلمة السر

أزرار العين: ٣ أزرار (دخول، كلمة السر، التأكيد). بدل ما نكتب حدث لكل واحد، نسمع **مرة واحدة** على `document` (**Event Delegation**):

```js
// ===== إظهار / إخفاء كلمة السر =====
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle");
  if (!btn) return;
  const input = qs("#" + btn.dataset.target);
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.setAttribute("aria-pressed", String(show));
  btn.textContent = show ? "🙈" : "👁";
});
```

- **`e.target.closest(".toggle")`**: بتلاقي الزرار حتى لو الضغطة وقعت على الإيموجي جواه، وبترجّع `null` لو الضغطة بره الأزرار دي، فنعمل `return` ونتجاهل.
- **`data-target`** في الـ HTML بيقول الزرار ده تابع لأنهي حقل: `qs("#" + btn.dataset.target)`. كده نفس الكود بيخدم الأزرار الثلاثة.
- تغيير **`input.type`** بين `password` و`text` هو الحل الكلاسيكي لإظهار كلمة السر.
- **`aria-pressed`** بيقول لقارئ الشاشة إن الزرار «مضغوط»، وده بدل ما نغيّر `aria-label` كل مرة (الاسم يفضل ثابت «إظهار كلمة السر» وحالته هي اللي تتغيّر).
- أيقونة العين بتتبدّل 👁 ↔ 🙈 علامة بصرية.

:::tests
الضغط بيظهر كلمة السر وبيرجّع يخفيها :: click('.toggle[data-target="login-password"]'); const a = $('#login-password').type === 'text' && $('.toggle[data-target="login-password"]').getAttribute('aria-pressed') === 'true'; click('.toggle[data-target="login-password"]'); return a && $('#login-password').type === 'password' && $('.toggle[data-target="login-password"]').getAttribute('aria-pressed') === 'false';
الأيقونة بتتبدّل :: const b = $('.toggle[data-target="login-password"]'); const first = b.textContent.trim(); click('.toggle[data-target="login-password"]'); const second = b.textContent.trim(); click('.toggle[data-target="login-password"]'); return first !== second && b.textContent.trim() === first;
كل زرار بيتحكم في حقله بس :: ev('showTab("register")'); click('.toggle[data-target="reg-confirm"]'); const a = $('#reg-confirm').type === 'text' && $('#reg-password').type === 'password' && $('#login-password').type === 'password'; click('.toggle[data-target="reg-confirm"]'); ev('showTab("login")'); return a && $('#reg-confirm').type === 'password';
الضغط على أي حاجة تانية مبيعملش خطأ :: click('#tab-register'); click('#tab-login'); click('.auth__title'); return errors.length === 0 && $('#login-password').type === 'password';
تفويض على document مش على كل زرار :: /document\.addEventListener\(\s*["']click["']/.test(src.js) && /\.closest\(\s*["']\.toggle["']\s*\)/.test(src.js) && /dataset\.target/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`document.addEventListener("click", (e) => { const btn = e.target.closest(".toggle"); if (!btn) return; const input = qs("#" + btn.dataset.target); const show = input.type === "password"; input.type = show ? "text" : "password"; btn.setAttribute("aria-pressed", String(show)); btn.textContent = show ? "🙈" : "👁"; });`
:::

## step: دوال التحقق

قبل ما نعرض أي خطأ، نكتب **منطق التحقق** لوحده: دوال **نقية** (pure): بتاخد قيمة وبترجّع **رسالة الخطأ** (أو نص فاضي `""` لو القيمة سليمة). مش بتلمس الصفحة خالص:

```js
// ===== التحقق من المدخلات =====
function validateName(value) {
  const name = value.trim();
  if (name.length < 2) return "اكتب اسمك (حرفين على الأقل)";
  if (name.length > 40) return "الاسم طويل جداً";
  return "";
}

function validateEmail(value) {
  const email = value.trim();
  if (email === "") return "اكتب بريدك الإلكتروني";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return "البريد غير صحيح. مثال: name@example.com";
  }
  return "";
}

function validatePassword(value) {
  if (value.length < 8) return "كلمة السر 8 خانات على الأقل";
  if (!/\p{L}/u.test(value) || !/\d/.test(value)) {
    return "لازم تحتوي على حرف ورقم";
  }
  return "";
}

function validateConfirm(password, confirm) {
  if (confirm === "") return "أكّد كلمة السر";
  if (password !== confirm) return "كلمتا السر مش متطابقتين";
  return "";
}
```

- فصل المنطق عن العرض بيخلّي الدوال **سهلة الاختبار** ومعاد استخدامها (نفس `validateEmail` للدخول والتسجيل).
- **`trim()`** للاسم والبريد: مسافات بالغلط في الأول أو الآخر مش مشكلة. لكن **كلمة السر مبنعملهاش `trim`**: المسافة ممكن تكون جزء منها.
- **تعبير البريد** `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`: أي حاجة من غير مسافات أو `@`، ثم `@`، ثم أي حاجة، ثم نقطة، ثم حرفين على الأقل. ده **فحص شكلي** مش مثالي (البريد الحقيقي الوحيد اللي يتأكد منه هو إنك تبعتله رسالة) لكنه بيمسك الأخطاء الشائعة.
- **`\p{L}`** مع علامة **`u`**: أي **حرف** في أي لغة (عربي وإنجليزي وغيره). لو استخدمنا `[a-zA-Z]` المستخدم العربي مش هيقدر يكتب كلمة سر بحروف عربية.
- **كل رسالة بتشرح اللي ناقص** («8 خانات على الأقل») مش مجرد «غلط».

:::tests
validateName بتقبل اسم سليم وبترفض القصير والطويل :: ev('validateName("نور") === "" && validateName("  أحمد  ") === "" && validateName("") !== "" && validateName(" ا ") !== "" && validateName("x".repeat(41)) !== ""')
validateEmail بتقبل الصح :: ev('validateEmail("a@b.co") === "" && validateEmail("name.last+tag@example.com") === "" && validateEmail("  me@site.org ") === ""')
validateEmail بترفض الغلط :: ev('["", "abc", "a@b", "a b@c.com", "@c.com", "a@b.c", "a@b@c.com"].every(v => validateEmail(v) !== "")')
رسالة البريد الفاضي غير رسالة الشكل الغلط :: ev('validateEmail("") !== validateEmail("abc")')
validatePassword بتقبل الصح (بما فيه العربي) :: ev('validatePassword("abcd1234") === "" && validatePassword("كلمة1234") === "" && validatePassword("My pass 99") === ""')
validatePassword بترفض القصيرة والناقصة :: ev('["", "abc123", "abcdefgh", "12345678"].every(v => validatePassword(v) !== "")')
رسالة القصيرة غير رسالة اللي ناقصها حرف أو رقم :: ev('validatePassword("abc") !== validatePassword("abcdefgh") && validatePassword("abcdefgh") === validatePassword("12345678")')
validateConfirm بتقارن كلمتين السر :: ev('validateConfirm("abcd1234", "abcd1234") === "" && validateConfirm("abcd1234", "abcd123") !== "" && validateConfirm("abcd1234", "") !== ""')
رسالة التأكيد الفاضي غير رسالة عدم التطابق :: ev('validateConfirm("a", "") !== validateConfirm("a", "b")')
الدوال نقية: ترجّع نص وبتتنادى من غير ما تلمس الصفحة :: ev('[validateName("x"), validateEmail("x"), validatePassword("x"), validateConfirm("a", "b")].every(v => typeof v === "string" && v.length > 3)') && errors.length === 0
استخدام \p{L} مع علامة u :: /\\p\{L\}/.test(src.js) && /\/u\b/.test(src.js)
:::
:::hint
كل دالة بترجّع نص: الرسالة أو `""`. مثال: `function validateConfirm(password, confirm) { if (confirm === "") return "أكّد كلمة السر"; if (password !== confirm) return "كلمتا السر مش متطابقتين"; return ""; }` وللحرف: `/\p{L}/u.test(value)` وللرقم: `/\d/.test(value)`.
:::

## step: رسائل الخطأ لحظياً

نربط التحقق بالشاشة. **متى** نعرض الخطأ؟ مش مع أول حرف بيتكتب (مزعج)، ولا بعد الإرسال بس (متأخر). **القاعدة الذهبية**: نتحقق لما المستخدم **يسيب الحقل** (`focusout`)، وبعد ما يبان الخطأ نتحقق **مع كل حرف** علشان الخطأ يختفي لحظة ما يتصلّح. أولاً CSS للحقل الغلط:

```css
.field input[aria-invalid="true"] {
  background: #fef2f2;
  border-color: #dc2626;
}

.field input[aria-invalid="true"]:focus {
  box-shadow: 0 0 0 4px rgb(220 38 38 / 0.2);
}
```

وفي `script.js`:

```js
// ===== عرض الأخطاء =====
function setError(input, message) {
  qs("#" + input.id + "-error").textContent = message;
  input.setAttribute("aria-invalid", String(message !== ""));
}

const rules = {
  "reg-name": () => validateName(qs("#reg-name").value),
  "reg-email": () => validateEmail(qs("#reg-email").value),
  "reg-password": () => validatePassword(qs("#reg-password").value),
  "reg-confirm": () =>
    validateConfirm(qs("#reg-password").value, qs("#reg-confirm").value),
  "login-email": () => validateEmail(qs("#login-email").value),
  "login-password": () =>
    qs("#login-password").value === "" ? "اكتب كلمة السر" : "",
};

function checkField(input) {
  const rule = rules[input.id];
  const message = rule ? rule() : "";
  setError(input, message);
  return message === "";
}

document.addEventListener("focusout", (e) => {
  if (e.target.matches("input")) checkField(e.target);
});

document.addEventListener("input", (e) => {
  if (e.target.getAttribute("aria-invalid") === "true") {
    checkField(e.target);
  }
  if (e.target.id === "reg-password" && qs("#reg-confirm").value !== "") {
    checkField(qs("#reg-confirm"));
  }
});
```

- **`setError(input, message)`** بتكتب الرسالة في `small` الخاصة بالحقل (`id + "-error"`) وبتحط **`aria-invalid`** `"true"` أو `"false"`. ده المعيار اللي قارئ الشاشة بيعتمد عليه، وبنستخدمه كمان كـ **selector** في CSS: `input[aria-invalid="true"]`: حالة واحدة بتخدم الشكل والإتاحة.
- **`rules`** كائن بيربط **id الحقل** بدالة التحقق بتاعته. `checkField` بتدوّر على الدالة وبتشغّلها. إضافة حقل جديد = سطر جديد في الكائن.
- ليه **`focusout`** مش `blur`؟ لأن `blur` **مبيطلعش لفوق (no bubbling)**، فمش ينفع نسمع عليه على `document`. أما `focusout` بيطلع، فنسمع مرة واحدة لكل الحقول.
- الـ `input` بيتحقق **بس لو الحقل أصلاً فيه خطأ** (`aria-invalid="true"`): كده الخطأ بيختفي وإنت بتصلّحه.
- **تأكيد كلمة السر**: لو غيّرت كلمة السر بعد ما كتبت التأكيد، لازم نعيد فحص التأكيد (ممكن كان متطابق وبقى لأ).

:::tests
rules فيها كل الحقول الستة :: ev('Object.keys(rules).sort().join()') === 'login-email,login-password,reg-confirm,reg-email,reg-name,reg-password'
checkField بترجّع true لو سليم وfalse لو غلط وبتكتب الرسالة :: ev('showTab("register")'); type('#reg-name', 'ن'); const bad = ev('checkField(document.querySelector("#reg-name"))'); const msg = txt('#reg-name-error'); type('#reg-name', 'نور'); const good = ev('checkField(document.querySelector("#reg-name"))'); return bad === false && msg === ev('validateName("ن")') && good === true && txt('#reg-name-error') === '' && $('#reg-name').getAttribute('aria-invalid') === 'false';
الخطأ بيظهر لما نسيب الحقل :: ev('showTab("register")'); type('#reg-email', 'abc'); $('#reg-email').dispatchEvent(new win.FocusEvent('focusout', { bubbles: true })); return txt('#reg-email-error') === ev('validateEmail("abc")') && $('#reg-email').getAttribute('aria-invalid') === 'true';
وبيختفي بمجرد ما نصلّحه من غير ما نسيب الحقل :: ev('showTab("register")'); type('#reg-email', 'abc'); $('#reg-email').dispatchEvent(new win.FocusEvent('focusout', { bubbles: true })); type('#reg-email', 'a@b.com'); return txt('#reg-email-error') === '' && $('#reg-email').getAttribute('aria-invalid') === 'false';
مفيش خطأ بيظهر وإحنا بنكتب لأول مرة :: ev('showTab("register")'); ev('setError(document.querySelector("#reg-password"), "")'); type('#reg-password', 'a'); return txt('#reg-password-error') === '' && $('#reg-password').getAttribute('aria-invalid') === 'false';
حقل سليم عند الخروج مفيهوش خطأ :: ev('showTab("register")'); type('#reg-name', 'سلمى'); $('#reg-name').dispatchEvent(new win.FocusEvent('focusout', { bubbles: true })); return txt('#reg-name-error') === '' && $('#reg-name').getAttribute('aria-invalid') === 'false';
تأكيد كلمة السر بيتعاد فحصه لما كلمة السر تتغيّر :: ev('showTab("register")'); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd12'); $('#reg-confirm').dispatchEvent(new win.FocusEvent('focusout', { bubbles: true })); const a = txt('#reg-confirm-error') !== ''; type('#reg-password', 'abcd12'); return a && txt('#reg-confirm-error') === '';
حقول الدخول متحقق منها برضه :: ev('showTab("login")'); type('#login-password', ''); $('#login-password').dispatchEvent(new win.FocusEvent('focusout', { bubbles: true })); const a = txt('#login-password-error') !== ''; type('#login-email', 'x'); $('#login-email').dispatchEvent(new win.FocusEvent('focusout', { bubbles: true })); return a && txt('#login-email-error') !== '';
الحقل الغلط أحمر :: ev('showTab("register")'); const st = doc.createElement('style'); st.textContent = '*, *::before, *::after { transition: none !important; }'; doc.head.appendChild(st); type('#reg-email', 'abc'); $('#reg-email').dispatchEvent(new win.FocusEvent('focusout', { bubbles: true })); const bad = colorIs('#reg-email', 'border-top-color', '#dc2626') && colorIs('#reg-email', 'background-color', '#fef2f2'); type('#reg-email', 'a@b.com'); return bad && colorIs('#reg-email', 'border-top-color', '#cbd5e1');
بيسمع على focusout مش blur :: /addEventListener\(\s*["']focusout["']/.test(src.js) && !/addEventListener\(\s*["']blur["']/.test(src.js) && /\[aria-invalid="true"\]/.test(src.css)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function setError(input, message) { qs("#" + input.id + "-error").textContent = message; input.setAttribute("aria-invalid", String(message !== "")); }` و`function checkField(input) { const rule = rules[input.id]; const message = rule ? rule() : ""; setError(input, message); return message === ""; }` وبعدين `document.addEventListener("focusout", ...)` و`document.addEventListener("input", ...)`.
:::

## step: مقياس قوة كلمة السر

وإنت بتكتب كلمة السر، شريط صغير بيقولك **ضعيفة / متوسطة / قوية**. HTML (تحت حقل كلمة السر في التسجيل)، وCSS، وبعدين JavaScript:

```html
          <div class="strength" id="strength" data-level="none"
               aria-hidden="true">
            <span class="strength__bar"></span>
          </div>
          <small class="strength__text" id="strength-text"
                 aria-live="polite"></small>
```

```css
.strength {
  height: 6px;
  overflow: hidden;
  background: #e2e8f0;
  border-radius: 99px;
}

.strength__bar {
  display: block;
  width: 0;
  height: 100%;
  border-radius: inherit;
  transition: width 0.25s, background 0.25s;
}

.strength[data-level="weak"] .strength__bar {
  width: 33%;
  background: #dc2626;
}

.strength[data-level="medium"] .strength__bar {
  width: 66%;
  background: #d97706;
}

.strength[data-level="strong"] .strength__bar {
  width: 100%;
  background: #16a34a;
}

.strength__text {
  display: block;
  min-height: 1.2em;
  font-size: 0.85rem;
  color: #475569;
}
```

```js
const strengthEl = qs("#strength");
const strengthText = qs("#strength-text");
```

```js
// ===== قوة كلمة السر =====
function passwordStrength(value) {
  if (value === "") return { level: "none", label: "" };
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 12) points += 1;
  if (/\p{Ll}/u.test(value) && /\p{Lu}/u.test(value)) points += 1;
  if (/\d/.test(value)) points += 1;
  if (/[^\p{L}\d]/u.test(value)) points += 1;

  if (points <= 2) return { level: "weak", label: "ضعيفة" };
  if (points === 3) return { level: "medium", label: "متوسطة" };
  return { level: "strong", label: "قوية" };
}

function renderStrength() {
  const { level, label } = passwordStrength(qs("#reg-password").value);
  strengthEl.dataset.level = level;
  strengthText.textContent = label ? "قوة كلمة السر: " + label : "";
}

qs("#reg-password").addEventListener("input", renderStrength);
```

- **`passwordStrength(value)`** بتحسب **نقاط**: الطول ٨ (+١) و١٢ (+٢)، وحروف كبيرة وصغيرة معاً (+١)، ورقم (+١)، ورمز (+١). الناتج: ضعيفة (٢ أو أقل)، متوسطة (٣)، قوية (٤+). بترجّع كائن `{ level, label }`.
- **`\p{Ll}`** حرف صغير و**`\p{Lu}`** حرف كبير (Unicode)، و`[^\p{L}\d]` أي حاجة مش حرف ولا رقم (يعني رمز أو مسافة).
- ده **مقياس إرشادي مبسّط** مش حكم نهائي: كلمة سر زي `Abcd1234!` بتطلع «قوية» وهي ضعيفة فعلياً لأنها متوقّعة. المقاييس الحقيقية (زي zxcvbn) بتقارن بقواميس كلمات السر الشائعة.
- **`data-level`**: JavaScript بتكتب مستوى واحد في خاصية، وCSS هي اللي بتختار العرض واللون من `[data-level="..."]`. الفصل ده بيخلّي الكود نضيف.
- الشريط **`aria-hidden="true"`** (زخرفة)، والنص «قوة كلمة السر: متوسطة» هو اللي بيوصل لقارئ الشاشة بـ `aria-live`.

:::tests
الشريط والنص في حقل كلمة السر :: !!$('#reg-password').closest('.field').querySelector('.strength#strength[data-level="none"] > .strength__bar') && !!$('#strength-text') && $('#strength').getAttribute('aria-hidden') === 'true' && $('#strength-text').getAttribute('aria-live') === 'polite'
المستويات لحالات مختلفة :: ev('passwordStrength("").level === "none" && passwordStrength("abc").level === "weak" && passwordStrength("abcd1234").level === "weak" && passwordStrength("abcdefghijkl").level === "weak"')
متوسطة وقوية :: ev('passwordStrength("Abcd1234").level === "medium" && passwordStrength("Abcd1234!").level === "strong" && passwordStrength("Abcd1234!xyz").level === "strong"')
التسميات بالعربي :: ev('passwordStrength("abc").label === "ضعيفة" && passwordStrength("Abcd1234").label === "متوسطة" && passwordStrength("Abcd1234!").label === "قوية" && passwordStrength("").label === ""')
بتتعامل مع الحروف العربية من غير خطأ :: ev('["none", "weak", "medium", "strong"].includes(passwordStrength("كلمةسر12345").level)') && errors.length === 0
الكتابة بتحدّث الشريط والنص :: ev('showTab("register")'); type('#reg-password', 'Abcd1234'); const a = $('#strength').dataset.level === 'medium' && txt('#strength-text') === 'قوة كلمة السر: متوسطة'; type('#reg-password', 'Abcd1234!'); const b = $('#strength').dataset.level === 'strong'; type('#reg-password', ''); return a && b && $('#strength').dataset.level === 'none' && txt('#strength-text') === '';
لون وعرض الشريط حسب المستوى :: ev('showTab("register")'); const st = doc.createElement('style'); st.textContent = '*, *::before, *::after { transition: none !important; }'; doc.head.appendChild(st); const ratio = () => rect('.strength__bar').width / rect('.strength').width; $('#strength').dataset.level = 'weak'; const w = Math.abs(ratio() - 0.33) < 0.03 && colorIs('.strength__bar', 'background-color', '#dc2626'); $('#strength').dataset.level = 'medium'; const m = Math.abs(ratio() - 0.66) < 0.03 && colorIs('.strength__bar', 'background-color', '#d97706'); $('#strength').dataset.level = 'strong'; const s = Math.abs(ratio() - 1) < 0.03 && colorIs('.strength__bar', 'background-color', '#16a34a'); $('#strength').dataset.level = 'none'; return w && m && s;
مسار الشريط رفيع ومدوّر :: ev('showTab("register")'); return rect('.strength').height >= 4 && rect('.strength').height <= 10 && colorIs('.strength', 'background-color', '#e2e8f0') && css('.strength', 'overflow') === 'hidden';
:::
:::hint
`function renderStrength() { const { level, label } = passwordStrength(qs("#reg-password").value); strengthEl.dataset.level = level; strengthText.textContent = label ? "قوة كلمة السر: " + label : ""; }` وبعدها `qs("#reg-password").addEventListener("input", renderStrength);` وفي CSS: `.strength[data-level="weak"] .strength__bar { width: 33%; background: #dc2626; }`
:::

## step: تخزين المستخدمين

دلوقتي «قاعدة البيانات»: مصفوفة مستخدمين في `localStorage`. بنعزل التخزين في **٤ دوال صغيرة**، وباقي التطبيق مبيلمسش `localStorage` مباشرة أبداً:

```js
// ===== التخزين =====
const USERS_KEY = "xcode-auth-users";
```

```js
// ===== المستخدمين =====
function loadUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  } catch (error) {
    return false;
  }
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function findUser(email) {
  const target = normalizeEmail(email);
  return loadUsers().find((user) => user.email === target) || null;
}
```

- **`loadUsers`** دفاعية: `JSON.parse(null)` بترجّع `null` (لو مفيش بيانات)، و`JSON.parse` على نص تالف **بترمي خطأ** (بنمسكه)، وممكن يكون المخزّن كائن مش مصفوفة. في **كل الحالات دي** بنرجّع `[]`، فباقي الكود يشتغل على مصفوفة دايماً.
- **`saveUsers`** بترجّع `true` أو `false`: التخزين ممكن يفشل (مساحة، وضع خاص)، والمُنادي لازم يعرف علشان يقول للمستخدم.
- **`normalizeEmail`**: `Nour@Example.com` و`nour@example.com ` نفس الشخص. بنوحّد الشكل (مسافات وحروف صغيرة) قبل الحفظ **وقبل البحث**.
- **`findUser`** بترجّع المستخدم أو `null` (مش `undefined`): قيمة واضحة بنفحصها بـ `if (user)`.
- مفتاح واحد `xcode-auth-users` بنحطه في ثابت علشان ميتكتبش غلط في مكانين.

:::tests
USERS_KEY ثابت بالاسم المتفق عليه :: ev('USERS_KEY') === 'xcode-auth-users'
loadUsers من غير بيانات بترجّع قايمة فاضية :: win.localStorage.removeItem('xcode-auth-users'); const a = ev('loadUsers()'); return Array.isArray(a) && a.length === 0;
loadUsers بتقرا المحفوظ :: win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, email: 'a@b.co' }])); const a = ev('loadUsers()'); win.localStorage.removeItem('xcode-auth-users'); return a.length === 1 && a[0].id === 1 && a[0].email === 'a@b.co';
بيانات تالفة أو مش مصفوفة بترجّع قايمة فاضية :: win.localStorage.setItem('xcode-auth-users', '{مش json'); const a = ev('loadUsers()'); win.localStorage.setItem('xcode-auth-users', '{"x":1}'); const b = ev('loadUsers()'); win.localStorage.removeItem('xcode-auth-users'); return Array.isArray(a) && a.length === 0 && Array.isArray(b) && b.length === 0;
saveUsers بتحفظ وبترجّع true :: win.localStorage.removeItem('xcode-auth-users'); const ok = ev('saveUsers([{ id: 5, email: "x@y.co" }])'); const saved = JSON.parse(win.localStorage.getItem('xcode-auth-users')); win.localStorage.removeItem('xcode-auth-users'); return ok === true && saved.length === 1 && saved[0].id === 5;
saveUsers بترجّع false لو التخزين فشل :: const ls = win.localStorage; const o = ls.setItem; ls.setItem = () => { throw new Error('full'); }; try { return ev('saveUsers([])') === false; } finally { ls.setItem = o; }
normalizeEmail بتشيل المسافات وتصغّر الحروف :: ev('normalizeEmail("  Nour@Example.COM ")') === 'nour@example.com'
findUser بتدوّر من غير حساسية لحالة الحروف أو المسافات :: win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com' }])); const u = ev('findUser("  NOUR@example.com ")'); const none = ev('findUser("other@example.com")'); win.localStorage.removeItem('xcode-auth-users'); return !!u && u.id === 1 && none === null;
بيستخدم try/catch وبيحوّل JSON :: (src.js.match(/try\s*\{/g) || []).length >= 2 && /Array\.isArray/.test(src.js) && /JSON\.stringify/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function loadUsers() { try { const data = JSON.parse(localStorage.getItem(USERS_KEY)); return Array.isArray(data) ? data : []; } catch (error) { return []; } }` و`findUser`: `return loadUsers().find((user) => user.email === normalizeEmail(email)) || null;`
:::

## step: تجزئة كلمة السر

أهم قاعدة أمان في أي نظام حسابات: **متخزّنش كلمة السر نفسها أبداً**. بنخزّن **تجزئة (hash)**: ناتج دالة في اتجاه واحد، من الناتج **مستحيل عملياً** ترجع لكلمة السر. وقت الدخول بنجزّئ اللي كتبه المستخدم ونقارن.

```js
// ===== تجزئة كلمة السر =====
function toHex(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function randomSalt() {
  return toHex(crypto.getRandomValues(new Uint8Array(16)));
}

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + ":" + password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return toHex(new Uint8Array(digest));
}
```

- **SHA-256** بتحوّل أي نص لـ ٣٢ بايت دايماً (٦٤ حرف hex)، ونفس المدخل دايماً نفس الناتج، وأي تغيير صغير يغيّر الناتج بالكامل.
- **الـ salt**: نص **عشوائي** بنضيفه لكل مستخدم قبل التجزئة. من غيره، اتنين استخدموا نفس كلمة السر يطلع لهم نفس الـ hash، ومخترق ممكن يجهّز **جدول جاهز** (rainbow table) لكلمات السر الشائعة ويقارن. مع salt مختلف لكل مستخدم، كل واحد يحتاج حساب لوحده. الـ salt **مش سر**، بيتخزّن جنب الـ hash.
- **`crypto.getRandomValues`** مولّد أرقام عشوائية **آمن** (مش `Math.random`!). ٦ ٢ بايت = ٣٢ حرف hex.
- **`crypto.subtle.digest`** دالة **async** (بترجّع Promise) علشان كده `hashPassword` هي `async` وبنستخدم `await`. وبيشتغل بس على **https أو localhost** (سياق آمن).
- **`TextEncoder`** بيحوّل النص (بما فيه العربي) لبايتات UTF-8.
- **`toHex`**: كل بايت لحرفين hex بـ `padStart(2, "0")` (علشان `5` تبقى `05`).

> [!warn] تنبيه صريح
> SHA-256 **سريعة** جداً، وده عيب في تخزين كلمات السر: المخترق يجرّب مليارات التخمينات في الثانية. الأنظمة الحقيقية بتستخدم دوال **بطيئة عمداً** (bcrypt وscrypt وArgon2) على السيرفر. وكمان هنا التجزئة في المتصفح بتحمي بس من إن حد يقرا الـ hash ويعرف كلمة السر عن طريق النظر، مش من مخترق عنده وصول للمتصفح. استخدمناها لأن الفكرة (hash + salt) هي نفس الفكرة.

:::tests
randomSalt بترجّع ٣٢ خانة hex وكل مرة مختلفة :: const a = ev('randomSalt()'); const b = ev('randomSalt()'); return /^[0-9a-f]{32}$/.test(a) && /^[0-9a-f]{32}$/.test(b) && a !== b;
hashPassword بترجّع ٦٤ خانة hex :: const h = await ev('hashPassword("abcd1234", "s1")'); return /^[0-9a-f]{64}$/.test(h);
نفس المدخلات تدّي نفس الناتج :: const a = await ev('hashPassword("abcd1234", "s1")'); const b = await ev('hashPassword("abcd1234", "s1")'); return a === b;
salt أو كلمة سر مختلفة تدّي hash مختلف :: const a = await ev('hashPassword("abcd1234", "s1")'); const b = await ev('hashPassword("abcd1234", "s2")'); const c = await ev('hashPassword("abcd12345", "s1")'); return a !== b && a !== c && b !== c;
الـ hash مفيهوش كلمة السر :: const h = await ev('hashPassword("Secret123", "ab")'); return !h.toLowerCase().includes('secret');
بتتعامل مع العربي :: const h = await ev('hashPassword("كلمة١٢٣٤", "s")'); return /^[0-9a-f]{64}$/.test(h);
hashPassword بترجّع Promise :: ev('hashPassword("x", "y") instanceof Promise') === true
بيستخدم SHA-256 وcrypto.subtle ومولّد آمن :: /async\s+function\s+hashPassword/.test(src.js) && /SHA-256/.test(src.js) && /crypto\.subtle\.digest/.test(src.js) && /getRandomValues/.test(src.js) && !/Math\.random/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function toHex(bytes) { return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join(""); }` و`async function hashPassword(password, salt) { const data = new TextEncoder().encode(salt + ":" + password); const digest = await crypto.subtle.digest("SHA-256", data); return toHex(new Uint8Array(digest)); }`
:::

## step: إنشاء الحساب

نجمّع كل حاجة في **handler** الإرسال لفورم التسجيل: نتحقق، نمنع التكرار، نجزّئ، نحفظ، وننقل المستخدم لشاشة الدخول. العنصرين الجداد:

```js
const loginMsg = qs("#login-msg");
const registerMsg = qs("#register-msg");
```

```js
// ===== إنشاء حساب =====
function setFormMessage(el, text, kind) {
  el.textContent = text;
  el.className = text ? "form__msg is-" + kind : "form__msg";
}

async function handleRegister(e) {
  e.preventDefault();
  setFormMessage(registerMsg, "", "");

  const ids = ["reg-name", "reg-email", "reg-password", "reg-confirm"];
  const inputs = ids.map((id) => qs("#" + id));
  const valid = inputs.map(checkField);
  const firstBad = inputs.find((_, i) => !valid[i]);
  if (firstBad) {
    firstBad.focus();
    return;
  }

  const email = normalizeEmail(inputs[1].value);
  if (findUser(email)) {
    setFormMessage(registerMsg, "البريد ده مسجّل قبل كده. جرّب تدخل.", "error");
    return;
  }

  const button = qs("#register-submit");
  button.disabled = true;
  try {
    const salt = randomSalt();
    const users = loadUsers();
    users.push({
      id: Math.max(0, ...users.map((u) => u.id)) + 1,
      name: inputs[0].value.trim(),
      email,
      salt,
      hash: await hashPassword(inputs[2].value, salt),
      createdAt: new Date().toISOString(),
    });
    if (!saveUsers(users)) {
      setFormMessage(registerMsg, "مقدرناش نحفظ الحساب. جرّب تاني.", "error");
      return;
    }
  } finally {
    button.disabled = false;
  }

  registerForm.reset();
  renderStrength();
  showTab("login");
  qs("#login-email").value = email;
  setFormMessage(loginMsg, "تم إنشاء الحساب ✅ ادخل بكلمة السر.", "success");
  qs("#login-password").focus();
}

registerForm.addEventListener("submit", handleRegister);
```

- **`e.preventDefault()`** الأول: مننحبش الصفحة تتحمّل من جديد.
- **نتحقق من كل الحقول** بـ `inputs.map(checkField)` (مش بنقف عند أول غلط): المستخدم يشوف **كل** الأخطاء مرة واحدة. بعدين `find` بتجيب أول حقل غلط ونحط عليه **التركيز** `focus()` (مفيد لقارئ الشاشة والكيبورد).
- **البريد المكرر**: `findUser(email)` قبل الإنشاء. رسالة التسجيل ممكن تقول «مسجّل قبل كده» (بخلاف الدخول اللي لازم يخبّي).
- **الـ id الجديد**: `Math.max(0, ...ids) + 1` (نفس فكرة تطبيق المهام) علشان مفيش اتنين بنفس الرقم حتى بعد مسح مستخدم.
- **نخزّن**: الاسم والبريد المنظّف و`salt` و`hash` وتاريخ الإنشاء. **مفيش `password` خالص** في الكائن.
- **`try/finally` حوالين العملية**: الزرار بيتقفل أثناء الانتظار (التجزئة `await`) علشان الضغط المزدوج ميعملش حسابين، و`finally` بتفتحه في **كل الأحوال** حتى لو `return` بدري.
- لو `saveUsers` رجّعت `false`: رسالة خطأ ونوقف.
- بعد النجاح: `reset()` للفورم، ومقياس القوة يرجع، والتبويب يتحوّل للدخول **والبريد معبّى** وكلمة السر في التركيز: خطوة طبيعية.
- **`setFormMessage`** بتكتب النص وبتحط كلاس `is-error` أو `is-success` (أو بتشيل الكلاس لو النص فاضي).

:::tests
بيانات ناقصة: الحساب مبيتعملش والأخطاء بتظهر تحت كل حقل :: win.localStorage.removeItem('xcode-auth-users'); ev('showTab("register")'); type('#reg-name', ''); type('#reg-email', 'bad'); type('#reg-password', 'abc'); type('#reg-confirm', 'x'); submit('#register-form'); await wait(80); return ev('loadUsers().length') === 0 && txt('#reg-name-error') !== '' && txt('#reg-email-error') !== '' && txt('#reg-password-error') !== '' && txt('#reg-confirm-error') !== '';
التركيز بيروح لأول حقل فيه خطأ :: win.localStorage.removeItem('xcode-auth-users'); const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this.id); return orig.apply(this, arguments); }; try { ev('showTab("register")'); type('#reg-name', 'نور'); type('#reg-email', 'bad'); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd1234'); calls.length = 0; submit('#register-form'); await wait(80); return calls.includes('reg-email') && !calls.includes('reg-name'); } finally { win.HTMLElement.prototype.focus = orig; }
كلمتين السر مش متطابقتين :: win.localStorage.removeItem('xcode-auth-users'); ev('showTab("register")'); type('#reg-name', 'نور'); type('#reg-email', 'n@x.co'); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd12345'); submit('#register-form'); await wait(80); return ev('loadUsers().length') === 0 && txt('#reg-confirm-error') === ev('validateConfirm("abcd1234", "abcd12345")');
حساب سليم بيتخزّن بالشكل الصح من غير كلمة السر :: win.localStorage.removeItem('xcode-auth-users'); ev('showTab("register")'); type('#reg-name', '  نور  '); type('#reg-email', ' Nour@Example.com '); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd1234'); submit('#register-form'); await wait(200); const u = ev('loadUsers()'); const raw = win.localStorage.getItem('xcode-auth-users') || ''; return u.length === 1 && u[0].name === 'نور' && u[0].email === 'nour@example.com' && /^[0-9a-f]{32}$/.test(u[0].salt) && /^[0-9a-f]{64}$/.test(u[0].hash) && Number.isFinite(u[0].id) && raw.indexOf('abcd1234') === -1 && !('password' in u[0]);
الـ hash المخزّن هو hash كلمة السر بالـ salt بتاعه :: win.localStorage.removeItem('xcode-auth-users'); ev('showTab("register")'); type('#reg-name', 'سلمى'); type('#reg-email', 's@x.co'); type('#reg-password', 'Pass12345'); type('#reg-confirm', 'Pass12345'); submit('#register-form'); await wait(200); const u = ev('loadUsers()')[0]; const again = await ev('hashPassword("Pass12345", "' + u.salt + '")'); return again === u.hash;
بعد النجاح: تبويب الدخول والبريد متعبّى ورسالة نجاح والفورم اتفضّى :: win.localStorage.removeItem('xcode-auth-users'); ev('showTab("register")'); type('#reg-name', 'نور'); type('#reg-email', 'Nour@Example.com'); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd1234'); submit('#register-form'); await wait(200); return $('#login-form').hidden === false && $('#register-form').hidden === true && $('#login-email').value === 'nour@example.com' && $('#login-msg').classList.contains('is-success') && txt('#login-msg').length > 5 && $('#reg-name').value === '' && $('#reg-password').value === '' && $('#strength').dataset.level === 'none' && $('#register-submit').disabled === false;
نفس البريد مرتين: بيترفض برسالة خطأ :: win.localStorage.removeItem('xcode-auth-users'); const reg = async (name, email) => { ev('showTab("register")'); type('#reg-name', name); type('#reg-email', email); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd1234'); submit('#register-form'); await wait(200); }; await reg('نور', 'dup@x.co'); await reg('نور تاني', 'DUP@x.co'); return ev('loadUsers().length') === 1 && $('#register-msg').classList.contains('is-error') && txt('#register-msg').length > 5 && $('#register-form').hidden === false;
أكتر من مستخدم: id مختلف لكل واحد :: win.localStorage.removeItem('xcode-auth-users'); const reg = async (name, email) => { ev('showTab("register")'); type('#reg-name', name); type('#reg-email', email); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd1234'); submit('#register-form'); await wait(200); }; await reg('أ أ', 'a1@x.co'); await reg('ب ب', 'b2@x.co'); const u = ev('loadUsers()'); return u.length === 2 && u[0].id !== u[1].id && u[0].salt !== u[1].salt && u[0].hash !== u[1].hash;
لو التخزين فشل: رسالة خطأ ومفيش تحويل والزرار بيفتح :: win.localStorage.removeItem('xcode-auth-users'); const ls = win.localStorage; const o = ls.setItem; ls.setItem = () => { throw new Error('full'); }; try { ev('showTab("register")'); type('#reg-name', 'نور'); type('#reg-email', 'f@x.co'); type('#reg-password', 'abcd1234'); type('#reg-confirm', 'abcd1234'); submit('#register-form'); await wait(200); return $('#register-msg').classList.contains('is-error') && $('#register-form').hidden === false && $('#register-submit').disabled === false; } finally { ls.setItem = o; }
بيستخدم submit وasync وawait وtry/finally :: /addEventListener\(\s*["']submit["']/.test(src.js) && /async\s+function\s+handleRegister/.test(src.js) && /await\s+hashPassword/.test(src.js) && /finally\s*\{/.test(src.js) && /preventDefault\s*\(/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
جوه `handleRegister`: `e.preventDefault();` ثم `const inputs = ids.map((id) => qs("#" + id)); const valid = inputs.map(checkField); const firstBad = inputs.find((_, i) => !valid[i]); if (firstBad) { firstBad.focus(); return; }` ثم `findUser(email)` ثم `try { ... await hashPassword(...) ... saveUsers(users) } finally { button.disabled = false; }`.
:::

## step: تسجيل الدخول

الدخول بيعكس التسجيل: نتحقق، ندوّر على المستخدم، **نجزّئ كلمة السر المكتوبة بنفس الـ salt المخزّن**، ونقارن بالـ hash المحفوظ:

```js
// ===== تسجيل الدخول =====
async function handleLogin(e) {
  e.preventDefault();
  setFormMessage(loginMsg, "", "");

  const emailInput = qs("#login-email");
  const passInput = qs("#login-password");
  const valid = [checkField(emailInput), checkField(passInput)];
  if (!valid[0]) {
    emailInput.focus();
    return;
  }
  if (!valid[1]) {
    passInput.focus();
    return;
  }

  const user = findUser(emailInput.value);
  const hash = user ? await hashPassword(passInput.value, user.salt) : "";
  if (!user || hash !== user.hash) {
    setFormMessage(loginMsg, "البريد أو كلمة السر غلط", "error");
    passInput.value = "";
    passInput.focus();
    return;
  }
  const welcome = "أهلاً " + user.name + "! دخلت بنجاح ✅";
  setFormMessage(loginMsg, welcome, "success");
}

loginForm.addEventListener("submit", handleLogin);
```

- نتحقق من الحقلين، وأول حقل غلط ياخد التركيز.
- **`hash = user ? await hashPassword(...) : ""`**: لو المستخدم مش موجود مفيش salt نستخدمه، فمبنحسبش.
- **رسالة موحّدة**: «البريد أو كلمة السر غلط» سواء البريد **مش موجود** أو كلمة السر **غلط**. لو كتبنا «البريد مش مسجّل» نبقى بنخبّر أي حد يجرّب إيميلات إن إيميل معيّن **عنده حساب عندنا** (**user enumeration**). الرسالة الموحّدة بتمنع ده.
- بعد الفشل: **بنمسح كلمة السر** وبنرجّع التركيز لحقلها علشان يكتب من جديد.
- النجاح هنا **مؤقّت**: رسالة ترحيب. في الخطوة الجاية نعمل الجلسة الحقيقية وشاشة الترحيب.
- **بنقارن الـ hash بـ `!==`** (نصين). في سيرفر حقيقي بيستخدموا مقارنة **ثابتة الزمن** علشان ميتسرّبش أي حاجة من وقت المقارنة، لكن ده خارج نطاق متصفح.

:::tests
بيانات ناقصة: أخطاء الحقول ومفيش نجاح :: const seed = async () => { const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); }; await seed(); ev('showTab("login")'); type('#login-email', ''); type('#login-password', ''); submit('#login-form'); await wait(100); return txt('#login-email-error') !== '' && txt('#login-password-error') !== '' && !$('#login-msg').classList.contains('is-success');
التركيز بيروح لأول حقل فيه خطأ :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this.id); return orig.apply(this, arguments); }; try { ev('showTab("login")'); type('#login-email', 'bad'); type('#login-password', 'abcd1234'); calls.length = 0; submit('#login-form'); await wait(100); return calls.includes('login-email'); } finally { win.HTMLElement.prototype.focus = orig; }
دخول صح (حتى بحروف كبيرة في البريد) بيظهر ترحيب :: const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); ev('showTab("login")'); type('#login-email', 'NOUR@Example.com'); type('#login-password', 'abcd1234'); submit('#login-form'); await wait(200); return $('#login-msg').classList.contains('is-success') && txt('#login-msg').includes('نور');
كلمة سر غلط: رسالة خطأ وكلمة السر بتتمسح :: const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); ev('showTab("login")'); type('#login-email', 'nour@example.com'); type('#login-password', 'wrongpass1'); submit('#login-form'); await wait(200); return $('#login-msg').classList.contains('is-error') && !$('#login-msg').classList.contains('is-success') && $('#login-password').value === '' && !txt('#login-msg').includes('نور');
نفس رسالة الخطأ لو البريد مش موجود :: const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); ev('showTab("login")'); type('#login-email', 'nour@example.com'); type('#login-password', 'wrongpass1'); submit('#login-form'); await wait(200); const wrongPass = txt('#login-msg'); type('#login-email', 'nobody@example.com'); type('#login-password', 'abcd1234'); submit('#login-form'); await wait(200); return wrongPass.length > 5 && txt('#login-msg') === wrongPass && $('#login-msg').classList.contains('is-error');
الرسالة القديمة بتتمسح مع كل محاولة :: const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); ev('showTab("login")'); type('#login-email', 'nour@example.com'); type('#login-password', 'wrongpass1'); submit('#login-form'); await wait(200); type('#login-password', 'abcd1234'); submit('#login-form'); await wait(200); return $('#login-msg').classList.contains('is-success') && !$('#login-msg').classList.contains('is-error');
بيستخدم submit وasync وawait وhashPassword :: /addEventListener\(\s*["']submit["']/.test(src.js) && /async\s+function\s+handleLogin/.test(src.js) && /await\s+hashPassword/.test(src.js) && /findUser\s*\(/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
جوه `handleLogin`: بعد التحقق `const user = findUser(emailInput.value); const hash = user ? await hashPassword(passInput.value, user.salt) : "";` ثم `if (!user || hash !== user.hash) { setFormMessage(loginMsg, "البريد أو كلمة السر غلط", "error"); passInput.value = ""; passInput.focus(); return; }` وبعدها رسالة الترحيب. وفي آخر الملف `loginForm.addEventListener("submit", handleLogin);`
:::

## step: الجلسة وتسجيل الخروج

دلوقتي بدل رسالة «دخلت بنجاح» المؤقّتة: **شاشة ترحيب حقيقية**. وكمان **الجلسة**: لو قفلت الصفحة ورجعت، لسه داخل. أولاً CSS لشاشة الترحيب وزرار الخروج:

```css
.welcome {
  text-align: center;
}

.welcome__emoji {
  margin: 0;
  font-size: 3rem;
}

.welcome__title {
  margin: 0 0 6px;
  font-size: 1.6rem;
}

.welcome__title:focus {
  outline: none;
}

.welcome__text {
  margin: 0 0 20px;
  color: #475569;
}

.btn--ghost {
  color: #0f766e;
  background: transparent;
  border: 2px solid #0f766e;
}

.btn--ghost:hover:not(:disabled) {
  background: #f0fdfa;
}
```

وفي `script.js`: العناصر ومفتاح الجلسة:

```js
const guestEl = qs("#guest");
const welcomeEl = qs("#welcome");
const welcomeTitle = qs("#welcome-title");
const welcomeName = qs("#welcome-name");
const welcomeSince = qs("#welcome-since");
const logoutBtn = qs("#logout");
```

```js
const SESSION_KEY = "xcode-auth-session";
```

دوال الجلسة والشاشتين (بعد دوال التخزين والتجزئة):

```js
// ===== الجلسة =====
function saveSession(user) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  } catch (error) {
    console.warn("تعذّر حفظ الجلسة", error);
  }
}

function loadSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!session) return null;
    return loadUsers().find((user) => user.id === session.userId) || null;
  } catch (error) {
    return null;
  }
}

function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.warn("تعذّر مسح الجلسة", error);
  }
}

function showWelcome(user) {
  welcomeName.textContent = user.name;
  const since = new Date(user.createdAt).toLocaleDateString("ar-EG");
  welcomeSince.textContent = "عضو من " + since;
  guestEl.hidden = true;
  welcomeEl.hidden = false;
  welcomeTitle.focus();
}

function showGuest() {
  welcomeEl.hidden = true;
  guestEl.hidden = false;
  showTab("login");
}

function startSession(user) {
  saveSession(user);
  showWelcome(user);
}

logoutBtn.addEventListener("click", () => {
  clearSession();
  showGuest();
});
```

واستبدل الرسالة المؤقّتة في `handleLogin`:

```js
  loginForm.reset();
  startSession(user);
```

وفي آخر الملف استبدل `showTab("login");` بالتشغيل المبني على الجلسة:

```js
const savedUser = loadSession();
if (savedUser) {
  showWelcome(savedUser);
} else {
  showGuest();
}
```

- الجلسة بنخزّن فيها **`userId` بس** (مش الاسم ولا الـ hash). عند الاسترجاع `loadSession` بتدوّر على المستخدم بالـ id: لو اتمسح أو الجلسة تالفة بترجّع `null` وبنعامله كزائر.
- **`welcomeTitle.focus()`**: لما الشاشة تتبدّل، التركيز لازم يروح للمحتوى الجديد، وإلا مستخدم الكيبورد وقارئ الشاشة يفضل «واقف» على زرار اتخفى. العنوان له `tabindex="-1"` (ينفع نركّز عليه بالكود من غير ما يبقى في ترتيب Tab).
- **`toLocaleDateString("ar-EG")`** بيكتب التاريخ بالشكل العربي.
- **`loginForm.reset()`** قبل الجلسة: مفيش كلمة سر تفضل في الحقل بعد ما اتخفى الفورم.
- زرار الخروج: `clearSession()` ثم `showGuest()` اللي بترجّع تبويب الدخول.
- **كل المحتوى المعروض بـ `textContent`**: الاسم اللي المستخدم كتبه ممكن يكون فيه `<script>`، وبـ `textContent` بيتعرض كنص.

> [!note] ملاحظة
> الجلسة هنا مجرد `userId` في `localStorage`: أي حد يقدر يكتب أي id ويبقى «داخل». في نظام حقيقي السيرفر بيصدر **رمز جلسة عشوائي** بيتحقق منه، وبيتحط في كوكي `HttpOnly`.

:::tests
شاشة الترحيب منسّقة وزرار الخروج بحدود :: css('.welcome', 'text-align') === 'center' && parseFloat(css('.welcome__emoji', 'font-size')) >= 40 && parseFloat(css('.welcome__title', 'font-size')) >= 22 && colorIs('.btn--ghost', 'color', '#0f766e') && css('.btn--ghost', 'border-top-width') === '2px' && css('.btn--ghost', 'background-color') === 'rgba(0, 0, 0, 0)'
SESSION_KEY ثابت بالاسم المتفق عليه :: ev('SESSION_KEY') === 'xcode-auth-session'
showWelcome بتعرض الترحيب وبتخفي الزائر وبتنقل التركيز :: const calls = []; const orig = win.HTMLElement.prototype.focus; win.HTMLElement.prototype.focus = function () { calls.push(this.id); return orig.apply(this, arguments); }; try { ev('showWelcome({ id: 1, name: "نور", email: "n@x.co", createdAt: "2026-02-03T00:00:00.000Z" })'); return $('#welcome').hidden === false && $('#guest').hidden === true && txt('#welcome-name') === 'نور' && txt('#welcome-since').length > 5 && calls.includes('welcome-title'); } finally { win.HTMLElement.prototype.focus = orig; ev('showGuest()'); }
showGuest بترجّع الزائر وتبويب الدخول :: ev('showWelcome({ id: 1, name: "أ", email: "a@x.co", createdAt: "2026-02-03T00:00:00.000Z" })'); ev('showTab("register")'); ev('showGuest()'); return $('#welcome').hidden === true && $('#guest').hidden === false && $('#login-form').hidden === false && $('#register-form').hidden === true;
اسم فيه HTML بيتعرض كنص :: ev('showWelcome({ id: 1, name: "<b>س</b>", email: "a@x.co", createdAt: "2026-02-03T00:00:00.000Z" })'); const ok = txt('#welcome-name') === '<b>س</b>' && !$('#welcome-name b'); ev('showGuest()'); return ok;
startSession بتحفظ id المستخدم بس :: win.localStorage.removeItem('xcode-auth-session'); ev('startSession({ id: 7, name: "ن", email: "n@x.co", createdAt: "2026-02-03T00:00:00.000Z" })'); const s = JSON.parse(win.localStorage.getItem('xcode-auth-session')); const raw = win.localStorage.getItem('xcode-auth-session'); ev('showGuest()'); return s.userId === 7 && raw.indexOf('n@x.co') === -1 && raw.indexOf('hash') === -1;
loadSession بترجّع المستخدم لو الجلسة سليمة :: win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 3, name: 'نور', email: 'n@x.co', createdAt: '2026-01-01T00:00:00.000Z' }])); win.localStorage.setItem('xcode-auth-session', JSON.stringify({ userId: 3 })); const u = ev('loadSession()'); win.localStorage.removeItem('xcode-auth-session'); win.localStorage.removeItem('xcode-auth-users'); return !!u && u.id === 3 && u.name === 'نور';
loadSession بترجّع null لو مفيش جلسة أو المستخدم اتمسح أو الجلسة تالفة :: win.localStorage.removeItem('xcode-auth-session'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 3, name: 'نور', email: 'n@x.co' }])); const none = ev('loadSession()'); win.localStorage.setItem('xcode-auth-session', JSON.stringify({ userId: 99 })); const missing = ev('loadSession()'); win.localStorage.setItem('xcode-auth-session', '{مش json'); const bad = ev('loadSession()'); win.localStorage.removeItem('xcode-auth-session'); win.localStorage.removeItem('xcode-auth-users'); return none === null && missing === null && bad === null;
الدخول من الفورم بيفتح الترحيب وبيحفظ الجلسة ويمسح الحقول :: const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); win.localStorage.removeItem('xcode-auth-session'); ev('showGuest()'); type('#login-email', 'nour@example.com'); type('#login-password', 'abcd1234'); submit('#login-form'); await wait(250); const ok = $('#welcome').hidden === false && $('#guest').hidden === true && txt('#welcome-name') === 'نور' && JSON.parse(win.localStorage.getItem('xcode-auth-session')).userId === 1 && $('#login-password').value === '' && $('#login-email').value === ''; ev('showGuest()'); return ok;
تسجيل الخروج بيمسح الجلسة ويرجّع الزائر :: win.localStorage.setItem('xcode-auth-session', JSON.stringify({ userId: 1 })); ev('showWelcome({ id: 1, name: "ن", email: "n@x.co", createdAt: "2026-02-03T00:00:00.000Z" })'); click('#logout'); return win.localStorage.getItem('xcode-auth-session') === null && $('#welcome').hidden === true && $('#guest').hidden === false;
التشغيل بيعتمد على الجلسة المحفوظة :: /=\s*loadSession\s*\(\s*\)/.test(src.js) && /showWelcome\s*\(/.test(src.js) && /showGuest\s*\(/.test(src.js) && !/^showTab\("login"\)/m.test(src.js)
الترحيب جوه الكارت على الموبايل @320 :: ev('showWelcome({ id: 1, name: "اسم طويل جداً للتجربة", email: "n@x.co", createdAt: "2026-02-03T00:00:00.000Z" })'); const ok = doc.documentElement.scrollWidth <= 320 && rect('.welcome').right <= 320 && rect('.welcome').left >= 0; ev('showGuest()'); return ok;
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function startSession(user) { saveSession(user); showWelcome(user); }` و`function showWelcome(user) { welcomeName.textContent = user.name; ... guestEl.hidden = true; welcomeEl.hidden = false; welcomeTitle.focus(); }` وفي التشغيل: `const savedUser = loadSession(); if (savedUser) { showWelcome(savedUser); } else { showGuest(); }`
:::

## step: قفل بعد محاولات فاشلة

آخر ميزة: لو حد جرّب كلمة السر غلط **٣ مرات**، نقفل الدخول **٣٠ ثانية** بعدّ تنازلي. ده بيبطّئ التخمين اليدوي. العناصر والثوابت:

```js
const loginSubmit = qs("#login-submit");
```

```js
// ===== حماية المحاولات =====
const MAX_ATTEMPTS = 3;
const LOCK_SECONDS = 30;
let failedAttempts = 0;
let lockLeft = 0;
let lockTimer = null;
```

دوال القفل (بعد دوال الجلسة):

```js
// ===== قفل بعد محاولات فاشلة =====
function renderLock() {
  const text = "محاولات كتير غلط. جرّب بعد " + lockLeft + " ثانية";
  setFormMessage(loginMsg, text, "error");
}

function endLock() {
  clearInterval(lockTimer);
  lockTimer = null;
  lockLeft = 0;
  failedAttempts = 0;
  loginSubmit.disabled = false;
  setFormMessage(loginMsg, "تقدر تحاول تاني", "success");
}

function startLock() {
  lockLeft = LOCK_SECONDS;
  loginSubmit.disabled = true;
  renderLock();
  lockTimer = setInterval(() => {
    lockLeft -= 1;
    if (lockLeft > 0) {
      renderLock();
    } else {
      endLock();
    }
  }, 1000);
}

function attemptsText(n) {
  if (n === 1) return "محاولة واحدة";
  if (n === 2) return "محاولتين";
  return n + " محاولات";
}
```

في `handleLogin`: أول حاجة بعد `e.preventDefault()`:

```js
  if (lockLeft > 0) return;
```

واستبدل رسالة الخطأ الثابتة بالعدّ:

```js
    failedAttempts += 1;
    if (failedAttempts >= MAX_ATTEMPTS) {
      startLock();
    } else {
      const left = attemptsText(MAX_ATTEMPTS - failedAttempts);
      const text = "البريد أو كلمة السر غلط. باقي " + left;
      setFormMessage(loginMsg, text, "error");
    }
```

وعند النجاح (بعد `}` اللي بتقفل فشل الدخول):

```js
  failedAttempts = 0;
```

- **`failedAttempts`** بتزيد مع كل فشل. لما توصل `MAX_ATTEMPTS` بنبدأ القفل، وغير كده بنقول **كام محاولة فاضلة** (`attemptsText` بتظبط الجمع والمثنى العربي: «محاولة واحدة» و«محاولتين» و«٣ محاولات»).
- **`startLock`**: بيقفل الزرار وبيبدأ `setInterval` كل ثانية بينقّص `lockLeft`. لما توصل صفر `endLock` بتوقف المؤقّت (`clearInterval`) وبتصفّر العدّاد وبتفتح الزرار.
- **الحماية الحقيقية في الكود**: `if (lockLeft > 0) return;` أول حاجة في الـ handler. ليه مش بس `disabled` على الزرار؟ لأن Enter في الحقل أو أي كود تاني ممكن يرسل الفورم. قفل الزرار **واجهة**، والـ `return` هو **المنطق**.
- نجاح الدخول بيصفّر `failedAttempts`.
- الاختبارات بتستبدل `setInterval` بنسخة تمثيلية، فتجرّب ٣٠ ثانية في لحظة.

> [!warn] تذكير
> القفل ده **شكلي**: المستخدم يعمل ريفريش للصفحة أو يصفّر المتغير من الـ console. الحماية الحقيقية من التخمين لازم تكون **على السيرفر** (حدّ محاولات لكل حساب وعنوان IP، وCAPTCHA...). هنا بنتعلّم الفكرة وكيف نصمّمها.

:::tests
الثوابت :: ev('MAX_ATTEMPTS') === 3 && ev('LOCK_SECONDS') === 30
محاولتين غلط: الرسالة بتقول كام محاولة فاضلة :: const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); ev('failedAttempts = 0; lockLeft = 0; showGuest()'); const bad = async () => { type('#login-email', 'nour@example.com'); type('#login-password', 'wrongpass1'); submit('#login-form'); await wait(150); }; await bad(); const first = txt('#login-msg'); await bad(); const second = txt('#login-msg'); ev('failedAttempts = 0'); return first.includes('محاولتين') && second.includes('محاولة واحدة') && $('#login-msg').classList.contains('is-error') && $('#login-submit').disabled === false;
التالتة بتقفل الزرار وبتبدأ العدّ من 30 :: const o = win.setInterval; win.setInterval = () => 987654; try { const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); ev('failedAttempts = 0; lockLeft = 0; showGuest()'); for (let i = 0; i < 3; i++) { type('#login-email', 'nour@example.com'); type('#login-password', 'wrongpass1'); submit('#login-form'); await wait(150); } return $('#login-submit').disabled === true && ev('lockLeft') === 30 && txt('#login-msg').includes('30'); } finally { win.setInterval = o; ev('endLock()'); }
كل ثانية بتنقّص والعدّاد بيتعرض :: const o = win.setInterval; let tick = null; win.setInterval = (f) => { tick = f; return 987654; }; try { ev('failedAttempts = 0; lockLeft = 0; startLock()'); tick(); tick(); return ev('lockLeft') === 28 && txt('#login-msg').includes('28') && $('#login-submit').disabled === true; } finally { win.setInterval = o; ev('endLock()'); }
بعد 30 ثانية الزرار بيفتح والعدّاد بيتصفّر :: const o = win.setInterval; let tick = null; win.setInterval = (f) => { tick = f; return 987654; }; try { ev('failedAttempts = 2; lockLeft = 0; startLock()'); for (let i = 0; i < 30; i++) tick(); return $('#login-submit').disabled === false && ev('lockLeft') === 0 && ev('failedAttempts') === 0 && ev('lockTimer') === null && !$('#login-msg').classList.contains('is-error'); } finally { win.setInterval = o; }
أثناء القفل حتى كلمة السر الصح متدخّلش :: const o = win.setInterval; win.setInterval = () => 987654; try { const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); win.localStorage.removeItem('xcode-auth-session'); ev('failedAttempts = 0; lockLeft = 0; showGuest(); startLock()'); type('#login-email', 'nour@example.com'); type('#login-password', 'abcd1234'); submit('#login-form'); await wait(200); return $('#welcome').hidden === true && $('#guest').hidden === false && win.localStorage.getItem('xcode-auth-session') === null; } finally { win.setInterval = o; ev('endLock()'); }
الدخول الناجح بيصفّر المحاولات الفاشلة :: const salt = 'aa'.repeat(16); const hash = await ev('hashPassword("abcd1234", "' + salt + '")'); win.localStorage.setItem('xcode-auth-users', JSON.stringify([{ id: 1, name: 'نور', email: 'nour@example.com', salt, hash, createdAt: '2026-01-01T00:00:00.000Z' }])); ev('failedAttempts = 0; lockLeft = 0; showGuest()'); type('#login-email', 'nour@example.com'); type('#login-password', 'wrongpass1'); submit('#login-form'); await wait(150); const mid = ev('failedAttempts'); type('#login-email', 'nour@example.com'); type('#login-password', 'abcd1234'); submit('#login-form'); await wait(250); const ok = mid === 1 && ev('failedAttempts') === 0 && $('#welcome').hidden === false; ev('showGuest()'); return ok;
بيستخدم setInterval وclearInterval :: /setInterval\s*\(/.test(src.js) && /clearInterval\s*\(/.test(src.js) && /lockLeft\s*>\s*0/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function startLock() { lockLeft = LOCK_SECONDS; loginSubmit.disabled = true; renderLock(); lockTimer = setInterval(() => { lockLeft -= 1; if (lockLeft > 0) { renderLock(); } else { endLock(); } }, 1000); }` وفي الفشل: `failedAttempts += 1; if (failedAttempts >= MAX_ATTEMPTS) { startLock(); } else { ... }`
:::
