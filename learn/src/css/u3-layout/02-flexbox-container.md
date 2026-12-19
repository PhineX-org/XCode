---
id: flexbox-container
type: lesson
title: Flexbox: الحاوية (Container)
summary: بتحوّل أي عنصر لـ flex container وتتحكم في اتجاه الترتيب والمحاذاة الأفقية والرأسية والمسافات بين العناصر والتفاف الصفوف، وتعمل التوسيط المثالي وشريط تنقل في دقيقة.
time: 22
level: متوسط
tags: flexbox, display-flex, justify-content, align-items, flex-direction, gap, flex-wrap
---

## 🧭 فكرة الدرس

قبل Flexbox كان ترتيب العناصر جنب بعض وتوسيط حاجة في نص الصفحة من أكتر الحاجات المحبطة في CSS. كان المطورين بيستخدموا حيل زي `float` وحسابات margin معقدة. الـ **Flexbox** (Flexible Box) جه ليحل المشكلة دي: بتكتب سطر واحد على الأب وكل أبناءه بيترتبوا في صف أو عمود، وتتحكم في المسافات والمحاذاة بكلمات واضحة.

أي موقع حديث فيه Flexbox في: شريط التنقل، صف الكروت، توسيط المحتوى، الفوتر، وصفوف الأزرار. وهو أسهل بكتير مما يبان عليه، لو فهمت **محورين** بس. الدرس ده بيشرح الجزء اللي بيتكتب على **الأب (الحاوية)**، والدرس الجاي بيشرح الجزء اللي بيتكتب على **الأبناء**.

> [!analogy] التشبيه
> تخيّل **رف مكتبة**: الرف هو الحاوية، والكتب هي العناصر. تقدر تقول للرف «رصّ الكتب جنب بعض من اليمين»، أو «وزّعها بالتساوي على طول الرف»، أو «حطها في نص الرف». كده انت بتتحكم في الترتيب من الرف، مش من كل كتاب لوحده.

## 🧱 ١) تفعيل Flexbox

بتكتب `display: flex` على **الأب**:

```css
.row {
  display: flex;
}
```

كده الأبناء المباشرين (flex items) بيترصّوا **في صف واحد** جنب بعض، بدل ما كل واحد في سطر. أي حاجة أعمق من الأبناء المباشرين مش بتتأثر.

```html live h=170
<style>
  .row { display: flex; gap: 8px; }
  .row div { padding: 14px 22px; background: #c7d2fe; border-radius: 8px; }
</style>
<div class="row">
  <div>1</div><div>2</div><div>3</div>
</div>
```

بدون `display: flex` الـ `div`ات دي كانت هتبقى تحت بعض.

> [!note] ملاحظة عن العربي
> في الصفحة العربية (`dir="rtl"`) الصف بيبدأ من **اليمين**، فالعنصر الأول يبان في أقصى اليمين. ده بيحصل تلقائياً، ومحتاج تتعامل معاه بالقيم الذكية `flex-start` و`flex-end` (بداية ونهاية) مش `left` و`right`.

## ↔️↕️ ٢) المحوران

كل Flexbox ليه محورين:

+ **المحور الرئيسي (main axis)**: الاتجاه اللي العناصر بتترصّ فيه. الافتراضي أفقي (صف).
+ **المحور المتقاطع (cross axis)**: عمودي على الرئيسي.

والخصائص بتشتغل على المحورين:

| الخاصية | بتتحكم في |
|---|---|
| `justify-content` | **المحور الرئيسي** (غالباً أفقي): توزيع العناصر |
| `align-items` | **المحور المتقاطع** (غالباً رأسي): محاذاة العناصر |

### flex-direction: اتجاه المحور الرئيسي

```css
.row { flex-direction: row; }               /* الافتراضي: صف */
.col { flex-direction: column; }            /* عمود: المحور بقى رأسي */
.rev { flex-direction: row-reverse; }       /* صف معكوس */
```

لما تغيّر لـ `column` المحاور بتتبدّل: `justify-content` يبقى رأسي، و`align-items` يبقى أفقي.

## 📐 ٣) justify-content: التوزيع على المحور الرئيسي

```css
.row {
  display: flex;
  justify-content: space-between;
}
```

| القيمة | الشكل |
|---|---|
| `flex-start` | العناصر في بداية المحور (الافتراضي) |
| `flex-end` | في نهايته |
| `center` | في النص |
| `space-between` | الأول والآخر على الأطراف، والباقي موزّع بالتساوي بينهم |
| `space-around` | مسافات متساوية حوالين كل عنصر |
| `space-evenly` | مسافات متساوية تماماً بين الكل وعند الأطراف |

```html live h=300
<style>
  .r { display: flex; margin-bottom: 8px; background: #f1f5f9; padding: 6px; }
  .r span { width: 40px; padding: 6px 0; text-align: center;
            background: #818cf8; color: white; border-radius: 6px; }
  .c { justify-content: center; }
  .b { justify-content: space-between; }
  .e { justify-content: space-evenly; }
</style>
<div class="r c"><span>1</span><span>2</span><span>3</span></div>
<div class="r b"><span>1</span><span>2</span><span>3</span></div>
<div class="r e"><span>1</span><span>2</span><span>3</span></div>
```

## 🎯 ٤) align-items: المحاذاة على المحور المتقاطع

```css
.row {
  display: flex;
  align-items: center;
  height: 150px;
}
```

+ `stretch` (الافتراضي): العناصر بتتمدّد تملّا ارتفاع الحاوية.
+ `flex-start` / `flex-end`: فوق أو تحت.
+ `center`: في النص رأسياً.
+ `baseline`: على خط الكتابة (مفيد لو العناصر أحجام خطوط مختلفة).

## 🎪 التوسيط المثالي

أشهر استخدام لـ Flexbox: توسيط حاجة **أفقياً ورأسياً** في ثلاث سطور:

```css
.stage {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}
```

```html live h=240
<style>
  .stage { display: flex; justify-content: center; align-items: center;
           height: 180px; background: #fef3c7; border-radius: 12px; }
  .dot { padding: 14px 24px; background: #f59e0b; color: white;
         border-radius: 8px; }
</style>
<div class="stage"><div class="dot">في النص تماماً</div></div>
```

## 📏 ٥) gap و flex-wrap

### gap: المسافة بين العناصر

```css
.row { display: flex; gap: 16px; }          /* بين كل العناصر */
.grid { display: flex; gap: 12px 24px; }    /* رأسي ثم أفقي */
```

أحسن بكتير من `margin` على العناصر، لأنها بتحط المسافة **بين** العناصر بس (مش حواليها)، فمفيش مسافة زايدة في الأول أو الآخر.

### flex-wrap: النزول لصف جديد

بشكل افتراضي كل العناصر **تتحشر في صف واحد** حتى لو ضاقت. `flex-wrap: wrap` بيخلّيها تنزل لصف تاني لما المكان يخلص:

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
```

```html live h=250
<style>
  .cards { display: flex; flex-wrap: wrap; gap: 10px; width: 260px;
           background: #f1f5f9; padding: 10px; }
  .cards div { width: 100px; height: 50px; background: #34d399;
               border-radius: 8px; }
</style>
<div class="cards">
  <div></div><div></div><div></div><div></div><div></div>
</div>
```

## 🧩 اختصار: flex-flow

`flex-flow: column wrap;` هي اختصار `flex-direction` و`flex-wrap` في سطر واحد.

## 🛠️ جرّب بنفسك

:::try css title="وزّع الصف" h=300
الـ `.row` عرضها `400px` وفيها ٣ مربعات عرض كل واحد `60px`. اكتب:

1. `.row`: `display: flex`.
2. `.row`: `justify-content: space-between` (الأول والآخر على الأطراف).
3. `.row`: `align-items: center`.
---html
<style>
  .row { width: 400px; height: 100px; background: #f1f5f9; }
  .i { width: 60px; background: #818cf8; }
  .i:nth-child(1) { height: 30px; }
  .i:nth-child(2) { height: 50px; }
  .i:nth-child(3) { height: 20px; }
</style>
<div class="row">
  <div class="i">1</div><div class="i">2</div><div class="i">3</div>
</div>
---starter
/* اكتب قاعدة .row هنا */

---tests
الحاوية flex :: css('.row', 'display') === 'flex'
المربعات التلاتة في صف واحد :: $$('.i').every(e => Math.abs(e.getBoundingClientRect().top + e.getBoundingClientRect().height / 2 - (rect('.row').top + 50)) < 2)
الأول والآخر على الأطراف (space-between) :: const r = $$('.i').map(e => e.getBoundingClientRect()).sort((a, b) => a.left - b.left); return Math.abs(r[0].left - rect('.row').left) < 1 && Math.abs(r[2].right - rect('.row').right) < 1
المسافات بين المربعات متساوية :: const r = $$('.i').map(e => e.getBoundingClientRect()).sort((a, b) => a.left - b.left); return Math.abs((r[1].left - r[0].right) - (r[2].left - r[1].right)) < 1 && r[1].left - r[0].right > 50
المربعات في النص رأسياً :: css('.row', 'align-items') === 'center'
---solution
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
---hint
كل الخصائص بتتكتب على الأب `.row`. `justify-content` للمحور الأفقي و`align-items` للرأسي.
:::

:::try css title="التوسيط المثالي" h=300
اكتب على `.stage` تلات سطور تخلّي `.box` في نص المربع تماماً (أفقياً ورأسياً):
`display: flex` و`justify-content: center` و`align-items: center`.
---html
<style>
  .stage { width: 300px; height: 160px; background: #fef3c7; }
  .box { width: 80px; height: 40px; background: #f59e0b; }
</style>
<div class="stage"><div class="box"></div></div>
---starter
/* اكتب قاعدة .stage هنا */

---tests
الصندوق في النص أفقياً :: Math.abs((rect('.box').left + rect('.box').right) / 2 - (rect('.stage').left + rect('.stage').right) / 2) < 1
الصندوق في النص رأسياً :: Math.abs((rect('.box').top + rect('.box').bottom) / 2 - (rect('.stage').top + rect('.stage').bottom) / 2) < 1
حجم الصندوق لسه 80 في 40 :: rect('.box').width === 80 && rect('.box').height === 40
---solution
.stage {
  display: flex;
  justify-content: center;
  align-items: center;
}
---hint
`center` على المحورين: `justify-content: center` أفقي، و`align-items: center` رأسي.
:::

:::try css title="عمود ولف الصفوف" h=360
اكتب:

1. `.col`: `display: flex` و`flex-direction: column` و`gap: 8px` (العناصر تحت بعض).
2. `.wrap`: `display: flex` و`flex-wrap: wrap` و`gap: 10px` (الصندوق الرابع ينزل لصف تاني، العرض 260px).
---html
<style>
  .col div { width: 60px; height: 30px; background: #818cf8; }
  .wrap { width: 260px; }
  .wrap div { width: 100px; height: 40px; background: #34d399; }
</style>
<div class="col">
  <div id="c1"></div><div id="c2"></div>
</div>
<div class="wrap">
  <div id="w1"></div><div id="w2"></div><div id="w3"></div>
</div>
---starter
/* اكتب هنا */

---tests
العناصر في .col تحت بعض وبينهم 8px :: Math.abs(rect('#c2').top - rect('#c1').bottom - 8) < 1
.col فيه flex-direction column :: css('.col', 'flex-direction') === 'column'
.wrap فيه flex-wrap :: css('.wrap', 'flex-wrap') === 'wrap'
أول عنصرين في .wrap في نفس الصف :: rect('#w1').top === rect('#w2').top
العنصر التالت نزل لصف جديد :: rect('#w3').top > rect('#w1').bottom
المسافة بين العناصر 10px :: Math.abs(Math.abs(rect('#w2').left - rect('#w1').left) - 110) < 1
---solution
.col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
---hint
`flex-direction: column` بيرصّ العناصر رأسياً. و`flex-wrap: wrap` بينزّل اللي ميتحمّلش لصف جديد.
:::

## 🔍 أخطاء شائعة

### ١) كتابة display: flex على الأبناء بدل الأب

```css bad
.item { display: flex; }   /* ده بيخلّي محتوى الـ item نفسه flex */
```

```css good
.container { display: flex; }
```

Flexbox بيتكتب على **الحاوية**، والأبناء بيترتبوا لوحدهم.

### ٢) نسيان إن align-items مبيشتغلش من غير ارتفاع

`align-items: center` على حاوية ارتفاعها بيتحدد من محتواها مش هيظهر تأثيره. لازم الحاوية يكون ليها ارتفاع (`height` أو `min-height`) أكبر من العناصر.

### ٣) الخلط بين justify-content و align-items

`justify-content` على **المحور الرئيسي** و`align-items` على **المتقاطع**. وده بيتبدّل مع `flex-direction: column`.

### ٤) margin بين العناصر بدل gap

`gap` أنضف: مفيش مسافة زيادة في الأول أو الآخر.

### ٥) توقّع إن flex بيلفّ لوحده

افتراضياً كل العناصر بتتحشر في صف واحد. لو عايزهم ينزلوا للصف التاني استخدم `flex-wrap: wrap`.

## ✅ ملخص

+ `display: flex` على **الأب** بيرتّب الأبناء في صف.
+ فيه محور رئيسي (`flex-direction`، الافتراضي أفقي) ومحور متقاطع عمودي عليه.
+ `justify-content` للمحور الرئيسي، و`align-items` للمتقاطع.
+ التوسيط المثالي: `display: flex; justify-content: center; align-items: center`.
+ `gap` للمسافات، و`flex-wrap: wrap` علشان الصفوف تلتف.
+ في العربي الصف بيبدأ من اليمين تلقائياً.

## quiz

### أنهي سطر بيحوّل الأب لـ Flexbox؟
- [ ] `display: block`
- [x] `display: flex`
- [ ] `flex: 1`
- [ ] `position: flex`

بيتكتب على الحاوية (الأب).

### أنهي خاصية بتوزّع العناصر على المحور الرئيسي؟
- [ ] `align-items`
- [ ] `align-content`
- [x] `justify-content`
- [ ] `flex-wrap`

الـ `justify-content` للمحور الرئيسي.

### لو `flex-direction: column`، `justify-content` بيبقى بيتحكم في؟
- [ ] الاتجاه الأفقي
- [x] الاتجاه الرأسي
- [ ] الألوان
- [ ] الـ gap

المحور الرئيسي بقى رأسي، فالـ `justify-content` بيشتغل عليه.

### إيه اللي بيعمله `justify-content: space-between`؟
- [ ] بيحط العناصر كلها في النص
- [x] بيحط أول وآخر عنصر على الأطراف ويوزّع الباقي بالتساوي
- [ ] بيحط مسافة قبل أول عنصر بس
- [ ] بيلف العناصر

الأطراف ملزوقة، والمسافات بين العناصر متساوية.

### إزاي تخلّي العناصر تنزل لصف جديد لما المكان يخلص؟
- [ ] `flex-direction: wrap`
- [ ] `overflow: wrap`
- [x] `flex-wrap: wrap`
- [ ] `display: wrap`

الـ `flex-wrap: wrap` بيسمح بصفوف متعددة.
