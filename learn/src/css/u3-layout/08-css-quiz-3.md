---
id: css-quiz-3
type: quiz
title: اختبار وحدة التخطيط (Layout)
summary: اختبار على display و position وFlexbox وGrid وإزاي تختار بينهم.
level: متوسط
tags: css, quiz, flexbox, grid, position, layout
---

## quiz

### إيه اللي بيحصل لو كتبت `width: 200px` على عنصر `span` عادي؟
- [ ] بياخد عرض ٢٠٠
- [x] بيتجاهلها لأنه inline، ولازم تخليه inline-block أو block
- [ ] بيتحول لـ flex
- [ ] بيحصل error

الـ inline بيتجاهل `width` و`height`.

### إيه الفرق بين `display: none` و`visibility: hidden`؟
- [x] الأولى بتشيل العنصر وتحرر مكانه، والتانية بتخفيه وتحجز مكانه
- [ ] مفيش فرق
- [ ] الأولى بتحجز المكان والتانية لأ
- [ ] التانية بتحذف العنصر من الـ HTML

`display: none` بتشيله من التخطيط تماماً.

### علشان عنصر `absolute` يتحدد بالنسبة لكارت معيّن، لازم الكارت يبقى؟
- [ ] `position: static`
- [x] `position: relative` (أو أي قيمة غير static)
- [ ] `display: flex`
- [ ] `overflow: hidden`

الـ absolute بيتحدد بالنسبة لأقرب أب positioned.

### أنهي position بيلزق عند حرف الشاشة وانت بتسكرول (ومحتاج `top`)؟
- [ ] `fixed`
- [ ] `relative`
- [x] `sticky`
- [ ] `absolute`

الـ sticky بيتصرّف طبيعي لحد النقطة اللي بتحددها وبعدين بيلزق.

### أنهي سطر بيحوّل الأب لـ Flexbox؟
- [ ] `flex: 1`
- [x] `display: flex`
- [ ] `flex-direction: row`
- [ ] `align-items: flex`

بيتكتب على الحاوية.

### في صف Flexbox عادي، أنهي خاصية بتوزّع العناصر أفقياً؟
- [ ] `align-items`
- [x] `justify-content`
- [ ] `align-self`
- [ ] `flex-wrap`

الـ `justify-content` بتشتغل على المحور الرئيسي.

### أنهي ٣ سطور بتوسّط عنصر أفقياً ورأسياً بـ Flexbox؟
- [ ] `display: flex; text-align: center; margin: auto`
- [x] `display: flex; justify-content: center; align-items: center`
- [ ] `display: block; align: center`
- [ ] `position: center`

التوسيط على المحورين.

### إيه اللي بيعمله `flex: 1` على عدد من الأبناء؟
- [ ] بيخلّيهم ثابتين
- [x] بيوزّع المساحة الفاضية عليهم بالتساوي
- [ ] بيخفيهم
- [ ] بيحط ترتيب لهم

الـ `flex: 1` معناها grow 1 وshrink 1 وbasis صفر.

### إزاي تخلّي زرار يتزاح لآخر شريط تنقل Flexbox؟
- [ ] `float: right`
- [x] `margin-inline-start: auto` على الزرار
- [ ] `position: fixed`
- [ ] `text-align: end` على الزرار

الـ `auto` على الـ margin بياخد المساحة الفاضية كلها.

### أنهي سطر بيعمل ٣ أعمدة متساوية في Grid؟
- [ ] `grid-columns: 3`
- [x] `grid-template-columns: repeat(3, 1fr)`
- [ ] `columns: 3 1fr`
- [ ] `display: columns`

بتكرر العمود `1fr` تلات مرات.

### إيه اللي بيعمله `repeat(auto-fit, minmax(260px, 1fr))`؟
- [ ] بيعمل ٢٦٠ عمود
- [x] بيعمل أكبر عدد أعمدة ممكن كل واحد على الأقل ٢٦٠px، وبيتغيّر مع عرض الشاشة
- [ ] بيثبّت عمود واحد
- [ ] بيمنع الـ gap

بيخلّي الشبكة متجاوبة من غير media queries.

### إيه اللي بيعمله `grid-column: 1 / -1`؟
- [ ] بيخفي العنصر
- [x] بيخلّي العنصر يمتد على كل أعمدة الشبكة
- [ ] بيعكس الترتيب
- [ ] بيحذف العمود الأول

من أول خط في الشبكة لآخر خط.

### لتخطيط صفحة كاملة (header وsidebar وmain وfooter)، الأنسب؟
- [ ] Flexbox بس
- [x] Grid بـ `grid-template-areas`
- [ ] `float`
- [ ] `position: absolute` لكل حاجة

الـ Grid بيسمّي المناطق ويرسم الصفحة.
