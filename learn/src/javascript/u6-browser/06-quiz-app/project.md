---
id: quiz-app
type: project
title: تحدّي الويب (كويز)
summary: لعبة كويز كاملة في ١٢ خطوة: أسئلة من بيانات، تصحيح فوري، نقاط وشريط تقدّم، شاشة نتيجة، خلط عشوائي، مؤقّت لكل سؤال، كيبورد، أفضل نتيجة محفوظة ومراجعة الأخطاء.
time: 120
level: متقدم
tags: javascript, dom, timers, keyboard, localstorage, game, accessibility
---

## about

هتبني **تحدّي الويب**: كويز من ٨ أسئلة عن HTML وCSS وJavaScript. اللعبة بتسألك، بتصحّح إجابتك فوراً، بتحسب نقاطك، وفي الآخر بتقولك نتيجتك وبتراجع معاك الأسئلة اللي غلطت فيها.

هيكون فيه:

- **أسئلة من بيانات**: مصفوفة كائنات، والـ HTML بيتبني منها.
- **تصحيح فوري**: الصح بيتلوّن أخضر، والغلط أحمر، وبتظهرلك الإجابة الصح.
- **نقاط وشريط تقدّم** وعدّاد «سؤال ٣ من ٨».
- **شاشة نتيجة** برسالة بتختلف حسب مستواك، وزرار «ابدأ من الأول».
- **خلط عشوائي** للأسئلة والإجابات (خوارزمية Fisher–Yates) علشان كل جولة تبقى جديدة.
- **مؤقّت ١٥ ثانية** لكل سؤال: لو خلص الوقت السؤال بيتقفل.
- **تحكّم بالكيبورد**: الأرقام ١–٤ للإجابة، وEnter للتالي (وبيشتغل حتى بالكيبورد العربي).
- **أفضل نتيجة محفوظة** في المتصفح.
- **مراجعة الأخطاء** في الآخر، وإتاحة لقارئ الشاشة وتقليل الحركة.

بعد المشروع ده هتكون فاهم **دورة حياة أي لعبة أو تطبيق تفاعلي**: حالة (state)، عرض (render)، أحداث، وتوقيت.

## skills

- تمثيل الأسئلة كبيانات وبناء الواجهة منها بـ `createElement` و`textContent`
- **Event Delegation** و`closest` للأزرار اللي بتتبني من جديد
- إدارة الحالة: `index` و`score` و`locked` و`order`
- خوارزمية **Fisher–Yates** والفرق بينها وبين `sort` العشوائي
- `setInterval` و`clearInterval` وإيقاف المؤقّت بشكل صح
- أحداث الكيبورد بـ `e.code` وتجاهل اختصارات المتصفح
- `localStorage` مع `try/catch` والتحقق من القيمة المخزّنة
- إتاحة الوصول: `aria-live` وتقليل الحركة `prefers-reduced-motion`

## step: هيكل الصفحة

نبدأ بـ HTML. هنكتب الصفحة بـ **سؤال واحد وأربع إجابات «مثال»** علشان نشوفهم وننسّقهم بالـ CSS، وبعدين JavaScript هو اللي هيبنيهم من البيانات:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تحدّي الويب | X Code</title>
</head>
<body>
  <main class="quiz">
    <header class="quiz__top">
      <h1 class="quiz__title">🧠 تحدّي الويب</h1>
    </header>

    <section id="game">
      <div class="progress" aria-hidden="true">
        <div class="progress__bar" id="bar"></div>
      </div>

      <div class="meta">
        <span id="counter">سؤال 1 من 8</span>
        <span id="score">النقاط: 0</span>
      </div>

      <h2 class="question" id="question">HTML بتعمل إيه في الصفحة؟</h2>

      <div class="options" id="options">
        <button class="option" type="button">بتبني هيكلها</button>
        <button class="option" type="button">بتلوّنها</button>
        <button class="option" type="button">بتحرّكها</button>
        <button class="option" type="button">بتخزّن بياناتها</button>
      </div>

      <p class="feedback" id="feedback"></p>

      <button class="btn" id="next" type="button" disabled>
        السؤال التالي
      </button>
    </section>
  </main>
</body>
</html>
```

- الصفحة فيها **قسمين** هنبدّل بينهم بعدين: `section#game` (اللعبة) وشاشة النتيجة (هنضيفها بعد شوية).
- **`aria-hidden="true"`** على شريط التقدّم: هو زخرفة بصرية، والعدّاد النصي «سؤال ١ من ٨» هو اللي بيوصل المعلومة لقارئ الشاشة.
- الإجابات **`button`** حقيقية بـ `type="button"`: بتتحرك بالكيبورد (Tab وEnter) من غير أي كود.
- زرار «السؤال التالي» **`disabled`** من الأول: مينفعش تعدّي قبل ما تجاوب.
- الـ ids (`bar` و`counter` و`score` و`question` و`options` و`feedback` و`next`) هي اللي JavaScript هتمسك بيها.

:::tests
الملف HTML كامل: DOCTYPE وlang وdir وviewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان للصفحة :: txt('title').length >= 3
العنوان h1 جوه الهيدر :: !!$('main.quiz > header.quiz__top > h1.quiz__title') && txt('.quiz__title').length >= 4
شريط التقدّم: progress وجواه bar :: !!$('#game > .progress > .progress__bar#bar')
سطر المعلومات: عدّاد ونقاط فيهم أرقام :: !!$('#game > .meta > #counter') && !!$('#game > .meta > #score') && /\d/.test(txt('#counter')) && /\d/.test(txt('#score'))
السؤال في h2 :: !!$('#game > h2.question#question') && txt('#question').length >= 8
٤ إجابات أزرار من نوع button :: $$('#game > #options.options > button.option[type="button"]').length === 4 && $$('#options .option').every(b => b.textContent.trim().length >= 2)
مكان رسالة التصحيح (feedback) :: !!$('#game > p.feedback#feedback')
زرار التالي معطّل من الأول :: !!$('#game > button.btn#next[type="button"]') && $('#next').disabled === true && txt('#next').length >= 5
:::
:::hint
`main.quiz` فيها `header.quiz__top` (فيه `h1`) و`section#game`: جواه `div.progress > div.progress__bar#bar` و`div.meta` (فيه `span#counter` و`span#score`) و`h2#question` و`div.options#options` (٤ أزرار `button.option`) و`p#feedback` و`button.btn#next` عليه `disabled`.
:::

## step: ربط CSS وتنسيق الكارت والشريط

اربط `style.css` في الـ `head`:

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css` اكتب الأساسيات: الخلفية الغامقة والكارت وشريط التقدّم وسطر المعلومات:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 0;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  background: #0f172a;
  color: #e2e8f0;
  line-height: 1.6;
}

.quiz {
  width: min(92vw, 560px);
  margin: 0 auto;
  padding: 24px;
  background: #1e293b;
  border-radius: 22px;
  box-shadow: 0 20px 50px rgb(0 0 0 / 0.4);
}

.quiz__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 18px;
}

.quiz__title {
  margin: 0;
  font-size: 1.5rem;
}

.progress {
  height: 8px;
  background: #334155;
  border-radius: 99px;
  overflow: hidden;
}

.progress__bar {
  width: 12.5%;
  height: 100%;
  background: #f59e0b;
  border-radius: inherit;
  transition: width 0.3s ease;
}

.meta {
  display: flex;
  justify-content: space-between;
  margin: 12px 0 20px;
  font-size: 0.95rem;
  color: #94a3b8;
}

.question {
  margin: 0 0 18px;
  font-size: 1.35rem;
  line-height: 1.5;
}
```

- **`.quiz`**: كارت بعرض `min(92vw, 560px)`: على الموبايل ياخد ٩٢٪ من الشاشة، وعلى الكمبيوتر مبيزيدش عن ٥٦٠px، من غير media queries.
- **`.quiz__top`** فيها `flex-wrap: wrap`: لو العنوان وأفضل نتيجة (هنضيفها بعدين) مجوش في سطر، واحد ينزل تحت بدل ما يخرج من الكارت.
- **شريط التقدّم**: مسار رفيع `overflow: hidden` والشريط جواه بـ `border-radius: inherit` (بياخد نفس تدوير المسار). العرض `12.5%` مؤقّت (سؤال ١ من ٨)، وJavaScript هتغيّره.
- في العربي **الشريط بيبدأ من اليمين** تلقائياً لأن الاتجاه RTL.
- **`.meta`** صف بـ `justify-content: space-between`: العدّاد في اليمين والنقاط في الشمال (والمؤقّت هيتحط في النص).

:::tests
ملف style.css مربوط في الـ head :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && [...doc.styleSheets].length >= 1
خلفية الصفحة كحلي غامق والنص فاتح :: colorIs('body', 'background-color', '#0f172a') && colorIs('body', 'color', '#e2e8f0')
الكارت متوسّط وعرضه لحد 560px :: colorIs('.quiz', 'background-color', '#1e293b') && rect('.quiz').width <= 560 && rect('.quiz').width >= 400 && Math.abs((rect('.quiz').left + rect('.quiz').right) / 2 - win.innerWidth / 2) < 2
الكارت مدوّر وبظل :: parseFloat(css('.quiz', 'border-radius')) >= 16 && css('.quiz', 'box-shadow') !== 'none'
الهيدر صف مرن والعنوان في أول اليمين :: css('.quiz__top', 'display') === 'flex' && css('.quiz__top', 'justify-content') === 'space-between' && parseFloat(css('.quiz__title', 'font-size')) >= 20 && Math.abs(rect('.quiz__title').right - rect('.quiz__top').right) < 2
شريط التقدّم: مسار رفيع مدوّر :: colorIs('.progress', 'background-color', '#334155') && rect('.progress').height >= 6 && rect('.progress').height <= 12 && css('.progress', 'overflow') === 'hidden'
الشريط الأصفر بيملى حوالي ١٢٪ من ناحية اليمين :: colorIs('.progress__bar', 'background-color', '#f59e0b') && Math.abs(rect('#bar').width / rect('.progress').width - 0.125) < 0.02 && Math.abs(rect('#bar').right - rect('.progress').right) < 2
سطر المعلومات: العدّاد يمين والنقاط شمال :: css('.meta', 'display') === 'flex' && css('.meta', 'justify-content') === 'space-between' && rect('#counter').left > rect('#score').left && colorIs('.meta', 'color', '#94a3b8')
السؤال بخط كبير ومسافة تحته :: parseFloat(css('.question', 'font-size')) >= 20 && parseFloat(css('.question', 'margin-bottom')) >= 12
مفيش تمرير أفقي على الموبايل @320 :: doc.documentElement.scrollWidth <= 320 && rect('.quiz').right <= 320 && rect('.quiz').left >= 0
:::
:::hint
`.quiz { width: min(92vw, 560px); margin: 0 auto; padding: 24px; background: #1e293b; border-radius: 22px; }` و`.progress { height: 8px; background: #334155; overflow: hidden; }` و`.progress__bar { width: 12.5%; height: 100%; background: #f59e0b; }` و`.meta { display: flex; justify-content: space-between; }`.
:::

## step: تنسيق الإجابات والحالات

دلوقتي الجزء الأهم بصرياً: **الإجابات** وحالاتها (عادي، hover، صح، غلط)، وزرار التالي:

```css
.options {
  display: grid;
  gap: 10px;
}

.option {
  width: 100%;
  min-height: 52px;
  padding: 12px 16px;
  font: inherit;
  text-align: start;
  color: #f1f5f9;
  background: #334155;
  border: 2px solid transparent;
  border-radius: 14px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s, transform 0.1s;
}

.option:hover:not(:disabled) {
  background: #3f4f68;
  border-color: #f59e0b;
}

.option:focus-visible {
  outline: 3px solid #fbbf24;
  outline-offset: 2px;
}

.option:active:not(:disabled) {
  transform: scale(0.98);
}

.option:disabled {
  cursor: default;
}

.option.is-correct {
  background: #166534;
  border-color: #4ade80;
  color: #fff;
}

.option.is-wrong {
  background: #991b1b;
  border-color: #f87171;
  color: #fff;
}

.feedback {
  min-height: 1.6em;
  margin: 14px 0 0;
  font-weight: 700;
}

.btn {
  display: block;
  width: 100%;
  min-height: 48px;
  margin-top: 16px;
  padding: 0 20px;
  font: inherit;
  font-weight: 700;
  color: #0f172a;
  background: #f59e0b;
  border: 0;
  border-radius: 14px;
  cursor: pointer;
  transition: background 0.2s, opacity 0.2s;
}

.btn:hover:not(:disabled) {
  background: #fbbf24;
}

.btn:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

- **`.options`** في `grid` بمسافة `10px`: إجابة تحت إجابة، كل واحدة بعرض الكارت.
- **`font: inherit`** على الزرار: الأزرار مبترثش الخط من الصفحة تلقائياً.
- **`text-align: start`**: النص يبدأ من ناحية القراءة (يمين في العربي).
- **`:hover:not(:disabled)`**: التأثير بيظهر بس على الأزرار الشغالة. بعد الإجابة هنقفل الأزرار، فمنعمل hover على حاجة اتقفلت.
- **`:focus-visible`**: حلقة واضحة لمستخدم الكيبورد.
- **`.is-correct` و`.is-wrong`**: كلاسات JavaScript هتضيفها بعد الإجابة. لاحظ إن الأخضر والأحمر مكتوبين كمان بـ **حدّ** بلون مختلف، علشان اللي مش بيفرّق الألوان يلاقي فرق تاني.
- **`.feedback { min-height }`**: بنحجز مكان الرسالة من البداية علشان الصفحة **متنططش** لما الرسالة تظهر.
- **`.btn:disabled`**: الزرار المعطّل باهت (`opacity`) وشكل المؤشر «ممنوع».

:::tests
الإجابات في grid بمسافات :: css('.options', 'display') === 'grid' && parseFloat(css('.options', 'row-gap')) >= 8
الزرار ياخد العرض كله وارتفاعه مريح :: rect('.option').width >= rect('.options').width - 2 && rect('.option').height >= 48 && parseFloat(css('.option', 'border-radius')) >= 12
لون الإجابة وخطها :: colorIs('.option', 'background-color', '#334155') && colorIs('.option', 'color', '#f1f5f9') && css('.option', 'font-family') === css('body', 'font-family') && css('.option', 'text-align') === 'start'
الإجابة الصح خضرا والغلط حمرا :: const st = doc.createElement('style'); st.textContent = '*, *::before, *::after { transition: none !important; }'; doc.head.appendChild(st); const b = $('.option'); b.classList.add('is-correct'); const ok = colorIs('.option', 'background-color', '#166534') && colorIs('.option', 'color', '#ffffff'); b.classList.remove('is-correct'); b.classList.add('is-wrong'); const bad = colorIs('.option', 'background-color', '#991b1b'); b.classList.remove('is-wrong'); return ok && bad;
hover وfocus-visible وdisabled للإجابات :: /\.option:hover/.test(src.css) && /\.option:focus-visible/.test(src.css) && /\.option:disabled/.test(src.css)
مكان رسالة التصحيح محجوز :: parseFloat(css('.feedback', 'min-height')) >= 20
زرار التالي أصفر وعرضه كامل :: colorIs('#next', 'background-color', '#f59e0b') && colorIs('#next', 'color', '#0f172a') && rect('#next').width >= rect('.options').width - 2 && rect('#next').height >= 44
الزرار المعطّل باهت وفيه focus-visible :: const st = doc.createElement('style'); st.textContent = '*, *::before, *::after { transition: none !important; }'; doc.head.appendChild(st); return $('#next').disabled === true && parseFloat(css('#next', 'opacity')) < 0.6 && /\.btn:focus-visible/.test(src.css);
الإجابات جوه الكارت على الموبايل @320 :: return doc.documentElement.scrollWidth <= 320 && $$('.option').every(b => { const r = b.getBoundingClientRect(); return r.right <= 320 && r.left >= 0; });
:::
:::hint
`.options { display: grid; gap: 10px; }` و`.option { width: 100%; min-height: 52px; font: inherit; text-align: start; background: #334155; color: #f1f5f9; border-radius: 14px; }` و`.is-correct { background: #166534; color: #fff; }` و`.is-wrong { background: #991b1b; color: #fff; }` و`.btn { background: #f59e0b; color: #0f172a; width: 100%; }`.
:::

## step: الأسئلة كبيانات وعرض السؤال

دلوقتي JavaScript، و**أهم قرار في المشروع**: الأسئلة **مش** في الـ HTML، الأسئلة **بيانات**، والـ HTML بيتبني منها. أولاً امسح الـ `h2` المثال والأزرار الأربعة من `index.html` (خلّي الـ `h2` والـ `div.options` فاضيين) واربط `script.js` في آخر الـ body:

```html
      <h2 class="question" id="question"></h2>
```

```html
  <script src="script.js"></script>
```

وفي `script.js` اكتب الأسئلة والحالة ودالة `showQuestion`:

```js
// ===== العناصر =====
const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");

// ===== الأسئلة (بيانات) =====
const QUESTIONS = [
  {
    text: "HTML بتعمل إيه في الصفحة؟",
    options: ["بتبني هيكلها", "بتلوّنها", "بتحرّكها", "بتخزّن بياناتها"],
    answer: "بتبني هيكلها",
  },
  {
    text: "أنهي وسم بيعمل أكبر عنوان في الصفحة؟",
    options: ["<h1>", "<h6>", "<head>", "<title>"],
    answer: "<h1>",
  },
  {
    text: "أنهي خاصية CSS بتغيّر لون الخلفية؟",
    options: ["background-color", "color", "font-color", "border-color"],
    answer: "background-color",
  },
  {
    text: "إيه نوع القيمة true في JavaScript؟",
    options: ["boolean", "string", "number", "object"],
    answer: "boolean",
  },
  {
    text: "أنهي دالة بتضيف عنصر في آخر المصفوفة؟",
    options: ["push", "pop", "shift", "slice"],
    answer: "push",
  },
  {
    text: "أنهي مقارنة بتفحص القيمة والنوع معاً؟",
    options: ["===", "==", "=", "!="],
    answer: "===",
  },
  {
    text: "في CSS، بنختار العنصر اللي له id بإيه؟",
    options: ["علامة #", "علامة .", "علامة *", "علامة &"],
    answer: "علامة #",
  },
  {
    text: "إيه اللي بيحفظ بيانات في المتصفح حتى بعد قفل الصفحة؟",
    options: ["localStorage", "let", "console.log", "alert"],
    answer: "localStorage",
  },
];

// ===== الحالة =====
let order = QUESTIONS;
let index = 0;

// ===== الدوال =====
function showQuestion() {
  const q = order[index];
  questionEl.textContent = q.text;
  optionsEl.replaceChildren();
  q.options.forEach((text) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.textContent = text;
    optionsEl.append(btn);
  });
}

// ===== التشغيل =====
showQuestion();
```

- كل سؤال كائن: **`text`** (نص السؤال) و**`options`** (٤ اختيارات) و**`answer`** (الإجابة الصح).
- الإجابة الصح مخزّنة **كنص** (مش رقم مكان في المصفوفة): علشان لما نخلط الإجابات في الخطوة ٨ تفضل صح من غير أي حساب.
- **`order`** هي قايمة الأسئلة اللي بنلعب بيها دلوقتي (حالياً هي `QUESTIONS` نفسها)، و**`index`** هو رقم السؤال الحالي. الفصل ده بيخلّينا نخلط من غير ما نلمس الأصل.
- **`showQuestion()`** بتكتب السؤال و**بتبني** الأزرار من جديد. **`replaceChildren()`** بتفضّي الحاوية الأول، فاستدعاءها أكتر من مرة مش بيزوّد أزرار.
- **`textContent`** (مش `innerHTML`): لاحظ إن فيه سؤال إجاباته فيها `<h1>` و`<title>`. بـ `textContent` بتظهر كنص زي ما هي، ومفيش أي نص من البيانات ممكن يتنفّذ كـ HTML.
- آخر الملف: نداء `showQuestion()` بيرسم أول سؤال.

:::tests
script.js مربوط في آخر الـ body :: /<script[^>]+src=["']script\.js["'][^>]*>\s*<\/script>\s*<\/body>/i.test(src.main)
مفيش أخطاء في الـ console :: errors.length === 0
الإجابات اتشالت من الـ HTML وبتتبني بالـ JavaScript :: !/<button[^>]+class="option"/.test(src.main) && $$('#options > button.option').length === 4
QUESTIONS مصفوفة أسئلة كاملة :: ev('Array.isArray(QUESTIONS) && QUESTIONS.length >= 6 && QUESTIONS.every(q => typeof q.text === "string" && q.text.length > 5 && Array.isArray(q.options) && q.options.length === 4 && new Set(q.options).size === 4 && q.options.includes(q.answer))')
الأسئلة مش مكررة :: ev('new Set(QUESTIONS.map(q => q.text)).size') === ev('QUESTIONS.length')
السؤال الأول معروض :: txt('#question') === ev('QUESTIONS[0].text')
الإجابات معروضة بالترتيب :: $$('#options > .option').map(b => b.textContent).join('|') === ev('QUESTIONS[0].options.join("|")')
showQuestion بتبدّل السؤال مش بتزوّد عليه :: ev('index = 3; showQuestion(); showQuestion()'); const ok = txt('#question') === ev('QUESTIONS[3].text') && $$('#options > .option').length === 4; ev('index = 0; showQuestion()'); return ok;
النص بيتعرض كنص مش HTML :: ev('order = [{ text: "<b>س</b>", options: ["<i>1</i>", "2", "3", "4"], answer: "2" }]; index = 0; showQuestion()'); const ok = txt('#question') === '<b>س</b>' && !$('#question b') && $('.option').textContent === '<i>1</i>' && !$('.option i'); ev('order = QUESTIONS; index = 0; showQuestion()'); return ok;
:::
:::hint
`const QUESTIONS = [{ text: "...", options: ["...", "...", "...", "..."], answer: "..." }, ...]` ثم `let order = QUESTIONS; let index = 0;` ودالة `showQuestion()` بتعمل `optionsEl.replaceChildren()` وبتعمل `forEach` على `q.options` لكل واحد `button` بـ `className = "option"` و`textContent`.
:::

## step: اختيار الإجابة

هنا قلب اللعبة: لما المستخدم يختار إجابة، نقارنها بالصح، نلوّن، ونقفل السؤال. أولاً العناصر والحالة:

```js
const feedbackEl = document.querySelector("#feedback");
const nextBtn = document.querySelector("#next");
```

```js
let locked = false;
```

وبعد `showQuestion` اكتب دالة **`answer(choice)`**:

```js
function answer(choice) {
  if (locked) return;
  locked = true;
  const q = order[index];
  const isRight = choice === q.answer;
  [...optionsEl.children].forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === q.answer) {
      btn.classList.add("is-correct");
    } else if (btn.textContent === choice) {
      btn.classList.add("is-wrong");
    }
  });
  feedbackEl.textContent = isRight
    ? "✅ إجابة صح!"
    : "❌ للأسف غلط. الصح: " + q.answer;
  nextBtn.disabled = false;
}
```

وفي آخر الملف (قبل نداء `showQuestion()`) اسمع للضغط **على الحاوية** مش على كل زرار:

```js
// ===== الأحداث =====
optionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".option");
  if (btn) answer(btn.textContent);
});
```

- **`locked`** بتمنع الإجابة مرتين: أول سطر في الدالة `if (locked) return;`. من غيرها المستخدم يضغط على كل الإجابات ويعرف الصح بالتجربة.
- **`choice === q.answer`**: مقارنة نصين بالظبط (علشان كده خزّنّا الإجابة كنص).
- **`[...optionsEl.children]`**: `children` مش مصفوفة، فالـ spread بيحوّلها علشان نستخدم `forEach`. الصح بيتلوّن دايماً (حتى لو غلطت، علشان تتعلّم)، والغلط اللي اخترته بيتلوّن أحمر.
- **`btn.disabled = true`** على كل الأزرار: بتقفلهم وبتشغّل الستايل المعطّل.
- **Event Delegation**: بنسمع على `optionsEl` مرة واحدة، و`e.target.closest(".option")` بتجيب الزرار اللي اتضغط (أو `null` لو الضغطة بره الأزرار). ده مهم لأن الأزرار **بتتمسح وبتتبني** مع كل سؤال.
- الدالة بتاخد **`choice` كنص** مش عنصر زرار. ده هيفيدنا لاحقاً: الكيبورد والمؤقّت هيناديوها من غير أي زرار.

:::tests
فيه دالة answer ومتغير locked :: ev('typeof answer === "function" && typeof locked === "boolean"')
الضغط على إجابة صح بيلوّنها أخضر ويقول ✅ :: ev('locked = false; feedbackEl.textContent = ""; index = 0; showQuestion()'); const right = ev('order[0].answer'); $$('.option').find(b => b.textContent === right).click(); return $$('.option.is-correct').length === 1 && $$('.option.is-correct')[0].textContent === right && $$('.option.is-wrong').length === 0 && txt('#feedback').includes('✅');
الإجابة الغلط بتتلوّن أحمر والصح بتظهر أخضر :: ev('locked = false; feedbackEl.textContent = ""; index = 0; showQuestion()'); const q = ev('order[0]'); const wrong = q.options.find(o => o !== q.answer); $$('.option').find(b => b.textContent === wrong).click(); return $$('.option.is-wrong').length === 1 && $$('.option.is-wrong')[0].textContent === wrong && $$('.option.is-correct')[0].textContent === q.answer && txt('#feedback').includes('❌') && txt('#feedback').includes(q.answer);
بعد الإجابة كل الأزرار تتقفل وزرار التالي يتفتح :: ev('locked = false; index = 0; showQuestion()'); $$('.option')[0].click(); return $$('.option').every(b => b.disabled) && ev('locked') === true && $('#next').disabled === false;
مينفعش تجاوب مرتين :: ev('locked = false; feedbackEl.textContent = ""; index = 0; showQuestion()'); const right = ev('order[0].answer'); $$('.option').find(b => b.textContent === right).click(); ev('answer(order[0].options.find(o => o !== order[0].answer))'); return $$('.option.is-wrong').length === 0 && txt('#feedback').includes('✅');
الأحداث بالتفويض على الحاوية مش على كل زرار :: /optionsEl\.addEventListener\(\s*["']click["']/.test(src.js) && /\.closest\(/.test(src.js) && !/btn\.addEventListener/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function answer(choice) { if (locked) return; locked = true; const q = order[index]; const isRight = choice === q.answer; ... }` جواها `[...optionsEl.children].forEach(...)` بتقفل كل زرار وتضيف `is-correct` للصح و`is-wrong` للي اتختار. والحدث: `optionsEl.addEventListener("click", (e) => { const btn = e.target.closest(".option"); if (btn) answer(btn.textContent); });`
:::

## step: السؤال التالي والنقاط وشريط التقدّم

دلوقتي اللعبة تتحرك: نحسب النقاط، نحدّث العدّاد والشريط، وزرار «التالي» ينقلنا للسؤال اللي بعده. العناصر والحالة والدالة اللي بتحدّث الشاشة:

```js
const counterEl = document.querySelector("#counter");
const scoreEl = document.querySelector("#score");
const barEl = document.querySelector("#bar");
```

```js
let score = 0;
```

```js
function updateStatus() {
  counterEl.textContent = "سؤال " + (index + 1) + " من " + order.length;
  scoreEl.textContent = "النقاط: " + score;
  barEl.style.width = ((index + 1) / order.length) * 100 + "%";
}
```

في آخر `showQuestion` (قبل `}`) ضيف **تصفير** حالة السؤال الجديد:

```js
  locked = false;
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  updateStatus();
```

وفي `answer`، بعد سطر `const isRight`، زوّد النقطة وحدّث الشاشة:

```js
  if (isRight) score += 1;
  updateStatus();
```

وفي الأحداث، زرار التالي:

```js
nextBtn.addEventListener("click", () => {
  if (index === order.length - 1) {
    questionEl.textContent = "خلصت! نقاطك: " + score + " من " + order.length;
    optionsEl.replaceChildren();
    nextBtn.disabled = true;
    return;
  }
  index += 1;
  showQuestion();
});
```

- **`updateStatus()`** بتكتب العدّاد والنقاط وعرض الشريط **كلهم من الحالة** (`index` و`score`). نفس فكرة `render()`: الشاشة بتعكس البيانات.
- عرض الشريط `(index + 1) / order.length * 100` بالمئة: السؤال الأخير يملّي الشريط ١٠٠٪.
- **التصفير في `showQuestion`**: كل سؤال جديد يبدأ بـ `locked = false` ورسالة فاضية وزرار «التالي» معطّل.
- أول `if` في زرار التالي **مؤقّتة**: لما نوصل لآخر سؤال بنعرض رسالة بسيطة بدل ما `order[index]` تبقى `undefined` وتحصل مشكلة. هنستبدلها بشاشة نتيجة حقيقية في الخطوة الجاية.

:::tests
العدّاد والنقاط بيتحدّثوا من الحالة :: ev('index = 0; score = 0; showQuestion()'); return txt('#counter') === 'سؤال 1 من ' + ev('order.length') && txt('#score') === 'النقاط: 0';
شريط التقدّم بيمشي مع السؤال :: ev('index = 3; score = 0; showQuestion()'); const w = parseFloat($('#bar').style.width); const expected = 400 / ev('order.length'); ev('index = 0; showQuestion()'); return Math.abs(w - expected) < 0.5;
الإجابة الصح بتزوّد نقطة :: ev('index = 0; score = 0; showQuestion()'); const right = ev('order[0].answer'); $$('.option').find(b => b.textContent === right).click(); return ev('score') === 1 && txt('#score') === 'النقاط: 1';
الغلط مبيزوّدش نقطة :: ev('index = 0; score = 0; showQuestion()'); const q = ev('order[0]'); const wrong = q.options.find(o => o !== q.answer); $$('.option').find(b => b.textContent === wrong).click(); return ev('score') === 0 && txt('#score') === 'النقاط: 0';
التالي بينقل للسؤال اللي بعده وبينضّف الحالة :: ev('index = 0; score = 0; showQuestion()'); $$('.option')[0].click(); $('#next').click(); return txt('#question') === ev('order[1].text') && txt('#counter') === 'سؤال 2 من ' + ev('order.length') && txt('#feedback') === '' && $('#next').disabled === true && $$('.option.is-correct, .option.is-wrong').length === 0 && $$('.option').every(b => !b.disabled);
في آخر سؤال بيظهر ختام مؤقّت بالنقاط :: ev('index = order.length - 1; score = 5; showQuestion()'); const q = ev('order[index]'); const wrong = q.options.find(o => o !== q.answer); $$('.option').find(b => b.textContent === wrong).click(); $('#next').click(); const n = ev('order.length'); const ok = txt('#question').includes('خلصت') && txt('#question').includes('5 من ' + n) && $$('.option').length === 0; ev('index = 0; score = 0; showQuestion()'); return ok;
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function updateStatus() { counterEl.textContent = "سؤال " + (index + 1) + " من " + order.length; scoreEl.textContent = "النقاط: " + score; barEl.style.width = ((index + 1) / order.length) * 100 + "%"; }` وزرار التالي: `if (index === order.length - 1) { ... return; } index += 1; showQuestion();`
:::

## step: شاشة النتيجة وإعادة اللعب

نستبدل الختام المؤقّت بـ **شاشة نتيجة** حقيقية. أولاً الـ HTML: قسم النتيجة (مخفي بـ `hidden`) بعد `section#game`:

```html
    <section class="result" id="result" hidden>
      <h2 class="result__title">النتيجة</h2>
      <p class="result__score" id="result-score">0 من 8</p>
      <p class="result__msg" id="result-msg"></p>
      <button class="btn" id="restart" type="button">
        ابدأ من الأول
      </button>
    </section>
```

وفي `style.css`:

```css
[hidden] {
  display: none !important;
}

.result {
  text-align: center;
}

.result__title {
  margin: 0 0 8px;
}

.result__score {
  margin: 0;
  font-size: 3rem;
  font-weight: 800;
  color: #f59e0b;
}

.result__msg {
  margin: 8px 0 20px;
  font-size: 1.1rem;
}
```

وفي `script.js`: العناصر الجديدة:

```js
const gameEl = document.querySelector("#game");
const resultEl = document.querySelector("#result");
const resultScoreEl = document.querySelector("#result-score");
const resultMsgEl = document.querySelector("#result-msg");
const restartBtn = document.querySelector("#restart");
```

في `showQuestion` (قبل `}`) خلّي زرار التالي يتغيّر في آخر سؤال:

```js
  nextBtn.textContent =
    index === order.length - 1 ? "شوف النتيجة" : "السؤال التالي";
```

ودوال النتيجة والبداية (بعد `answer`):

```js
function resultMessage(percent) {
  if (percent === 100) return "🏆 ممتاز! كل الإجابات صح";
  if (percent >= 70) return "👏 كويس جداً";
  if (percent >= 40) return "🙂 مش وحش، راجع وحاول تاني";
  return "💪 متقلقش، التكرار بيعلّم. جرّب تاني";
}

function showResult() {
  gameEl.hidden = true;
  resultEl.hidden = false;
  const percent = Math.round((score / order.length) * 100);
  resultScoreEl.textContent = score + " من " + order.length;
  resultMsgEl.textContent = resultMessage(percent);
}

function startQuiz() {
  index = 0;
  score = 0;
  gameEl.hidden = false;
  resultEl.hidden = true;
  showQuestion();
}
```

واستبدل الجزء المؤقّت في زرار التالي:

```js
  if (index === order.length - 1) {
    showResult();
    return;
  }
```

وفي الآخر: زرار الإعادة، ونداء `startQuiz()` **بدل** `showQuestion()`:

```js
restartBtn.addEventListener("click", startQuiz);
```

```js
startQuiz();
```

- **`hidden`**: خاصية HTML بتخفي العنصر. وبنكتب **`[hidden] { display: none !important; }`** كحماية: أي قاعدة CSS بتحدد `display` (زي `grid`) ممكن تلغي `hidden` من غير ما نحس.
- **`resultMessage(percent)`** بترجّع رسالة بحسب النسبة: ١٠٠٪ ممتاز، من ٧٠٪ كويس جداً، من ٤٠٪ مش وحش، وغير كده تشجيع.
- **`Math.round((score / order.length) * 100)`**: النسبة المئوية.
- **`startQuiz()`** بتصفّر `index` و`score` وتظهر اللعبة وتخفي النتيجة. وهي اللي بيناديها زرار «ابدأ من الأول» **وأول تشغيل**: نفس الكود في الحالتين.
- **زرار التالي**: في آخر سؤال بنكتب عليه «شوف النتيجة» علشان المستخدم يعرف إن دي الخطوة الأخيرة.

:::tests
فيه دالة startQuiz بتبدأ من الأول وبتخفي النتيجة :: ev('startQuiz()'); return $('#result').hidden === true && $('#game').hidden === false && css('#result', 'display') === 'none' && txt('#counter') === 'سؤال 1 من ' + ev('order.length') && ev('score') === 0;
بعد آخر سؤال بتظهر النتيجة بدل اللعبة :: ev('startQuiz()'); const total = ev('order.length'); for (let i = 0; i < total; i++) { const q = ev('order[index]'); const pick = i < 5 ? q.answer : q.options.find(o => o !== q.answer); $$('.option').find(b => b.textContent === pick).click(); $('#next').click(); } return $('#game').hidden === true && $('#result').hidden === false && txt('#result-score') === '5 من ' + total;
رسالة النتيجة حسب النسبة :: const msg = (s) => { ev('score = ' + s + '; showResult()'); return txt('#result-msg'); }; return msg(8).includes('ممتاز') && msg(6).includes('كويس') && msg(4).includes('مش وحش') && msg(1).includes('متقلقش');
زرار ابدأ من الأول بيرجّع اللعبة من الصفر :: ev('score = 4; showResult()'); click('#restart'); return $('#result').hidden === true && $('#game').hidden === false && ev('index') === 0 && ev('score') === 0 && txt('#score') === 'النقاط: 0' && txt('#question') === ev('order[0].text');
زرار التالي بيتحوّل لـ شوف النتيجة في آخر سؤال :: ev('startQuiz()'); const first = txt('#next'); ev('index = order.length - 1; showQuestion()'); const last = txt('#next'); ev('startQuiz()'); return first === 'السؤال التالي' && last === 'شوف النتيجة';
النتيجة رقم كبير أصفر ومتوسّط وفيه حماية hidden :: ev('score = 3; showResult()'); const ok = parseFloat(css('.result__score', 'font-size')) >= 40 && colorIs('.result__score', 'color', '#f59e0b') && css('.result', 'text-align') === 'center' && /\[hidden\]/.test(src.css); ev('startQuiz()'); return ok;
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function showResult() { gameEl.hidden = true; resultEl.hidden = false; ... }` و`function startQuiz() { index = 0; score = 0; gameEl.hidden = false; resultEl.hidden = true; showQuestion(); }` وزرار التالي: `if (index === order.length - 1) { showResult(); return; }` وفي الآخر `restartBtn.addEventListener("click", startQuiz); startQuiz();`
:::

## step: خلط الأسئلة والإجابات

لو الأسئلة بنفس الترتيب كل مرة، اللاعب هيحفظ مكان الإجابة الصح. هنخلط **الأسئلة** و**الإجابات** كل جولة بخوارزمية **Fisher–Yates**. أولاً `order` بقت فاضية من الأول (بتتبني في `startQuiz`):

```js
let order = [];
```

دالة الخلط (في قسم الدوال):

```js
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
```

وفي `startQuiz` (بعد تصفير `score`):

```js
  order = shuffle(QUESTIONS).map((q) => ({
    ...q,
    options: shuffle(q.options),
  }));
```

- **`[...list]`**: بنخلط **نسخة**، مش الأصل. من غير كده `QUESTIONS` نفسها هتتغيّر وهنخسر الترتيب الأصلي.
- **Fisher–Yates**: نمشي من آخر عنصر لأول واحد، وكل مرة نختار مكان عشوائي من اللي لسه ما اتحدّدش (`0` لحد `i`) ونبدّل. كل ترتيب ممكن عنده **نفس الاحتمال** بالظبط.
- **`[a, b] = [b, a]`**: تبديل بالـ destructuring من غير متغير مؤقّت.
- ليه مش `list.sort(() => Math.random() - 0.5)`؟ لأن `sort` محتاجة دالة مقارنة **ثابتة**، والعشوائية بتكسر ده، والنتيجة **منحازة** (ترتيبات بتطلع أكتر من غيرها).
- **`{ ...q, options: shuffle(q.options) }`**: بنعمل كائن جديد لكل سؤال بنفس الحقول وإجابات مخلوطة. لأن `answer` نص، بتفضل صح في أي ترتيب.

:::tests
دالة shuffle بترجّع نسخة مخلوطة من غير ما تغيّر الأصل :: const r = ev('(() => { const a = [1, 2, 3, 4, 5]; const s = shuffle(a); return a.join() + "|" + s.length + "|" + [...s].sort().join(); })()'); return r === '1,2,3,4,5|5|1,2,3,4,5';
startQuiz بتخلط ترتيب الأسئلة :: const orig = win.Math.random; try { win.Math.random = () => 0; ev('startQuiz()'); const a = ev('order.map(q => q.text).join("#")'); win.Math.random = () => 0.999999; ev('startQuiz()'); const b = ev('order.map(q => q.text).join("#")'); return a !== b; } finally { win.Math.random = orig; }
الخلط مبيضيّعش أسئلة ولا بيغيّر الإجابة الصح :: const orig = win.Math.random; try { win.Math.random = () => 0.3; ev('startQuiz()'); return ev('order.length === QUESTIONS.length && new Set(order.map(q => q.text)).size === QUESTIONS.length && order.every(q => { const o = QUESTIONS.find(x => x.text === q.text); return o.answer === q.answer && q.options.includes(q.answer) && [...q.options].sort().join() === [...o.options].sort().join(); })'); } finally { win.Math.random = orig; }
الأسئلة الأصلية متتغيّرتش بعد الخلط :: const before = ev('JSON.stringify(QUESTIONS)'); const orig = win.Math.random; try { win.Math.random = () => 0; ev('startQuiz()'); ev('startQuiz()'); } finally { win.Math.random = orig; } return ev('JSON.stringify(QUESTIONS)') === before;
الإجابات نفسها بتتخلط :: const orig = win.Math.random; try { win.Math.random = () => 0; ev('startQuiz()'); return ev('order.some(q => q.options.join() !== QUESTIONS.find(x => x.text === q.text).options.join())'); } finally { win.Math.random = orig; }
اللعب شغّال بعد الخلط والصح بيتحسب :: const orig = win.Math.random; try { win.Math.random = () => 0; ev('startQuiz()'); const right = ev('order[0].answer'); $$('.option').find(b => b.textContent === right).click(); return ev('score') === 1 && $('.option.is-correct').textContent === right; } finally { win.Math.random = orig; }
بيستخدم Math.random مش sort عشوائي :: /Math\.random\s*\(\)/.test(src.js) && !/sort\s*\(\s*\(\s*\)\s*=>\s*Math\.random/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function shuffle(list) { const copy = [...list]; for (let i = copy.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; }` وفي `startQuiz`: `order = shuffle(QUESTIONS).map((q) => ({ ...q, options: shuffle(q.options) }));`
:::

## step: مؤقّت لكل سؤال

نخلّي اللعبة فيها ضغط: **١٥ ثانية** لكل سؤال، ولو خلص الوقت السؤال بيتقفل وبيتحسب غلط. أولاً الـ HTML (بين العدّاد والنقاط) والـ CSS:

```html
        <span class="meta__timer" id="timer">⏱ 15</span>
```

```css
.meta__timer {
  font-variant-numeric: tabular-nums;
}

.meta__timer.is-low {
  color: #f87171;
  font-weight: 700;
}
```

وفي `script.js`: العنصر والثوابت والحالة:

```js
const timerEl = document.querySelector("#timer");
```

```js
const TIME_LIMIT = 15;
```

```js
let timeLeft = TIME_LIMIT;
let timerId = null;
```

دوال المؤقّت (في قسم الدوال):

```js
function renderTimer() {
  timerEl.textContent = "⏱ " + timeLeft;
  timerEl.classList.toggle("is-low", timeLeft <= 5);
}

function stopTimer() {
  clearInterval(timerId);
}

function startTimer() {
  stopTimer();
  timeLeft = TIME_LIMIT;
  renderTimer();
  timerId = setInterval(() => {
    timeLeft -= 1;
    renderTimer();
    if (timeLeft <= 0) answer(null);
  }, 1000);
}
```

في آخر `showQuestion` (قبل `}`):

```js
  startTimer();
```

وفي `answer`: أول حاجة بعد `locked = true`، **أوقف المؤقّت**:

```js
  stopTimer();
```

واستبدل رسالة التصحيح بنسخة فيها حالة انتهاء الوقت:

```js
  if (isRight) {
    feedbackEl.textContent = "✅ إجابة صح!";
  } else if (choice === null) {
    feedbackEl.textContent = "⌛ خلص الوقت! الصح: " + q.answer;
  } else {
    feedbackEl.textContent = "❌ للأسف غلط. الصح: " + q.answer;
  }
```

- **`setInterval(fn, 1000)`** بتنادي `fn` كل ثانية وبترجّع **رقم تعريف** (`timerId`) نخزّنه علشان نقدر نوقف المؤقّت بـ `clearInterval(timerId)`.
- **`startTimer`** بتبدأ بـ `stopTimer()`: علشان نضمن إن **مفيش مؤقّتين شغّالين مع بعض**. لو نسيناها، كل سؤال يضيف مؤقّت جديد والعدّاد يبدأ ينزل بسرعة مضاعفة!
- لو `timeLeft` وصلت صفر: **`answer(null)`**. إجابة `null` معناها «مفيش اختيار»، فمش هتساوي الإجابة الصح، يعني غلط، والصح بيتلوّن. لاحظ إن `answer` اتصمّمت تاخد نص أو `null` من غير ما نغيّرها.
- **`stopTimer()` في `answer`**: لما المستخدم يجاوب، المؤقّت يقف. وبعدين `showQuestion` بتبدأه من جديد مع السؤال الجاي.
- **`classList.toggle("is-low", شرط)`**: بتضيف الكلاس لو الشرط `true` وبتشيله لو `false`. آخر ٥ ثواني بيتلوّن الرقم أحمر.
- الاختبارات هنا بتستبدل `setInterval` بنسخة تمثيلية، علشان تجرّب ١٥ ثانية في لحظة.

:::tests
المؤقّت ظاهر في الـ HTML بين العدّاد والنقاط وأرقامه ثابتة العرض :: !!$('.meta > #timer.meta__timer') && rect('#counter').left > rect('#timer').left && rect('#timer').left > rect('#score').left && css('.meta__timer', 'font-variant-numeric') === 'tabular-nums' && ev('TIME_LIMIT') === 15
كل سؤال بيبدأ المؤقّت من 15 :: const o = win.setInterval; let n = 0; win.setInterval = () => { n++; return 987654; }; try { ev('index = 0; score = 0; showQuestion()'); return txt('#timer') === '⏱ 15' && n === 1; } finally { win.setInterval = o; }
كل ثانية بتنقّص رقم :: const o = win.setInterval; let tick = null; win.setInterval = (f) => { tick = f; return 987654; }; try { ev('startQuiz()'); tick(); tick(); tick(); return txt('#timer') === '⏱ 12'; } finally { win.setInterval = o; }
آخر ٥ ثواني بيتلوّن أحمر :: const o = win.setInterval; let tick = null; win.setInterval = (f) => { tick = f; return 987654; }; try { ev('startQuiz()'); for (let i = 0; i < 9; i++) tick(); const before = $('#timer').classList.contains('is-low'); tick(); return before === false && txt('#timer') === '⏱ 5' && $('#timer').classList.contains('is-low') && colorIs('#timer', 'color', '#f87171'); } finally { win.setInterval = o; }
لما الوقت يخلص السؤال بيتقفل والصح بيتعلّم ومبتتحسبش نقطة :: const o = win.setInterval; let tick = null; win.setInterval = (f) => { tick = f; return 987654; }; try { ev('startQuiz()'); for (let i = 0; i < 15; i++) tick(); return ev('locked') === true && $$('.option.is-correct').length === 1 && $$('.option.is-wrong').length === 0 && txt('#feedback').includes('خلص الوقت') && !txt('#feedback').includes('❌') && ev('score') === 0 && $('#next').disabled === false; } finally { win.setInterval = o; }
الإجابة بتوقّف المؤقّت :: const os = win.setInterval; const oc = win.clearInterval; let cleared = 0; win.setInterval = () => 987654; win.clearInterval = (id) => { cleared++; return oc.call(win, id); }; try { ev('startQuiz()'); cleared = 0; $$('.option')[0].click(); return cleared >= 1; } finally { win.setInterval = os; win.clearInterval = oc; }
التالي بيبدأ مؤقّت جديد من 15 :: const o = win.setInterval; let tick = null; let n = 0; win.setInterval = (f) => { tick = f; n++; return 987654; }; try { ev('startQuiz()'); tick(); tick(); tick(); tick(); n = 0; $$('.option')[0].click(); $('#next').click(); return txt('#timer') === '⏱ 15' && n === 1; } finally { win.setInterval = o; }
المؤقّت القديم بيتنضّف قبل الجديد :: /clearInterval\s*\(/.test(src.js) && /setInterval\s*\(/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function startTimer() { stopTimer(); timeLeft = TIME_LIMIT; renderTimer(); timerId = setInterval(() => { timeLeft -= 1; renderTimer(); if (timeLeft <= 0) answer(null); }, 1000); }` و`function stopTimer() { clearInterval(timerId); }` و`renderTimer` بتكتب `"⏱ " + timeLeft` وبتعمل `classList.toggle("is-low", timeLeft <= 5)`.
:::

## step: التحكّم بالكيبورد

لاعب الكويز السريع مش هيمسك الماوس. هنخلّي **الأرقام ١–٤** تجاوب، و**Enter** يروح للسؤال التالي (أو يبدأ من الأول في شاشة النتيجة). في آخر الأحداث (قبل قسم التشغيل):

```js
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const isEnter = e.code === "Enter" || e.code === "NumpadEnter";
  const gameOn = !gameEl.hidden;

  if (gameOn && !locked) {
    const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
    const btn = m && optionsEl.children[Number(m[1]) - 1];
    if (btn) answer(btn.textContent);
  } else if (isEnter && gameOn) {
    e.preventDefault();
    nextBtn.click();
  } else if (isEnter) {
    e.preventDefault();
    startQuiz();
  }
});
```

- **`e.code` مش `e.key`**: `e.code` بيمثّل **الزرار الفعلي** على الكيبورد (`Digit1`)، فبيشتغل مهما كان تخطيط الكيبورد. على الكيبورد العربي بعض التخطيطات بتطلّع أرقام عربية في `e.key`، فمقارنته بـ `"1"` ممكن متشتغلش.
- **`/^(?:Digit|Numpad)([1-9])$/`**: تعبير نمطي بيقبل أرقام الصف العلوي ولوحة الأرقام، وبيطلّع الرقم في `m[1]`.
- **`optionsEl.children[Number(m[1]) - 1]`**: الإجابة رقم ٢ هي العنصر اللي ترتيبه ١. لو الرقم أكبر من عدد الإجابات بيرجّع `undefined` والـ `if (btn)` بتتجاهله.
- **تجاهل `Ctrl` و`Meta` و`Alt`**: `Ctrl+1` اختصار المتصفح للتبديل بين التبويبات، ومينفعش نسرقه.
- **`e.preventDefault()`** مع Enter: لو زرار «التالي» عليه التركيز وضغطت Enter، المتصفح هيعمل `click` بنفسه، ونحن كمان بنعمله. من غير `preventDefault` ممكن يحصل مرتين.
- **ثلاث حالات**: اللعبة شغّالة ومتجاوبتش (الأرقام)، اللعبة شغّالة وجاوبت (Enter = التالي)، شاشة النتيجة (Enter = ابدأ من الأول).

:::tests
ضغطة 2 بتجاوب بالإجابة التانية :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); key('Digit2'); const picked = $$('.option')[1].textContent; const right = ev('order[0].answer'); return ev('locked') === true && ev('score') === (picked === right ? 1 : 0) && $$('.option.is-correct').length === 1;
لوحة الأرقام بتشتغل برضه :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); key('Numpad3'); return ev('locked') === true;
رقم برّه الإجابات أو حرف بيتتجاهل :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); key('Digit9'); key('Digit0'); key('KeyA'); return ev('locked') === false && $$('.option.is-correct, .option.is-wrong').length === 0;
مينفعش تجاوب مرتين بالكيبورد :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); key('Digit1'); const s1 = ev('score'); key('Digit2'); key('Digit3'); return ev('score') === s1 && $$('.option.is-wrong').length <= 1;
Enter بعد الإجابة بينقل للسؤال اللي بعده :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); key('Digit1'); key('Enter'); return ev('index') === 1 && ev('locked') === false && txt('#counter') === 'سؤال 2 من ' + ev('order.length');
Enter قبل الإجابة مبيعملش حاجة :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); key('Enter'); key('NumpadEnter'); return ev('index') === 0 && ev('locked') === false;
Enter في شاشة النتيجة بيبدأ من الأول :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('score = 4; showResult()'); key('Enter'); return $('#result').hidden === true && $('#game').hidden === false && ev('index') === 0 && ev('score') === 0;
Ctrl مع الرقم مبيجاوبش لأنه اختصار المتصفح :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); key('Digit1', { ctrlKey: true }); return ev('locked') === false;
جولة كاملة بالكيبورد لحد النتيجة :: const key = (code, extra) => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', Object.assign({ code, bubbles: true, cancelable: true }, extra || {}))); ev('startQuiz()'); const total = ev('order.length'); for (let i = 0; i < total; i++) { key('Digit1'); key('Enter'); } return $('#result').hidden === false && $('#game').hidden === true;
بيعتمد على e.code مش e.key وبيسمع على document :: /\.code\b/.test(src.js) && !/\.key\b/.test(src.js) && /document\.addEventListener\(\s*["']keydown["']/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`document.addEventListener("keydown", (e) => { if (e.ctrlKey || e.metaKey || e.altKey) return; ... })` وجواه: لو اللعبة ظاهرة ولسه محجوبش: `const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);` وبعدين `answer(...)`. ولو Enter: `nextBtn.click()` أو `startQuiz()` حسب الشاشة، مع `e.preventDefault()`.
:::

## step: أفضل نتيجة محفوظة

نخلّي اللعبة تفتكر **أفضل نتيجة** حتى بعد قفل الصفحة. أولاً الـ HTML (في الهيدر بعد العنوان) والـ CSS:

```html
      <p class="quiz__best" id="best">أفضل نتيجة: —</p>
```

```css
.quiz__best {
  margin: 0;
  font-size: 0.9rem;
  color: #94a3b8;
}
```

وفي `script.js`: العنصر والمفتاح والحالة:

```js
const bestEl = document.querySelector("#best");
```

```js
const BEST_KEY = "xcode-quiz-best";
```

```js
let best = loadBest();
```

دوال القراءة والحفظ والعرض:

```js
function loadBest() {
  try {
    const value = Number(localStorage.getItem(BEST_KEY));
    return Number.isFinite(value) ? value : 0;
  } catch (error) {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch (error) {
    console.warn("تعذّر حفظ أفضل نتيجة", error);
  }
}

function renderBest() {
  bestEl.textContent =
    best > 0
      ? "أفضل نتيجة: " + best + " من " + QUESTIONS.length
      : "أفضل نتيجة: —";
}
```

في `showResult` (قبل `}`) افحص الرقم القياسي:

```js
  if (score > best) {
    best = score;
    saveBest(best);
    renderBest();
    resultMsgEl.textContent += " 🎉 رقم قياسي جديد!";
  }
```

وفي التشغيل (قبل `startQuiz()`):

```js
renderBest();
```

- **`localStorage`** بتخزّن **نصوص** بس، فبنحوّل بـ `String(value)` وبنقرا بـ `Number(...)`.
- **`loadBest` دفاعية**: `Number(null)` بتدّي `0` (لو مفيش قيمة)، و`Number("abc")` بتدّي `NaN`، فـ **`Number.isFinite`** بتحمينا من القيم التالفة وبنرجّع `0`.
- **`try/catch` حوالين التخزين**: ممكن يفشل (المتصفح في وضع خاص، المساحة اتملت، التخزين ممنوع). في الحالة دي اللعبة **تكمّل** من غير حفظ بدل ما تقع.
- **`if (score > best)`** (أكبر بس): مساواة الرقم القياسي مش «جديد». ولما يحصل بنحفظ ونحدّث العرض ونضيف رسالة.
- **`renderBest()`** عند التشغيل بتعرض أفضل نتيجة محفوظة من الجولات اللي فاتت.

:::tests
مكان أفضل نتيجة في الهيدر بلون رمادي :: !!$('header.quiz__top > p.quiz__best#best') && colorIs('.quiz__best', 'color', '#94a3b8') && parseFloat(css('.quiz__best', 'font-size')) <= 15
loadBest بتقرا الرقم المحفوظ :: win.localStorage.setItem('xcode-quiz-best', '5'); const v = ev('loadBest()'); win.localStorage.removeItem('xcode-quiz-best'); return v === 5 && ev('BEST_KEY') === 'xcode-quiz-best';
قيمة تالفة أو مفيش قيمة تبقى صفر :: win.localStorage.setItem('xcode-quiz-best', 'abc'); const a = ev('loadBest()'); win.localStorage.removeItem('xcode-quiz-best'); const b = ev('loadBest()'); return a === 0 && b === 0;
العرض: أفضل نتيجة 5 من 8 أو شرطة لو مفيش :: ev('best = 5; renderBest()'); const a = txt('#best'); ev('best = 0; renderBest()'); const b = txt('#best'); return a === 'أفضل نتيجة: 5 من ' + ev('QUESTIONS.length') && b === 'أفضل نتيجة: —';
رقم قياسي جديد بيتحفظ ويتعرض :: win.localStorage.setItem('xcode-quiz-best', '2'); ev('best = loadBest(); startQuiz(); score = 6; showResult()'); const saved = win.localStorage.getItem('xcode-quiz-best'); const msg = txt('#result-msg'); const shown = txt('#best'); ev('startQuiz()'); return saved === '6' && msg.includes('رقم قياسي') && shown.includes('6');
نتيجة أقل من الأفضل مبتغيّرش حاجة :: win.localStorage.setItem('xcode-quiz-best', '7'); ev('best = loadBest(); startQuiz(); score = 3; showResult()'); const saved = win.localStorage.getItem('xcode-quiz-best'); const msg = txt('#result-msg'); ev('startQuiz()'); return saved === '7' && !msg.includes('رقم قياسي');
لو التخزين بيفشل اللعبة مبتقعش :: const ls = win.localStorage; const os = ls.setItem; const og = ls.getItem; ls.setItem = () => { throw new Error('full'); }; ls.getItem = () => { throw new Error('blocked'); }; try { const v = ev('loadBest()'); ev('best = 0; startQuiz(); score = 2; showResult()'); return v === 0 && $('#result').hidden === false && txt('#result-score') === '2 من ' + ev('order.length'); } finally { ls.setItem = os; ls.getItem = og; ev('startQuiz()'); }
بيستخدم try/catch حوالين التخزين :: (src.js.match(/try\s*\{/g) || []).length >= 2 && /Number\.isFinite/.test(src.js)
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`function loadBest() { try { const value = Number(localStorage.getItem(BEST_KEY)); return Number.isFinite(value) ? value : 0; } catch (error) { return 0; } }` و`saveBest(value)` بتعمل `localStorage.setItem(BEST_KEY, String(value))` جوه `try`. وفي `showResult`: `if (score > best) { best = score; saveBest(best); renderBest(); ... }`
:::

## step: مراجعة الأخطاء ولمسات أخيرة

آخر خطوة: بدل ما اللاعب يشوف رقم بس، نعرض **الأسئلة اللي غلط فيها** مع الإجابة الصح. وبنضيف لمسات: قارئ الشاشة يقرا التصحيح، وحركة دخول للإجابات تتوقف لو المستخدم طالب تقليل الحركة. أولاً الـ HTML: خاصيتين على `feedback`، وقايمة المراجعة في شاشة النتيجة (قبل زرار الإعادة):

```html
      <p class="feedback" id="feedback" role="status"
         aria-live="polite"></p>
```

```html
      <ul class="review" id="review" hidden></ul>
```

والـ CSS:

```css
.review {
  display: grid;
  gap: 10px;
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
  text-align: start;
}

.review__item {
  padding: 12px 14px;
  background: #0f172a;
  border-inline-start: 4px solid #ef4444;
  border-radius: 10px;
}

.review__q {
  margin: 0 0 4px;
  font-weight: 700;
}

.review__a {
  margin: 0;
  font-size: 0.95rem;
  color: #cbd5e1;
}

@keyframes pop {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.option {
  animation: pop 0.3s ease backwards;
}

@media (prefers-reduced-motion: reduce) {
  .option {
    animation: none;
  }

  .progress__bar {
    transition: none;
  }
}
```

وفي `script.js`: العنصر والحالة:

```js
const reviewEl = document.querySelector("#review");
```

```js
let mistakes = [];
```

في `answer` (بعد سطر `updateStatus()`) سجّل الغلطة:

```js
  if (!isRight) {
    mistakes.push({ text: q.text, chosen: choice, answer: q.answer });
  }
```

ودالة رسم المراجعة (بعد `answer`):

```js
function renderReview() {
  reviewEl.replaceChildren();
  reviewEl.hidden = mistakes.length === 0;
  mistakes.forEach((m) => {
    const li = document.createElement("li");
    li.className = "review__item";

    const question = document.createElement("p");
    question.className = "review__q";
    question.textContent = m.text;

    const mine = m.chosen === null ? "⌛ مجاوبتش" : "إجابتك: " + m.chosen;
    const detail = document.createElement("p");
    detail.className = "review__a";
    detail.textContent = mine + " — الصح: " + m.answer;

    li.append(question, detail);
    reviewEl.append(li);
  });
}
```

في `showResult` (قبل `}`):

```js
  renderReview();
```

وفي `startQuiz` (بعد الخلط): صفّر الأخطاء كل جولة:

```js
  mistakes = [];
```

- **`mistakes`** قايمة بكل غلطة: نص السؤال، واللي اتختار (`null` لو الوقت خلص)، والإجابة الصح. بتتصفّر مع كل جولة جديدة.
- **`renderReview`** بتبني القايمة بـ `createElement` و`textContent` (آمن)، وبتخفي المراجعة كلها لو مفيش أخطاء: `reviewEl.hidden = mistakes.length === 0`.
- **`role="status"` و`aria-live="polite"`** على الـ `feedback`: لما النص يتغيّر، قارئ الشاشة بيقراه تلقائياً من غير ما يقاطع حاجة. فاللاعب الكفيف بيعرف إن إجابته صح أو غلط.
- **`@keyframes pop`** بتدّي الإجابات حركة دخول خفيفة. وبما إن الأزرار بتتبني من جديد مع كل سؤال، الحركة بتتكرر لوحدها. و**`animation-fill-mode: backwards`** (جوه الاختصار `backwards`) بتخلّي أول إطار يظهر من غير ما تثبّت آخر إطار فوق الـ `:active`.
- **`@media (prefers-reduced-motion: reduce)`**: لو المستخدم مفعّل «تقليل الحركة» في نظامه، بنلغي الحركة. ده احترام لناس الحركة بتتعبهم (دوخة أو تشتّت).

:::tests
مكان المراجعة جوه شاشة النتيجة :: !!$('#result > ul.review#review')
رسائل التصحيح بتتقرا بقارئ الشاشة تلقائياً :: $('#feedback').getAttribute('role') === 'status' && $('#feedback').getAttribute('aria-live') === 'polite'
جولة من غير أخطاء: المراجعة مخفية :: const play = (wrongCount) => { ev('startQuiz()'); const total = ev('order.length'); const texts = []; for (let i = 0; i < total; i++) { const q = ev('order[index]'); let pick = q.answer; if (i < wrongCount) { pick = q.options.find(o => o !== q.answer); texts.push(q.text); } $$('.option').find(b => b.textContent === pick).click(); $('#next').click(); } return texts; }; play(0); return $('#result').hidden === false && $('#review').hidden === true && $$('#review > li').length === 0;
الأخطاء بتظهر بالترتيب مع إجابتك والصح :: const play = (wrongCount) => { ev('startQuiz()'); const total = ev('order.length'); const texts = []; for (let i = 0; i < total; i++) { const q = ev('order[index]'); let pick = q.answer; if (i < wrongCount) { pick = q.options.find(o => o !== q.answer); texts.push(q.text); } $$('.option').find(b => b.textContent === pick).click(); $('#next').click(); } return texts; }; const texts = play(3); const items = $$('#review > li.review__item'); const ms = ev('mistakes'); return items.length === 3 && $('#review').hidden === false && items.every((li, i) => li.querySelector('.review__q').textContent === texts[i]) && items.every((li, i) => li.querySelector('.review__a').textContent.includes(ms[i].answer) && li.querySelector('.review__a').textContent.includes(ms[i].chosen));
انتهاء الوقت بيتحسب غلطة مجاوبتش :: ev('startQuiz()'); ev('answer(null)'); $('#next').click(); const total = ev('order.length'); for (let i = 1; i < total; i++) { const q = ev('order[index]'); $$('.option').find(b => b.textContent === q.answer).click(); $('#next').click(); } const items = $$('#review > li'); return items.length === 1 && items[0].querySelector('.review__a').textContent.includes('مجاوبتش');
إعادة اللعب بتصفّر الأخطاء :: const play = (wrongCount) => { ev('startQuiz()'); const total = ev('order.length'); for (let i = 0; i < total; i++) { const q = ev('order[index]'); const pick = i < wrongCount ? q.options.find(o => o !== q.answer) : q.answer; $$('.option').find(b => b.textContent === pick).click(); $('#next').click(); } }; play(2); click('#restart'); const cleared = ev('mistakes.length') === 0; play(0); return cleared && $('#review').hidden === true;
المراجعة بتعرض النص كنص مش HTML :: ev('mistakes = [{ text: "<b>س</b>", chosen: "<i>أ</i>", answer: "ب" }]; showResult()'); const ok = $('.review__q').textContent === '<b>س</b>' && !$('.review__q b') && !$('.review__a i'); ev('startQuiz()'); return ok;
تنسيق المراجعة: قايمة grid من غير نقط وبطاقة بخط أحمر :: ev('mistakes = [{ text: "س", chosen: "أ", answer: "ب" }]; showResult()'); const ok = css('.review', 'list-style-type') === 'none' && css('.review', 'display') === 'grid' && parseFloat(css('.review__item', 'border-inline-start-width')) >= 3 && colorIs('.review__item', 'background-color', '#0f172a'); ev('startQuiz()'); return ok;
حركة دخول للإجابات وإيقافها لمستخدمي تقليل الحركة :: /@keyframes\s+[\w-]+/.test(src.css) && /prefers-reduced-motion:\s*reduce/.test(src.css) && css('.option', 'animation-name') !== 'none'
مفيش أخطاء في الـ console :: errors.length === 0
:::
:::hint
`mistakes.push({ text: q.text, chosen: choice, answer: q.answer })` لما `!isRight`. و`renderReview()`: `reviewEl.replaceChildren(); reviewEl.hidden = mistakes.length === 0;` وبعدين `forEach` تبني `li.review__item` فيها `p.review__q` و`p.review__a` بـ `textContent`. وناديها في آخر `showResult`، و`mistakes = [];` في `startQuiz`.
:::
