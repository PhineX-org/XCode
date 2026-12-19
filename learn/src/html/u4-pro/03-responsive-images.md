---
id: responsive-images
type: lesson
title: صور متجاوبة وأداء
summary: تعرض الصورة المناسبة لكل شاشة بـ srcset و sizes و picture، وتحمّل الصور بكسل عند الحاجة بـ loading lazy، وتمنع نطّ الصفحة بـ width و height.
time: 17
level: متوسط
tags: img, srcset, sizes, picture, source, lazy, performance
---

## 🧭 فكرة الدرس

صورة غلاف عرضها 2400 بكسل جميلة على شاشة الكمبيوتر. لكن لو موبايل عرضه 390 بكسل حمّلها كلها، هيستهلك باقة الإنترنت وهيستنى 10 ثواني عشان صورة هو مش محتاج أكتر من ربعها. العكس كمان: صورة صغيرة على شاشة كبيرة بتطلع مشوّشة.

الحل: **تدّي المتصفح أكتر من نسخة من الصورة، وهو يختار المناسبة** حسب الشاشة. وده بيتعمل بـ HTML نفسها من غير JavaScript.

> [!analogy] التشبيه
> زي محل ملابس عنده نفس القميص بـ٣ مقاسات (S و M و L). الزبون (المتصفح) بيعرف مقاسه (عرض الشاشة وكثافتها) ويختار المقاس المناسب، بدل ما تديله دايماً أكبر مقاس.

> [!note] ملحوظة عن الأمثلة
> مفيش ملفات صور خارجية في المعاينة، فأمثلة الدرس ده كود ثابت (مش بتتشغّل)، والتمارين بتتأكد من **الهيكل والـ attributes**. لما تجرّب في موقعك الحقيقي هتحط ملفاتك الفعلية.

## 📐 المشكلة الأولى: نطّ الصفحة (CLS)

الصورة من غير `width` و`height` بتخلّي الصفحة تتنطّط:

:::steps
الصفحة بتتحمّل :: النص بيظهر الأول، والصورة لسه محمّلتش.
المتصفح مش عارف حجم الصورة :: فمبيحجزش لها مكان.
الصورة بتوصل :: فجأة المحتوى كله بينزل لتحت. المستخدم كان بيقرا فبيضيع منه مكانه (وبيدوس على حاجة غلط!).
:::

الحل بسيط: **دايماً اكتب `width` و`height`** بأبعاد الصورة الأصلية:

```html
<img src="cover.jpg" alt="غلاف الكتاب" width="800" height="600">
```

المتصفح بيحسب النسبة (800:600) ويحجز المساحة قبل التحميل. وبعدين بـ CSS تخلّي الصورة مرنة (`max-width: 100%`).

## 🔄 srcset: نسخ بعروض مختلفة

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w,
          photo-800.jpg 800w,
          photo-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, 50vw"
  alt="منظر طبيعي"
  width="800" height="600">
```

:::terms
src :: النسخة الافتراضية (للمتصفحات القديمة).
srcset :: قايمة النسخ، كل واحدة بعنوانها وعرضها الحقيقي بالبكسل (`400w` يعني عرضها 400 بكسل).
sizes :: بتقول للمتصفح الصورة هتاخد كام من عرض الشاشة. `(max-width: 600px) 100vw` معناها «لو الشاشة 600 أو أقل، الصورة بعرض الشاشة كلها»، و`50vw` للباقي (نص الشاشة).
:::

والمتصفح بيحسب: عرض المساحة × كثافة الشاشة (الشاشات الحديثة بتبقى 2x أو 3x) ويختار أقرب نسخة تكفي. **انت بتدّيه الخيارات وهو بيقرر**.

## 🎭 picture: نسخة مختلفة، مش بس أصغر

أحياناً مش عايز نفس الصورة بحجم مختلف، عايز **صورة مختلفة**: على الموبايل صورة مقصوصة على الوش بس، وعلى الكمبيوتر صورة بانوراما واسعة. ده اسمه **art direction**، وبيتعمل بـ `<picture>`:

```html
<picture>
  <source media="(max-width: 600px)" srcset="hero-mobile.jpg">
  <source media="(min-width: 601px)" srcset="hero-wide.jpg">
  <img src="hero-wide.jpg" alt="فريق العمل في المكتب"
       width="1200" height="600">
</picture>
```

+ المتصفح بيقرا الـ `source`s من فوق لتحت، وأول واحد شرطه يتحقق بيستخدمه.
+ **الـ `img` جواه إجباري** ودي الصورة الفعلية اللي بتتعرض، وفيها `alt`.

### الصيغ الحديثة بـ fallback

استخدام تاني مفيد: تقدّم صيغة حديثة (أصغر في الحجم) وبديل للمتصفحات القديمة:

```html
<picture>
  <source type="image/avif" srcset="photo.avif">
  <source type="image/webp" srcset="photo.webp">
  <img src="photo.jpg" alt="شروق الشمس" width="800" height="500">
</picture>
```

المتصفح بيختار أول صيغة بيدعمها: AVIF ثم WebP ثم JPG كخيار أخير.

## 😴 التحميل الكسول: loading="lazy"

صفحة فيها 30 صورة، المستخدم بيشوف أول 3 بس لما تفتح. ليه نحمّل الـ27 التانيين دلوقتي؟

```html
<img src="gallery-12.jpg" alt="صورة من المعرض"
     width="400" height="300" loading="lazy" decoding="async">
```

+ `loading="lazy"`: ما تحمّلش الصورة غير لما المستخدم يقرّب منها بالـ scroll.
+ `decoding="async"`: فك ترميز الصورة في الخلفية من غير ما يعطّل الصفحة.

> [!warn] استثناء مهم
> **أول صورة في الشاشة** (الغلاف الكبير) متحطش لها `loading="lazy"`. دي لازم تتحمّل فوراً، وإلا الصفحة هتبان أبطأ.

## 🧮 قواعد عملية لصور أخف

:::steps
صغّر الصورة قبل الرفع :: متحمّلش صورة الموبايل 6 ميجا. الحجم المناسب للويب غالباً أقل من 200 كيلوبايت.
اختار الصيغة الصح :: WebP أو AVIF للصور، SVG للوجو والأيقونات.
حط width و height دايماً :: لمنع نطّ الصفحة.
lazy لكل اللي تحت الشاشة :: ما عدا أول صورة.
alt دايماً :: للـ accessibility والـ SEO.
:::

## 🛠️ جرّب بنفسك

:::try html title="صورة متجاوبة" h=260
اكتب `picture` كامل:

1. `source` بـ `media="(max-width: 600px)"` و`srcset="small.jpg"`.
2. `img` جواه بـ `src="large.jpg"` و`alt` فيه نص و`width` و`height` و`loading="lazy"`.
---starter
<!-- اكتب هنا -->

---tests
فيه picture :: !!$('picture')
فيه source جوه picture ليه media :: !!$('picture > source[media]')
الـ media فيها max-width بـ 600px :: /max-width\s*:\s*600px/.test($('picture > source').getAttribute('media') || '')
الـ source ليه srcset بـ small.jpg :: ($('picture > source').getAttribute('srcset') || '').includes('small.jpg')
فيه img جوه picture معاها alt :: !!$('picture > img') && ($('picture > img').getAttribute('alt') || '').length > 2
الـ img معاها width و height :: !!$('picture > img') && !!$('picture > img').getAttribute('width') && !!$('picture > img').getAttribute('height')
الـ img معاها loading lazy :: !!$('picture > img') && $('picture > img').getAttribute('loading') === 'lazy'
---solution
<picture>
  <source media="(max-width: 600px)" srcset="small.jpg">
  <img src="large.jpg" alt="منظر المدينة بالليل" width="1200" height="600" loading="lazy">
</picture>
---hint
الـ `source`s بتتكتب قبل الـ `img` جوه `picture`. الـ `img` هو آخر ابن.
:::

:::try html title="srcset و sizes" h=240
اكتب `img` فيه:

1. `src="p-800.jpg"`.
2. `srcset` فيه نسختين: `p-400.jpg 400w` و`p-800.jpg 800w`.
3. `sizes="100vw"`.
4. `alt` و`width="800"` و`height="600"`.
---starter
<!-- اكتب هنا -->

---tests
فيه img :: !!$('img')
الـ srcset فيها 400w و800w :: /p-400\.jpg\s+400w/.test($('img').getAttribute('srcset') || '') && /p-800\.jpg\s+800w/.test($('img').getAttribute('srcset') || '')
معاها sizes بـ 100vw :: $('img').getAttribute('sizes') === '100vw'
معاها alt وwidth 800 وheight 600 :: ($('img').getAttribute('alt') || '').length > 2 && $('img').getAttribute('width') === '800' && $('img').getAttribute('height') === '600'
---solution
<img src="p-800.jpg"
     srcset="p-400.jpg 400w, p-800.jpg 800w"
     sizes="100vw"
     alt="صورة بالمقاسين" width="800" height="600">
---hint
الـ `srcset` بتفصل بين النسخ بفاصلة. كل نسخة: اسم الملف ومسافة وعرضها وحرف w.
:::

## 🔍 أخطاء شائعة

### ١) نسيان width و height

الصفحة بتنطّ لما الصورة تتحمّل. اكتبهم دايماً.

### ٢) lazy على صورة الغلاف

أول صورة في الصفحة لازم تتحمّل فوراً. الـ `lazy` للصور اللي تحت.

### ٣) نسيان img جوه picture

الـ `picture` من غير `img` جواه مش بيعرض حاجة. الـ `img` هو الصورة الفعلية وبيحمل الـ `alt`.

### ٤) srcset من غير sizes

من غير `sizes` المتصفح بيفترض إن الصورة بعرض الشاشة كله (100vw)، فممكن يحمّل نسخة أكبر من اللازم.

## ✅ ملخص

+ `width` و`height` دايماً عشان الصفحة متتنطّطش.
+ `srcset` + `sizes` نفس الصورة بمقاسات مختلفة والمتصفح يختار.
+ `picture` + `source` لصور مختلفة (art direction) أو صيغ حديثة مع بديل.
+ `loading="lazy"` للصور اللي تحت الشاشة، مش أول صورة.

## quiz

### ليه بنكتب `width` و`height` على الصورة؟
- [ ] عشان الصورة تبقى أحلى
- [x] عشان المتصفح يحجز المساحة ومتتنطّطش الصفحة
- [ ] عشان تتضغط
- [ ] ملهاش لازمة

بيمنع نطّ الصفحة لما الصورة تتحمّل.

### إيه معنى `400w` في `srcset`؟
- [ ] الصورة 400 كيلوبايت
- [x] عرض الصورة الحقيقي 400 بكسل
- [ ] نسبة 400%
- [ ] الصورة رقم 400

الـ `w` وحدة عرض الصورة بالبكسل.

### إيه الوسم اللي لازم يبقى جوه `picture` دايماً؟
- [ ] `<figure>`
- [ ] `<source>`
- [x] `<img>`
- [ ] `<srcset>`

الـ `img` هي الصورة الفعلية وفيها `alt`.

### أنهي صورة المفروض ما تبقاش `loading="lazy"`؟
- [ ] صور المعرض في آخر الصفحة
- [x] أول صورة (غلاف) ظاهرة أول ما الصفحة تفتح
- [ ] صور التعليقات
- [ ] أي صورة

الصورة الظاهرة من الأول لازم تتحمّل فوراً.
