---
id: flexbox-items
type: lesson
title: Flexbox: العناصر (Items)
summary: بتتحكم في حجم كل عنصر جوه الـ flex بـ flex-grow و flex-shrink و flex-basis والاختصار flex، وتحاذي عنصر لوحده وتزق زرار لآخر الشريط وتثبّت الفوتر.
time: 22
level: متوسط
tags: flexbox, flex-grow, flex-shrink, flex-basis, flex, align-self, order, margin-auto
---

## 🧭 فكرة الدرس

في الدرس اللي فات اتعلمنا نكتب `display: flex` على الأب ونوزّع الأبناء. لكن فيه أسئلة لسه من غير إجابة: إزاي أخلّي **عمود يملّا باقي المساحة** وعمود تاني بعرض ثابت؟ إزاي أخلّي **ثلاث كروت بنفس العرض** بالظبط؟ إزاي أخلّي **زرار** يتزاح لآخر الشريط؟

الإجابة في الخصائص اللي بتتكتب على **الأبناء (flex items)**. أهمها `flex`، وهي اللي بتقول «العنصر ده ياخد قد إيه من المساحة الفاضية». الدرس ده بيكمّل اللي قبله، وبعده هتقدر تعمل أغلب تخطيطات الصفحات من غير مجهود.

> [!analogy] التشبيه
> تخيّل **طاولة طويلة** وعليها أطباق. بعد ما حطيت الأطباق في بقى مكان فاضي على الطاولة. الـ `flex-grow` هو قرارك: «مين من الأطباق يتمدّد ياخد المساحة الفاضية دي؟ وبنسبة قد إيه؟». والـ `flex-shrink` هو العكس: لو الطاولة ضاقت، «مين يتضغط ويصغر؟».

## 📏 ١) flex-basis: الحجم الابتدائي

المقاس اللي العنصر **يبدأ** بيه قبل التوزيع، على المحور الرئيسي (العرض في الصف):

```css
.item { flex-basis: 200px; }
```

زي `width` بالظبط، لكن بتتحسب على **المحور الرئيسي** حتى لو بقى عمود. ولو `auto` (الافتراضي) بياخد `width` أو حجم المحتوى.

## 📈 ٢) flex-grow: التمدّد

لو فيه **مساحة فاضية** في الحاوية، كل عنصر بياخد منها حسب `flex-grow` بتاعه (رقم، والافتراضي `0` يعني مفيش تمدّد):

```css
.a { flex-grow: 1; }
.b { flex-grow: 2; }
```

المساحة الفاضية بتتقسّم بنسبة الأرقام: `.b` ياخد ضعف `.a`.

```html live h=200
<style>
  .row { display: flex; gap: 6px; width: 100%; }
  .row div { padding: 14px 0; text-align: center; color: white;
             border-radius: 6px; }
  .x { background: #6366f1; flex-grow: 1; }
  .y { background: #ec4899; flex-grow: 2; }
  .z { background: #f59e0b; width: 60px; }
</style>
<div class="row">
  <div class="x">grow 1</div>
  <div class="y">grow 2</div>
  <div class="z">ثابت</div>
</div>
```

## 📉 ٣) flex-shrink: الانكماش

العكس: لو المحتوى **أكبر** من الحاوية، العناصر بتصغر بنسبة `flex-shrink` (الافتراضي `1` يعني تنكمش). لو عايز عنصر **ميصغرش أبداً**: `flex-shrink: 0`.

```css
.logo { flex-shrink: 0; }   /* الشعار يفضل بحجمه */
```

## ⚡ ٤) الاختصار flex

في الواقع بنكتب التلات حاجات في سطر واحد:

```css
flex: grow shrink basis;
```

وفيه أشكال مشهورة تحفظها:

| الكتابة | معناها |
|---|---|
| `flex: 1` | يتمدّد ويتقلّص ويبدأ من صفر. **تقسيم متساوي للمساحة** |
| `flex: none` (`0 0 auto`) | حجم ثابت، مبيتمدّدش ومبينكمشش |
| `flex: 0 0 200px` | عرض ثابت 200 بالظبط |
| `flex: 2` | ياخد ضعف مساحة اللي معاه `flex: 1` |

```css
.layout { display: flex; }
.side { flex: 0 0 220px; }   /* sidebar ثابت */
.main { flex: 1; }           /* المحتوى ياخد الباقي */
```

ده التخطيط الأشهر: عمود جانبي بعرض ثابت ومحتوى بياخد كل الباقي، وبيتأقلم مع أي عرض شاشة.

```html live h=190
<style>
  .layout { display: flex; gap: 8px; }
  .side { flex: 0 0 90px; background: #fde68a; padding: 10px; }
  .main { flex: 1; background: #bbf7d0; padding: 10px; }
</style>
<div class="layout">
  <div class="side">sidebar ثابت</div>
  <div class="main">المحتوى بيملّا الباقي</div>
</div>
```

وعمل ثلاث كروت متساوية بالظبط:

```css
.card { flex: 1; }   /* كل واحد ياخد ثلث */
```

## 🎯 ٥) align-self و order

### align-self: محاذاة عنصر واحد

`align-items` على الأب بتطبّق على الكل. أما `align-self` على **عنصر واحد** فبتستثنيه:

```css
.row { display: flex; align-items: flex-start; }
.special { align-self: flex-end; }   /* ده بس ينزل لتحت */
```

### order: غيّر الترتيب بصرياً

```css
.first { order: -1; }   /* يروح أول واحد */
.last  { order: 5; }    /* يروح آخر واحد */
```

الافتراضي `0` لكل العناصر، والأقل بيظهر الأول. **تحذير:** الترتيب البصري بس، مش ترتيب التنقل بالكيبورد، فاستخدمه بحذر.

## 🪄 ٦) سحر الـ margin: auto

في Flexbox الـ `margin: auto` على عنصر بياخد **كل المساحة الفاضية** في الاتجاه ده، فبيزق العنصر لأقصى الطرف:

```css
.nav { display: flex; align-items: center; }
.login { margin-inline-start: auto; }   /* يتزاح لآخر الشريط */
```

الخاصية `margin-inline-start` معناها «الهامش في بداية اتجاه الكتابة»، فبتشتغل صح في العربي والإنجليزي. وده أحسن حل لـ«الشعار على الأول وزرار الدخول على الآخر».

```html live h=170
<style>
  .nav { display: flex; align-items: center; gap: 12px;
         background: #1e293b; color: white; padding: 12px 16px; }
  .login { margin-inline-start: auto; background: #6366f1;
           padding: 6px 16px; border-radius: 999px; }
</style>
<div class="nav">
  <b>الشعار</b><span>الرئيسية</span><span>الدروس</span>
  <span class="login">دخول</span>
</div>
```

## 🦶 ٧) الفوتر اللي دايماً تحت

مشكلة قديمة: صفحة محتواها قصير والفوتر طالع في نص الشاشة. حلها Flexbox:

```css
body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  margin: 0;
}
main { flex: 1; }   /* المحتوى ياخد كل الباقي */
```

الـ `main` بيتمدّد ياخد أي مساحة فاضية، فبيزق الـ `footer` لآخر الشاشة. ولو المحتوى طويل، الصفحة بتكبر عادي.

## 🛠️ جرّب بنفسك

:::try css title="sidebar ومحتوى" h=320
الـ `.layout` عرضه `400px`. اكتب:

1. `.layout`: `display: flex`.
2. `.side`: `flex: 0 0 100px` (عرض ثابت).
3. `.main`: `flex: 1` (يملّا الباقي).
---html
<style>
  .layout { width: 400px; background: #f1f5f9; }
  .side { background: #fde68a; }
  .main { background: #bbf7d0; }
</style>
<div class="layout">
  <div class="side">sidebar</div>
  <div class="main">المحتوى</div>
</div>
---starter
/* اكتب قواعدك هنا */

---tests
الـ layout flex :: css('.layout', 'display') === 'flex'
الـ sidebar عرضه 100px بالظبط :: rect('.side').width === 100
المحتوى ياخد الباقي (300px) :: rect('.main').width === 300
الاتنين جنب بعض :: rect('.side').top === rect('.main').top
---solution
.layout { display: flex; }
.side { flex: 0 0 100px; }
.main { flex: 1; }
---hint
الـ `flex: 0 0 100px` معناها: ما تتمدّدش، ما تنكمشش، وابدأ بـ 100. والـ `flex: 1` ياخد كل المساحة الفاضية.
:::

:::try css title="كروت متساوية وزرار في الآخر" h=330
اكتب:

1. `.cards`: `display: flex` و`gap: 10px`، والكروت التلاتة `flex: 1` (متساوية).
2. `.bar`: `display: flex` و`align-items: center`، و`.login` فيه `margin-inline-start: auto` (يتزاح لآخر الشريط).
---html
<style>
  .cards, .bar { width: 400px; }
  .card { background: #c7d2fe; height: 50px; }
  .bar { background: #1e293b; color: white; }
  .logo { padding: 6px; }
  .login { padding: 6px; background: #6366f1; }
</style>
<div class="cards">
  <div class="card" id="k1"></div>
  <div class="card" id="k2"></div>
  <div class="card" id="k3"></div>
</div>
<div class="bar">
  <span class="logo">الشعار</span>
  <span class="login">دخول</span>
</div>
---starter
/* اكتب هنا */

---tests
الكروت متساوية العرض :: Math.abs(rect('#k1').width - rect('#k2').width) < 1 && Math.abs(rect('#k2').width - rect('#k3').width) < 1
عرض الكارت (400 ناقص مسافتين 10) / 3 :: Math.abs(rect('#k1').width - 126.67) < 1
الكروت في صف واحد :: rect('#k1').top === rect('#k3').top
زرار الدخول على طرف الشريط والشعار على الطرف التاني :: const n = rect('.bar'), l = rect('.logo'), g = rect('.login'); return (Math.abs(g.right - n.right) < 1 && Math.abs(l.left - n.left) < 1) || (Math.abs(g.left - n.left) < 1 && Math.abs(l.right - n.right) < 1)
---solution
.cards {
  display: flex;
  gap: 10px;
}
.card { flex: 1; }
.bar {
  display: flex;
  align-items: center;
}
.login { margin-inline-start: auto; }
---hint
`flex: 1` على الكروت بتقسّم المساحة بالتساوي (بعد الـ gap). والـ `margin-inline-start: auto` بياخد كل المساحة الفاضية ويزق العنصر للآخر.
:::

:::try css title="فوتر في آخر الشاشة" h=360
الصفحة محتواها قصير. اكتب علشان الفوتر يلزق في آخر الشاشة:

1. `body`: `min-height: 100vh` و`display: flex` و`flex-direction: column`.
2. `main`: `flex: 1`.
---html
<style>
  body { margin: 0; }
  main { background: #e0e7ff; }
  footer { background: #1e293b; color: white; padding: 12px; }
</style>
<main>المحتوى</main>
<footer>الفوتر</footer>
---starter
/* اكتب قواعدك هنا */

---tests
الـ body أطول من الشاشة أو بطولها :: rect('body').height >= win.innerHeight - 1
الفوتر في آخر الشاشة :: Math.abs(rect('footer').bottom - win.innerHeight) < 2
الـ main مدّ وملا المساحة :: rect('main').height > 100
الفوتر تحت الـ main :: rect('footer').top >= rect('main').bottom - 1
---solution
body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
main { flex: 1; }
---hint
الـ body هو الحاوية، والـ `main` هو اللي بيتمدّد (`flex: 1`) ويزق الفوتر لتحت.
:::

## 🔍 أخطاء شائعة

### ١) إضافة flex على الأب والتوقّع إن الأبناء هتتساوى

`display: flex` لوحده مبيساويش العرض: العناصر بتاخد حجم محتواها. للتساوي لازم `flex: 1` على الأبناء.

### ٢) استخدام width مع flex: 1

لو كتبت `flex: 1` و`width: 200px`، الـ flex-basis بيبدأ من صفر والـ `width` بيتجاهل غالباً. اختار واحد منهم: `flex: 0 0 200px`.

### ٣) نسيان flex-shrink: 0

صورة أو شعار جوه flex بيتضغط وبيتشوّه لما الشاشة تضيق. حط `flex-shrink: 0` عليه.

### ٤) استخدام margin-left: auto في صفحة عربي

بيزق لليسار الفعلي، وده ممكن يبقى هو «البداية» مش «النهاية» حسب الاتجاه. استخدم `margin-inline-start: auto` علشان يشتغل في الاتجاهين.

### ٥) order بدل ترتيب الـ HTML

تغيير `order` مبيغيّرش ترتيب التنقل بالكيبورد وقارئ الشاشة، فبيلخبط المستخدم. رتّب في الـ HTML الأول.

## ✅ ملخص

+ على **الأبناء**: `flex-grow` للتمدد، `flex-shrink` للانكماش، `flex-basis` للحجم الابتدائي.
+ الاختصار: `flex: 1` (تقسيم متساوي)، `flex: none` (ثابت)، `flex: 0 0 200px` (عرض ثابت).
+ sidebar ثابت + محتوى `flex: 1` هو التخطيط الأشهر.
+ `align-self` يحاذي عنصر لوحده، و`order` يغيّر الترتيب البصري.
+ `margin-inline-start: auto` بيزق عنصر لآخر الشريط في الاتجاهين.
+ `min-height: 100vh` مع column و`main { flex: 1 }` بيثبّت الفوتر تحت.

## quiz

### إيه اللي بيعمله `flex: 1` على كل كارت في صف؟
- [ ] بيحط الكروت فوق بعض
- [x] بيخلّيهم ياخدوا مساحات متساوية
- [ ] بيخلّيهم ثابتين
- [ ] بيشيل الـ gap

الـ `flex: 1` بيوزّع المساحة بالتساوي.

### أنهي قيمة بتعمل عمود بعرض ثابت 200px ميتمدّدش ولا ينكمش؟
- [ ] `flex: 1`
- [x] `flex: 0 0 200px`
- [ ] `flex: 200px 1 1`
- [ ] `width: flex`

الـ grow والـ shrink صفر والـ basis 200.

### إزاي تخلّي عنصر واحد يتحاذى على الآخر بعكس باقي العناصر؟
- [ ] `align-items` على العنصر
- [x] `align-self` على العنصر
- [ ] `justify-self`
- [ ] `order`

الـ `align-self` بيستثني عنصر واحد من محاذاة الأب.

### ليه `margin-inline-start: auto` أحسن من `margin-left: auto` في موقع عربي؟
- [ ] لأنه أسرع
- [x] لأنه بيشتغل صح في الاتجاهين (RTL وLTR) بدل ما يبقى ثابت على الشمال
- [ ] لأنه مدعوم أكتر
- [ ] مفيش فرق

الـ inline بيتبع اتجاه الكتابة.

### إزاي تخلّي الفوتر دايماً في آخر الشاشة مع محتوى قصير؟
- [ ] `position: absolute` على الفوتر ومن غير تفكير
- [ ] `float: bottom`
- [x] `body` بـ flex عمود و`min-height: 100vh`، وعلى `main` الـ `flex: 1`
- [ ] `margin-top: 500px`

الـ `main` بيتمدّد ويزق الفوتر لتحت.
