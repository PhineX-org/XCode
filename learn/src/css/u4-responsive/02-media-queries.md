---
id: media-queries
type: lesson
title: الـ Media Queries
summary: بتكتب قواعد CSS بتشتغل بس على أحجام شاشات أو تفضيلات معيّنة (min-width و max-width و dark mode و reduced motion و print)، وتبني تصميم موبايل أولاً بنقاط تحوّل نضيفة.
time: 22
level: متوسط
tags: media-query, min-width, max-width, breakpoint, mobile-first, prefers-color-scheme, print
---

## 🧭 فكرة الدرس

الـ Flexbox والـ Grid والصور المرنة بيخلّوا الصفحة تتأقلم **لحد نقطة**. بعدها محتاج تغيّر الشكل بوضوح: شريط تنقل بيتحوّل من أيقونة همبرجر لروابط جنب بعض، وعمود واحد يبقى تلاتة، وخط صغير يكبر. ده شغل الـ **Media Queries**: شروط بتقول للمتصفح «القواعد دي تتطبّق **بس لو** الشاشة بالمواصفات دي».

الـ media query مش بس عرض الشاشة. تقدر تسأل عن: الاتجاه (طولي/عرضي)، هل المستخدم مفعّل **الوضع الداكن**، هل بيفضّل **تقليل الحركة**، هل الطباعة، هل الجهاز بيدعم hover. وكلها بنفس الصيغة البسيطة.

> [!analogy] التشبيه
> الـ media query زي **لافتة على مدخل الملاهي**: «اللي طوله فوق ١٢٠ سم يركب اللعبة دي». القواعد جوه الـ media query هي اللعبة، والشرط هو اللافتة. اللي مش مطابق للشرط بيتخطّى اللعبة.

## ✍️ ١) الصيغة

```css
@media (min-width: 640px) {
  .cards {
    grid-template-columns: 1fr 1fr;
  }
}
```

+ `@media` ثم **الشرط بين قوسين**.
+ بين `{ }` الخارجية بتحط **قواعد CSS عادية** كاملة (selectors وخصائص).
+ القواعد دي بتتطبّق بس لما الشرط يتحقق. ولما يبطّل (الشاشة تتغيّر) بترجع للأصل.

### min-width و max-width

+ **`min-width: 640px`**: «لما عرض الشاشة **٦٤٠ أو أكتر**» (من ٦٤٠ وطالع).
+ **`max-width: 639px`**: «لما العرض **٦٣٩ أو أقل**» (لحد ٦٣٩).

```css
@media (min-width: 640px) { ... }                  /* تابلت وأكبر */
@media (max-width: 639px) { ... }                  /* موبايل بس */
@media (min-width: 640px) and (max-width: 1023px) { ... } /* تابلت بس */
```

والصيغة الحديثة (مدعومة في المتصفحات الجديدة) بالمقارنات:

```css
@media (width >= 640px) { ... }
@media (640px <= width < 1024px) { ... }
```

## 📲 ٢) الموبايل أولاً بـ min-width

المنهج الأفضل: **الأساس للموبايل بدون media query**، وبعدين `min-width` بتزوّد للأكبر:

```css
/* ١) أساس الموبايل: عمود واحد */
.cards {
  display: grid;
  gap: 16px;
}

/* ٢) من ٦٤٠: عمودين */
@media (min-width: 640px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}

/* ٣) من ٩٠٠: تلات أعمدة */
@media (min-width: 900px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}
```

لاحظ إن كل query **بيزوّد** على اللي قبله بدل ما يبدأ من الأول. وده بيخلّي الكود قصير ومنظّم، والموبايل (الأغلبية) مبيحمّلش قواعد الشاشات الكبيرة.

```html live h=210
<style>
  .cards { display: grid; gap: 8px; }
  .cards div { background: #818cf8; color: white; padding: 14px 0;
               text-align: center; border-radius: 8px; }
  @media (min-width: 400px) {
    .cards { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 560px) {
    .cards { grid-template-columns: repeat(3, 1fr); }
  }
</style>
<div class="cards">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
<p>غيّر عرض الصفحة وشوف الأعمدة بتزيد</p>
```

> [!key] مكان الـ media query مهم
> الـ media query **مش بتزوّد قوة** للـ selector. هي بس شرط. فلو القاعدة الأساسية اتكتبت **بعد** الـ media query بنفس القوة، هتكسب عليها! علشان كده بنكتب الأساس **الأول** وبعده الـ media queries (الأخير بيكسب).

## 🧭 ٣) نقاط التحوّل المقترحة

مفيش أرقام مقدّسة، لكن دي نقاط شائعة تبدأ بيها وتعدّلها حسب تصميمك:

| الاسم | `min-width` | الاستخدام |
|---|---|---|
| (الأساس) | بدون | الموبايل |
| `sm` | `640px` | موبايل كبير / تابلت صغير |
| `md` | `768px` | تابلت |
| `lg` | `1024px` | لابتوب |
| `xl` | `1280px` | شاشات كبيرة |

وبنكتب الأرقام بـ `px` في الـ media queries (وإن كان `em` أفضل لأنه بيحترم تكبير الخط في المتصفح، بس الأغلب بيكتفي بـ px).

## 🎛️ ٤) شروط غير العرض

### وضع الألوان (الوضع الداكن)

لو المستخدم مفعّل الوضع الداكن في نظامه:

```css
body {
  background: white;
  color: #1e293b;
}

@media (prefers-color-scheme: dark) {
  body {
    background: #0f172a;
    color: #e2e8f0;
  }
}
```

### تقليل الحركة

ناس كتير بيتعبوا من الحركة (دوخة). احترم تفضيلهم:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

(من الحالات القليلة المقبولة لـ `!important`: إلغاء الحركة على مستوى الصفحة.)

### الاتجاه والـ hover والطباعة

```css
@media (orientation: landscape) { ... }   /* الشاشة عرضية */
@media (hover: hover) { ... }             /* الجهاز فيه ماوس حقيقي */
@media print {                            /* وقت الطباعة */
  nav, footer { display: none; }
}
```

الـ `(hover: hover)` بتحل مشكلة hover على اللمس: ضيف تأثيرات الـ hover جواه علشان مبتفضلش «عالقة» على الموبايل.

### الدمج

```css
@media (min-width: 768px) and (orientation: landscape) { ... }   /* و */
@media (max-width: 480px), (orientation: portrait) { ... }       /* أو */
@media not print { ... }                                         /* مش */
```

الفاصلة `,` معناها «أو».

## 🛠️ جرّب بنفسك

:::try css title="شبكة بتزيد أعمدتها" h=340
الـ `.cards` فيه ٦ كروت. اكتب الموبايل أولاً:

1. الأساس: `display: grid` و`gap: 10px` (عمود واحد).
2. من `600px`: عمودين (`grid-template-columns: repeat(2, 1fr)`).
3. من `900px`: تلات أعمدة (`repeat(3, 1fr)`).
---html
<style>
  .cards div { background: #818cf8; height: 30px; }
</style>
<div class="cards">
  <div id="c1"></div><div id="c2"></div><div id="c3"></div>
  <div id="c4"></div><div id="c5"></div><div id="c6"></div>
</div>
---starter
/* اكتب قواعدك هنا */

---tests
على الموبايل (400) عمود واحد @400 :: rect('#c2').top > rect('#c1').bottom
على التابلت (700) عمودين @700 :: rect('#c1').top === rect('#c2').top && rect('#c3').top > rect('#c1').bottom
على اللابتوب (1000) تلات أعمدة @1000 :: rect('#c1').top === rect('#c3').top && rect('#c4').top > rect('#c1').bottom
فيه media query فيها min-width 600 :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /600px/.test(r.media.mediaText))
فيه media query فيها min-width 900 :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /900px/.test(r.media.mediaText))
---solution
.cards {
  display: grid;
  gap: 10px;
}
@media (min-width: 600px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 900px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}
---hint
الأساس من غير media query (عمود واحد). وكل `@media (min-width: ...)` بتزوّد أعمدة. والترتيب الأصغر الأول.
:::

:::try css title="سايدبار للشاشات الكبيرة" h=340
الصفحة فيها `.layout` و`.sidebar` و`.content`. اكتب:

1. الأساس (الموبايل): `.sidebar` مخفي (`display: none`).
2. من `800px`: `.layout` يبقى `display: flex` بمسافة `20px`، و`.sidebar` يظهر بعرض ثابت `200px` (`flex: 0 0 200px`)، و`.content` ياخد الباقي (`flex: 1`).
---html
<div class="layout">
  <aside class="sidebar" id="s">قايمة جانبية</aside>
  <main class="content" id="m">المحتوى</main>
</div>
---starter
/* اكتب هنا */

---tests
على الموبايل السايدبار مخفي @500 :: css('#s', 'display') === 'none'
على الموبايل المحتوى ياخد العرض كله تقريباً @500 :: rect('#m').width > 450
على الشاشة الكبيرة السايدبار ظاهر وعرضه 200 @1000 :: rect('#s').width === 200
السايدبار والمحتوى جنب بعض @1000 :: rect('#s').top === rect('#m').top
المحتوى ياخد الباقي (عرض الصفحة ناقص 200 و 20 و 16 حشو) @1000 :: rect('#m').width > 600
---solution
.sidebar { display: none; }
@media (min-width: 800px) {
  .layout {
    display: flex;
    gap: 20px;
  }
  .sidebar {
    display: block;
    flex: 0 0 200px;
  }
  .content { flex: 1; }
}
---hint
الأساس بيخفي السايدبار. جوه الـ media query بترجّعه بـ `display: block` وبتحوّل الأب لـ flex.
:::

:::try css title="الوضع الداكن" h=300
أضف قاعدة لـ `body` بخلفية بيضا ونص `#1e293b`، وبعدها media query للوضع الداكن (`prefers-color-scheme: dark`) تغيّر الخلفية لـ `#0f172a` والنص لـ `#e2e8f0`.
---html
<p>نص تجريبي</p>
---starter
/* اكتب هنا */

---tests
الأساس: الخلفية بيضا والنص #1e293b :: colorIs('body', 'background-color', '#ffffff') && colorIs('body', 'color', '#1e293b')
فيه media query للوضع الداكن :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText))
قاعدة الوضع الداكن بتغيّر خلفية الـ body لـ #0f172a :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]).filter(r => r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText)); return R.some(m => [...m.cssRules].some(r => /body/.test(r.selectorText) && rgb(r.style.backgroundColor || r.style.background) === rgb('#0f172a')))
---solution
body {
  background: #ffffff;
  color: #1e293b;
}
@media (prefers-color-scheme: dark) {
  body {
    background: #0f172a;
    color: #e2e8f0;
  }
}
---hint
الـ media query الداكن بتتكتب بعد قاعدة `body` الأساسية، وجواها قاعدة `body` تانية بالألوان الداكنة.
:::

## 🔍 أخطاء شائعة

### ١) الخلط بين min-width و max-width

`min-width: 640px` = «٦٤٠ **وأكتر**». لو عايز «لحد ٦٣٩» استخدم `max-width: 639px`. أغلب الأخطاء بتيجي من عكسهم.

### ٢) كتابة القاعدة الأساسية بعد الـ media query

```css bad
@media (min-width: 640px) {
  .box { width: 50%; }
}
.box { width: 100%; }   /* دي بتغلب! */
```

الأساس لازم ييجي **قبل** الـ media queries.

### ٣) ديسكتوب أولاً ثم max-width

بتطلع كود معقد ومتكرر. الموبايل أولاً أبسط وأقصر.

### ٤) نقاط تحوّل كتير جداً

كل breakpoint إضافي بيصعّب الصيانة. ابدأ بنقطتين أو تلاتة، وسيب باقي التأقلم للـ Flexbox والـ Grid.

### ٥) نسيان الـ viewport meta

من غيره media queries الموبايل مبتتفعّلش لأن المتصفح بيفتكر العرض ٩٨٠.

## ✅ ملخص

+ `@media (شرط) { قواعد }` بتطبّق القواعد بس لما الشرط يتحقق.
+ `min-width` = من العرض ده وطالع، `max-width` = لحد العرض ده.
+ **الموبايل أولاً**: الأساس من غير query، و`min-width` للتحسينات.
+ الأساس قبل الـ media queries في الملف.
+ شروط تانية: `prefers-color-scheme` و`prefers-reduced-motion` و`orientation` و`hover` و`print`.
+ `and` للدمج، والفاصلة للـ «أو»، و`not` للنفي.

## quiz

### إيه معنى `@media (min-width: 768px)`؟
- [ ] الشاشة أقل من ٧٦٨
- [x] الشاشة ٧٦٨ بكسل أو أكتر
- [ ] الشاشة ٧٦٨ بالظبط
- [ ] الطابعة

`min-width` يعني من العرض ده وطالع.

### في منهج الموبايل أولاً، الأساس بيتكتب؟
- [ ] جوه media query للديسكتوب
- [x] من غير media query، وبعدين min-width للتحسينات
- [ ] في ملف منفصل
- [ ] بالـ JavaScript

الموبايل هو الأساس.

### ليه لازم الـ media query تيجي بعد القاعدة الأساسية؟
- [ ] لأن المتصفح بيقرا من تحت
- [x] لأنها مبتزوّدش قوة، فاللي في آخر الملف بيكسب عند التعادل
- [ ] لأنها مش بتشتغل قبلها
- [ ] مفيش فرق

الـ cascade: التعادل بيحسمه الترتيب.

### أنهي media query بتطبّق لو المستخدم مفعّل الوضع الداكن؟
- [ ] `@media (dark: true)`
- [x] `@media (prefers-color-scheme: dark)`
- [ ] `@media (theme: dark)`
- [ ] `@media dark`

بتقرا تفضيل النظام.

### إيه معنى الفاصلة في `@media (max-width: 480px), print`؟
- [ ] «و» الاتنين لازم يتحققوا
- [x] «أو»: يتطبّق لو أي شرط اتحقق
- [ ] «ما عدا»
- [ ] خطأ في الكود

الفاصلة بتفصل بين شروط بديلة.
