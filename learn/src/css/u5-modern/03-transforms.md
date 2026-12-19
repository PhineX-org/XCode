---
id: transforms
type: lesson
title: الـ Transforms: تحريك وتكبير ودوران
summary: بتحرّك العنصر وتكبّره وتلفّه وتميّله من غير ما تبوّظ التخطيط، وتتوسّط بـ translate، وتعمل كارت بيتقلب ثلاثي الأبعاد.
time: 24
level: متوسط
tags: transform, translate, scale, rotate, skew, transform-origin, perspective, 3d
---

## 🧭 فكرة الدرس

لحد دلوقتي كنا بنحدّد مكان العنصر بالتخطيط (flex وgrid وposition). لكن فيه حالات عايز فيها **تحرّك العنصر شوية، أو تكبّره، أو تلفّه** من غير ما تزق العناصر اللي جنبه: كارت بيطلع لفوق على الـ hover، أو أيقونة بتلف، أو زرار بيكبر لما تدوس عليه. الأداة المناسبة هي خاصية **`transform`**.

والجميل فيها إنها **بتغيّر شكل العنصر بس، مش مكانه في التخطيط**: العناصر التانية تفضل شايفاه في مكانه الأصلي، كأنك رسمته على ورقة شفافة وحرّكتها فوق الورقة الأصلية. وده بالظبط سر إنها سريعة ومثالية للحركة.

> [!analogy] التشبيه
> تخيّل صورة **متثبتة بدبوس على لوحة**. الـ `transform` زي ما تمسك الصورة وتحرّكها أو تلفّها أو تكبّرها بإيدك، لكن الورقة الأصلية اللي كانت تحتها (مكانها في التخطيط) فضلت زي ما هي، والصور اللي حواليها مبتتزحزحش.

## 🧱 ١) الدوال الأساسية

بتكتب `transform:` وبعدها دالة أو أكتر:

```css
.box { transform: translateX(40px); }   /* حرّك ٤٠ بكسل يمين */
.box { transform: translate(40px, 20px); }   /* يمين ٤٠ ولتحت ٢٠ */
.box { transform: scale(1.5); }         /* كبّر ١.٥ مرة */
.box { transform: rotate(45deg); }      /* لفّ ٤٥ درجة */
.box { transform: skew(20deg, 0); }     /* ميّل */
```

+ **`translate(x, y)`**: تحريك. موجب في `x` يمين، وموجب في `y` لتحت. وفيها `translateX()` و`translateY()`. النسبة المئوية هنا **من حجم العنصر نفسه** (مش أبوه).
+ **`scale(n)`**: تكبير (أكبر من ١) أو تصغير (أقل من ١). `scale(1)` معناها بدون تغيير، و`scale(0)` معناها اختفى. وفيها `scaleX()` و`scaleY()`.
+ **`rotate(زاوية)`**: لفّ في اتجاه عقارب الساعة بوحدة `deg` (درجة) أو `turn` (لفّة كاملة: `0.5turn` = ١٨٠ درجة).
+ **`skew(x, y)`**: ميل مائل زي الخط المائل.

```html live h=210
<style>
  .row { display: flex; gap: 28px; flex-wrap: wrap; padding: 24px 12px; }
  .box { width: 70px; height: 70px; display: grid; place-items: center;
         background: #818cf8; color: #fff; border-radius: 10px;
         font: 13px sans-serif; }
  .t  { transform: translate(20px, 10px); }
  .sc { transform: scale(1.4); }
  .r  { transform: rotate(20deg); }
  .sk { transform: skew(15deg, 0); }
</style>
<div class="row">
  <div class="box t">translate</div>
  <div class="box sc">scale</div>
  <div class="box r">rotate</div>
  <div class="box sk">skew</div>
</div>
```

> [!warn] مبتشتغلش على العناصر inline
> `transform` مش بتأثر على عنصر `inline` زي `span` أو `a` العادي. اعمله `display: inline-block` أو `block` (أو حطه في flex/grid).

## 📏 ٢) الـ transform مبيزقّش الجيران

دي النقطة اللي بتفرّق عن `margin` و`width`. لو كبّرت عنصر بـ `scale(1.5)`، عرضه في التخطيط (اللي الجيران بيحسبوه) فاضل زي ما هو، لكن شكله بيكبر ويتمدّد فوق اللي حواليه:

```css
.card { width: 100px; }
.card:hover { transform: scale(1.5); }
/* offsetWidth لسه 100، والمرسوم 150 */
```

وده كويس جداً للـ hover: الكارت يكبر والصفحة ما بتتهزّش. لكن لو كبّرت بـ `width: 150px` كل اللي جنبه هيتحرّك.

## 🔀 ٣) الترتيب مهم!

لو كتبت أكتر من دالة، بتتنفّذ **من اليمين للشمال** كأن كل واحدة بتحصل في **محور مختلف** بعد اللي قبلها:

```css
.a { transform: translateX(100px) rotate(45deg); }
.b { transform: rotate(45deg) translateX(100px); }
```

+ في `.a`: بيلف في مكانه الأول، وبعدين بيتحرّك ١٠٠ بكسل **على المحور الأصلي** (أفقي).
+ في `.b`: بيلف الأول، ومحوره بقى مايل ٤٥ درجة، فالـ `translateX(100px)` بتزحّه **مائل** على المحور المايل.

```html live h=240
<style>
  .stage { position: relative; height: 200px; background: #f1f5f9;
           border-radius: 10px; overflow: hidden; direction: ltr; }
  .box { position: absolute; top: 80px; left: 20px; width: 50px; height: 50px;
         display: grid; place-items: center; border-radius: 6px;
         color: #fff; font: 12px sans-serif; opacity: .85; }
  .a { background: #4f46e5; transform: translateX(100px) rotate(45deg); }
  .b { background: #db2777; transform: rotate(45deg) translateX(100px); }
  .o { background: #94a3b8; opacity: .5; }
</style>
<div class="stage">
  <div class="box o">أصل</div>
  <div class="box a">A</div>
  <div class="box b">B</div>
</div>
```

نفس الدالتين بس بترتيب مختلف، والنتيجة في مكانين مختلفين تماماً.

## 📍 ٤) نقطة الارتكاز: transform-origin

أي لفّ أو تكبير بيحصل حوالين نقطة. الافتراضي هو **مركز** العنصر (`50% 50%`). ممكن تغيّرها بـ `transform-origin`:

```css
.door  { transform-origin: left center; }   /* مفصّلة الباب على الشمال */
.clock { transform-origin: bottom center; } /* عقرب الساعة من تحت */
```

```html live h=180
<style>
  .row { display: flex; gap: 40px; padding: 30px 20px; direction: ltr; }
  .box { width: 80px; height: 80px; background: #818cf8; border-radius: 8px;
         transition: transform 0.6s; display: grid; place-items: center;
         color: #fff; font: 12px sans-serif; }
  .c { transform-origin: center; }
  .tl { transform-origin: top left; }
  .row:hover .box { transform: rotate(40deg); }
</style>
<p style="margin:0">عدّي بالماوس على السطر:</p>
<div class="row">
  <div class="box c">center</div>
  <div class="box tl">top left</div>
</div>
```

## 🪄 ٥) حيلة التوسّط بـ translate

أشهر استخدام لـ `translate` بالنسبة المئوية: **توسيط عنصر `absolute` في نص أبوه** من غير ما تعرف مقاسه:

```css
.stage { position: relative; }
.modal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

+ `top: 50%; left: 50%` بتحط **الركن العلوي** للعنصر في نص الأب.
+ `translate(-50%, -50%)` بتسحبه لفوق وللشمال **بنص حجمه هو**، فبقى **مركزه** هو اللي في نص الأب. من غير ما تحتاج تعرف عرضه وارتفاعه.

(النسخة الحديثة: `place-items: center` على الأب بتعمل نفس الشغل في سطرين، لكن الحيلة دي لسه مفيدة جداً مع `position: absolute`.)

## 🧊 ٦) الخصائص الفردية والـ 3D

### الخصائص الفردية الحديثة

بدل ما تكتب `transform` بدوال كتير، المتصفحات الحديثة بتدعم `translate` و`rotate` و`scale` **كخصائص منفصلة**:

```css
.icon {
  translate: 0 -4px;
  rotate: 10deg;
  scale: 1.1;
}
```

وفايدتها إنك تقدر تحرّك واحدة منها لوحدها من غير ما تعيد كتابة الباقي. (لو بتتعامل مع متصفحات قديمة جداً، استخدم `transform`.)

### الأبعاد التلاتة

ممكن تلف العنصر حوالين محور `X` أو `Y` وتخلّيه يبان ثلاثي الأبعاد. بتحتاج:

+ **`perspective`** على الأب: «بُعد عين المشاهد» (مثلاً `800px`). من غيره يبان العنصر مسطّح.
+ **`transform-style: preserve-3d`** على العنصر المتحرك علشان أولاده يحافظوا على الـ 3D.
+ **`backface-visibility: hidden`**: يخفي «ظهر» العنصر لما يتقلب.

بالـ ٣ دول بتعمل **كارت بيتقلب (Flip Card)**: وش وضهر:

```html live h=190
<style>
  .flip { width: 180px; height: 110px; margin: 10px; perspective: 800px;
          cursor: pointer; }
  .inner { position: relative; width: 100%; height: 100%;
           transform-style: preserve-3d; transition: transform 0.6s; }
  .flip:hover .inner, .flip.on .inner { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; display: grid; place-items: center;
          border-radius: 12px; color: #fff; font: 700 18px sans-serif;
          backface-visibility: hidden; }
  .front { background: #4f46e5; }
  .back  { background: #db2777; transform: rotateY(180deg); }
</style>
<div class="flip" onclick="this.classList.toggle('on')">
  <div class="inner">
    <div class="face front">الوش 🌞</div>
    <div class="face back">الضهر 🌙</div>
  </div>
</div>
```

+ الوش والضهر **فوق بعض** (`position: absolute; inset: 0`).
+ الضهر متقلّب مسبقاً بـ `rotateY(180deg)`.
+ لما الـ `.inner` يلف ١٨٠، الوش يبقى ورا (مخفي بـ `backface-visibility`) والضهر يبان.
+ على الموبايل مفيش hover، فبنضيف class `on` بالضغط (سطر JavaScript صغير).

## 🛠️ جرّب بنفسك

:::try css title="translate وscale وrotate" h=300
اكتب التحويلات الثابتة دي:

1. `#a`: `transform: translateX(40px)`.
2. `#b`: `transform: scale(1.5)`.
3. `#c`: `transform: rotate(45deg)`.
---html
<div class="box" id="a">A</div>
<div class="box" id="b">B</div>
<div class="box" id="c">C</div>
---starter
.box {
  width: 100px;
  height: 100px;
  margin: 30px;
  display: grid;
  place-items: center;
  background: #818cf8;
  color: #fff;
  border-radius: 10px;
}
---tests
A اتحرّك 40px أفقياً :: css('#a', 'transform') === 'matrix(1, 0, 0, 1, 40, 0)'
B كبر 1.5 مرة :: css('#b', 'transform') === 'matrix(1.5, 0, 0, 1.5, 0, 0)'
C لفّ 45 درجة :: Math.round(Math.atan2(new DOMMatrix(css('#c', 'transform')).b, new DOMMatrix(css('#c', 'transform')).a) * 180 / Math.PI) === 45
التكبير مبيغيّرش مكان B في التخطيط :: $('#b').offsetWidth === 100 && Math.round(rect('#b').width) === 150
---solution
.box {
  width: 100px;
  height: 100px;
  margin: 30px;
  display: grid;
  place-items: center;
  background: #818cf8;
  color: #fff;
  border-radius: 10px;
}
#a { transform: translateX(40px); }
#b { transform: scale(1.5); }
#c { transform: rotate(45deg); }
---hint
اكتب `#a { transform: translateX(40px); }` وهكذا. التكبير بالـ `scale` مبيغيّرش `offsetWidth` للعنصر.
:::

:::try css title="التوسيط بـ translate" h=320
المنصّة `.stage` مقاسها 400 في 200 و`position: relative`. وسّط `.modal` (مقاسه مش معروف) في نصها بالحيلة دي:

1. `position: absolute` مع `top: 50%` و`left: 50%`.
2. `transform: translate(-50%, -50%)`.
---html
<div class="stage" id="s">
  <div class="modal" id="m">نافذة في النص</div>
</div>
---starter
.stage {
  position: relative;
  width: 400px;
  height: 200px;
  background: #e2e8f0;
}
.modal {
  padding: 20px 30px;
  background: #4f46e5;
  color: #fff;
  border-radius: 10px;
}
---tests
المودال absolute :: css('#m', 'position') === 'absolute'
مركز المودال أفقياً في نص المنصّة :: Math.abs((rect('#m').left + rect('#m').width / 2) - (rect('#s').left + rect('#s').width / 2)) < 1.5
مركز المودال رأسياً في نص المنصّة :: Math.abs((rect('#m').top + rect('#m').height / 2) - (rect('#s').top + rect('#s').height / 2)) < 1.5
استخدمت translate بالنسبة المئوية :: /translate\(\s*-50%\s*,\s*-50%\s*\)/.test(src.css)
---solution
.stage {
  position: relative;
  width: 400px;
  height: 200px;
  background: #e2e8f0;
}
.modal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 20px 30px;
  background: #4f46e5;
  color: #fff;
  border-radius: 10px;
}
---hint
`top: 50%; left: 50%` بيحطوا الركن في النص، و`transform: translate(-50%, -50%)` بيرجّعه بنص حجمه.
:::

:::try css title="كارت بيتقلب" h=340
كمّل كارت الـ Flip: الأب `.flip` والـ `.inner` والوش والضهر. اكتب:

1. `.flip`: `perspective: 800px`.
2. `.inner`: `transform-style: preserve-3d` و`transition: transform 0.6s`.
3. `.face`: `backface-visibility: hidden`، و`.back`: `transform: rotateY(180deg)`.
4. `.flip:hover .inner` و`.flip.flipped .inner`: `transform: rotateY(180deg)`.
---html
<div class="flip" id="f">
  <div class="inner" id="in">
    <div class="face front">الوش</div>
    <div class="face back" id="bk">الضهر</div>
  </div>
</div>
---starter
.flip {
  width: 180px;
  height: 110px;
}
.inner {
  position: relative;
  width: 100%;
  height: 100%;
}
.face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: #fff;
}
.front { background: #4f46e5; }
.back { background: #db2777; }
---tests
عمق المنظور 800px :: css('#f', 'perspective') === '800px'
الابن محافظ على الـ 3D :: css('#in', 'transform-style') === 'preserve-3d'
مدة القلب 0.6 ثانية :: parseFloat(css('#in', 'transition-duration')) === 0.6
الوجهين بيخفوا ظهرهم :: $$('.face').every(f => getComputedStyle(f).backfaceVisibility === 'hidden')
الضهر متقلّب 180 درجة حوالين Y :: new DOMMatrix(css('#bk', 'transform')).m11 < -0.99
فيه قاعدة hover بتقلب الـ inner :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.flip:hover\s+\.inner/.test(r.selectorText || '') && /rotateY\(180deg\)/.test(r.style.transform))
لما نضيف flipped الـ inner بيلف 180 :: $('#in').style.transition = 'none'; $('#f').classList.add('flipped'); return new DOMMatrix(css('#in', 'transform')).m11 < -0.99
---solution
.flip {
  width: 180px;
  height: 110px;
  perspective: 800px;
}
.inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s;
}
.flip:hover .inner,
.flip.flipped .inner {
  transform: rotateY(180deg);
}
.face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: #fff;
  backface-visibility: hidden;
}
.front { background: #4f46e5; }
.back {
  background: #db2777;
  transform: rotateY(180deg);
}
---hint
الـ `perspective` على الأب، و`preserve-3d` على `.inner`. والضهر بيبدأ متقلّب بـ `rotateY(180deg)` و`backface-visibility: hidden` على الوجهين.
:::

## 🔍 أخطاء شائعة

### ١) transform على عنصر inline

```css bad
span { transform: rotate(10deg); }   /* مفيش تأثير على span عادي */
```

```css good
span {
  display: inline-block;
  transform: rotate(10deg);
}
```

### ٢) كتابة transform تانية بتمسح الأولى

```css bad
.card { transform: translateY(-4px); }
.card { transform: scale(1.05); }     /* الأخيرة بتكسب بس */
```

```css good
.card { transform: translateY(-4px) scale(1.05); }
```

### ٣) نسيان الوحدة

```css bad
.box { transform: rotate(45); }       /* من غير deg */
.box { transform: translateX(40); }   /* من غير px */
```

الزاوية بـ `deg`، والتحريك بـ `px` أو `%`.

### ٤) ترتيب الدوال

`translate` قبل `rotate` مش زي `rotate` قبل `translate`. لو النتيجة غريبة جرّب تبدّل الترتيب.

### ٥) نسيان `perspective` في الـ 3D

من غيره الـ `rotateY` بيبان تقليص مسطّح مش قلب حقيقي.

## ✅ ملخص

+ `transform` بيغيّر **شكل** العنصر مش مكانه في التخطيط، فالجيران مبيتزحزحوش.
+ `translate(x, y)` تحريك، `scale(n)` تكبير، `rotate(deg)` لفّ، `skew()` ميل.
+ الترتيب مهم: الدوال بتتنفّذ على محاور اتغيّرت بسبب اللي قبلها.
+ `transform-origin` بيحدد نقطة اللف والتكبير.
+ `top: 50%; left: 50%; transform: translate(-50%, -50%)` توسيط من غير مقاسات.
+ للـ 3D: `perspective` على الأب، `preserve-3d` على الابن، `backface-visibility: hidden` للوجوه.
+ مبتشتغلش على `inline`.

## quiz

### إيه الفرق بين `scale(1.5)` و`width: 150%` بالنسبة للجيران؟
- [ ] مفيش فرق
- [x] الـ `scale` بيكبّر الشكل بس والجيران ما بيتحرّكوش، لكن `width` بيزق الجيران
- [ ] الـ `scale` بيزق الجيران
- [ ] الـ `width` مبتأثرش على التخطيط

الـ `transform` مبيغيّرش حساب التخطيط.

### إيه اللي بيعمله `transform: translate(-50%, -50%)` بعد `top: 50%; left: 50%`؟
- [ ] بيخفي العنصر
- [x] بيرجّع العنصر بنص حجمه، فيبقى مركزه في نص الأب
- [ ] بيكبّره للنص
- [ ] بيحطه في ركن الأب

النسبة هنا من حجم العنصر نفسه.

### إيه اللي بيحدد حوالين أنهي نقطة بيلف العنصر؟
- [ ] `transform-box`
- [ ] `rotate-point`
- [x] `transform-origin`
- [ ] `pivot`

الافتراضي هو المركز `50% 50%`.

### إيه وظيفة `backface-visibility: hidden` في كارت الـ Flip؟
- [ ] بيخفي الكارت كله
- [x] بيخفي ظهر الوش لما الكارت يتقلب، فتشوف الضهر بس
- [ ] بيسرّع القلب
- [ ] بيعمل ظل

من غيره تشوف الوشين فوق بعض.

### ليه `transform: rotate(10deg)` مش شغّالة على `<span>` عادي؟
- [ ] الـ span ممنوع
- [x] لأن الـ span عنصر inline، ومحتاج `display: inline-block`
- [ ] لأنه مفيش `deg`
- [ ] لأنه صغير

الـ transform بتشتغل على العناصر الـ block والـ inline-block.
