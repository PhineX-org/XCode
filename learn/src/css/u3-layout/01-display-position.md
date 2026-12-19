---
id: display-position
type: lesson
title: الـ display والـ position
summary: بتفهم الفرق بين block و inline و inline-block و none، وإزاي بتحرّك عنصر بـ position (relative و absolute و fixed و sticky) وبتتحكم في الطبقات بـ z-index، وتعمل شارة فوق كارت وهيدر ثابت.
time: 22
level: متوسط
tags: display, position, relative, absolute, fixed, sticky, z-index, overflow, visibility
---

## 🧭 فكرة الدرس

لحد دلوقتي كنا بنسيب المتصفح يرتّب الصفحة بالشكل الطبيعي: كل عنصر تحت اللي قبله. ده الـ **normal flow (التدفّق الطبيعي)**. لكن التصميمات الحقيقية محتاجة تعمل حاجات أكتر: عناصر جنب بعض، شارة صغيرة في ركن الصورة، هيدر ثابت فوق وانت بتسكرول، نافذة منبثقة فوق الصفحة.

في الدرس ده هنتعلم أداتين أساسيتين: **`display`** (بيحدد «نوع الصندوق» وبيتصرّف إزاي في الصف) و**`position`** (بيسحب العنصر من مكانه الطبيعي ويحطه في مكان محدد). وبعدين هنكمّل بـ Flexbox وGrid اللي بيحلّوا أغلب مشاكل الترتيب بسهولة أكتر.

> [!analogy] التشبيه
> الصفحة زي **كتاب مفتوح**: الكلام بيتكتب سطر ورا سطر بترتيب طبيعي (normal flow). لكن لو عايز تلزّق **ستيكر** في ركن الصفحة، أو **ورقة مثبّتة بدبوس** مبتتحركش وانت بتقلّب، أو **ورقة شفافة** فوق الصفحة كلها، ده الـ `position`.

## 📦 ١) الـ display: نوع الصندوق

كل عنصر ليه قيمة `display` افتراضية. أشهر ثلاث قيم:

| القيمة | بتتصرّف إزاي | أمثلة |
|---|---|---|
| `block` | بتاخد **سطر لوحدها** وكل العرض، وبتقبل width و height و margin و padding كاملين | `div` `p` `h1` `ul` `section` |
| `inline` | بتمشي **جوه السطر** زي الكلام، **بتتجاهل** width و height والـ margin/padding الرأسي | `span` `a` `strong` `em` |
| `inline-block` | بتمشي جوه السطر **وبتقبل** الأبعاد كلها | `button` `input` `img` |

```css
.tag {
  display: inline-block;
  width: 80px;
  padding: 4px;
  text-align: center;
}
```

```html live h=200
<style>
  .box { background: #fde68a; margin: 4px 0; }
  .a { display: block; }
  .b { display: inline; padding: 12px; }
  .c { display: inline-block; width: 90px; height: 40px; }
</style>
<div class="box a">block: سطر لوحده</div>
<span class="box b">inline</span>
<span class="box b">inline</span>
<span class="box c">inline-block</span>
<span class="box c">inline-block</span>
```

### إخفاء العناصر

```css
.gone  { display: none; }        /* اتشال خالص من الصفحة */
.ghost { visibility: hidden; }   /* مخفي بس لسه واخد مكانه */
.fade  { opacity: 0; }           /* شفاف تماماً، واخد مكانه وبيتضغط عليه */
```

+ **`display: none`**: العنصر مش موجود في التصميم ولا بيحتل أي مساحة، ومبيتقراش بقارئ الشاشة.
+ **`visibility: hidden`**: مش باين، لكن **مكانه محجوز** فاضي.
+ **`opacity: 0`**: مش باين لكن **لسه موجود وبيستقبل الضغطات**.

### الـ overflow: لو المحتوى أكبر من الصندوق

```css
.box { height: 100px; overflow: auto; }
```

+ `visible` (الافتراضي): الزايد بيطلع برّه الصندوق.
+ `hidden`: بيتقص.
+ `auto`: يظهر scroll **لو محتاج بس**.
+ `scroll`: دايماً scroll.

## 📍 ٢) الـ position: مكان العنصر

```css
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}
```

أربع جهات `top` و`right` و`bottom` و`left` بتحدد المسافة، **لكن مبتشتغلش إلا لو `position` مش `static`**. وفيه خمس قيم:

### static (الافتراضي)

العنصر في مكانه الطبيعي، وأي `top` أو `left` بيتجاهلوا.

### relative

العنصر **بيفضل واخد مكانه الطبيعي** (الباقيين مبيتحرّكوش)، لكن بتقدر تزحزحه بصرياً بـ `top` و`left`. وأهم استخدام ليه: إنه يبقى **مرجع** للعناصر `absolute` اللي جواه.

### absolute

العنصر **بيتشال من التدفّق** (الباقيين بيتصرفوا كأنه مش موجود)، وبيتحدد مكانه **بالنسبة لأقرب أب فيه `position` غير static**. لو مفيش، بيتحدد بالنسبة للصفحة كلها.

```css
.card  { position: relative; }              /* المرجع */
.badge { position: absolute; top: 8px; right: 8px; } /* في ركن الكارت */
```

```html live h=220
<style>
  .card {
    position: relative; width: 220px; height: 120px;
    background: #e0e7ff; border-radius: 10px;
  }
  .badge {
    position: absolute; top: 8px; right: 8px;
    padding: 2px 10px; background: tomato; color: white;
    border-radius: 999px; font-size: 0.85rem;
  }
</style>
<div class="card">
  كارت
  <span class="badge">جديد</span>
</div>
```

> [!key] القاعدة الذهبية
> لو عايز عنصر `absolute` يتحط **جوه كارت معيّن**، لازم الكارت ده يكون `position: relative`. أكبر غلطة إنك تنسى الـ relative، فالعنصر يطلع في ركن الصفحة كلها.

### fixed

زي absolute بس بالنسبة **لشاشة المتصفح نفسها**، فبيفضل ثابت في مكانه حتى لما تسكرول. بنستخدمه للهيدر الثابت وزرار «ارجع لفوق» والشات.

```css
.back-top {
  position: fixed;
  bottom: 20px;
  left: 20px;
}
```

### sticky

هجين ذكي: العنصر بيتصرّف طبيعي لحد ما توصل لنقطة معيّنة وانت بتسكرول، وساعتها **بيلزق** وميكمّلش يمشي:

```css
.header {
  position: sticky;
  top: 0;
}
```

مثالي لهيدر بيلزق فوق، أو عناوين أقسام في قايمة طويلة. **لازم تحدد `top`** (أو أي جهة) علشان يشتغل.

## 🥞 ٣) الطبقات: z-index

لما عناصر يتداخلوا، مين يبان فوق؟ الافتراضي إن **اللي اتكتب بعد في الـ HTML بيبان فوق**. وبـ `z-index` بتتحكم يدوياً (الرقم الأكبر فوق):

```css
.overlay { position: absolute; z-index: 10; }
.modal   { position: fixed;    z-index: 100; }
```

+ الـ `z-index` مبيشتغلش إلا على العناصر الـ positioned (غير static).
+ استخدم أرقام صغيرة وتنظّمها (10، 100، 1000) بدل 99999.
+ ممكن يبوّظ لو العنصر الأب عامل «stacking context» (وده موضوع متقدم).

## 🛠️ جرّب بنفسك

:::try css title="أنواع الـ display" h=330
اكتب:

1. `.tag`: `display: inline-block` وعرضه `80px`.
2. `.gone`: `display: none`.
3. `.ghost`: `visibility: hidden` (مكانه محجوز).
---html
<span class="tag">HTML</span>
<span class="tag">CSS</span>
<p class="gone">دي لازم تتشال</p>
<p class="ghost">دي مخفية ومكانها فاضي</p>
<p id="after">فقرة بعدهم</p>
---starter
/* اكتب قواعدك هنا */

---tests
الـ tag inline-block :: css('.tag', 'display') === 'inline-block'
عرض الـ tag 80px :: rect('.tag').width === 80
الـ tag الأول والتاني جنب بعض :: rect('.tag:nth-of-type(1)').top === rect('.tag:nth-of-type(2)').top
.gone اتشالت من الصفحة :: css('.gone', 'display') === 'none' && rect('.gone').height === 0
.ghost مخفية ومكانها محجوز :: css('.ghost', 'visibility') === 'hidden' && rect('.ghost').height > 10
---solution
.tag {
  display: inline-block;
  width: 80px;
}
.gone { display: none; }
.ghost { visibility: hidden; }
---hint
`display: none` بتشيل العنصر خالص، و`visibility: hidden` بتخفيه بس وبتحجز مكانه.
:::

:::try css title="شارة فوق كارت" h=340
الكارت ليه حجم وخلفية جاهزين. اكتب:

1. `.card`: `position: relative`.
2. `.badge`: `position: absolute` و`top: 8px` و`right: 8px` (في ركن الكارت).
3. `.badge`: `z-index: 10`.
---html
<style>
  .card { width: 220px; height: 120px; background: #e0e7ff; }
  .badge { padding: 2px 10px; background: tomato; color: white; }
</style>
<div class="card">
  كارت
  <span class="badge">جديد</span>
</div>
---starter
/* اكتب قواعدك هنا */

---tests
الكارت relative :: css('.card', 'position') === 'relative'
الشارة absolute :: css('.badge', 'position') === 'absolute'
الشارة بعيدة 8px من فوق الكارت :: Math.abs(rect('.badge').top - rect('.card').top - 8) < 1
الشارة بعيدة 8px من يمين الكارت :: Math.abs(rect('.card').right - rect('.badge').right - 8) < 1
الشارة z-index بـ 10 :: css('.badge', 'z-index') === '10'
---solution
.card { position: relative; }
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 10;
}
---hint
الشارة `absolute` بتتحدد بالنسبة لأقرب أب `relative`، فلازم تكتب `position: relative` على `.card` الأول.
:::

## 🔍 أخطاء شائعة

### ١) absolute من غير relative على الأب

```css bad
.badge { position: absolute; top: 0; right: 0; }
```

من غير أب `relative` الشارة هتروح لركن الصفحة كلها، مش الكارت.

### ٢) استخدام top مع static

```css bad
.box { top: 20px; }   /* مفيش تأثير: position افتراضي static */
```

لازم `position: relative` (أو غيره) الأول.

### ٣) width على inline

```css bad
span { width: 100px; }   /* متجاهلة: span هو inline */
```

حوّله لـ `display: inline-block` أو `block`.

### ٤) sticky من غير top

العنصر `sticky` من غير `top` (أو أي جهة) مبيلزقش أبداً.

### ٥) z-index ضخم وعشوائي

`z-index: 99999` علامة إنك مش فاهم ليه العنصر مش بيبان فوق. الأغلب المشكلة إن العنصر مش positioned أو إن أبوه عامل stacking context.

## ✅ ملخص

+ `block` سطر لوحده، `inline` جوه الكلام، `inline-block` جوه الكلام وبياخد أبعاد.
+ `display: none` بيشيل العنصر، و`visibility: hidden` بيخفيه ويحجز مكانه.
+ `relative` مرجع، و`absolute` بالنسبة لأقرب أب positioned، و`fixed` بالنسبة للشاشة، و`sticky` بيلزق عند السكرول.
+ الـ `top` و`right` و`bottom` و`left` مبتشتغلش مع `static`.
+ `z-index` بيرتّب الطبقات للعناصر الـ positioned.

## quiz

### إيه اللي بيحصل لـ `span` لو كتبت له `width: 100px`؟
- [ ] بياخد العرض فعلاً
- [x] بيتجاهل العرض لأنه inline
- [ ] بيتحول لـ block
- [ ] بيطلع error

الـ inline بيتجاهل `width` و`height`، فاستخدم `inline-block`.

### أنهي قيمة بتخلّي العنصر مخفي لكن واخد مكانه؟
- [ ] `display: none`
- [x] `visibility: hidden`
- [ ] `position: absolute`
- [ ] `overflow: hidden`

الـ `visibility: hidden` بيحجز المساحة.

### عشان شارة `absolute` تتحط في ركن كارت معيّن، لازم؟
- [ ] الكارت يبقى `position: static`
- [x] الكارت يبقى `position: relative`
- [ ] الشارة تبقى `fixed`
- [ ] الكارت يبقى `display: none`

الـ absolute بيتحدد بالنسبة لأقرب أب positioned.

### أنهي position بيفضل ثابت على الشاشة حتى مع السكرول؟
- [ ] `relative`
- [ ] `absolute`
- [x] `fixed`
- [ ] `static`

الـ fixed بالنسبة لنافذة المتصفح.

### إيه اللي ناقص علشان `position: sticky` يشتغل؟
- [ ] `z-index`
- [x] قيمة لجهة زي `top: 0`
- [ ] `display: flex`
- [ ] `overflow: hidden`

من غير `top` مفيش نقطة يلزق عندها.
