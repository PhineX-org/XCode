---
id: css-quiz-2
type: quiz
title: اختبار وحدة الـ Selectors والـ Cascade
summary: اختبار على الـ pseudo-classes والـ pseudo-elements والـ attribute selectors والـ combinators والـ specificity والوراثة وتنسيق القوايم والروابط والأزرار.
level: مبتدئ
tags: css, quiz, selectors, specificity, pseudo-class
---

## quiz

### أنهي selector بيختار العناصر الزوجية في قايمة؟
- [ ] `li:even`
- [x] `li:nth-child(even)`
- [ ] `li:child(2)`
- [ ] `li:second`

`:nth-child(even)` بيختار العناصر ٢ و٤ و٦ وهكذا.

### ليه `:focus-visible` مناسب لحلقة تركيز الأزرار؟
- [ ] لأنه أسرع
- [x] لأنه بيظهر الحلقة لما التنقل بالكيبورد، من غير ما يزعج مستخدم الماوس
- [ ] لأنه بيشتغل بدون JavaScript بس
- [ ] لأنه بيشيل الـ outline

بيفرّق بين التركيز بالكيبورد وبالماوس.

### إيه اللي لازم يتكتب علشان `::before` يظهر؟
- [ ] `display: block`
- [x] `content`
- [ ] `position: absolute`
- [ ] `z-index`

من غير `content` العنصر الوهمي مبيتعملش.

### إيه الفرق بين `:hover` و`::after`؟
- [x] الأولى حالة، والتانية جزء أو عنصر وهمي
- [ ] الاتنين حالات
- [ ] الاتنين عناصر وهمية
- [ ] الأولى للـ JS والتانية للـ CSS

النقطة الواحدة pseudo-class، والنقطتين pseudo-element.

### أنهي selector بيختار اللينكات اللي بتروح لموقع خارجي بيبدأ بـ `https`؟
- [ ] `a[https]`
- [ ] `a[href$="https"]`
- [x] `a[href^="https"]`
- [ ] `a.https`

`^=` معناها «القيمة بتبدأ بـ».

### إيه اللي بيختاره `h2 + p`؟
- [ ] كل الفقرات جوه `h2`
- [x] الفقرة اللي بعد `h2` مباشرة
- [ ] كل الفقرات اللي بعد `h2`
- [ ] الفقرة اللي قبل `h2`

الـ `+` بيختار الأخ التالي على طول.

### أنهي selector قوته أعلى؟
- [ ] `ul li a`
- [ ] `.menu .item .link`
- [x] `#menu`
- [ ] `nav.main a:hover`

الـ id (1,0,0) أقوى من أي عدد من الـ classes.

### قاعدتين نفس الـ specificity بالظبط على نفس العنصر. مين يكسب؟
- [ ] الأولى
- [x] اللي اتكتبت آخراً
- [ ] مفيش، بيحصل خطأ
- [ ] اللي أقصر

عند التعادل الترتيب بيحسم.

### أنهي خاصية من دول بتتوارث من الأب للأبناء؟
- [ ] `border`
- [ ] `margin`
- [x] `color`
- [ ] `background`

خصائص النص (اللون والخط) هي اللي بتتوارث عادةً.

### ليه بنتجنب `!important` غالباً؟
- [ ] لأنه بطيء
- [ ] لأنه مش مدعوم
- [x] لأنه بيكسر نظام الـ cascade وبيصعّب الصيانة
- [ ] لأنه بيشتغل على الموبايل بس

الحل الأفضل إنك تظبط القوة والترتيب.

### إيه الترتيب الصح لحالات الرابط؟
- [ ] hover ثم visited ثم link ثم active
- [x] link ثم visited ثم hover ثم active
- [ ] active ثم hover ثم link ثم visited
- [ ] visited ثم link ثم active ثم hover

لازم الترتيب ده علشان كل حالة تشتغل صح.

### أنهي سطر بيعمل checkbox مخصّص الشكل من غير ما يبقى شكل المتصفح؟
- [ ] `display: none`
- [ ] `visibility: hidden`
- [x] `appearance: none`
- [ ] `opacity: 0`

بتشيل الشكل الافتراضي علشان ترسم شكلك بنفسك.

### إيه اللي بيعمله `input:checked + label`؟
- [ ] بيختار كل الـ label
- [x] بينسّق الـ label اللي جاي بعد input معلّم مباشرة
- [ ] بيعلّم الـ input
- [ ] بيشيل الـ label

الـ `+` بيختار الأخ التالي لما يكون الـ input معلّم.
