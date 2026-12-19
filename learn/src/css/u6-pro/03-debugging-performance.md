---
id: debugging-performance
type: lesson
title: تصحيح الـ CSS والأداء
summary: بتتعلّم تستخدم DevTools تلاقي ليه الستايل مش شغّال، وتحل أشهر المشاكل (specificity وz-index وflex overflow)، وتعمل صفحتك أسرع وأخف.
time: 26
level: متقدم
tags: devtools, debugging, z-index, stacking-context, overflow, performance, lazy, font-display
---

## 🧭 فكرة الدرس

كل مبرمج بيقع في اللحظة دي: كتبت `color: red` ومفيش حاجة حصلت. وبتقعد ٢٠ دقيقة تبص على نفس السطر. المشكلة غالباً مش «حظ وحش»، لكن **طريقة تفكير**: بدل ما تخمّن، **اسأل المتصفح**. المتصفح عارف بالظبط أنهي قاعدة اتطبّقت، وأنهي اتشطبت، وليه.

الدرس ده فيه جزئين: **(١)** إزاي تستخدم أدوات المطوّر (DevTools) كأنها أشعة سينية للصفحة، وتحل أشهر ١٠ مشاكل في CSS. **(٢)** إزاي تخلّي صفحتك **أسرع** بقواعد بسيطة. المهارتين دول هم اللي بيفرقوا المبتدئ عن المحترف.

> [!analogy] التشبيه
> المبتدئ لما العربية تقف بيفتح الكبوت ويبص على كل حاجة. المحترف بيوصّل **جهاز الكشف (scanner)** ويقرا كود العطل. الـ DevTools هو الـ scanner بتاع الويب.

## 🔬 ١) DevTools: الأساسيات

افتح أي صفحة، واضغط **F12** (أو **Ctrl+Shift+I**، أو كليك يمين على أي عنصر ← **Inspect**). هتلاقي ألواح، أهمها:

+ **Elements**: شجرة الـ HTML الحية. اضغط على أي عنصر تشوف الـ CSS بتاعه.
+ **Styles**: كل القواعد اللي طُبّقت على العنصر المحدد، **من الأقوى للأضعف**. القاعدة اللي **عليها خط** (مشطوبة بخط في النص) اتغلبت من قاعدة أقوى. ودي أول مكان تبص فيه لما حاجة «مش شغّالة».
+ **Computed**: القيمة **النهائية** لكل خاصية بعد ما كل حاجة اتحسبت. ولو ضغطت على السهم جنب الخاصية، بيورّيك **أنهي قاعدة** اللي كسبت.
+ **مخطط الـ Box Model**: رسمة ملوّنة (content / padding / border / margin) بالأرقام الفعلية. بتحل ٩٠٪ من لخبطة المسافات.
+ **Layout**: بتفعّل **طبقات توضيحية** فوق الصفحة لشبكات Grid وFlex (خطوط وأرقام الأعمدة).
+ **Device Toolbar** (**Ctrl+Shift+M**): بتجرّب الصفحة على مقاسات موبايل وتابلت من غير موبايل حقيقي.

وحيل مفيدة جداً:

+ **عدّل مباشرة**: غيّر أي قيمة في Styles وشوف النتيجة فوراً. التعديل مؤقت (بيضيع لما تعمل Refresh) فانسخ اللي نجح لملفك.
+ **علّم/شيل علّم** على الخاصية بالـ checkbox علشان تعرف مين السبب.
+ **`:hov`**: بتجبر حالة `:hover` أو `:focus` أو `:active` تفضل شغّالة علشان تعدّل ستايلها من غير ما تفضل واقف بالماوس.
+ **Console**: اكتب `$0` يرجّعلك آخر عنصر اخترته.

## 🕵️ ٢) الخطوات الثابتة لأي مشكلة

لما الستايل «مش شغّال»، امشي بالترتيب ده:

1. **اتأكد إن الملف اتحمّل**: لو الصفحة من غير أي ستايل، افتح تاب Network وشوف إن `style.css` جه (مش 404)، ومراجعة `href` صح.
2. **اضغط Inspect على العنصر**: هل القاعدة بتاعتك ظاهرة في Styles أصلاً؟
   - **مش ظاهرة** ← السلكتور غلط (غلطة كتابة؟ الكلاس مش بنفس الاسم؟).
   - **ظاهرة ومشطوبة** ← قاعدة تانية أقوى كسبت (specificity أو ترتيب).
   - **ظاهرة وفيها علامة تحذير ⚠** ← الخاصية أو القيمة غلط (غلطة إملائية أو وحدة ناقصة).
3. **اعمل Computed**: شوف القيمة الفعلية وأنهي قاعدة جابتها.
4. **اعزل المشكلة**: امسح (أو علّق) نص الـ CSS لحد ما تلاقي السطر السبب (**bisecting**).

الغلطات الأشهر اللي بتطلع من الخطوات دي:

| العَرَض | السبب الغالب | الحل |
|---|---|---|
| الخاصية مشطوبة | قاعدة أقوى (id أو أكتر من كلاس) | قلّل قوة اللي كسبت، مش تزوّد `!important` |
| علامة ⚠ جنب الخاصية | غلطة كتابة أو قيمة غير صالحة | صحّح الاسم (`height` مش `hieght`) |
| `font-size: 18` مبيشتغلش | **وحدة ناقصة** | `18px` |
| `width: 50%` مبتشتغلش | الأب مالوش عرض، أو العنصر `inline` | خلّي الأب معروف أو اعمل `display: block` |
| `z-index` مبيأثرش | العنصر **static** (من غير `position`) | حط `position: relative` |
| مسافة غريبة بين عنصرين | **margin collapse** أو مسافة سطر | `display: flow-root` أو `gap` |
| scroll أفقي في الصفحة | عنصر أعرض من الشاشة (`100vw` أو عنصر ثابت العرض) | `max-width: 100%`، وجرّب `* { outline: 1px solid red }` تعرف مين الزايد |
| نص مش بيقصّ في flex | `min-width: auto` على الـ flex item | `min-width: 0` |
| `height: 100%` مبتشتغلش | الأب مالوش ارتفاع | `min-height: 100vh` على الأعلى |
| الـ hover شغّال بس على الموبايل «لازق» | الموبايل مفيهوش hover حقيقي | `@media (hover: hover)` |

> [!tip] حيلة الـ outline الأحمر
> علشان تشوف حدود كل العناصر من غير ما تبوّظ التخطيط، اكتب مؤقتاً `* { outline: 1px solid red; }`. بيرسم مستطيل حوالين كل عنصر، من غير ما يزوّد حجمه (عكس `border`). وبتعرف فوراً مين اللي بيطلع برّه.

## 🥞 ٣) مشكلة z-index و Stacking Context

أكتر مشكلة بتحيّر: عنصر `z-index: 9999` ولسه تحت عنصر `z-index: 2`! السبب هو **Stacking Context** (سياق التكديس):

+ بعض الخصائص بتعمل «**طبقة معزولة**» حوالين العنصر: `position` (غير static) مع `z-index`، و`opacity` أقل من ١، و`transform`، و`filter`، و`isolation: isolate`.
+ لما عنصر يعمل stacking context، **كل أولاده بيتحسبوا جواه**: أي `z-index` جواه بيتقارن بس مع إخوته جوه نفس الطبقة، ومبيقدرش «يخرج» فوق عنصر برّه الطبقة.

```html
<header class="top">     ← z-index: 1  (طبقة)
  <div class="dropdown"> ← z-index: 9999 (جوه طبقة الهيدر)
</header>
<section class="hero">   ← z-index: 2  (طبقة تانية)
```

الـ `dropdown` بـ ٩٩٩٩، لكنه محبوس جوه طبقة الهيدر اللي رقمها ١. والـ `hero` رقمها ٢ فبيغطّي **الهيدر كله**، بما فيه القايمة! الحل: **ارفع الـ stacking context الأب** (`.top { z-index: 10 }`)، مش الابن.

ونصيحة: بدل ما تتبارى على أرقام ضخمة، اعمل **سلّم قليل** (`--z-header: 10; --z-modal: 100;`) وخلّي `isolation: isolate` على المكوّنات علشان مفيش واحد يسرّب لبرّه.

## 📐 ٤) مشكلة الـ overflow والـ flex

فلكس آيتم **مش بينكمش أقل من حجم محتواه** (لأن `min-width` الافتراضي `auto`). فلو جواه نص طويل من غير مسافات (أو `white-space: nowrap`)، الـ item بيفضل واسع ويزق باقي العناصر برّه الحاوية. الحل المعروف (أهم سطر في تقصير النص):

```css
.title {
  min-width: 0;            /* اسمح بالانكماش */
  overflow: hidden;
  text-overflow: ellipsis; /* ... في الآخر */
  white-space: nowrap;
}
```

الثلاثة مع بعض بيعملوا **تقصير النص بنقط** لسطر واحد. (و`min-width: 0` هي اللي بتنسيها الناس.) نفس الحاجة في Grid: `minmax(0, 1fr)` بدل `1fr` لو عمود بيكبر بزيادة.

## ⚡ ٥) أداء الـ CSS

أغلب تأخير الصفحات مش من الـ CSS (بيجي من الصور والـ JavaScript). لكن فيه قواعد بسيطة في الـ CSS بتفرق:

### حجم الملف ووقت التحميل
+ **الـ CSS بيوقف رسم الصفحة** لحد ما يتحمّل (render-blocking). فخلّيه صغير. **Minify** قبل النشر (شيل المسافات والتعليقات).
+ **متعملش `@import` متسلسل** داخل الـ CSS (ملف بيطلب ملف بيطلب ملف). استخدم `<link>` مباشرة، أو دمج الملفات.
+ لو الموقع كبير: **Critical CSS**: ستايل أول شاشة داخل `<style>` في الـ HTML، والباقي يتحمّل بعدين.

### الخطوط والصور
+ الخط المخصّص بيتأخر: استخدم **`font-display: swap`** في `@font-face` علشان النص يظهر بخط النظام فوراً وبعدين يتبدّل.
+ **حدّد أبعاد الصور** (`width` و`height` في الـ HTML، أو `aspect-ratio`) علشان الصفحة ما تتنطّطش وهي بتتحمّل (**CLS**).
+ الصور اللي تحت الشاشة: `loading="lazy"` في الـ HTML.

### الرسم والحركة
+ حرّك **`transform` و`opacity`** بس (اتعلمنا).
+ **`will-change: transform`** بتقول للمتصفح «هحرّك ده» فيجهّز له طبقة. استخدمها على قد الحاجة وللعناصر اللي هتتحرّك فعلاً (كتير منها بيستهلك ذاكرة).
+ **`content-visibility: auto`** على الأقسام الطويلة اللي تحت الشاشة: المتصفح مبيرسمهاش لحد ما المستخدم يقرّب منها، فالصفحة تفتح أسرع:

```css
.section {
  content-visibility: auto;
  contain-intrinsic-size: auto 600px;  /* ارتفاع تقديري */
}
```

### السلكتورز
+ السلكتورز عمرها ما كانت هي السبب غالباً، بس **تجنّب `*` الثقيلة** (غير الـ reset) والتداخل العميق. كلاس بسيط (زي BEM) سريع وواضح.

> [!note] قيّس قبل ما تحسّن
> لا تحسّن بالتخمين. افتح تاب **Lighthouse** في DevTools وشغّل تقرير: بيديك درجة وبيقولك بالظبط إيه اللي بيبطّئ صفحتك (حجم الصور؟ خطوط؟ CSS ما بيتستخدمش؟).

## 🛠️ جرّب بنفسك

:::try css title="صيّاد الأخطاء" h=340
فيه **٣ أخطاء** في الـ CSS ده. لقيهم وصلّحهم **من غير `!important`**:

1. عنوان `.title` المفروض لونه نيلي `#4f46e5`، لكنه أحمر (قاعدة أقوى كسبت).
2. الفقرة `.note` المفروض حجم خطها `18px`.
3. المربع `.box` المفروض ارتفاعه `100px` (في غلطة كتابة).
---html
<div id="page">
  <h1 class="title" id="t">عنوان الصفحة</h1>
</div>
<p class="note" id="n">ملاحظة</p>
<div class="box" id="b"></div>
---starter
#page .title { color: #dc2626; }
.title { color: #4f46e5; }

.note { font-size: 18; margin-top: 10px; }

.box {
  width: 100px;
  hieght: 100px;
  background: #22c55e;
}
---tests
لون العنوان نيلي :: colorIs('#t', 'color', '#4f46e5')
حجم خط الملاحظة 18px :: css('#n', 'font-size') === '18px'
ارتفاع المربع 100px :: Math.round(rect('#b').height) === 100 && Math.round(rect('#b').width) === 100
المربع لسه أخضر :: colorIs('#b', 'background-color', '#22c55e')
من غير !important :: !/!important/.test(src.css)
---solution
.title { color: #4f46e5; }

.note { font-size: 18px; margin-top: 10px; }

.box {
  width: 100px;
  height: 100px;
  background: #22c55e;
}
---hint
القاعدة `#page .title` أقوى بسبب الـ id، فاحذفها أو غيّرها. و`18` لازم يبقى `18px`. و`hieght` غلطة إملائية: `height`.
:::

:::try css title="القايمة اللي اتغطّت" h=340
القايمة `.dropdown` جوه الهيدر ورقمها `z-index: 9999`، لكنها بتتغطّى بالقسم `.hero` (رقمه ٢). المشكلة إن الهيدر نفسه طبقة رقمها ١. صلّحها **بتغيير رقم واحد** في الـ CSS (من غير ما تلمس القايمة):
---html
<header class="top" id="top">
  <div class="dropdown" id="dd">قايمة</div>
</header>
<section class="hero" id="hero">محتوى القسم الرئيسي</section>
---starter
.top {
  position: relative;
  z-index: 1;
  height: 48px;
  background: #1e293b;
  color: #fff;
}
.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 9999;
  width: 120px;
  height: 60px;
  background: #f59e0b;
}
.hero {
  position: relative;
  z-index: 2;
  height: 160px;
  background: #e2e8f0;
}
---tests
القايمة ظاهرة فوق القسم :: const r = rect('#dd'); const el = doc.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return el === $('#dd') || $('#dd').contains(el)
رقم القايمة لسه 9999 :: css('#dd', 'z-index') === '9999'
الهيدر رقمه أكبر من رقم القسم :: Number(css('#top', 'z-index')) > Number(css('#hero', 'z-index'))
---solution
.top {
  position: relative;
  z-index: 10;
  height: 48px;
  background: #1e293b;
  color: #fff;
}
.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 9999;
  width: 120px;
  height: 60px;
  background: #f59e0b;
}
.hero {
  position: relative;
  z-index: 2;
  height: 160px;
  background: #e2e8f0;
}
---hint
القايمة محبوسة جوه طبقة الهيدر (`z-index: 1`). ارفع رقم `.top` فوق رقم `.hero` (مثلاً ١٠).
:::

:::try css title="تقصير النص في flex" h=300
الصف `.row` عرضه ٢٦٠ بكسل، وفيه عنوان طويل وسعر. العنوان بيزق السعر برّه الصف. خلّي العنوان **يتقصّ بنقط (...)** والسعر يفضل جوه الصف:

1. على `.title`: `min-width: 0` و`overflow: hidden`.
2. `text-overflow: ellipsis` (و`white-space: nowrap` موجود).
---html
<div class="row" id="r">
  <div class="title" id="t">اسم المنتج طويل جداً جداً جداً جداً جداً</div>
  <div class="price" id="p">٢٩٩ ج</div>
</div>
---starter
.row {
  display: flex;
  gap: 12px;
  width: 260px;
  border: 1px solid #cbd5e1;
}
.title {
  white-space: nowrap;
}
.price {
  flex: none;
  font-weight: 700;
}
---tests
السعر جوه الصف :: rect('#p').right <= rect('#r').right + 1 && rect('#p').left >= rect('#r').left - 1
العنوان متقصّ بنقط :: css('#t', 'text-overflow') === 'ellipsis' && css('#t', 'overflow') === 'hidden'
العنوان بيقدر ينكمش :: css('#t', 'min-width') === '0px'
النص فعلاً أطول من مكانه :: $('#t').scrollWidth > $('#t').clientWidth
الصف مش بيطلع برّه :: $('#r').scrollWidth <= $('#r').clientWidth + 1
---solution
.row {
  display: flex;
  gap: 12px;
  width: 260px;
  border: 1px solid #cbd5e1;
}
.title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.price {
  flex: none;
  font-weight: 700;
}
---hint
الـ flex item مبينكمش أقل من محتواه لحد ما تكتب `min-width: 0`. وبعدها `overflow: hidden` و`text-overflow: ellipsis`.
:::

## 🔍 أخطاء شائعة

### ١) إضافة `!important` أول ما الستايل مش شغّال

بتحل المشكلة النهارده وتعمل عشرة بكره. الأول اعرف **ليه** القاعدة اتغلبت.

### ٢) تخمين من غير DevTools

افتح Inspect قبل ما تغيّر أي سطر.

### ٣) رفع z-index الابن بدل الأب

لو العنصر محبوس في stacking context، رقمه مبيفرقش خارجه.

### ٤) نسيان `min-width: 0` في flex

النص الطويل بيزق باقي العناصر برّه.

### ٥) تحسين الأداء من غير قياس

قيّس بـ Lighthouse الأول، وبعدين حسّن الحاجة اللي فعلاً بتبطّأ.

### ٦) `will-change` على كل حاجة

بتحجز ذاكرة لكل عنصر. استخدمها بحذر.

## ✅ ملخص

+ **افتح Inspect**: Styles (المشطوب اتغلب)، وComputed (القيمة النهائية)، وBox Model (المسافات).
+ التشخيص بالترتيب: الملف اتحمّل؟ ← القاعدة ظاهرة؟ ← مشطوبة؟ ← ⚠؟ ← عزل بالتعليق.
+ **متزوّدش `!important`**: صلّح الـ specificity أو الترتيب.
+ **z-index** بيتقارن جوه نفس الـ stacking context بس: ارفع الأب.
+ **`min-width: 0`** + `overflow: hidden` + `text-overflow: ellipsis` لتقصير النص في flex.
+ الأداء: CSS صغير، `font-display: swap`، أبعاد الصور، `lazy`، `transform`/`opacity`، `content-visibility: auto`.
+ **قيّس بـ Lighthouse** قبل ما تحسّن.

## quiz

### في تاب Styles في DevTools، إيه معنى إن القاعدة عليها خط (مشطوبة)؟
- [ ] فيها غلطة كتابة
- [x] قاعدة تانية أقوى (أو لاحقة) كسبت وبطلت تتطبّق
- [ ] الخاصية مش مدعومة
- [ ] القاعدة اتحذفت

الخاصية اللي عليها ⚠ هي اللي فيها غلطة.

### ليه `font-size: 18` من غير وحدة مبتشتغلش؟
- [ ] لأن 18 رقم كبير
- [x] لأن CSS محتاجة وحدة (`px` أو `rem`...) ما عدا القيمة صفر
- [ ] لأن الخاصية غلط
- [ ] بتشتغل بس على الموبايل

لازم تكتب `18px`.

### عنصر `z-index: 9999` وبرضو تحت عنصر `z-index: 2`. الاحتمال الأكبر؟
- [ ] الرقم كبير جداً
- [x] العنصر محبوس جوه stacking context لأب رقمه أقل من رقم العنصر التاني
- [ ] z-index مبتشتغلش
- [ ] لازم نستخدم `!important`

الحل إنك ترفع رقم الأب مش الابن.

### إيه السطر اللي بيخلّي نص طويل في flex item يتقصّ بدل ما يزق باقي العناصر؟
- [ ] `width: 100%`
- [x] `min-width: 0` مع `overflow: hidden` و`text-overflow: ellipsis`
- [ ] `flex-wrap: wrap` بس
- [ ] `display: block`

الـ flex item بيفضل في حجم محتواه لحد ما تحط `min-width: 0`.

### أنهي واحدة فيهم بتحسّن أداء تحميل الصفحة؟
- [ ] استخدام `@import` متسلسل
- [ ] `will-change` على كل عنصر
- [x] `font-display: swap` وتحديد أبعاد الصور و`loading="lazy"` للصور اللي تحت الشاشة
- [ ] كتابة CSS أطول

وقيّس بـ Lighthouse قبل أي تحسين.
