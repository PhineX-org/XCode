---
id: backgrounds-borders
type: lesson
title: الخلفيات والحدود والظلال
summary: بتعمل خلفيات بلون وتدرّج وصورة، وحدود بأنماط مختلفة، وأركان مدوّرة ودواير، وظلال للصناديق، وتفرّق بين border و outline.
time: 18
level: مبتدئ
tags: background, gradient, border, border-radius, box-shadow, outline
---

## 🧭 فكرة الدرس

الصفحة اللي فيها نص بس شكلها عادي. اللي بيخلّيها «تصميم» هو الزخرفة حوالين النص: خلفية ملوّنة، حد رفيع، أركان مدوّرة، وظل ناعم يخلّي الكارت كأنه طالع من الصفحة. الأدوات دي بتعتمد على خمس خصائص: `background` و`border` و`border-radius` و`box-shadow` و`outline`.

والأحلى إنك مش محتاج برنامج رسم: التدرّجات والدواير والظلال كلها كود CSS خفيف بيتحمّل في لحظة ويتكيّف مع أي مقاس.

> [!analogy] التشبيه
> الصندوق اللي اتعلمناه في الدرس اللي فات زي **كارت هدية**: الـ background هو ورق التغليف، والـ border هو الشريط حواليه، والـ border-radius هو لما تقص الأركان بمقص دايري، والـ box-shadow هو الظل اللي بيعمله الكارت لما تحطه على الترابيزة.

## 🖌️ ١) الخلفية بلون

```css
.card { background-color: #f1f5f9; }
```

وبنكتب غالباً `background` (الاختصار) وهو بيقبل اللون لوحده:

```css
.card { background: #f1f5f9; }
```

الخلفية بتمتد تحت الـ content والـ padding والـ border (لحد الحد من جوه)، لكن مش تحت الـ margin.

## 🌅 ٢) التدرّج اللوني (gradient)

التدرّج بيتحط في `background` زي الصورة تماماً، بس من غير ملف:

```css
.a { background: linear-gradient(90deg, #6366f1, #ec4899); }
.b { background: linear-gradient(to bottom, white, #cbd5e1); }
.c { background: radial-gradient(circle, gold, tomato); }
```

+ **`linear-gradient(اتجاه, لون, لون, ...)`**: تدرّج خطي. الاتجاه بالدرجات (`90deg`) أو بكلمات (`to right`). و`180deg` (الافتراضي) من فوق لتحت.
+ **`radial-gradient(...)`**: تدرّج دايري من المركز للأطراف.
+ تقدر تحط أكتر من لونين، وتحدد مكان كل لون بنسبة: `linear-gradient(red 0%, yellow 50%, green 100%)`.

```html live h=240
<style>
  div { height: 70px; margin-bottom: 8px; border-radius: 10px; }
  .g1 { background: linear-gradient(90deg, #6366f1, #ec4899); }
  .g2 { background: linear-gradient(to bottom, #fde68a, #f97316); }
  .g3 { background: radial-gradient(circle, #fef08a, #dc2626); }
</style>
<div class="g1"></div>
<div class="g2"></div>
<div class="g3"></div>
```

## 🏞️ ٣) صورة الخلفية

```css
.hero {
  background-image: url("images/cover.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
```

+ **`background-size`**: `cover` بتملّا العنصر كله وبتقص الزايد (الأشهر)، `contain` بتظهر الصورة كاملة وممكن يفضل فراغ، أو أرقام زي `200px auto`.
+ **`background-position`**: مكان الصورة: `center` أو `top left` أو `50% 20%`.
+ **`background-repeat`**: الصورة بتتكرر لحد ما تملّا العنصر افتراضياً. `no-repeat` بتمنع التكرار.
+ لو الصورة ما جتش، هتشوف اللون اللي في `background-color`. علشان كده خلّي دايماً لون احتياطي يتماشى مع الصورة.

وكمان تقدر تحط **أكتر من خلفية** في نفس الوقت (بفاصلة): تدرّج شفاف فوق صورة مثلاً، وده بيخلّي النص اللي فوقها مقروء:

```css
.hero {
  background:
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
    url("images/cover.jpg") center / cover no-repeat;
}
```

## 🖼️ ٤) الحدود (border)

الحد ليه ٣ مكونات: **السُمك** و**النمط** و**اللون**، وبنكتبهم في اختصار واحد:

```css
.box { border: 2px solid #334155; }
```

الأنماط: `solid` (متصل)، `dashed` (شرطات)، `dotted` (نقط)، `double` (خطين)، و`none` (من غير حد).

```html live h=260
<style>
  p { padding: 8px 12px; margin: 6px 0; }
  .s { border: 2px solid navy; }
  .d { border: 2px dashed tomato; }
  .o { border: 3px dotted seagreen; }
  .b { border: 6px double #7c3aed; }
  .one { border-bottom: 3px solid gold; }
</style>
<p class="s">solid</p>
<p class="d">dashed</p>
<p class="o">dotted</p>
<p class="b">double</p>
<p class="one">حد من تحت بس</p>
```

+ علشان تحط حد في **جهة واحدة**: `border-bottom` و`border-top` و`border-left` و`border-right`.
+ لو مفيش `border-style` الحد **مش هيظهر** حتى لو كتبت السُمك واللون.

## 🔵 ٥) الأركان المدوّرة (border-radius)

```css
.card   { border-radius: 12px; }    /* أركان ناعمة */
.pill   { border-radius: 999px; }   /* كبسولة */
.avatar { border-radius: 50%; }     /* دايرة (لو العنصر مربع) */
```

+ بـ`px` لو عايز استدارة ثابتة، وبـ`%` لو عايز نسبة من حجم العنصر.
+ `50%` على مربع بتعمل دايرة كاملة، وعلى مستطيل بتعمل شكل بيضاوي.
+ ممكن تحدد كل ركن بترتيب الاختصار: `border-radius: 20px 0 20px 0`.

## 🌑 ٦) الظل (box-shadow)

```css
.card {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}
```

القيم بالترتيب: **إزاحة أفقية، إزاحة رأسية، تغبيش (blur)، ولون** (وفيه قيمة اختيارية رابعة للتمدد `spread`). وكلمة `inset` في الأول بتخلّي الظل جوه العنصر.

```html live h=240
<style>
  .card {
    width: 160px; padding: 20px; margin: 18px;
    background: white; border-radius: 14px;
  }
  .soft  { box-shadow: 0 8px 24px rgba(15, 23, 42, 0.15); }
  .hard  { box-shadow: 6px 6px 0 #0f172a; }
  .inner { box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.3); }
</style>
<div class="card soft">ظل ناعم</div>
<div class="card hard">ظل صلب</div>
<div class="card inner">ظل جوه</div>
```

> [!key] سر الظل الشيك
> الظل الحلو **خفيف وواسع**: لون شفاف جداً (`0.1` لـ `0.2`)، وblur كبير (٢٠–٤٠ بكسل)، وإزاحة رأسية بس. الظل الأسود الغامق الضيق بيبان رخيص.

## 🔲 ٧) الـ outline: حد من برّه الصندوق

الـ `outline` شبه الـ `border`، لكن:

+ **مبياخدش مساحة** (مش جزء من الـ box model)، فمش بيحرّك أي حاجة.
+ **مبيتدوّرش** حسب `border-radius` في المتصفحات القديمة.
+ بيتستخدم أساساً لحلقة التركيز (focus ring) لما المستخدم ينتقل بالكيبورد.

```css
button:focus-visible {
  outline: 3px solid #6366f1;
  outline-offset: 3px;
}
```

> [!warn] متشيلش الـ outline وخلاص
> كتابة `outline: none` من غير بديل بتخلّي مستخدمي الكيبورد مش عارفين هما فين في الصفحة. لو شيلته، حط بديل واضح (زي `box-shadow` أو `outline` بلون تاني).

## 🛠️ جرّب بنفسك

:::try css title="كارت بتدرّج وظل" h=330
نسّق الكارت ده:

1. `.card`: خلفيته `linear-gradient` من `#e0e7ff` لـ `#fce7f3`.
2. `.card`: `border-radius` بـ `16px` وحد `1px solid` بأي لون.
3. `.card`: `box-shadow` خفيف (أي قيمة غير `none`).
4. `.avatar`: عرضه وارتفاعه `80px` ودايرة كاملة (`border-radius: 50%`).
---html
<div class="card">
  <div class="avatar"></div>
  <p>كارت تعريف</p>
</div>
---starter
.avatar {
  background: #6366f1;
}
.card {
  padding: 16px;
}

---tests
خلفية الكارت تدرّج لوني :: /linear-gradient/.test(css('.card', 'background-image'))
الأركان 16px :: css('.card', 'border-top-left-radius') === '16px'
الحد 1px متصل :: css('.card', 'border-top-width') === '1px' && css('.card', 'border-top-style') === 'solid'
فيه ظل :: css('.card', 'box-shadow') !== 'none'
الأفاتار 80 في 80 :: rect('.avatar').width === 80 && rect('.avatar').height === 80
الأفاتار دايرة :: css('.avatar', 'border-top-left-radius') === '50%'
---solution
.avatar {
  background: #6366f1;
  width: 80px;
  height: 80px;
  border-radius: 50%;
}
.card {
  padding: 16px;
  background: linear-gradient(135deg, #e0e7ff, #fce7f3);
  border: 1px solid #c7d2fe;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.12);
}
---hint
`50%` على مربع بتعمل دايرة. والتدرّج بيتكتب في `background` مش في `background-color`.
:::

:::try css title="أنماط الحدود" h=290
اكتب:

1. `.dash`: حد `2px dashed` أحمر (`crimson`).
2. `.under`: حد **سفلي بس** `3px solid` بلون `gold` (من غير حدود على الجهات التانية).
3. `.pill`: أركانها كبسولة (`border-radius: 999px`) وخلفيتها `teal` وليها `padding` بـ `6px 16px`.
---html
<p class="dash">حد متقطّع</p>
<p class="under">حد سفلي</p>
<span class="pill">شارة</span>
---starter
/* اكتب هنا */

---tests
الحد متقطع :: css('.dash', 'border-top-style') === 'dashed' && css('.dash', 'border-top-width') === '2px'
لون الحد crimson :: css('.dash', 'border-top-color') === rgb('crimson')
الحد السفلي ذهبي 3px :: css('.under', 'border-bottom-width') === '3px' && css('.under', 'border-bottom-color') === rgb('gold')
مفيش حد علوي في under :: css('.under', 'border-top-style') === 'none'
الشارة كبسولة :: parseFloat(css('.pill', 'border-top-left-radius')) >= 100
خلفية الشارة teal :: css('.pill', 'background-color') === rgb('teal')
---solution
.dash { border: 2px dashed crimson; }
.under { border-bottom: 3px solid gold; }
.pill {
  background: teal;
  color: white;
  padding: 6px 16px;
  border-radius: 999px;
}
---hint
`border-bottom` بيحط الحد في الجهة السفلية بس، من غير ما يأثّر على الباقي.
:::

## 🔍 أخطاء شائعة

### ١) حد من غير نمط

```css bad
.box { border: 2px red; }
```

```css good
.box { border: 2px solid red; }
```

من غير `solid` (أو أي نمط) المتصفح مش بيرسم الحد.

### ٢) التدرّج في background-color

```css bad
.box { background-color: linear-gradient(red, blue); }
```

```css good
.box { background: linear-gradient(red, blue); }
```

التدرّج يعتبر **صورة** فبيتحط في `background` أو `background-image`.

### ٣) نص على صورة غير مقروء

لو حطيت صورة فاتحة ونص أبيض هتبقى القراءة صعبة. حط طبقة شفافة غامقة فوق الصورة (تدرّج `rgba`) أو غيّر لون النص.

### ٤) ظل غامق وصلب

الظل الأسود الكامل بيبان قديم. خليه شفاف (`0.1`–`0.2`) وبتغبيش واسع.

### ٥) `outline: none` من غير بديل

بيحرم مستخدمي الكيبورد من معرفة العنصر المحدد. اعمل بديل بصري واضح.

## ✅ ملخص

+ `background` بتقبل لون أو `linear-gradient` أو `radial-gradient` أو `url()`، وممكن أكتر من واحد.
+ للصورة: `background-size: cover` و`background-position: center` و`no-repeat`.
+ `border: سُمك نمط لون`، ومن غير النمط الحد مش بيظهر.
+ `border-radius`: `12px` لأركان ناعمة، `50%` لدايرة، `999px` لكبسولة.
+ `box-shadow: x y blur color`: الأحسن ظل خفيف وواسع.
+ `outline` مش بياخد مساحة، وبيتستخدم لحلقة التركيز.

## quiz

### إيه اللي بيحصل في `.box { border: 2px red; }`؟
- [ ] حد أحمر سُمكه 2
- [x] الحد مش بيظهر لأن نمط الحد ناقص
- [ ] الصفحة بتقف
- [ ] حد متقطع

لازم النمط (`solid` مثلاً) علشان الحد يتعرض.

### إزاي تعمل صورة دايرية من عنصر مربع؟
- [ ] `border: circle`
- [ ] `shape: round`
- [x] `border-radius: 50%`
- [ ] `outline: 50%`

نص الحجم على كل ركن بيعمل دايرة.

### أنهي سطر يعمل تدرّج لوني صح؟
- [ ] `background-color: gradient(red, blue)`
- [x] `background: linear-gradient(red, blue)`
- [ ] `color: linear-gradient(red, blue)`
- [ ] `background: gradient-linear(red, blue)`

التدرّج بيتكتب في `background` بالدالة `linear-gradient`.

### إيه الفرق بين `border` و`outline`؟
- [ ] مفيش فرق
- [x] الـ outline مش بياخد مساحة ومش جزء من الـ box model
- [ ] الـ outline أقوى دايماً
- [ ] الـ border بيتحط جوه المحتوى

الـ outline بيترسم فوق من غير ما يحرّك العناصر.

### في `box-shadow: 0 10px 25px rgba(0,0,0,0.15)` الرقم `25px` هو؟
- [ ] الإزاحة الأفقية
- [ ] الإزاحة الرأسية
- [x] درجة التغبيش (blur)
- [ ] سُمك الظل

الترتيب: أفقي، رأسي، تغبيش، لون.
