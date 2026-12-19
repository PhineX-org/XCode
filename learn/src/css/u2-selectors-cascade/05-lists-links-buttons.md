---
id: lists-links-buttons
type: lesson
title: تنسيق القوايم والروابط والأزرار
summary: بتتحكم في علامات القوايم وتعمل قوايم مخصّصة بعلامات صح، وتنسّق حالات الرابط بالترتيب الصح، وتحوّل رابط أو button لزرار شيك، وتعمل checkbox مخصّص من غير JavaScript.
time: 22
level: مبتدئ
tags: list-style, marker, links, link-states, button, cursor, appearance, checkbox, accent-color
---

## 🧭 فكرة الدرس

القوايم والروابط والأزرار هي **العناصر التفاعلية الأساسية** في أي موقع: القايمة بتعرض البنود، والرابط بينقلك، والزرار بيعمل أكشن. وكلهم المتصفح بيدّيهم شكل افتراضي قديم: نقط سودا، لينك أزرق بخط تحته، وزرار رمادي بارز. كل صفحة احترافية بتغيّر الأشكال دي بالكامل.

في الدرس ده هنجمّع كل اللي اتعلمناه (selectors، pseudo-classes، pseudo-elements، box model) ونطبّقه على التلاتة. والنتيجة: قايمة بعلامات صح ✓، ولينكات بحالات واضحة، وزرار بأحجام مظبوطة، وحتى checkbox بتصميمك الخاص من غير مكتبة.

> [!analogy] التشبيه
> الشكل الافتراضي للأزرار والروابط زي **الزي المدرسي الموحّد**: الكل لابس نفس الشكل. الـ CSS هو اللي بيخلّيك تختار لبس خاص بيك، لكن لازم تفضل الحاجات الأساسية (إنهم يبانوا كأزرار ولينكات وقابلة للضغط).

## 📋 ١) القوايم

### علامة القايمة: list-style

```css
ul { list-style-type: square; }     /* مربعات */
ol { list-style-type: upper-roman; }/* I, II, III */
li { list-style-position: inside; } /* العلامة جوه الصندوق */
```

القيم الشائعة: `disc` (دايرة) و`circle` و`square` و`decimal` (١ ٢ ٣) و`upper-alpha` و`lower-roman` و`none`. والاختصار `list-style: none;` هو الأشهر: بيشيل العلامة خالص.

### تصفير القايمة

أول خطوة في أي قايمة مخصّصة (قايمة تنقل مثلاً) هي تشيل النقط والحشو الافتراضي:

```css
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
```

### علامة مخصّصة بـ ::marker و ::before

تغيّر لون النقطة بس بـ `::marker` (اتعلمناها)، أو تعمل علامتك بـ `::before`:

```css
.checks { list-style: none; padding: 0; }
.checks li::before {
  content: "✓ ";
  color: seagreen;
  font-weight: bold;
}
```

```html live h=220
<style>
  .checks { list-style: none; padding: 0; }
  .checks li { padding: 4px 0; }
  .checks li::before { content: "✓ "; color: seagreen; font-weight: bold; }
  .checks li.no::before { content: "✗ "; color: crimson; }
</style>
<ul class="checks">
  <li>تصميم متجاوب</li>
  <li>كود نضيف</li>
  <li class="no">من غير JavaScript</li>
</ul>
```

## 🔗 ٢) الروابط وحالاتها

الرابط ليه **أربع حالات**، ومهم تنسّقهم **بالترتيب ده بالظبط** (حفظه سهل: **LoVe HAte**):

```css
a:link    { color: #4f46e5; }   /* لسه ما اتزارش */
a:visited { color: #7c3aed; }   /* اتزار قبل كده */
a:hover   { text-decoration: underline; }  /* الماوس فوقه */
a:active  { color: #3730a3; }   /* وهو بيتضغط */
```

ليه الترتيب؟ لأن القواعد دي **قوتها واحدة**، فاللي بعد بيكسب. لو حطيت `:hover` قبل `:visited`، فالرابط اللي اتزار هيفقد تأثير الـ hover.

وبالنسبة للكيبورد، ضيف حلقة التركيز:

```css
a:focus-visible {
  outline: 3px solid #a5b4fc;
  outline-offset: 2px;
}
```

وعادةً بنكتفي بـ `a` للون الأساسي و`a:hover` للتأثير:

```css
a { color: #4f46e5; text-decoration: none; }
a:hover { text-decoration: underline; }
```

> [!warn] متخبّيش إن ده رابط
> لو شيلت الخط من الرابط كلياً وخلّيته نفس لون النص، المستخدم مش هيعرف إنه قابل للضغط. خلّي له لون مميّز، أو خط تحته على الأقل في الـ hover.

## 🔘 ٣) الأزرار

عنصر `<button>` له تنسيق افتراضي معقّد. الخطوات المعتادة لتخصيصه:

```css
.btn {
  display: inline-block;
  padding: 10px 24px;
  border: 0;                    /* شيل الحد الافتراضي */
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font: inherit;                /* ياخد خط الصفحة */
  cursor: pointer;              /* إيد لما الماوس يعدّي */
}
.btn:hover { background: #4338ca; }
.btn:active { transform: scale(0.97); }
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

+ **`cursor: pointer`**: شكل إيد بتديك إحساس إنه قابل للضغط.
+ **`font: inherit`**: الزرار مبياخدش خط الصفحة تلقائياً، فبتجبره.
+ نفس التنسيق ده بيمشي على `<a class="btn">` لو عايز رابط بشكل زرار، لازم `display: inline-block` وتشيل `text-decoration`.
+ **`:disabled`** للزرار المقفول، وبنخفّف لونه ونغيّر المؤشر.

```html live h=190
<style>
  .btn {
    padding: 10px 24px; border: 0; border-radius: 8px;
    background: #4f46e5; color: white; font: inherit; cursor: pointer;
  }
  .btn:hover { background: #4338ca; }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; }
</style>
<button class="btn">زرار شغّال</button>
<button class="btn" disabled>زرار مقفول</button>
```

## ☑️ ٤) Checkbox مخصّص

المتصفح بيرسم الـ checkbox بشكله، ومينفعش تغيّره كتير بالتنسيق العادي. فيه طريقتين:

### الطريقة السهلة: accent-color

```css
input[type="checkbox"] { accent-color: #4f46e5; }
```

سطر واحد بيلوّن العلامة بلونك، وبيشتغل على الـ checkbox والـ radio و`range`. كفاية لأغلب الحالات.

### الطريقة الكاملة: appearance: none

بتشيل شكل المتصفح وترسم مربعك بنفسك:

```css
.check input {
  appearance: none;
  width: 22px;
  height: 22px;
  border: 2px solid #94a3b8;
  border-radius: 6px;
  margin: 0;
  cursor: pointer;
}
.check input:checked {
  background: #4f46e5;
  border-color: #4f46e5;
}
.check input:checked::after {
  content: "✓";
  color: white;
  display: block;
  text-align: center;
  line-height: 18px;
}
```

الفكرة: المربع بنرسمه بـ `border` و`border-radius`، ولما يتعلّم (`:checked`) بنغيّر الخلفية ونضيف علامة الصح بـ `::after`. كل ده بدون سطر JavaScript.

```html live h=190
<style>
  .check input {
    appearance: none; width: 22px; height: 22px; margin: 0;
    border: 2px solid #94a3b8; border-radius: 6px; cursor: pointer;
    vertical-align: middle;
  }
  .check input:checked { background: #4f46e5; border-color: #4f46e5; }
  .check input:checked::after {
    content: "✓"; color: white; display: block; text-align: center;
    line-height: 18px;
  }
</style>
<label class="check"><input type="checkbox"> <span>اضغط على المربع</span></label>
```

> [!tip] الـ label بيفضل شغّال
> لما تخصّص الـ checkbox خلّي دايماً الـ `<label for>` أو لفّ الـ input جوه الـ label، علشان الضغط على الكلام يعلّم المربع (وده مهم لقارئ الشاشة كمان).

## 🛠️ جرّب بنفسك

:::try css title="قايمة مهام بعلامات" h=330
حوّل القايمة لقايمة مهام:

1. `.todo`: من غير علامات (`list-style: none`) ومن غير `padding`.
2. `.todo li::before`: `content` بـ `"☐ "`.
3. `.todo li.done::before`: `content` بـ `"☑ "`، و`.todo li.done` يتشطب (`line-through`) ولونه `gray`.
---html
<ul class="todo">
  <li>اتعلّم الـ selectors</li>
  <li class="done">اتعلّم الألوان</li>
  <li>ابني صفحة</li>
</ul>
---starter
/* اكتب قواعدك هنا */

---tests
القايمة من غير نقط :: css('.todo', 'list-style-type') === 'none'
القايمة من غير حشو :: css('.todo', 'padding-left') === '0px' && css('.todo', 'padding-right') === '0px'
البند العادي قبله مربع فاضي :: /☐/.test(getComputedStyle($('.todo li:first-child'), '::before').content)
البند المنجز قبله مربع معلّم :: /☑/.test(getComputedStyle($('.todo li.done'), '::before').content)
البند المنجز متشطب :: css('.todo li.done', 'text-decoration-line') === 'line-through'
البند المنجز رمادي :: css('.todo li.done', 'color') === rgb('gray')
---solution
.todo {
  list-style: none;
  padding: 0;
}
.todo li::before { content: "☐ "; }
.todo li.done::before { content: "☑ "; }
.todo li.done {
  text-decoration: line-through;
  color: gray;
}
---hint
القايمة تتصفّر بـ `list-style: none` و`padding: 0`. والعلامات بـ `::before` مع `content`. والبند المنجز بياخد `.done` كـ selector مركّب.
:::

:::try css title="رابط وزرار" h=350
اكتب:

1. `a`: لونه `#4f46e5` من غير خط تحته، و`a:hover` يرجّع الخط (`underline`).
2. `.btn`: `padding: 10px 24px`، من غير حد (`border: 0`)، خلفية `#4f46e5`، لونه أبيض، و`cursor: pointer`.
3. `.btn:disabled`: `opacity: 0.5` و`cursor: not-allowed`.
---html
<p><a href="#">رابط تجريبي</a></p>
<button class="btn">زرار</button>
<button class="btn" id="off" disabled>مقفول</button>
---starter
/* اكتب هنا */

---tests
الرابط لونه #4f46e5 :: colorIs('a', 'color', '#4f46e5')
الرابط من غير خط :: css('a', 'text-decoration-line') === 'none'
فيه a:hover بيرجّع الخط تحت الرابط :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return R.some(r => /(^|[\s,>+~])a:hover/.test(r.selectorText || '') && /underline/.test(String(r.style.textDecoration) + String(r.style.textDecorationLine)))
الزرار من غير حد وخلفيته #4f46e5 :: css('.btn', 'border-top-width') === '0px' && colorIs('.btn', 'background-color', '#4f46e5')
الزرار لونه أبيض والمؤشر إيد :: colorIs('.btn', 'color', '#ffffff') && css('.btn', 'cursor') === 'pointer'
الزرار المقفول شفافيته 0.5 :: css('#off', 'opacity') === '0.5'
الزرار المقفول مؤشره not-allowed :: css('#off', 'cursor') === 'not-allowed'
---solution
a {
  color: #4f46e5;
  text-decoration: none;
}
a:hover { text-decoration: underline; }
.btn {
  padding: 10px 24px;
  border: 0;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
---hint
الـ hover بيتكتب في قاعدة لوحدها `a:hover`. والمقفول بـ `.btn:disabled`، وهو بيغلب `cursor: pointer` لأنه أقوى (class + pseudo-class).
:::

:::try css title="Checkbox مخصّص" h=330
خلّي الـ checkbox مربع بتصميمك:

1. `.check input`: `appearance: none`، وعرض وارتفاع `22px`، وحد `2px solid #94a3b8`، وأركان `6px`.
2. `.check input:checked`: خلفية `#4f46e5`.
3. `.check input:checked::after`: `content: "✓"`.
---html
<label class="check">
  <input type="checkbox" id="c"> <span>أوافق على الشروط</span>
</label>
---starter
/* اكتب هنا */

---tests
شكل المتصفح اتشال (appearance none) :: css('#c', 'appearance') === 'none'
المربع 22 في 22 :: css('#c', 'width') === '22px' && css('#c', 'height') === '22px'
الحد 2px والأركان 6px :: css('#c', 'border-top-width') === '2px' && css('#c', 'border-top-left-radius') === '6px'
قبل التعليم الخلفية مش نيلي :: !colorIs('#c', 'background-color', '#4f46e5')
بعد التعليم الخلفية #4f46e5 :: check('#c', true); return colorIs('#c', 'background-color', '#4f46e5')
بعد التعليم فيه علامة صح :: check('#c', true); return /✓/.test(getComputedStyle($('#c'), '::after').content)
---solution
.check input {
  appearance: none;
  width: 22px;
  height: 22px;
  border: 2px solid #94a3b8;
  border-radius: 6px;
}
.check input:checked { background: #4f46e5; }
.check input:checked::after { content: "✓"; color: white; }
---hint
`appearance: none` بتشيل شكل المتصفح. وعلامة الصح بتتحط بـ `::after` على الحالة `:checked`.
:::

## 🔍 أخطاء شائعة

### ١) ترتيب حالات الرابط غلط

```css bad
a:hover { color: red; }
a:link { color: blue; }   /* دي هتغلب الـ hover! */
```

```css good
a:link { color: blue; }
a:hover { color: red; }
```

الحالتين نفس القوة، والأخيرة بتكسب. الترتيب الصح: link ثم visited ثم hover ثم active.

### ٢) شيل outline الأزرار والروابط

`outline: none` بتخلّي مستخدم الكيبورد يتوه. اعمل بديل بـ `:focus-visible`.

### ٣) زرار من div

`<div class="btn">` شكله زرار، لكن مبيتفعّلش بالكيبورد ولا قارئ الشاشة بيعرفه. استخدم `<button>` للأكشن و`<a>` للانتقال.

### ٤) `cursor: pointer` على حاجة مش قابلة للضغط

بتخدع المستخدم. استخدمه للأزرار والروابط بس.

### ٥) حذف الـ label بعد تخصيص الـ checkbox

بعد ما تعمل `appearance: none` متنساش الـ label. بيخلّي الضغط على الكلام يشتغل ويفيد ذوي الاحتياجات.

## ✅ ملخص

+ `list-style: none` مع `padding: 0` لتصفير القايمة، و`::before` لعلامات مخصّصة.
+ ترتيب حالات الرابط: **link ← visited ← hover ← active**.
+ الزرار: شيل الحد، وحط `font: inherit` و`cursor: pointer`، وحالات `:hover` و`:active` و`:disabled`.
+ `accent-color` لتلوين الـ checkbox بسرعة، و`appearance: none` للتخصيص الكامل مع `:checked::after`.
+ حافظ على الـ focus واضح، والـ label مربوط.

## quiz

### إزاي تشيل النقط من `ul`؟
- [ ] `list: none`
- [ ] `bullet: none`
- [x] `list-style: none`
- [ ] `marker: hidden`

`list-style: none` بتشيل العلامة، ومعاها عادةً `padding: 0`.

### إيه الترتيب الصح لحالات الرابط؟
- [ ] hover ثم link ثم active ثم visited
- [x] link ثم visited ثم hover ثم active
- [ ] active ثم hover ثم visited ثم link
- [ ] أي ترتيب

ترتيب «LoVe HAte» بيضمن إن كل حالة تشتغل صح.

### إيه اللي بيعمله `cursor: pointer`؟
- [ ] بيخلّي العنصر قابل للضغط
- [x] بيغيّر شكل مؤشر الماوس لإيد فوق العنصر
- [ ] بيحرّك العنصر
- [ ] بيخفي المؤشر

هو تلميح بصري بس، مش بيغيّر السلوك.

### أنهي سطر بيلوّن علامة الـ checkbox بلونك بسرعة؟
- [ ] `color: #4f46e5`
- [ ] `background: #4f46e5`
- [x] `accent-color: #4f46e5`
- [ ] `check-color: #4f46e5`

خاصية `accent-color` بتغيّر لون عناصر الفورم.

### إيه فايدة `appearance: none` على checkbox؟
- [ ] بتخفيه
- [x] بتشيل الشكل الافتراضي للمتصفح علشان ترسم شكلك بنفسك
- [ ] بتخليه مقفول
- [ ] بتسرّع الصفحة

بعدها بتتحكم في الحجم والحد والخلفية والعلامة.
