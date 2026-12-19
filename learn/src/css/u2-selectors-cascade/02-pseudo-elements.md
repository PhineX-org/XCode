---
id: pseudo-elements
type: lesson
title: الـ Pseudo-elements
summary: بتضيف عناصر زخرفية من غير ما تلمس الـ HTML بـ before و after و content، وبتنسّق أول حرف وأول سطر والـ placeholder والتحديد والعلامة بتاعة القوايم.
time: 18
level: مبتدئ
tags: pseudo-element, before, after, content, first-letter, placeholder, selection, marker
---

## 🧭 فكرة الدرس

الـ pseudo-class (اللي اتعلمناه) بيختار عنصر **موجود** لما يكون في حالة معيّنة. أما الـ **pseudo-element** فبيختار **جزء** من العنصر، أو بيعمل **عنصر وهمي جديد** مش موجود في الـ HTML خالص. بيتكتب بنقطتين مزدوجتين `::`.

أحلى استخدام ليه هو الزخارف: علامة صح قبل كل بند، نجمة حمرا بعد الحقل الإجباري، خط تزييني تحت العنوان، أو علامة تنصيص حوالين الاقتباس. وكل ده من غير ما تضيف `span` ولا أي وسم زيادة في الصفحة، فالـ HTML يفضل نضيف ومعبّر والـ CSS هو اللي بيزخرف.

> [!analogy] التشبيه
> تخيّل **كتاب** وانت بتحط مسطرة وفوقها ستيكر. الستيكر مش جزء من ورق الكتاب نفسه، لكن بيبان جنبه. الـ `::before` و`::after` زي الستيكرز اللي بتحطها قبل المحتوى وبعده من غير ما تغيّر الورق.

## ✨ ١) before و after والـ content

بيعملوا عنصر وهمي **قبل** محتوى العنصر أو **بعده**. وده اللي بيخلّيهم يشتغلوا إنك لازم تكتب خاصية `content`، ومن غيرها العنصر الوهمي مبيتعملش أبداً:

```css
.price::after {
  content: " ج.م";
  color: gray;
}
.tip::before {
  content: "💡 ";
}
```

```html live h=180
<style>
  .price::after { content: " ج.م"; color: gray; font-size: 0.85em; }
  .tip::before { content: "💡 "; }
</style>
<p class="price">350</p>
<p class="tip">نصيحة: اكتب كود نضيف</p>
```

+ **`content: ""`** (نص فاضي) بنستخدمه لما العنصر الوهمي هيبقى شكل بس (خط، دايرة، شريط) من غير كلام.
+ العنصر الوهمي **inline** افتراضياً. لو عايز تديله عرض وارتفاع لازم `display: inline-block` أو `block`.
+ مش بيظهر في الـ DOM ومش هتقدر تحدده بالماوس أو تنسخه، وقارئ الشاشة ممكن يقرا الـ `content` النصي. علشان كده الكلام المهم يفضل في الـ HTML، والـ `::before`/`::after` للزخارف.
+ مش بيشتغل على العناصر الفاضية (void) زي `img` و`input` و`br`، لأن مفيش «جوه» يتحط فيه.

### استخدامات شهيرة

```css
/* نجمة حمرا بعد الحقل الإجباري */
.required::after { content: " *"; color: crimson; }

/* علامات تنصيص حوالين الاقتباس */
.quote::before { content: "«"; }
.quote::after  { content: "»"; }

/* خط تزييني تحت العنوان (عنصر وهمي بشكل خط) */
h2::after {
  content: "";
  display: block;
  width: 60px;
  height: 4px;
  margin-top: 8px;
  background: tomato;
}
```

```html live h=240
<style>
  h2::after {
    content: ""; display: block; width: 60px; height: 4px;
    margin-top: 8px; background: tomato; border-radius: 2px;
  }
  .quote::before { content: "«"; color: tomato; }
  .quote::after  { content: "»"; color: tomato; }
</style>
<h2>عنوان بخط تحته</h2>
<p class="quote">الكود الحلو بيتقري زي الكلام</p>
```

### content بيقرا من الـ HTML: attr()

```css
a::after { content: " (" attr(href) ")"; }
```

الدالة `attr()` بتسحب قيمة attribute من العنصر نفسه. المثال ده بيطبع رابط الصفحة جنب كل لينك (مفيد في الطباعة).

## 🔤 ٢) أول حرف وأول سطر

```css
.intro::first-letter {
  font-size: 2.5em;
  font-weight: bold;
  color: tomato;
}
.intro::first-line {
  font-weight: bold;
}
```

+ **`::first-letter`**: أول حرف في الفقرة (زي بداية الصفحة في الكتب القديمة). مدعوم عليه مجموعة محدودة من الخصائص (الخط واللون والـ margin والـ padding وغيرها).
+ **`::first-line`**: أول سطر **حسب عرض الشاشة الفعلي**. لو الشاشة اتغيّرت، السطر الأول بيتغيّر.

## 🖍️ ٣) أجزاء بيحددها المتصفح

```css
input::placeholder {
  color: #94a3b8;
  font-style: italic;
}
::selection {
  background: #fde68a;
  color: #78350f;
}
li::marker {
  color: tomato;
  font-weight: bold;
}
```

+ **`::placeholder`**: نص التلميح جوه الحقل. بتتحكم في لونه بدل الرمادي الافتراضي (خلّيه واضح كفاية، متخلّيهوش باهت جداً).
+ **`::selection`**: لما المستخدم يحدّد نص بالماوس، بتغيّر لون التحديد. لمسة بسيطة بتدّي موقعك هوية.
+ **`::marker`**: النقطة أو الرقم اللي في أول `li`. بتغيّر لونه وحجمه من غير ما تلمس النص.

```html live h=240
<style>
  li::marker { color: tomato; font-size: 1.3em; }
  input::placeholder { color: seagreen; font-style: italic; }
  ::selection { background: #fde68a; }
</style>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
<input placeholder="الـ placeholder خضرا ومايلة">
<p>حدّد الكلام ده بالماوس وشوف لون التحديد</p>
```

## ❓ نقطتين ولا أربعة؟

في الأيام القديمة كانوا بيكتبوا الاتنين بنقطتين `:before`. دلوقتي القاعدة:

+ **نقطتين `:`**: pseudo-class (حالة).
+ **أربعة `::`**: pseudo-element (جزء أو عنصر وهمي).

المتصفحات لسه بتقبل `:before` و`:after` القديمة، لكن اكتبهم بـ `::` علشان تفرّق بين النوعين.

## 🛠️ جرّب بنفسك

:::try css title="زخارف من غير HTML" h=340
الـ HTML ثابت ومتعدّلوش. اكتب:

1. `.price::after` بـ `content` بنص `" ج.م"`.
2. `.tip::before` بـ `content` بإيموجي `"💡 "`.
3. `.intro::first-letter` حجمه `2.5em` ولونه `tomato`.
4. `.required::after` بـ `content: " *"` ولون `crimson`.
---html
<p class="price">350</p>
<p class="tip">نصيحة اليوم</p>
<p class="intro">الكود النضيف بيوفّر وقت.</p>
<label class="required">الاسم</label>
---starter
/* اكتب قواعدك هنا */

---tests
السعر بعده ج.م :: /ج\.م/.test(getComputedStyle($('.price'), '::after').content)
النصيحة قبلها لمبة :: /💡/.test(getComputedStyle($('.tip'), '::before').content)
أول حرف في المقدمة كبير (40px) :: getComputedStyle($('.intro'), '::first-letter').fontSize === '40px'
أول حرف لونه tomato :: getComputedStyle($('.intro'), '::first-letter').color === rgb('tomato')
الحقل الإجباري بعده نجمة :: /\*/.test(getComputedStyle($('.required'), '::after').content)
النجمة حمرا :: getComputedStyle($('.required'), '::after').color === rgb('crimson')
---solution
.price::after { content: " ج.م"; }
.tip::before { content: "💡 "; }
.intro::first-letter {
  font-size: 2.5em;
  color: tomato;
}
.required::after {
  content: " *";
  color: crimson;
}
---hint
`content` لازم يتكتب حتى لو الكلام فاضي، وإلا العنصر الوهمي مبيتعملش. والنص بيتحط بين علامتين تنصيص.
:::

:::try css title="خط تحت العنوان واقتباس" h=340
اكتب:

1. `h2::after`: `content` فاضي `""`، و`display: block`، وعرض `60px` وارتفاع `4px` وخلفية `tomato`.
2. `.quote::before` بـ `content: "«"` و`.quote::after` بـ `content: "»"`.
3. `input::placeholder` لونه `#94a3b8`.
---html
<h2>العنوان</h2>
<p class="quote">اقتباس حلو</p>
<input placeholder="اكتب اسمك">
---starter
/* اكتب هنا */

---tests
فيه خط تحت العنوان (block) :: getComputedStyle($('h2'), '::after').display === 'block'
عرض الخط 60px وارتفاعه 4px :: getComputedStyle($('h2'), '::after').width === '60px' && getComputedStyle($('h2'), '::after').height === '4px'
لون الخط tomato :: getComputedStyle($('h2'), '::after').backgroundColor === rgb('tomato')
علامة اقتباس قبل :: /«/.test(getComputedStyle($('.quote'), '::before').content)
علامة اقتباس بعد :: /»/.test(getComputedStyle($('.quote'), '::after').content)
لون الـ placeholder #94a3b8 :: rgb(getComputedStyle($('input'), '::placeholder').color) === rgb('#94a3b8')
---solution
h2::after {
  content: "";
  display: block;
  width: 60px;
  height: 4px;
  background: tomato;
}
.quote::before { content: "«"; }
.quote::after { content: "»"; }
input::placeholder { color: #94a3b8; }
---hint
الخط الوهمي محتاج `content: ""` و`display: block` علشان ياخد عرض وارتفاع. وبعدين الـ `background` هو اللي بيلوّنه.
:::

## 🔍 أخطاء شائعة

### ١) نسيان content

```css bad
.icon::before { color: red; }
```

```css good
.icon::before { content: ""; color: red; }
```

من غير `content` العنصر الوهمي مش بيتعمل، ومفيش حاجة هتظهر.

### ٢) الخلط بين `:` و`::`

```css bad
p:first-letter { color: red; }  /* شغالة بس قديمة */
```

اكتبها `p::first-letter` علشان توضّح إنها pseudo-element.

### ٣) عنصر وهمي من غير حجم

`::after` الفاضي `inline` فمش بياخد عرض ولا ارتفاع. لو عايزه خط أو دايرة، حط `display: block` أو `inline-block` مع `width` و`height`.

### ٤) كلام مهم في content

الـ `content` ما بيتحددش بالماوس ومحركات البحث ممكن متشوفوش. الكلام المهم (زي «السعر» أو «العنوان») لازم يتكتب في الـ HTML.

### ٥) pseudo-element على img أو input

`img::before` مش هيشتغل لأن الصورة عنصر بدون محتوى. لف الصورة في `div` وطبّق على الـ `div`.

## ✅ ملخص

+ الـ pseudo-element بنقطتين مزدوجتين `::` وبيختار **جزء** من العنصر أو بيعمل عنصر وهمي.
+ `::before` و`::after` **لازم** معاهم `content` (ممكن فاضي).
+ الزخارف تتحط بالـ CSS، والكلام المهم يتحط في الـ HTML.
+ `::first-letter` و`::first-line` لأول حرف وأول سطر.
+ `::placeholder` و`::selection` و`::marker` بيغيّروا أجزاء بيحددها المتصفح.
+ `attr(href)` بتسحب قيمة attribute جوه الـ content.

## quiz

### إيه الخاصية اللي لازم تتكتب علشان `::before` يظهر؟
- [ ] `display`
- [ ] `position`
- [x] `content`
- [ ] `visibility`

من غير `content` العنصر الوهمي مبيتعملش أصلاً.

### إيه الفرق بين `:hover` و`::after`؟
- [x] الأول pseudo-class (حالة)، والتاني pseudo-element (جزء أو عنصر وهمي)
- [ ] الاتنين pseudo-class
- [ ] الأول للألوان والتاني للخطوط
- [ ] مفيش فرق

النقطة الواحدة حالة، والنقطتين جزء.

### أنهي selector بيغيّر لون النقطة في قايمة `ul`؟
- [ ] `li::bullet`
- [ ] `li:marker`
- [x] `li::marker`
- [ ] `ul::dot`

`::marker` هو الجزء الخاص بالنقطة أو الرقم.

### ليه ما ينفعش `img::after`؟
- [ ] لأن الصور محظورة
- [x] لأن الـ img عنصر فاضي مفيهوش محتوى ينحط جواه
- [ ] لأن `after` للنصوص بس
- [ ] لأن الصور بتتحمّل متأخر

العناصر الفاضية (void) مبتقبلش pseudo-elements.

### إزاي تعمل خط زخرفي تحت العنوان من غير HTML زيادة؟
- [ ] `h2::line`
- [x] `h2::after` بـ `content: ""` و`display: block` وعرض وارتفاع وخلفية
- [ ] `h2:after` بس من غير content
- [ ] مستحيل من غير span

عنصر وهمي بشكل مستطيل ملوّن.
