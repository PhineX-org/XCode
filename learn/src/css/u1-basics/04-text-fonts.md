---
id: text-fonts
type: lesson
title: تنسيق النصوص والخطوط
summary: بتتحكم في نوع الخط وحجمه وسُمكه وارتفاع السطر ومحاذاة النص والزخارف، وتعرف تعمل font stack بخط احتياطي وتربط خط من Google Fonts، مع ملاحظات مهمة للنص العربي.
time: 18
level: مبتدئ
tags: font-family, font-size, font-weight, line-height, text-align, text-decoration, letter-spacing, google-fonts
---

## 🧭 فكرة الدرس

أغلب محتوى الويب **نص**. وشكل النص (الخط وحجمه ومسافاته) هو أكبر عامل بيحدد إن الصفحة مريحة للقراءة ولا بتتعب العين. لما تتقن خصائص النص، صفحتك هتبان احترافية حتى لو من غير صور ولا ألوان كتير.

الخصائص دي سهلة وأغلبها اسمها بيقولك بتعمل إيه. الجديد الوحيد هو فكرة الـ **font stack** (قايمة خطوط بالأولوية)، وإزاي تتعامل مع الخطوط العربية صح.

> [!analogy] التشبيه
> الخط زي **صوت المتكلم**. نفس الكلام بصوت هادي واضح غير نفسه بصوت عالي مشوّش. و`line-height` زي المسافة بين السطور في كراسة المدرسة: لو ضيقة قوي بتتلخبط، ولو واسعة قوي بتتشتت.

## 🔤 ١) font-family: نوع الخط

```css
body {
  font-family: "Segoe UI", Tahoma, Arial, sans-serif;
}
```

بتكتب **قايمة** بفاصلة. المتصفح بيجرّب أول خط، لو مش موجود على جهاز المستخدم بيروح للتاني، وهكذا. دي اسمها **font stack**.

+ الأسماء اللي فيها **مسافة** لازم تتحط بين علامتين تنصيص: `"Segoe UI"`.
+ آخر عنصر في القايمة لازم يكون **عيلة عامة (generic)** بتضمن إن في خط يتعرض في الآخر:

| العيلة | شكلها |
|---|---|
| `sans-serif` | من غير زوايد (الأشهر للشاشات) |
| `serif` | بزوايد صغيرة (شكل الكتب) |
| `monospace` | كل حرف بنفس العرض (للكود) |
| `cursive` / `fantasy` | زخرفية (نادراً ما بتستخدمها) |

```html live h=220
<style>
  .s1 { font-family: Georgia, serif; }
  .s2 { font-family: Arial, sans-serif; }
  .s3 { font-family: "Courier New", monospace; }
</style>
<p class="s1">serif — Georgia</p>
<p class="s2">sans-serif — Arial</p>
<p class="s3">monospace — Courier</p>
```

## 📐 ٢) الحجم والسُمك والميل

```css
h1 {
  font-size: 2rem;        /* الحجم */
  font-weight: 700;       /* السُمك */
  font-style: italic;     /* الميل */
}
```

+ **`font-size`**: الأفضل `rem` (اتعلمناها في الدرس اللي فات). حجم النص العادي المريح حوالي `1rem` (١٦ بكسل) أو أكتر شوية.
+ **`font-weight`**: أرقام من `100` (رفيع) لـ `900` (تقيل). `400` هو العادي (`normal`)، و`700` هو الغامق (`bold`). مش كل خط بيدعم كل الدرجات.
+ **`font-style`**: `normal` أو `italic` (مايل). في الكتابة العربية الميل مش شائع، فاستخدمه للكلمات الإنجليزية في الغالب.

```html live h=220
<style>
  .w3 { font-weight: 300; }
  .w4 { font-weight: 400; }
  .w7 { font-weight: 700; }
  .w9 { font-weight: 900; }
</style>
<p class="w3">سُمك 300</p>
<p class="w4">سُمك 400</p>
<p class="w7">سُمك 700</p>
<p class="w9">سُمك 900</p>
```

## ↕️ ٣) line-height: ارتفاع السطر

أهم خاصية للراحة في القراءة، وأكتر حاجة بيتجاهلها المبتدئين:

```css
p { line-height: 1.7; }
```

الرقم من غير وحدة معناه «مضروب في حجم الخط». فلو الخط `16px` والـ `line-height` `1.7` فالسطر ارتفاعه `27.2px`. القاعدة: **من ١.٥ لـ ١.٨ للفقرات**، وأقل شوية (١.٢ لـ ١.٣) للعناوين الكبيرة. الخط العربي بيحتاج مسافة أوسع من الإنجليزي بسبب التشكيل والحروف الطويلة.

> [!key] استخدم رقم من غير وحدة
> اكتب `line-height: 1.7` مش `line-height: 1.7em`. الرقم المجرّد بيتوارث للأبناء كمعامل ويتحسب من حجم خط كل واحد، أما `em` بيتحسب مرة واحدة ويتوارث كرقم ثابت وده بيعمل مشاكل.

## ↔️ ٤) المحاذاة والزخارف

```css
h1 { text-align: center; }
a  { text-decoration: none; }
.sale { text-decoration: line-through; }
.tag { text-transform: uppercase; }
```

+ **`text-align`**: `start` و`end` و`center` و`justify`. في الصفحات العربية (`dir="rtl"`) الـ `start` معناها اليمين، فبتشتغل صح في أي اتجاه. وكمان `left` و`right` موجودين لو عايز اتجاه فعلي.
+ **`text-decoration`**: `underline` (خط تحت)، `line-through` (يتشطب، مثلاً للسعر القديم)، `overline`، و`none` (بتشيل الخط من الروابط).
+ **`text-transform`**: `uppercase` و`lowercase` و`capitalize`. ده للحروف الإنجليزية بس، لأن العربي ما فيهوش حروف كبيرة وصغيرة.
+ **`letter-spacing`**: مسافة بين الحروف. مفيدة للإنجليزي في العناوين الصغيرة (`letter-spacing: 2px`). **متستخدمهاش على العربي!** لأنها بتفصل الحروف اللي المفروض تتوصل ببعض وبتبوّظ شكل الكلمة.
+ **`word-spacing`**: مسافة بين الكلمات.

## 🌐 ٥) خطوط جوجل (Google Fonts)

الخطوط الجاهزة على الأجهزة محدودة. لو عايز خط مميز زي **Cairo** أو **Tajawal** أو **Almarai** للعربي، تقدر تحمّله من Google Fonts. بتحط سطر `<link>` في `<head>` الصفحة، وبعدين تكتب الاسم في `font-family`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap"
      rel="stylesheet">
```

```css
body {
  font-family: "Cairo", "Segoe UI", Tahoma, sans-serif;
}
```

+ كل خط محمّل بيزوّد وقت تحميل الصفحة، فاختار خط واحد أو اتنين ودرجات سُمك محتاجها بس (`wght@400;700`).
+ سيب دايماً خطوط احتياطية بعد الخط المحمّل، علشان لو الإنترنت وقع الصفحة تفضل مقروءة.
+ المعاينة اللي في الدروس مش بتحمّل خطوط خارجية، فبنتمرّن على الخطوط الجاهزة، لكن الكود ده بيشتغل في موقعك الحقيقي.

## 📦 ٦) الاختصار font

فيه خاصية مختصرة بتجمع كذا حاجة في سطر واحد:

```css
p { font: italic 700 1rem/1.7 "Segoe UI", sans-serif; }
```

الترتيب: `style weight size/line-height family`. الحجم والعائلة **إجباريين**. مفيد، لكنه بيعيد ضبط أي حاجة مش مكتوبة، فكتير من المطورين بيفضلوا الخصائص المنفصلة علشان أوضح.

## 🛠️ جرّب بنفسك

:::try css title="نسّق المقال" h=330
اكتب القواعد دي:

1. `h1`: الخط `Georgia, serif`، الحجم `2rem`، السُمك `800`، ومحاذاته في النص (`center`).
2. `.lead`: `line-height` بـ `1.8`.
3. `a`: من غير خط تحته (`text-decoration: none`).
4. `.old`: السعر القديم يتشطب (`line-through`).
---html
<h1>عنوان المقال</h1>
<p class="lead">مقدمة المقال، اكتب فيها كلام طويل شوية علشان تشوف المسافة بين السطور.</p>
<p><a href="#">اقرأ المزيد</a></p>
<p>السعر: <span class="old">500 جنيه</span> 350 جنيه</p>
---starter
/* اكتب قواعدك هنا */

---tests
عنوان بخط Georgia :: /georgia/i.test(css('h1', 'font-family'))
حجم العنوان 32px :: css('h1', 'font-size') === '32px'
سُمك العنوان 800 :: css('h1', 'font-weight') === '800'
العنوان في النص :: css('h1', 'text-align') === 'center'
ارتفاع سطر المقدمة 1.8 :: css('.lead', 'line-height') === '28.8px'
الرابط من غير خط :: css('a', 'text-decoration-line') === 'none'
السعر القديم متشطب :: css('.old', 'text-decoration-line') === 'line-through'
---solution
h1 {
  font-family: Georgia, serif;
  font-size: 2rem;
  font-weight: 800;
  text-align: center;
}
.lead { line-height: 1.8; }
a { text-decoration: none; }
.old { text-decoration: line-through; }
---hint
`line-through` للشطب، `none` لشيل الخط من الرابط، و`center` للمحاذاة في النص.
:::

:::try css title="ستايل شارة وسعر" h=260
الصفحة فيها شارة صغيرة (`.tag`) وسعر (`.price`). اكتب:

1. `.tag`: حروف كبيرة (`uppercase`) ومسافة بين الحروف `2px` وسُمك `700`.
2. `.price`: حجم الخط `1.25rem` والسُمك `700` ولونه `seagreen`.
---html
<p class="tag">new arrival</p>
<p class="price">350 جنيه</p>
---starter
/* اكتب هنا */

---tests
الشارة حروفها كبيرة :: css('.tag', 'text-transform') === 'uppercase'
المسافة بين الحروف 2px :: css('.tag', 'letter-spacing') === '2px'
سُمك الشارة 700 :: css('.tag', 'font-weight') === '700'
حجم السعر 20px :: css('.price', 'font-size') === '20px'
سُمك السعر 700 :: css('.price', 'font-weight') === '700'
لون السعر seagreen :: css('.price', 'color') === rgb('seagreen')
---solution
.tag {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 700;
}
.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: seagreen;
}
---hint
`1.25rem` × ١٦ = ٢٠ بكسل. و`letter-spacing: 2px` بتتكتب كده من غير مسافة بين الرقم والوحدة.
:::

## 🔍 أخطاء شائعة

### ١) نسيان علامات التنصيص حوالين اسم فيه مسافة

```css bad
body { font-family: Segoe UI, sans-serif; }
```

```css good
body { font-family: "Segoe UI", sans-serif; }
```

### ٢) نسيان العيلة العامة في الآخر

```css bad
body { font-family: "Cairo"; }
```

```css good
body { font-family: "Cairo", "Segoe UI", Tahoma, sans-serif; }
```

لو الخط ماتحمّلش، من غير البدائل هتظهر الصفحة بالخط الافتراضي الشكله وحش.

### ٣) letter-spacing على العربي

أي قيمة غير صفر بتفصل الحروف العربية عن بعض وتبوّظ الكلمة. استخدمها على الإنجليزي بس.

### ٤) line-height بـ px

```css bad
p { font-size: 20px; line-height: 20px; }
```

لو الخط كبر (من المتصفح أو media query) السطور هتتراكم فوق بعضها. الرقم المجرّد `1.6` بيكبر مع الخط.

### ٥) تقليل السُمك بدون خط بيدعمه

لو كتبت `font-weight: 300` والخط ماعندوش درجة 300 المتصفح هيعرض أقرب درجة موجودة، فمش هتشوف فرق.

## ✅ ملخص

+ `font-family` قايمة بالأولوية، وآخرها عيلة عامة (`sans-serif` مثلاً).
+ `font-size` بالـ `rem`، و`font-weight` من 100 لـ 900، و`font-style: italic` للميل.
+ `line-height` من 1.5 لـ 1.8 للفقرات، **رقم من غير وحدة**.
+ `text-align` و`text-decoration` و`text-transform` للمحاذاة والزخارف والحروف الكبيرة.
+ `letter-spacing` للإنجليزي بس، والعربي يتساب.
+ Google Fonts بتتربط بـ `<link>`، ومعاها خطوط احتياطية دايماً.

## quiz

### ليه بنكتب `sans-serif` في آخر قايمة `font-family`؟
- [ ] علشان يبقى الخط أغمق
- [x] علشان لو مفيش خط من اللي قبله، المتصفح يختار أي خط من العيلة دي
- [ ] لأن الكود بيقف من غيرها
- [ ] علشان يشتغل على الموبايل بس

هي شبكة الأمان الأخيرة في الـ font stack.

### أنهي قيمة هي الأنسب لـ `line-height` في فقرة عادية؟
- [ ] `0.5`
- [ ] `1`
- [x] `1.7`
- [ ] `4`

من ١.٥ لـ ١.٨ مريحة للقراءة.

### إزاي تشيل الخط اللي تحت الرابط؟
- [ ] `text-style: none`
- [ ] `font-decoration: none`
- [x] `text-decoration: none`
- [ ] `underline: false`

الخاصية اسمها `text-decoration`.

### ليه `letter-spacing` مش مناسبة للنص العربي؟
- [ ] لأنها مش بتشتغل أصلاً
- [x] لأنها بتفصل الحروف اللي لازم تتوصل وتبوّظ شكل الكلمة
- [ ] لأنها بتصغّر الخط
- [ ] لأنها بتغيّر لون الحروف

الكتابة العربية متصلة، والمسافة بين الحروف بتكسر الاتصال.

### إيه معنى `font-weight: 700`؟
- [ ] حجم الخط ٧٠٠ بكسل
- [ ] خط مايل
- [x] خط غامق (bold)
- [ ] خط رفيع

٧٠٠ هي القيمة المقابلة لـ `bold`.
