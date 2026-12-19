---
id: transitions
type: lesson
title: الـ Transitions: تغيير ناعم بين حالتين
summary: بتخلّي اللون والحجم والمكان يتغيّروا بسلاسة لما المستخدم يعدّي بالماوس أو يضغط، وتتحكم في المدة والتوقيت والتأخير، وتعمل زرار تبديل (switch).
time: 24
level: متوسط
tags: transition, hover, easing, cubic-bezier, transform, reduced-motion
---

## 🧭 فكرة الدرس

من غير transition، لما تعدّي بالماوس على زرار لونه بيتغيّر **فجأة** في لحظة واحدة، زي مفتاح النور: إما منوّر أو مطفي. ومعاه الصفحة بتحس إنها «ناشفة». الـ **transition** بيخلّي التغيير ده يحصل على مدى وقت قصير (٢٠٠ أو ٣٠٠ ملّي ثانية)، فالعين بتشوف حركة ناعمة بدل قفزة.

وده من أرخص التحسينات اللي بتحسّس المستخدم إن الموقع «محترم»: سطر واحد بس. وكمان بيساعد المستخدم يفهم إيه اللي حصل: لما الكارت يطلع لفوق بنعومة، عينه بتتابعه وبتعرف إنه هو اللي اتأثر بالماوس.

> [!analogy] التشبيه
> من غير transition الواحد بيشغّل النور بـ **مفتاح عادي**: نور أو ضلمة. ومعاه بقى **دِمّر (dimmer)**: بتدوس وبيتغيّر الضوء بالتدريج على ثانية. الـ transition هو الدمّر بتاع CSS: بتحدد المدة، وبتحدد شكل التدرّج.

## ⚙️ ١) أول transition

الـ transition بيتكتب على العنصر **في حالته العادية**، ويقول «لما الخاصية الفلانية تتغيّر، اعمل التغيير على مدة كذا»:

```css
.btn {
  background: #4f46e5;
  transition: background-color 0.3s ease;
}

.btn:hover {
  background: #4338ca;
}
```

الشكل: `transition: الخاصية المدة منحنى-التوقيت التأخير`.

+ **الخاصية** (`background-color`): اللي هتتحرّك. لو كتبت `all` بيتحرك كل حاجة بتتغيّر.
+ **المدة** (`0.3s` أو `300ms`): من ٢٠٠ لـ ٤٠٠ ملّي ثانية مناسبة لأغلب واجهات الاستخدام.
+ **المنحنى** (`ease`): شكل السرعة على طول المدة (بعد شوية).
+ **التأخير** (اختياري): استنى قد إيه قبل ما تبدأ.

> [!key] أهم قاعدة
> اكتب الـ `transition` على **الحالة العادية** (`.btn`) مش على `.btn:hover`. السبب: لو كتبته على الـ hover بس، الحركة هتشتغل وانت داخل بالماوس، لكن وانت خارج الزرار هيرجع **فجأة** لأن الـ transition مبقاش مطبّق خلاص. على العنصر العادي بتشتغل **في الاتجاهين**.

```html live h=150
<style>
  .row { display: flex; gap: 16px; flex-wrap: wrap; }
  button { padding: 10px 24px; border: 0; border-radius: 10px; color: #fff;
           font: inherit; background: #4f46e5; cursor: pointer; }
  button:hover { background: #db2777; }
  .smooth { transition: background-color 0.4s ease; }
</style>
<div class="row">
  <button>من غير transition</button>
  <button class="smooth">بـ transition</button>
</div>
```

عدّي بالماوس على الزرارين (أو اضغط عليهم على الموبايل) وقارن بين القفزة والنعومة.

## 🎛️ ٢) التفاصيل: الخصائص المنفصلة

الـ `transition` اختصار لأربع خصائص:

```css
.card {
  transition-property: transform, box-shadow;
  transition-duration: 0.3s;
  transition-timing-function: ease-out;
  transition-delay: 0s;
}
```

وممكن تكتب أكتر من transition مفصولين بفاصلة، وكل واحد بمدته:

```css
.card {
  transition:
    transform 0.3s ease-out,
    box-shadow 0.3s ease-out,
    background-color 0.15s linear;
}
```

> [!warn] خلّي بالك من `all`
> `transition: all 0.3s` سهلة، لكن بتحرّك **أي** خاصية تتغيّر حتى لو ماتقصدتش (زي `width` لما الشاشة تتغيّر). الأفضل تكتب الخصائص اللي عايزها بالاسم.

## 📈 ٣) منحنى التوقيت (Timing Function)

السرعة مش لازم تكون ثابتة. المنحنى بيحدد إيه شكل الحركة من أول التغيير لآخره:

| القيمة | الإحساس |
|---|---|
| `linear` | سرعة ثابتة، شكلها ميكانيكي |
| `ease` | تبدأ بسرعة وتبطّأ (الافتراضي) |
| `ease-in` | تبدأ ببطء وتسرّع. مناسب لحاجة **خارجة** |
| `ease-out` | تبدأ بسرعة وتبطّأ. مناسب لحاجة **داخلة** وللـ hover |
| `ease-in-out` | بطيء في الأول والآخر، سريع في النص |
| `cubic-bezier(a, b, c, d)` | منحنى مخصّص بنفسك |
| `steps(4)` | حركة بخطوات متقطعة (زي الفلاش) |

```html live h=290
<style>
  .lane { direction: ltr; margin-bottom: 8px; padding: 6px;
          background: #e2e8f0; border-radius: 8px; color: #0f172a;
          font: 13px monospace; }
  .dot { width: 28px; height: 28px; margin-top: 4px; border-radius: 50%;
         background: #4f46e5; transition: transform 1.2s; }
  .lane:hover .dot { transform: translateX(190px); }
  .l .dot { transition-timing-function: linear; }
  .e .dot { transition-timing-function: ease; }
  .i .dot { transition-timing-function: ease-in; }
  .o .dot { transition-timing-function: ease-out; }
  .s .dot { transition-timing-function: steps(5); }
</style>
<p>عدّي بالماوس على أي سطر:</p>
<div class="lane l">linear<div class="dot"></div></div>
<div class="lane e">ease<div class="dot"></div></div>
<div class="lane i">ease-in<div class="dot"></div></div>
<div class="lane o">ease-out<div class="dot"></div></div>
<div class="lane s">steps(5)<div class="dot"></div></div>
```

القاعدة العملية: للـ hover والعناصر اللي **بتدخل** استخدم `ease-out` (بتتجاوب بسرعة وبتهدى). وللعناصر اللي **بتخرج** استخدم `ease-in`. وبيحبّوا ناس كتير `cubic-bezier(0.2, 0.8, 0.2, 1)` للإحساس «الطبيعي».

## 🧊 ٤) إيه اللي ينفع يتحرّك؟

الـ transition بيشتغل بس على الخصائص اللي بينها **قيم وسطية** حسابية:

+ **ينفع:** الألوان، الأطوال والأحجام (`width`, `padding`)، `opacity`، `transform`، `box-shadow`، `border-radius`.
+ **مينفعش:** `display` (إما `none` أو `block`، مفيش بينهم حاجة)، و`height: auto` (المتصفح مش عارف يحسب بين `0` و«تلقائي»)، و`font-family`.

والحلول البديلة المعروفة:

+ بدل `display: none` ← استخدم `opacity: 0` مع `visibility: hidden` (والاتنين بيتحرّكوا).
+ بدل `height: auto` ← استخدم `max-height` بقيمة كبيرة، أو `grid-template-rows: 0fr` ← `1fr`.

## 🚀 ٥) الأداء: الأفضل `transform` و`opacity`

مش كل الحركات متساوية في التكلفة. لما بتحرّك `width` أو `margin` أو `top`، المتصفح بيعيد **حساب مكان كل العناصر** في كل فريم (layout)، وده ممكن يعمل تقطيع على الموبايلات الضعيفة. لكن `transform` و`opacity` بيتنفذوا على **كارت الشاشة** من غير ما يلمسوا الباقي، فبيطلعوا ٦٠ فريم في الثانية بسهولة.

```css
/* تقيل: بيعمل layout في كل فريم */
.card:hover { margin-top: -6px; }

/* خفيف: بيتحرّك على كارت الشاشة */
.card:hover { transform: translateY(-6px); }
```

لو عايز حاجة تتحرّك أو تكبر أو تتلاشى، قدّم `transform` (`translate`, `scale`, `rotate`) و`opacity` على أي خاصية تانية.

```html live h=190
<style>
  .grid { display: flex; gap: 14px; flex-wrap: wrap; }
  .card { width: 130px; padding: 16px; border-radius: 12px; text-align: center;
          background: #fff; color: #0f172a; border: 1px solid #e2e8f0;
          box-shadow: 0 1px 3px rgba(0, 0, 0, .1);
          transition: transform 0.25s ease-out, box-shadow 0.25s ease-out; }
  .card:hover { transform: translateY(-6px);
                box-shadow: 0 12px 24px rgba(0, 0, 0, .18); }
</style>
<div class="grid">
  <div class="card">📘<br>HTML</div>
  <div class="card">🎨<br>CSS</div>
  <div class="card">⚡<br>JS</div>
</div>
```

## 🎚️ ٦) زرار تبديل (Switch) بـ CSS لوحده

نفس حيلة الـ checkbox اللي استخدمناها في قايمة الهمبرجر، مع transition، بتديك **سويتش** شيك:

```html live h=110
<style>
  .switch { direction: ltr; display: inline-block; cursor: pointer; }
  .switch input { position: absolute; opacity: 0; }
  .track { position: relative; display: block; width: 52px; height: 28px;
           border-radius: 999px; background: #cbd5e1;
           transition: background-color 0.25s; }
  .knob { position: absolute; top: 3px; left: 3px; width: 22px; height: 22px;
          border-radius: 50%; background: #fff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, .3);
          transition: transform 0.25s; }
  input:checked + .track { background: #22c55e; }
  input:checked + .track .knob { transform: translateX(24px); }
  input:focus-visible + .track { outline: 3px solid #a5b4fc; outline-offset: 2px; }
</style>
<label class="switch">
  <input type="checkbox">
  <span class="track"><span class="knob"></span></span>
</label>
```

+ اللون والمكان بيتغيّروا مع `:checked`، والـ transition على **الحالة العادية** (`.track` و`.knob`) علشان يشتغل في الاتجاهين.
+ الـ checkbox مخفي بـ `opacity: 0` لكنه موجود، فالكيبورد وقارئ الشاشة بيشتغلوا عليه. وقاعدة `:focus-visible` بتدّي حلقة واضحة.

## ♿ ٧) احترم المستخدم: تقليل الحركة

ناس بتتعب أو تدوخ من الحركة (مرضى الدوخة وبعض ذوي التوحّد وغيرهم)، وبيفعّلوا في جهازهم «**تقليل الحركة**». الأدب إنك تحترم ده:

```css
@media (prefers-reduced-motion: reduce) {
  .card {
    transition: none;
  }
}
```

يعني لو المستخدم طلب تقليل الحركة، نلغي الـ transition. ممكن كمان تلغيه من الصفحة كلها بقاعدة عامة بتستخدم `*`. الحركات الصغيرة (تغيير لون) مش بتفرق معاه، لكن اللي بيتحرّك مسافات كبيرة هو المقصود.

## 🛠️ جرّب بنفسك

:::try css title="transition لزرار" h=300
اكتب على `.btn`:

1. `transition` للخاصيتين `background-color` و`transform` مدّة كل واحد `0.3s` بمنحنى `ease`.
2. وعلى `.btn:hover`: خلفية `#4338ca` وحركة `transform: translateY(-2px)`.

لاحظ إن الـ transition بيتكتب على `.btn` مش على `.btn:hover`.
---html
<button class="btn" id="b">اشترك دلوقتي</button>
---starter
.btn {
  padding: 10px 26px;
  border: 0;
  border-radius: 10px;
  background: #4f46e5;
  color: #fff;
  font: inherit;
  cursor: pointer;
}
---tests
المدة 0.3 ثانية :: parseFloat(css('#b', 'transition-duration')) === 0.3
الخصائص: background-color و transform :: /background-color/.test(css('#b', 'transition-property')) && /transform/.test(css('#b', 'transition-property'))
المنحنى ease :: /^ease$/.test(css('#b', 'transition-timing-function').split(',')[0].trim())
فيه hover بخلفية #4338ca :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.btn:hover/.test(r.selectorText || '') && rgb(r.style.backgroundColor) === rgb('#4338ca'))
الـ hover بيرفع الزرار 2px :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.btn:hover/.test(r.selectorText || '') && /translateY\(-2px\)/.test(r.style.transform))
الـ transition مش مكتوب على الـ hover :: ![...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /:hover/.test(r.selectorText || '') && r.style.transitionDuration)
---solution
.btn {
  padding: 10px 26px;
  border: 0;
  border-radius: 10px;
  background: #4f46e5;
  color: #fff;
  font: inherit;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.btn:hover {
  background: #4338ca;
  transform: translateY(-2px);
}
---hint
`transition: background-color 0.3s ease, transform 0.3s ease;` على `.btn`. وفي `.btn:hover` غيّر `background` و`transform` بس.
:::

:::try css title="سويتش تبديل" h=320
الـ HTML فيه checkbox مخفي و`.track` و`.knob`، والتنسيق الثابت جاهز. اكتب الباقي:

1. `.track`: `transition: background-color 0.25s`. و`.knob`: `transition: transform 0.25s`.
2. لما الـ checkbox يتعلّم (`#sw:checked + .track`): الخلفية `#22c55e`.
3. ولما يتعلّم: `.knob` يتحرّك `translateX(24px)`.
---html
<label class="switch">
  <input type="checkbox" id="sw">
  <span class="track"><span class="knob"></span></span>
</label>
---starter
.switch { direction: ltr; display: inline-block; }
.switch input { position: absolute; opacity: 0; }
.track {
  position: relative;
  display: block;
  width: 52px;
  height: 28px;
  border-radius: 999px;
  background: #cbd5e1;
}
.knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
}
---tests
مدة تحرّك لون المسار 0.25 ثانية :: parseFloat(css('.track', 'transition-duration')) === 0.25 && /background-color/.test(css('.track', 'transition-property'))
مدة تحرّك الدايرة 0.25 ثانية :: parseFloat(css('.knob', 'transition-duration')) === 0.25 && /transform/.test(css('.knob', 'transition-property'))
وهو مقفول المسار رمادي والدايرة على الطرف :: colorIs('.track', 'background-color', '#cbd5e1') && Math.round(rect('.knob').left - rect('.track').left) === 3
بعد التعليم المسار بيبقى أخضر :: $$('.track, .knob').forEach(e => { e.style.transition = 'none'; }); check('#sw', true); return colorIs('.track', 'background-color', '#22c55e')
بعد التعليم الدايرة بتتحرّك 24px :: return Math.round(rect('.knob').left - rect('.track').left) === 27
---solution
.switch { direction: ltr; display: inline-block; }
.switch input { position: absolute; opacity: 0; }
.track {
  position: relative;
  display: block;
  width: 52px;
  height: 28px;
  border-radius: 999px;
  background: #cbd5e1;
  transition: background-color 0.25s;
}
.knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.25s;
}
#sw:checked + .track { background: #22c55e; }
#sw:checked + .track .knob { transform: translateX(24px); }
---hint
`#sw:checked + .track` بيستهدف المسار بعد الـ checkbox مباشرةً، و`#sw:checked + .track .knob` بيوصل للدايرة اللي جواه.
:::

:::try css title="منحنى مخصّص وتقليل الحركة" h=300
على `.card`:

1. `transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)`.
2. `.card:hover` يرفع الكارت `translateY(-6px)`.
3. جوه `@media (prefers-reduced-motion: reduce)` الغي الـ transition على `.card` بـ `transition: none`.
---html
<div class="card" id="c">كارت</div>
---starter
.card {
  width: 140px;
  padding: 20px;
  border-radius: 12px;
  background: #f1f5f9;
  color: #0f172a;
  text-align: center;
}
---tests
المدة 0.4 ثانية :: parseFloat(css('#c', 'transition-duration')) === 0.4
المنحنى cubic-bezier المخصّص :: css('#c', 'transition-timing-function') === 'cubic-bezier(0.2, 0.8, 0.2, 1)'
الـ transition على transform :: /transform/.test(css('#c', 'transition-property'))
الـ hover بيرفع الكارت 6px :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => /\.card:hover/.test(r.selectorText || '') && /translateY\(-6px\)/.test(r.style.transform))
فيه تعديل لتقليل الحركة بيلغي الـ transition :: [...doc.styleSheets].flatMap(s => [...s.cssRules]).some(r => r.media && /prefers-reduced-motion:\s*reduce/.test(r.media.mediaText) && [...r.cssRules].some(x => /\.card/.test(x.selectorText || '') && (/^none/.test(x.style.transition) || x.style.transitionProperty === 'none')))
---solution
.card {
  width: 140px;
  padding: 20px;
  border-radius: 12px;
  background: #f1f5f9;
  color: #0f172a;
  text-align: center;
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.card:hover {
  transform: translateY(-6px);
}
@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}
---hint
المنحنى بيتكتب بعد المدة: `transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)`. وقاعدة الـ media بتتحط في الآخر.
:::

## 🔍 أخطاء شائعة

### ١) الـ transition على الـ hover بس

```css bad
.btn:hover {
  background: #4338ca;
  transition: background 0.3s;   /* بيشتغل داخل بس */
}
```

```css good
.btn {
  transition: background 0.3s;   /* في الاتجاهين */
}
.btn:hover {
  background: #4338ca;
}
```

### ٢) تحريك `display` أو `height: auto`

مفيش قيم وسطية بين `none` و`block`، ولا بين `0` و`auto`. استخدم `opacity` و`visibility`، أو `max-height`.

### ٣) نسيان الوحدة في المدة

```css bad
.btn { transition: background 0.3; }    /* من غير s */
```

```css good
.btn { transition: background 0.3s; }
```

### ٤) مدة طويلة جداً

تغيير لون بياخد ثانيتين بيحسّس المستخدم إن الموقع بطيء. المدة المناسبة للواجهات من ١٥٠ لـ ٤٠٠ ملّي ثانية.

### ٥) `transition: all` في كل مكان

بتحرّك حاجات ماتقصدتش وبتأثر على الأداء. حدّد الخصائص.

## ✅ ملخص

+ الـ `transition` بيخلّي الخاصية تتغيّر بالتدريج: `transition: الخاصية المدة المنحنى التأخير`.
+ اكتبه على **الحالة العادية** علشان يشتغل في الاتجاهين.
+ المدة المناسبة: ١٥٠ لـ ٤٠٠ ملّي ثانية. و`ease-out` للـ hover.
+ مينفعش تتحرّك `display` ولا `height: auto`.
+ الأفضل للأداء: `transform` و`opacity`.
+ سويتش التبديل: checkbox مخفي + `:checked +` + transition.
+ احترم `prefers-reduced-motion: reduce`.

## quiz

### فين بتكتب `transition` علشان الحركة تشتغل وانت داخل وخارج بالماوس؟
- [ ] على `.btn:hover` بس
- [x] على الحالة العادية `.btn`
- [ ] في `body`
- [ ] مش ممكن

لو اتكتب على الـ hover بس، الرجوع بيبقى فجأة.

### إيه معنى `transition: opacity 0.3s ease-out`؟
- [x] لما `opacity` تتغيّر، يحصل التغيير على ٣٠٠ ملّي ثانية بسرعة تبدأ عالية وتهدى
- [ ] العنصر يختفي بعد ٣ ثواني
- [ ] `opacity` ثابتة ٠.٣
- [ ] تأخير ٣٠٠ ثانية

الـ `ease-out` بتبدأ سريعة وتبطّأ.

### أنهي خاصية **مينفعش** تتحرّك بـ transition؟
- [ ] `background-color`
- [ ] `transform`
- [x] `display`
- [ ] `opacity`

مفيش قيم وسطية بين `none` و`block`.

### أنهي اتنين الأفضل للأداء في الحركة؟
- [ ] `width` و`height`
- [ ] `margin` و`top`
- [x] `transform` و`opacity`
- [ ] `padding` و`border`

بيتنفّذوا على كارت الشاشة من غير ما يعيدوا حساب التخطيط.

### إيه اللي بيعمله `@media (prefers-reduced-motion: reduce)`؟
- [ ] بيصغّر الشاشة
- [x] بيطبّق التنسيق لو المستخدم مفعّل «تقليل الحركة» في جهازه
- [ ] بيسرّع الحركة
- [ ] بيعمل الموقع داكن

الحركة الكتيرة بتتعب ناس، فبنقلّلها لو طلبوا.
