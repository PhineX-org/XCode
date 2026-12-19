---
id: box-model
type: lesson
title: الـ Box Model
summary: كل عنصر في الصفحة صندوق من أربع طبقات (content و padding و border و margin)، وبتتعلم تتحكم في كل طبقة وفي box-sizing وتوسّط صندوق بـ margin auto وتفهم دمج الـ margin.
time: 20
level: مبتدئ
tags: box-model, padding, margin, border, width, height, box-sizing, max-width
---

## 🧭 فكرة الدرس

لو فتحت أي صفحة ويب وقدرت تشوف «الحقيقة»، هتلاقي إن كل حاجة فيها **مستطيل**: الفقرة مستطيل، الزرار مستطيل، حتى الدايرة مستطيل متدوّر الأركان. المتصفح بيتعامل مع كل عنصر كـ**صندوق**، وبيرصّ الصناديق جنب بعض وفوق بعض.

الصندوق ده له **أربع طبقات** من جوه لبرّا، واسمها الـ **Box Model**. فهمه هو الفرق بين حد بيجرّب أرقام عشوائية لحد ما الشكل يتظبط، وحد عارف بالظبط ليه العنصر ده عريض أو ليه فيه مسافة زيادة. وأغلب أسئلة «ليه التصميم ده مش مظبوط؟» إجابتها في الدرس ده.

> [!analogy] التشبيه
> تخيّل **لوحة معلّقة على حيطة**. اللوحة نفسها هي المحتوى (content). الإطار الورق اللي حواليها قبل الخشب هو الـ padding. إطار الخشب هو الـ border. والمسافة بين اللوحة واللوحة اللي جنبها على الحيطة هي الـ margin.

## 📦 الطبقات الأربع

من جوه لبرّا:

1. **Content (المحتوى)**: النص أو الصورة نفسها. حجمها بـ `width` و`height`.
2. **Padding (الحشو)**: مسافة **جوه** العنصر بين المحتوى والحد. بياخد لون خلفية العنصر.
3. **Border (الحد)**: الخط حوالين الـ padding.
4. **Margin (الهامش)**: مسافة **برّه** العنصر بينه وبين اللي جنبه. دايماً شفاف.

```html live h=250
<style>
  .box {
    width: 160px;
    padding: 20px;
    border: 6px solid tomato;
    margin: 24px;
    background: lightyellow;
  }
</style>
<div class="box">المحتوى</div>
```

لاحظ إن الخلفية الصفرا ظاهرة تحت الـ padding وتوقف عند الحد. أما الـ margin فمش ملوّن، هو مجرد مسافة فاضية.

> [!tip] شوف الصندوق بعينك
> افتح **Developer Tools** (F12)، واختار أي عنصر، وهتلاقي في تبويب Styles رسمة ملوّنة بالطبقات الأربع بالأرقام. ده أحسن وسيلة تفهم بيها أي مسافة جاية منين.

## 📏 الـ width والـ height

```css
.card {
  width: 300px;
  height: 200px;
}
```

+ العناصر الـ **block** (زي `div` و`p` و`h1`) بتاخد **عرض الأب كله** لو ما حددتش `width`. وارتفاعها بيتحدد بالمحتوى.
+ العناصر الـ **inline** (زي `span` و`a`) بتتجاهل `width` و`height` لأنها بتاخد مساحة المحتوى بس. (هنتعمق في الـ `display` في وحدة الـ Layout.)
+ **`max-width`**: أقصى عرض مسموح. أهم خاصية للتصميم المتجاوب: العنصر ياخد حجمه الطبيعي لكن مايزيدش عن الحد ده.
+ **`min-height`**: أقل ارتفاع. أحسن من `height` الثابت لأن المحتوى لو كبر العنصر يكبر معاه بدل ما النص يطلع برّه.

```css
.container {
  max-width: 900px;   /* مايتعداش 900 على الشاشات الكبيرة */
  width: 100%;        /* وعلى الموبايل ياخد العرض كله */
}
```

## 🔲 الـ padding والـ margin

الاتنين بيتكتبوا بنفس الطريقة، وليهم اختصار بيقبل من ١ لـ ٤ قيم:

```css
.a { padding: 10px; }               /* الأربع جهات */
.b { padding: 10px 20px; }          /* فوق وتحت | يمين وشمال */
.c { padding: 10px 20px 30px; }     /* فوق | يمين وشمال | تحت */
.d { padding: 10px 20px 30px 40px; }/* فوق، يمين، تحت، شمال */
```

ترتيب الأربع قيم هو **اتجاه عقارب الساعة** بادئ من فوق: فوق ← يمين ← تحت ← شمال (Top, Right, Bottom, Left). وفيه حيلة إنجليزي مشهورة تفتكره بيها: كلمة **TRouBLe** (Top, Right, Bottom, Left).

ولو عايز جهة واحدة بس:

```css
.card {
  margin-top: 20px;
  padding-left: 12px;
}
```

(الأسماء `top` و`right` و`bottom` و`left` فعلية على الشاشة، يعني `margin-left` شمال الشاشة حتى في الصفحات العربية.)

## 🧮 الـ box-sizing: أهم سطر هتكتبه

بشكل افتراضي (`content-box`)، الـ `width` بتحدد عرض **المحتوى بس**. والـ padding والـ border بيتضافوا **فوقه**:

```css
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}
/* العرض الحقيقي على الشاشة = 200 + 20×2 + 5×2 = 250px */
```

ده بيلخبط الحسابات: قلت ٢٠٠ وطلع ٢٥٠! والحل إنك تغيّر طريقة الحساب لـ `border-box`، وساعتها الـ `width` بتشمل المحتوى والـ padding والـ border:

```css
.box {
  box-sizing: border-box;
  width: 200px;       /* ده العرض النهائي: ٢٠٠ بالظبط */
  padding: 20px;
  border: 5px solid black;
}
```

```html live h=250
<style>
  div { width: 200px; padding: 20px; border: 5px solid navy; margin-bottom: 10px; }
  .content { box-sizing: content-box; background: #fde68a; }
  .border  { box-sizing: border-box;  background: #bbf7d0; }
</style>
<div class="content">content-box: العرض الفعلي 250px</div>
<div class="border">border-box: العرض الفعلي 200px</div>
```

علشان كده كل مشروع تقريباً بيبدأ بالقاعدة دي:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

وبكده تقدر تثق إن الرقم اللي كتبته هو الحجم اللي هتشوفه.

## ↔️ توسيط صندوق: margin auto

عايز تحط صندوق في **نص الصفحة**؟ حدد له عرض، وخلّي الـ margin الأفقي `auto`:

```css
.page {
  width: 600px;
  margin: 0 auto;   /* فوق وتحت صفر، يمين وشمال تلقائي */
}
```

المتصفح بيقسّم المساحة الفاضية على الجهتين بالتساوي. ولازم يكون للعنصر **عرض أقل من الأب** (`width` أو `max-width`)، وإلا مفيش مساحة فاضية تتقسّم.

المزيج الأشهر في الصفحات الحقيقية:

```css
.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 0 16px;
}
```

## 🤝 دمج الـ margin (Margin Collapse)

لو عنصرين فوق بعض، الأول `margin-bottom: 30px` والتاني `margin-top: 20px`، تفتكر إن المسافة بينهم ٥٠؟ لأ، **٣٠ بس**. المتصفح بيدمج الهوامش **الرأسية** المتلاصقة ويختار **الأكبر** فيهم:

```html live h=200
<style>
  .one { margin-bottom: 30px; background: #fecaca; }
  .two { margin-top: 20px; background: #bfdbfe; }
</style>
<p class="one">فوق (margin-bottom: 30px)</p>
<p class="two">تحت (margin-top: 20px)</p>
```

+ ده بيحصل في الاتجاه **الرأسي بس**، مش الأفقي.
+ لو عايز تتجنبه، استخدم `padding` أو حط مسافة من جهة واحدة بس (مثلاً `margin-top` على كل العناصر، من غير `margin-bottom`).

## 🛠️ جرّب بنفسك

:::try css title="احسب الصندوق" h=300
عايز كارت عرضه الحقيقي على الشاشة **٣٠٠ بكسل** بالظبط. اكتب في `.card`:

1. `box-sizing` بـ `border-box`.
2. `width` بـ `300px`.
3. `padding` بـ `20px`.
4. `border` بـ `2px solid` بأي لون.
---html
<div class="card">كارت عرضه الحقيقي 300</div>
---starter
/* اكتب قاعدة .card هنا */

---tests
العرض الحقيقي بعد الحشو والحد 300px :: rect('.card').width === 300
الـ padding بـ 20px :: css('.card', 'padding-left') === '20px'
الحد 2px :: css('.card', 'border-top-width') === '2px'
الحد ظاهر (solid) :: css('.card', 'border-top-style') === 'solid'
---solution
.card {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 2px solid #475569;
}
---hint
من غير `box-sizing: border-box` هيبقى العرض `300 + 40 + 4 = 344`.
:::

:::try css title="وسّط الصندوق" h=300
اكتب قاعدة `.wrap` تخلّيه:

1. عرضه `220px`.
2. في نص الصفحة أفقياً (استخدم `margin` بـ `auto`).
3. `padding` بـ `16px 24px` (فوق وتحت ١٦، يمين وشمال ٢٤).
4. مسافة من فوق `margin-top` بـ `30px`.
---html
<div class="wrap">محتوى متوسّط</div>
---starter
/* اكتب قاعدة .wrap هنا */

---tests
عرض المحتوى 220px :: css('.wrap', 'width') === '220px'
المسافة يمين وشمال متساوية وموجودة :: Math.abs(rect('.wrap').left - (doc.documentElement.clientWidth - rect('.wrap').right)) < 2 && rect('.wrap').left > 10
padding فوق 16px ويمين 24px :: css('.wrap', 'padding-top') === '16px' && css('.wrap', 'padding-right') === '24px'
margin من فوق 30px :: css('.wrap', 'margin-top') === '30px'
---solution
.wrap {
  width: 220px;
  margin: 30px auto 0;
  padding: 16px 24px;
}
---hint
`margin: 30px auto 0` معناها: فوق ٣٠، يمين وشمال auto، تحت ٠.
:::

## 🔍 أخطاء شائعة

### ١) نسيان box-sizing والتعجب من العرض

```css bad
.box { width: 100%; padding: 20px; }
```

العنصر هيبقى `100% + 40px` ويطلع عن حدود الأب ويعمل scroll أفقي. الحل: `box-sizing: border-box`.

### ٢) توسيط من غير عرض

```css bad
.box { margin: 0 auto; }   /* العنصر block ياخد العرض كله، مفيش حاجة تتوسّط */
```

```css good
.box { width: 300px; margin: 0 auto; }
```

### ٣) استخدام margin بدل padding (أو العكس)

لو عايز الخلفية تمتد مع المسافة، استخدم `padding`. لو عايز مسافة شفافة بينه وبين اللي جنبه، استخدم `margin`.

### ٤) توقّع إن الـ margin الرأسي بيتجمع

المسافة بين عنصرين هي **الأكبر** فيهم مش المجموع (margin collapse).

### ٥) `height` ثابت والمحتوى يطلع برّه

استخدم `min-height` وسيب المحتوى يحدد الارتفاع.

## ✅ ملخص

+ كل عنصر صندوق: **content ← padding ← border ← margin**.
+ الـ padding جوه الحد (ياخد لون الخلفية)، والـ margin برّه (شفاف).
+ الاختصار بـ ٤ قيم بيلف مع عقارب الساعة: فوق، يمين، تحت، شمال.
+ `box-sizing: border-box` بيخلّي `width` هي العرض النهائي، وده الأساس في أي مشروع.
+ `margin: 0 auto` + عرض محدد = توسيط أفقي، و`max-width` للتصميم المتجاوب.
+ الـ margin الرأسي المتلاصق بيندمج ويفضل الأكبر.

## quiz

### إيه ترتيب طبقات الـ Box Model من جوه لبرّا؟
- [ ] margin ثم border ثم padding ثم content
- [x] content ثم padding ثم border ثم margin
- [ ] content ثم margin ثم padding ثم border
- [ ] padding ثم content ثم margin ثم border

المحتوى في النص، وبعده الحشو، وبعده الحد، وآخر حاجة الهامش.

### لو `width: 200px` و`padding: 20px` و`border: 5px solid` بـ `content-box`، كام العرض الفعلي؟
- [ ] 200px
- [ ] 225px
- [x] 250px
- [ ] 245px

`200 + (20×2) + (5×2) = 250`.

### إيه اللي بيعمله `box-sizing: border-box`؟
- [ ] بيشيل الـ padding
- [x] بيخلّي الـ width تشمل الـ padding والـ border
- [ ] بيضيف إطار للعنصر
- [ ] بيمنع الـ margin

الـ width بتبقى هي العرض النهائي.

### إزاي توسّط div عرضه ثابت أفقياً؟
- [ ] `text-align: auto`
- [ ] `padding: auto`
- [x] `margin: 0 auto`
- [ ] `center: true`

الـ margin التلقائي على الجهتين بيقسّم المساحة الفاضية.

### في `padding: 10px 20px 30px 40px` الرقم 30px بيطبّق على أنهي جهة؟
- [ ] فوق
- [ ] يمين
- [x] تحت
- [ ] شمال

الترتيب: فوق ثم يمين ثم تحت ثم شمال.

### عنصرين تحت بعض الأول `margin-bottom: 30px` والتاني `margin-top: 20px`. كام المسافة بينهم؟
- [ ] 20px
- [x] 30px
- [ ] 50px
- [ ] 10px

الهوامش الرأسية المتلاصقة بتندمج والأكبر هو اللي بيفضل.
