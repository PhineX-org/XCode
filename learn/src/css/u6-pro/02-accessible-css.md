---
id: accessible-css
type: lesson
title: CSS ومستخدمين بلا حدود: إمكانية الوصول
summary: بتتعلّم تخلّي تصميمك يشتغل لكل الناس: تباين الألوان، وحلقة التركيز، وحجم أزرار اللمس، والنص المخفي لقارئ الشاشة، وتفضيلات المستخدم.
time: 26
level: متقدم
tags: accessibility, a11y, contrast, focus-visible, sr-only, prefers-reduced-motion, touch-target
---

## 🧭 فكرة الدرس

تخيّل إنك بتبني موقع، وجه واحد من مستخدميك: نظره ضعيف ومبيقدرش يقرا النص الرمادي الفاتح، وواحد تاني إيده بترتعش ومش بيعرف يدوس على زرار صغير، وتالت بيتنقّل بالكيبورد بس مش بالماوس، ورابع شايف الشاشة بقارئ صوتي. لو التصميم مش بيراعيهم، **الموقع ده مش موجود بالنسبة لهم**.

الـ **Accessibility** (واختصارها **a11y**) هي إنك تبني بحيث **أكبر عدد من الناس** يقدروا يستخدموا موقعك. وجزء كبير منها بتتحكم فيه بـ CSS: الألوان والأحجام والحركة والتركيز. وهي مش كماليات: في بلاد كتير القانون بيطلبها، وكمان **بتفيد الكل** (حد بيستخدم موبايله في الشمس بيحتاج تباين عالي زي اللي نظره ضعيف).

> [!analogy] التشبيه
> الـ accessibility زي **المنحدر (rampa) جنب السلالم** في أي مبنى. اتعمل للكراسي المتحركة، لكن بيستخدمه كمان اللي بيزق عربية أطفال، واللي شايل شنط تقيلة، واللي رجله اتعورت. تصميم كويس للناس الأقل قدرة بيبقى أحسن للجميع.

## 🎨 ١) تباين الألوان (Contrast)

أكتر مشكلة منتشرة: نص رمادي فاتح على خلفية بيضا. المعيار العالمي **WCAG** بيحدد **نسبة التباين** بين لون النص والخلفية:

+ **٤.٥ : ١** على الأقل للنص العادي (مستوى AA).
+ **٣ : ١** للنص الكبير (١٨ بكسل سميك، أو ٢٤ بكسل عادي) وللأيقونات والحدود المهمة.

النسبة دي بتتحسب من «سطوع» اللونين. مش لازم تحسبها بإيدك: أدوات المتصفح (DevTools ← اختار عنصر ← الـ Color Picker) بتورّيك النسبة وبتقولك لو فشلت. أمثلة:

| النص | الخلفية | النسبة | النتيجة |
|---|---|---|---|
| `#9ca3af` | أبيض | ٢.٥ : ١ | مرفوض |
| `#6b7280` | أبيض | ٤.٨ : ١ | مقبول |
| `#475569` | أبيض | ٧.٦ : ١ | ممتاز |
| أبيض | `#93c5fd` | ١.٩ : ١ | مرفوض |
| أبيض | `#1d4ed8` | ٦.٧ : ١ | ممتاز |

وقاعدتين مهمتين:

+ **متعتمدش على اللون لوحده** في توصيل معلومة. لو الحقل الغلط أحمر بس، ٨٪ من الرجالة (عمى الألوان) مش هيشوفوه. زوّد أيقونة أو نص: «⚠ الإيميل غلط».
+ لينكات النص العادي لازم **تتفرّق بحاجة غير اللون** (خط تحتها) علشان تتعرف.

## 🔦 ٢) حلقة التركيز (Focus)

المستخدم اللي بيتنقل بالـ **Tab** لازم يشوف **هو واقف فين**. المتصفح بيحط حلقة افتراضية، والخطأ الأشهر إن المطوّر يشيلها لأنها «وحشة»:

```css
/* ممنوع! بتعمي مستخدمي الكيبورد */
button:focus { outline: none; }
```

الصح: **غيّر شكلها لشكل أحلى، متشيلهاش**. واستخدم **`:focus-visible`** بدل `:focus`: بتظهر **لما التركيز جاي من الكيبورد** بس (مش لما بتدوس بالماوس):

```css
a:focus-visible,
button:focus-visible,
input:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
```

+ سمك ٢-٣ بكسل ولون واضح على الخلفية (تباين ٣:١ مع اللي حواليه).
+ `outline-offset` بيبعدها عن العنصر فتتشاف أحسن.
+ الـ `outline` **مبيأثرش على التخطيط** (على عكس `border`).

## 👆 ٣) حجم عناصر اللمس

صوابعنا مش ماوس. الأزرار الصغيرة بتتدوس غلط. المعايير: **٤٤ × ٤٤ بكسل** على الأقل (توصية Apple وWCAG AAA)، و٢٤ × ٢٤ كحد أدنى مقبول. حتى لو الأيقونة نفسها صغيرة، كبّر **منطقة الضغط** بالـ padding أو `min-width`/`min-height`:

```css
.icon-btn {
  min-width: 44px;
  min-height: 44px;
}
```

وسيب مسافة بين العناصر القريبة علشان مفيش حد يضغط على جاره بالغلط.

## 🙈 ٤) النص المخفي لقارئ الشاشة

أحياناً الزرار فيه **أيقونة بس** (✕ أو 🔍). المبصر بيفهمها، لكن قارئ الشاشة هيقول «زرار» من غير ما يعرف إيه هو. الحل: **نص مخفي بصرياً لكنه موجود** لقارئ الشاشة. ده ماينفعش تعمله بـ `display: none` (ده بيخفيه من الكل حتى قارئ الشاشة). بتعمله بكلاس اسمه تقليدياً `sr-only` (screen-reader-only):

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

```html
<button class="icon-btn">
  <span class="sr-only">إغلاق النافذة</span>
  <span aria-hidden="true">✕</span>
</button>
```

الفكرة: العنصر **بيتقلّص لنقطة ١×١ ومتقصوص** فمبيبانش، لكنه لسه في الـ accessibility tree. والأيقونة نفسها `aria-hidden` علشان متتقراش «✕».

| الطريقة | المبصر يشوفه | قارئ الشاشة يقراه |
|---|---|---|
| `display: none` | لأ | لأ |
| `visibility: hidden` | لأ | لأ |
| `.sr-only` | لأ | أيوه |
| `opacity: 0` | لأ | أيوه (بس ممكن يتدوس!) |

## ⚙️ ٥) احترم تفضيلات المستخدم

نظام التشغيل بيخلّي المستخدم يحدد تفضيلاته، والمتصفح بيقولها لـ CSS بـ **media features**:

```css
/* حركة أقل */
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; }
}

/* تباين أعلى */
@media (prefers-contrast: more) {
  :root { --line: #000000; }
}

/* وضع داكن */
@media (prefers-color-scheme: dark) {
  :root { --bg: #0f172a; }
}

/* الماوس فعلاً موجود (مش موبايل) */
@media (hover: hover) {
  .card:hover { transform: translateY(-4px); }
}
```

+ **`prefers-reduced-motion`** اتعلمناها.
+ **`hover: hover`**: على الموبايل الـ `:hover` بيفضل «لازق» بعد اللمس. بنحط تأثيرات الـ hover جوه الـ media دي علشان تشتغل على الأجهزة اللي فيها ماوس بس.
+ **`forced-colors`**: وضع «الألوان الإجبارية» (High Contrast) في ويندوز بيستبدل ألوانك. متحاربوش: متعتمدش على `background` علشان توصّل معنى، واستخدم `border` حقيقي للأزرار.

## 🔤 ٦) خطوط وأحجام تحترم المستخدم

+ **استخدم `rem` للخطوط** مش `px`: لو المستخدم كبّر حجم الخط الافتراضي في متصفحه، موقعك بيكبر معاه.
+ **متثبّتش ارتفاع** على صناديق النص (`height: 40px`)، استخدم `min-height`، علشان لو النص كبر (أو الترجمة أطول) ميطلعش برّه.
+ **سيب `line-height` مريح** (١.٥ على الأقل للفقرات).
+ الموقع لازم يفضل قابل للاستخدام لو المستخدم عمل **زووم ٢٠٠٪** من غير scroll أفقي.
+ **Skip link**: أول رابط في الصفحة «تخطّى للمحتوى» بيظهر لما تركّز عليه بالـ Tab، علشان مستخدم الكيبورد ميمرش على ١٥ رابط في كل صفحة:

```css
.skip-link {
  position: absolute;
  top: -100px;
}
.skip-link:focus {
  top: 8px;
}
```

## 🛠️ جرّب بنفسك

:::try css title="نص مخفي لقارئ الشاشة" h=280
الزرار ده فيه أيقونة ✕ ونص «إغلاق النافذة» ظاهر للكل دلوقتي. اكتب الكلاس `.sr-only` بحيث النص يختفي بصرياً **لكنه يفضل موجود** لقارئ الشاشة:

1. `position: absolute` و`width: 1px` و`height: 1px`.
2. `margin: -1px` و`padding: 0` و`border: 0`.
3. `overflow: hidden` و`white-space: nowrap`.
4. `clip: rect(0, 0, 0, 0)`.
---html
<button class="icon-btn" id="ib">
  <span class="sr-only" id="sr">إغلاق النافذة</span>
  <span aria-hidden="true">✕</span>
</button>
---starter
.icon-btn {
  position: relative;
  padding: 10px 14px;
  font: inherit;
}
---tests
النص بقى نقطة 1 في 1 :: Math.round(rect('#sr').width) <= 1 && Math.round(rect('#sr').height) <= 1
النص مقصوص ومخفي بصرياً :: css('#sr', 'position') === 'absolute' && css('#sr', 'overflow') === 'hidden' && /rect\(0px, 0px, 0px, 0px\)|rect\(0px 0px 0px 0px\)/.test(css('#sr', 'clip'))
النص لسه موجود (مش display none ولا visibility hidden) :: css('#sr', 'display') !== 'none' && css('#sr', 'visibility') !== 'hidden' && txt('#sr').length >= 5
من غير حدّ ولا حشو :: css('#sr', 'border-top-width') === '0px' && css('#sr', 'padding-top') === '0px' && css('#sr', 'white-space') === 'nowrap'
الزرار مبقاش عريض بسبب النص :: rect('#ib').width < 80
---solution
.icon-btn {
  position: relative;
  padding: 10px 14px;
  font: inherit;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
---hint
`.sr-only` بتحط العنصر 1×1 مع `overflow: hidden` و`clip: rect(0, 0, 0, 0)` و`position: absolute`. ماتستخدمش `display: none`.
:::

:::try css title="التركيز وحجم الدوس" h=300
اكتب:

1. `.icon-btn`: حجم أدنى `min-width: 44px` و`min-height: 44px`.
2. `.link`: `display: inline-block` وحجم أدنى `min-height: 44px` وحشو `10px` من فوق وتحت (`padding-block`) وبعرض أدنى `44px`.
3. حلقة تركيز للكيبورد: `a:focus-visible, button:focus-visible` بـ `outline: 3px solid #2563eb` و`outline-offset: 3px`.
---html
<button class="icon-btn" id="b">✕</button>
<a class="link" id="l" href="#">⚙</a>
---starter
.icon-btn {
  padding: 0;
  font: inherit;
}
.link {
  color: #2563eb;
}
---tests
الزرار 44 في 44 على الأقل :: rect('#b').width >= 44 && rect('#b').height >= 44
الرابط 44 في 44 على الأقل :: rect('#l').width >= 44 && rect('#l').height >= 44
الرابط inline-block :: css('#l', 'display') === 'inline-block'
فيه حلقة تركيز للكيبورد بـ 3px :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /button:focus-visible/.test(r.selectorText || '') && /a:focus-visible/.test(r.selectorText || '') && r.style.outlineWidth === '3px' && r.style.outlineStyle === 'solid')
الحلقة بعيدة عن العنصر :: return [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /:focus-visible/.test(r.selectorText || '') && r.style.outlineOffset === '3px')
مفيش outline none بدون بديل :: !/outline:\s*(none|0)\b/.test(src.css)
---solution
.icon-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  font: inherit;
}
.link {
  display: inline-block;
  min-width: 44px;
  min-height: 44px;
  padding-block: 10px;
  color: #2563eb;
  text-align: center;
}
a:focus-visible,
button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
---hint
`min-width` و`min-height` بـ 44px على الاتنين، والرابط لازم `inline-block` علشان الـ `min-height` تشتغل عليه. وحلقة التركيز: `outline: 3px solid #2563eb; outline-offset: 3px;`.
:::

:::try css title="تباين الألوان" h=340
التلات عناصر دول **تباينهم ضعيف**. غيّر **ألوان النص** (وخلفية الزرار) علشان نسبة التباين لكل واحد تبقى **٤.٥ : ١ أو أكتر**، وسيب خلفية الملاحظة زي ما هي:

1. `.muted` (على الخلفية البيضا): اختار لون أغمق.
2. `.note` (الخلفية `#fef3c7` تفضل زي ما هي): غامّق لون النص.
3. `.btn` (نصه أبيض): غامّق الخلفية.
---html
<p class="muted" id="m">نص ثانوي على خلفية بيضا</p>
<p class="note" id="n">ملاحظة على خلفية صفرا فاتحة</p>
<button class="btn" id="b">اشترك</button>
---starter
.muted { color: #9ca3af; }
.note {
  padding: 8px;
  background: #fef3c7;
  color: #d97706;
}
.btn {
  padding: 8px 20px;
  border: 0;
  border-radius: 8px;
  background: #93c5fd;
  color: #ffffff;
}
---tests
.muted تباينه 4.5 أو أكتر :: const L = c => { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }; const a = L(css('#m', 'color')), b = L('rgb(255, 255, 255)'); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5
.note تباينه 4.5 أو أكتر :: const L = c => { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }; const a = L(css('#n', 'color')), b = L(css('#n', 'background-color')); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5
خلفية الملاحظة متغيّرتش :: colorIs('#n', 'background-color', '#fef3c7')
الزرار تباينه 4.5 أو أكتر :: const L = c => { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }; const a = L(css('#b', 'color')), b = L(css('#b', 'background-color')); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5
---solution
.muted { color: #475569; }
.note {
  padding: 8px;
  background: #fef3c7;
  color: #78350f;
}
.btn {
  padding: 8px 20px;
  border: 0;
  border-radius: 8px;
  background: #1d4ed8;
  color: #ffffff;
}
---hint
جرّب `#475569` للنص الثانوي، و`#78350f` (بني غامق) على الأصفر الفاتح، وخلفية زرار `#1d4ed8` (أزرق غامق) مع النص الأبيض.
:::

## 🔍 أخطاء شائعة

### ١) شيل حلقة التركيز

```css bad
:focus { outline: none; }
```

```css good
:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
```

### ٢) نص رمادي فاتح للجمال

اللي بيبان حلو على شاشة المصمم الكبيرة، مش بيتقرا على موبايل في الشمس. اتأكد من التباين بالأداة.

### ٣) إخفاء النص بـ display none علشان قارئ الشاشة

`display: none` بيخفيه من الكل. استخدم `.sr-only`.

### ٤) الاعتماد على اللون وحده

خطأ في الفورم أحمر بس. زوّد أيقونة ونص.

### ٥) أزرار صغيرة قريبة من بعض

٢٠ بكسل وجنبها ٢٠ بكسل تانية = ضغط بالغلط. كبّرها وسيب مسافة.

### ٦) `font-size` بالبكسل فقط

لو المستخدم مكبّر الخط في إعداداته، موقعك هيتجاهله. استخدم `rem`.

## ✅ ملخص

+ تباين النص **٤.٥:١** على الأقل (٣:١ للنص الكبير).
+ متعتمدش على اللون وحده لتوصيل المعنى.
+ **متشيلش حلقة التركيز**: خصّصها بـ `:focus-visible` بسمك ٢-٣ بكسل.
+ أحجام اللمس **٤٤×٤٤** بكسل، بـ `min-width`/`min-height`.
+ **`.sr-only`** نص مخفي بصرياً لكنه لقارئ الشاشة (مش `display: none`).
+ احترم `prefers-reduced-motion` و`prefers-color-scheme` و`hover: hover`.
+ `rem` للخطوط و`min-height` بدل `height`.

## quiz

### إيه الحد الأدنى لنسبة التباين للنص العادي في معيار WCAG AA؟
- [ ] ٢ : ١
- [ ] ٣ : ١
- [x] ٤.٥ : ١
- [ ] ٢١ : ١

وللنص الكبير ٣ : ١.

### ليه مينفعش نشيل الـ outline بـ `outline: none` من غير بديل؟
- [ ] لأنه بيبطّأ الموقع
- [x] لأن مستخدم الكيبورد هيفقد معرفة هو واقف فين في الصفحة
- [ ] لأنه بيبوظ التخطيط
- [ ] مفيش مشكلة

لازم تخصّص الشكل بـ `:focus-visible` بدل ما تلغيه.

### أنهي طريقة بتخفي نص عن المبصر لكنه يفضل مقروء لقارئ الشاشة؟
- [ ] `display: none`
- [ ] `visibility: hidden`
- [x] كلاس `.sr-only` (1×1 ومقصوص)
- [ ] `font-size: 0`

الاتنين الأولانيين بيخفوه من قارئ الشاشة كمان.

### إيه الحجم المناسب لزرار على الموبايل؟
- [ ] ١٦ × ١٦ بكسل
- [ ] ٢٠ × ٢٠ بكسل
- [x] ٤٤ × ٤٤ بكسل على الأقل
- [ ] أي حجم ما دام الأيقونة واضحة

كبّر منطقة الضغط بـ `min-width` و`min-height` أو `padding`.

### ليه نكتب أحجام الخط بـ `rem` مش `px`؟
- [ ] لأن `rem` أسرع
- [x] لأن `rem` بيتبع حجم الخط اللي ظبطه المستخدم في متصفحه، فالموقع يكبر معاه
- [ ] لأن `px` مش مدعومة
- [ ] مفيش فرق

المستخدم اللي نظره ضعيف بيكبّر الخط الافتراضي.
