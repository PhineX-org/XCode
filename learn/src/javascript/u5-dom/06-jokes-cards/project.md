---
id: jokes-cards
type: project
title: كروت النكت
summary: تطبيق نكت تفاعلي بتبنيه في ١٢ خطوة: كارت متصمّم، نكتة عشوائية، نسخ للـ clipboard، مفضّلة وقايمة، تصفية بالفئات، اختصارات كيبورد وحركة بتحترم تفضيلات المستخدم.
time: 90
level: متوسط
tags: javascript, dom, events, arrays, objects, set, clipboard, accessibility
---

## about

هتبني تطبيق **«كروت النكت»**: كارت بيعرض نكتة، وزرار بيجيبلك نكتة تانية، وتقدر **تنسخها** وتحطها في **المفضّلة** وتفلتر النكت **بالفئة**. وكمان بتشتغل بالكيبورد: `N` لنكتة جديدة و`F` للمفضّلة.

ده أول مشروع بيجمع كل اللي اتعلمته في وحدة البيانات والـ DOM:

- **مصفوفة كائنات** (`jokes`) هي مصدر البيانات: كل نكتة `{ id, category, text }`.
- **حالة (state)** في متغيّرات: النكتة الحالية، الفئة المختارة، ومجموعة `Set` بالمفضّلة.
- دوال `render` صغيرة بتعرض الحالة في الصفحة.
- **أحداث** على الأزرار، و**Event Delegation** على القوايم، وحدث `keydown` على الصفحة كلها.

الفكرة اللي هتتكرر في كل تطبيق: **الحالة هي الأصل، والصفحة مجرد عرض ليها.** أي تغيير بيبدأ من الحالة، وبعدين بننادي على دالة العرض.

## skills

- تصميم بيانات التطبيق كمصفوفة كائنات وربطها بالصفحة
- اختيار عنصر عشوائي بـ `Math.random()` من غير تكرار الحالي
- نسخ نص بـ `navigator.clipboard.writeText` مع رسالة نجاح وفشل ومؤقّت
- `Set` لتخزين المفضّلة، وبناء قايمة بـ `createElement`
- Event Delegation بـ `closest` و`dataset`
- أزرار فلترة بـ `aria-pressed` وحالة نشطة
- اختصارات كيبورد بـ `e.code` اللي بتشتغل مع أي لغة كيبورد
- حركة CSS بتتفعّل بالـ JavaScript وبتحترم `prefers-reduced-motion`

## step: هيكل الصفحة والكارت

نبدأ بالـ HTML. اكتب في `index.html` الهيكل الكامل: عنوان، وكارت فيه الفئة والنكتة وزرار «نكتة جديدة»:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كروت النكت | X Code</title>
</head>
<body>
  <main class="app">
    <header class="app__header">
      <h1 class="app__title">😂 كروت النكت</h1>
      <p class="app__subtitle">اضغط على الزرار وهتطلعلك نكتة جديدة</p>
    </header>

    <article class="joke-card" id="card">
      <span class="joke-card__tag" id="tag">برمجة</span>
      <p class="joke-card__text" id="text">
        المبرمج راح السوبرماركت. مراته قالتله: هات علبة لبن، ولو لقيت بيض
        هات ١٠. رجع ومعاه ١٠ علب لبن. قالتله: ليه؟ قالها: لقيت بيض!
      </p>

      <div class="joke-card__actions">
        <button class="btn btn--primary" id="new-joke">نكتة جديدة 🎲</button>
      </div>
    </article>
  </main>
</body>
</html>
```

- **`article.joke-card`**: الكارت. العنصر `article` مناسب لأنه محتوى مستقل بذاته.
- **`span#tag`**: الفئة (برمجة/مدرسة/حياة). **`p#text`**: نص النكتة. الاتنين ليهم `id` علشان JavaScript تمسكهم، والنكتة اللي هنا مجرد **قيمة مبدئية** هتتبدّل بالـ JavaScript.
- **`div.joke-card__actions`**: مكان الأزرار. دلوقتي فيه زرار واحد، وهنزوّد عليه في الخطوات الجاية.
- كلاسات بتسمية **BEM** (`joke-card__text`)، وكلاس `btn--primary` للزرار الرئيسي.

:::tests
الملف HTML كامل: DOCTYPE وlang وdir وviewport :: /^\s*<!doctype html>/i.test(src.main) && document.documentElement.getAttribute('lang') === 'ar' && document.documentElement.getAttribute('dir') === 'rtl' && /device-width/.test(($('meta[name="viewport"]') || {}).content || '')
فيه عنوان للصفحة :: txt('title').length >= 3
الهيدر فيه h1 وفقرة تعريف :: !!$('main.app > header.app__header > h1.app__title') && txt('.app__title').length >= 3 && txt('.app__subtitle').length >= 5
الكارت article فيه الوسم #tag والنص #text :: !!$('main.app > article.joke-card#card > span.joke-card__tag#tag') && !!$('article.joke-card > p.joke-card__text#text') && txt('#tag').length >= 2 && txt('#text').length >= 15
زرار نكتة جديدة جوه joke-card__actions :: !!$('.joke-card > .joke-card__actions > button.btn.btn--primary#new-joke') && txt('#new-joke').length >= 4
:::
:::hint
الجسم: `main.app` فيه `header.app__header` (`h1.app__title` و`p.app__subtitle`) ثم `article.joke-card#card` فيه `span.joke-card__tag#tag` و`p.joke-card__text#text` و`div.joke-card__actions` وجواه `button.btn.btn--primary#new-joke`.
:::

## step: ربط CSS وتنسيق الصفحة والكارت

أضف رابط `style.css` في الـ `head`:

```html
  <link rel="stylesheet" href="style.css">
```

وفي `style.css` نظّم الصفحة والكارت:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  background: #fff7ed;
  color: #1f2937;
  line-height: 1.6;
}

.app {
  width: min(92vw, 560px);
  margin: 0 auto;
  padding: 32px 0 56px;
}

.app__header {
  margin-bottom: 24px;
  text-align: center;
}

.app__title {
  margin: 0;
  font-size: clamp(1.8rem, 6vw, 2.4rem);
}

.app__subtitle {
  margin: 6px 0 0;
  color: #4b5563;
}

.joke-card {
  padding: 28px 24px 20px;
  background: #fff;
  border: 2px solid #fed7aa;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgb(194 65 12 / 0.12);
}

.joke-card__text {
  margin: 16px 0 24px;
  min-height: 7em;
  font-size: 1.25rem;
  line-height: 1.9;
}
```

- **`width: min(92vw, 560px)`** و`margin: 0 auto`: عمود محتوى متوسّط بعرض أقصاه ٥٦٠، وبيصغّر على الموبايل من غير media queries.
- **`clamp(1.8rem, 6vw, 2.4rem)`**: عنوان بيكبّر ويصغّر مع الشاشة بين حدّين.
- **`min-height: 7em`** على النص: الكارت مبيقفزش بين نكتة قصيرة وطويلة.
- **`box-shadow`** بلون برتقالي شفّاف بيدّي الكارت عمق خفيف.

:::tests
ملف style.css مربوط في الـ head :: /<head[\s\S]*<link\b(?=[^>]*rel\s*=\s*["']?stylesheet)(?=[^>]*href\s*=\s*["']?(?:\.\/)?style\.css)[^>]*>[\s\S]*<\/head>/i.test(src.main) && [...doc.styleSheets].length >= 1
المحتوى في عمود عرضه ٥٦٠px وفي نص الصفحة :: rect('.app').width <= 560 && rect('.app').width >= 400 && Math.abs((rect('.app').left + rect('.app').right) / 2 - win.innerWidth / 2) < 2
خلفية الصفحة كريمي والكارت أبيض بإطار :: colorIs('body', 'background-color', '#fff7ed') && colorIs('.joke-card', 'background-color', '#ffffff') && css('.joke-card', 'border-top-width') === '2px'
الكارت حواف مدوّرة وظل :: parseFloat(css('.joke-card', 'border-radius')) >= 16 && css('.joke-card', 'box-shadow') !== 'none'
نص النكتة كبير (٢٠px على الأقل) وله ارتفاع أدنى :: parseFloat(css('#text', 'font-size')) >= 20 && parseFloat(css('#text', 'min-height')) >= 100
مفيش تمرير أفقي على الموبايل @320 :: doc.documentElement.scrollWidth <= 320 && rect('.joke-card').right <= 320 && rect('.joke-card').left >= 0
border-box على كل العناصر :: css('.joke-card', 'box-sizing') === 'border-box'
:::
:::hint
`.app { width: min(92vw, 560px); margin: 0 auto; }` و`.joke-card { background: #fff; border: 2px solid #fed7aa; border-radius: 20px; box-shadow: ... }` و`.joke-card__text { min-height: 7em; font-size: 1.25rem; }` وخلفية `body` هي `#fff7ed`.
:::

## step: تنسيق الفئة والأزرار

دلوقتي الفئة والزرار لسه بشكل المتصفح. نحوّل الفئة لـ **كبسولة (pill)** ونظبط الأزرار:

```css
.joke-card__tag {
  display: inline-block;
  padding: 4px 14px;
  border-radius: 999px;
  background: #ffedd5;
  color: #9a3412;
  font-size: 0.85rem;
  font-weight: 700;
}

.joke-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn {
  padding: 10px 18px;
  border: 2px solid #fdba74;
  border-radius: 12px;
  background: #fff;
  color: #9a3412;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.1s, background-color 0.2s;
}

.btn:hover {
  background: #ffedd5;
}

.btn:active {
  transform: scale(0.96);
}

.btn:focus-visible {
  outline: 3px solid #c2410c;
  outline-offset: 2px;
}

.btn--primary {
  border-color: #c2410c;
  background: #c2410c;
  color: #fff;
}

.btn--primary:hover {
  background: #9a3412;
}
```

- **`border-radius: 999px`**: رقم كبير جداً = أطراف نصف دايرية بأي عرض.
- **`flex-wrap: wrap`** على صف الأزرار: لو الأزرار كتير ينزلوا لسطر تاني على الموبايل بدل ما يخرجوا بره.
- **`.btn` و`.btn--primary`**: زرار عادي بإطار، ونسخة رئيسية ممتلئة. الأبيض على `#c2410c` تباينه كافي للقراءة.
- **`:hover` و`:active` و`:focus-visible`**: ردود الفعل للماوس والضغط والكيبورد.
- **`cursor: pointer`** و`font: inherit`: الأزرار مش بتورث الخط تلقائياً، فبنقولها تورثه.

:::tests
الفئة كبسولة بلون برتقالي فاتح :: parseFloat(css('#tag', 'border-radius')) >= 50 && colorIs('#tag', 'background-color', '#ffedd5') && colorIs('#tag', 'color', '#9a3412')
صف الأزرار flex ويلفّ ومسافة بينهم :: css('.joke-card__actions', 'display') === 'flex' && css('.joke-card__actions', 'flex-wrap') === 'wrap' && parseFloat(css('.joke-card__actions', 'column-gap')) >= 8
الزرار الرئيسي ممتلئ #c2410c ونصه أبيض :: colorIs('#new-joke', 'background-color', '#c2410c') && colorIs('#new-joke', 'color', '#ffffff')
الزرار مدوّر وكبير (٤٤px) ومؤشر اليد :: parseFloat(css('#new-joke', 'border-radius')) >= 10 && rect('#new-joke').height >= 44 && css('#new-joke', 'cursor') === 'pointer'
الزرار بيورث خط الصفحة :: css('#new-joke', 'font-family') === css('body', 'font-family')
فيه حالات hover وactive وfocus-visible :: /\.btn:hover/.test(src.css) && /\.btn:active/.test(src.css) && /\.btn:focus-visible/.test(src.css)
:::
:::hint
`.joke-card__tag { display: inline-block; padding: 4px 14px; border-radius: 999px; background: #ffedd5; color: #9a3412; }` و`.joke-card__actions { display: flex; flex-wrap: wrap; gap: 10px; }` و`.btn--primary { background: #c2410c; color: #fff; }`.
:::

## step: بيانات النكت وعرض أول نكتة

دلوقتي JavaScript. اربط `script.js` في آخر الـ body:

```html
  <script src="script.js"></script>
```

وفي `script.js` ابدأ بتلات أقسام. **أولاً: العناصر** اللي هنتعامل معاها:

```js
// ===== العناصر =====
const tagEl = document.querySelector("#tag");
const textEl = document.querySelector("#text");
```

**تانياً: البيانات والحالة.** كل نكتة كائن، والنكت كلها مصفوفة. (انسخ النكت زي ما هي، المهم الشكل):

```js
// ===== البيانات =====
const jokes = [
  {
    id: 1,
    category: "code",
    text:
      "المبرمج راح السوبرماركت. مراته قالتله: هات علبة لبن، " +
      "ولو لقيت بيض هات ١٠. رجع ومعاه ١٠ علب لبن. " +
      "قالتله: ليه؟ قالها: لقيت بيض!",
  },
  {
    id: 2,
    category: "code",
    text:
      "ليه المبرمجين بيخلطوا بين الهالوين والكريسماس؟ " +
      "لأن Oct 31 = Dec 25.",
  },
  {
    id: 3,
    category: "code",
    text:
      "في البرمجة فيه حاجتين صعبين: تسمية المتغيّرات، " +
      "ومسح الكاش، وغلطة الواحد بالزيادة.",
  },
  {
    id: 4,
    category: "school",
    text:
      "المدرّس: لو معاك ١٠ جنيه وطلبت من أبوك ١٠ كمان، " +
      "يبقى معاك كام؟ الطالب: ١٠ جنيه. المدرّس: إنت مبتعرفش حساب! " +
      "الطالب: وحضرتك مبتعرفش أبويا.",
  },
  {
    id: 5,
    category: "school",
    text:
      "المدرّس: اشرحلي الفرق بين الجهل واللامبالاة. " +
      "الطالب: معرفش... وميهمنيش.",
  },
  {
    id: 6,
    category: "school",
    text:
      "الطالب: يا أستاذ، أنا اتحرمت من الدرجة النهائية " +
      "بسبب غلطة صغيرة. المدرّس: غلطة إيه؟ الطالب: إني جاوبت.",
  },
  {
    id: 7,
    category: "life",
    text:
      "العصفور اللي صحي بدري لقى الدودة. " +
      "بس الدودة اللي صحيت بدري ما كانتش محظوظة.",
  },
  {
    id: 8,
    category: "life",
    text:
      "قاله: أنا بصحى كل يوم على صوت العصافير. صاحبه: إنت ساكن " +
      "جنب حديقة؟ قاله: لأ، دي نغمة المنبه.",
  },
  {
    id: 9,
    category: "life",
    text:
      "واحد سأل صاحبه: إنت بتعمل رياضة؟ " +
      "قاله: أكيد، كل يوم بجري ورا الميكروباص.",
  },
];

const categoryNames = {
  code: "برمجة",
  school: "مدرسة",
  life: "حياة",
};

// ===== الحالة =====
let current = jokes[0];
```

**تالتاً: دالة العرض** `showJoke`، وبعدها استدعاء في آخر الملف:

```js
// ===== الدوال =====
function showJoke(joke) {
  current = joke;
  tagEl.textContent = categoryNames[joke.category];
  textEl.textContent = joke.text;
}

// ===== البداية =====
showJoke(jokes[0]);
```

- **`id`** لكل نكتة رقم فريد: هنستخدمه في المفضّلة (أبسط وأضمن من مقارنة النص).
- **`categoryNames`** كائن بيترجم مفتاح الفئة (`code`) لاسم بيتعرض (`برمجة`): بنقرا منه بـ `categoryNames[joke.category]`.
- **`current`** هي **الحالة**: النكتة المعروضة دلوقتي. أي دالة تانية تعرف منها النكتة الحالية.
- **`showJoke(joke)`** بتحدّث الحالة وبتعرض النكتة. كل التغييرات في الصفحة هتعدّي من هنا.
- الاستدعاء في **آخر** الملف علشان كل المتغيّرات اللي فوق تكون اتعرّفت قبل ما الدالة تشتغل.

:::tests
script.js مربوط في آخر الـ body :: /<script[^>]+src=["']script\.js["'][^>]*>\s*<\/script>\s*<\/body>/i.test(src.main)
مفيش أخطاء في الـ console :: errors.length === 0
مصفوفة jokes فيها ٩ نكت على الأقل :: ev('Array.isArray(jokes)') && ev('jokes.length') >= 9
كل نكتة فيها id رقم وcategory ونص :: ev('jokes.every(j => Number.isFinite(j.id) && typeof j.category === "string" && j.text.length > 15)')
الـ id مش مكرر :: ev('new Set(jokes.map(j => j.id)).size') === ev('jokes.length')
٣ فئات code وschool وlife في كل واحدة ٣ نكت على الأقل :: ev('["code", "school", "life"].every(c => jokes.filter(j => j.category === c).length >= 3)')
أول نكتة معروضة بوسم فئتها :: txt('#text') === ev('jokes[0].text') && txt('#tag') === ev('categoryNames[jokes[0].category]')
showJoke بتغيّر النص والوسم والحالة :: const j = ev('jokes.find(j => j.category === "school")'); ev('showJoke(jokes.find(j => j.category === "school"))'); return txt('#text') === j.text && txt('#tag') === 'مدرسة' && ev('current') === ev('jokes.find(j => j.category === "school")');
:::
:::hint
عرّف `tagEl` و`textEl`، ثم المصفوفة `jokes` (كائنات `{ id, category, text }`) والكائن `categoryNames` و`let current = jokes[0]`. وبعدها `function showJoke(joke) { current = joke; ... }` واستدعاءها في الآخر.
:::

## step: نكتة عشوائية

الزرار لازم يجيب **نكتة مختلفة** كل مرة. محتاجين دالة بتختار نكتة عشوائية **غير الحالية**. ضيفها في قسم الدوال:

```js
function randomJoke() {
  const others = jokes.filter((j) => j !== current);
  return others[Math.floor(Math.random() * others.length)];
}
```

وفي القسم الجديد **الأحداث** (قبل `showJoke(jokes[0])` اللي في الآخر) اربط الزرار:

```js
const newBtn = document.querySelector("#new-joke");

// ===== الأحداث =====
newBtn.addEventListener("click", () => {
  showJoke(randomJoke());
});
```

(والسطر الأول بيتحط في قسم **العناصر** فوق مع الباقي.)

- **`Math.random()`** بترجّع عدد عشوائي من `0` لـ أقل من `1`. بنضربه في عدد العناصر، و**`Math.floor`** بتقرّبه لتحت، فنحصل على index صالح من `0` لـ `length - 1`.
- لو اخترنا من المصفوفة كلها ممكن تجيب **نفس النكتة** مرتين ورا بعض والمستخدم يحس إن الزرار مش شغّال. علشان كده بنفلتر **`others`** (كل النكت ما عدا الحالية) الأول.
- الـ handler بيعمل حاجة واحدة: **`showJoke(randomJoke())`**. الفصل بين «اختار» و«اعرض» بيخلّي كل دالة بتعمل شغلة واحدة، وده اللي هيسهّل علينا الفلترة بعدين.

:::tests
كل ضغطة على الزرار بتجيب نكتة مختلفة عن اللي قبلها :: let prev = txt('#text'); for (let i = 0; i < 25; i++) { click('#new-joke'); const now = txt('#text'); if (now === prev) return false; prev = now; } return true;
بعد ٣٠٠ ضغطة ظهرت كل النكت أو معظمها :: const seen = new Set(); for (let i = 0; i < 300; i++) { click('#new-joke'); seen.add(txt('#text')); } return seen.size >= 8;
randomJoke عمرها ما بترجّع النكتة الحالية :: for (let i = 0; i < 200; i++) { if (ev('randomJoke() === current')) return false; } return true;
الوسم بيتغيّر مع نكتة الفئة :: click('#new-joke'); const names = { code: 'برمجة', school: 'مدرسة', life: 'حياة' }; return names[ev('current.category')] === txt('#tag');
استخدمت Math.random وaddEventListener :: /Math\.random\s*\(/.test(src.js) && /addEventListener\s*\(\s*["']click["']/.test(src.js)
:::
:::hint
`randomJoke` بتفلتر `jokes` وتشيل `current`، وبتختار `others[Math.floor(Math.random() * others.length)]`. و`newBtn.addEventListener("click", () => { showJoke(randomJoke()); });`
:::

## step: زرار النسخ

زرار جديد بينسخ نص النكتة للـ clipboard، علشان تبعتها لصاحبك. أضفه في HTML جوه `joke-card__actions` بعد زرار «نكتة جديدة»:

```html
        <button class="btn" id="copy">نسخ 📋</button>
```

وفي JavaScript اختار الزرار في قسم **العناصر**، وضيف الـ handler في قسم **الأحداث**:

```js
const copyBtn = document.querySelector("#copy");

let copyTimer;

copyBtn.addEventListener("click", () => {
  navigator.clipboard
    .writeText(current.text)
    .then(() => {
      copyBtn.textContent = "تم النسخ ✓";
    })
    .catch(() => {
      copyBtn.textContent = "ماقدرتش أنسخ";
    });

  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyBtn.textContent = "نسخ 📋";
  }, 1500);
});
```

- **`navigator.clipboard.writeText(نص)`** بتنسخ النص. العملية **مش فورية**: بترجّع **Promise** (وعد بنتيجة هتيجي بعدين). هنتعلّمها بالتفصيل في وحدة الـ async، لكن ده كل اللي محتاجه هنا:
  - **`.then(...)`**: بيتنفّذ لو النسخ **نجح**.
  - **`.catch(...)`**: بيتنفّذ لو **فشل** (المتصفح رفض أو الصفحة مش آمنة).
- بنعرض رسالة للمستخدم في الزرار نفسه: `تم النسخ ✓` أو `ماقدرتش أنسخ`، ومحتاجين الزرار يرجع لنصه الأصلي بعد ثانية ونص.
- **`setTimeout(fn, 1500)`** بتنفّذ الدالة بعد ١٥٠٠ ملي ثانية. و**`clearTimeout(copyTimer)`** بتلغي المؤقّت القديم: لو المستخدم ضغط مرتين بسرعة، المؤقّت الأول مش هيرجّع النص قبل الأوان.
- **نصوص الرسايل بالظبط**: `نسخ 📋` و`تم النسخ ✓` و`ماقدرتش أنسخ`.

:::tests
زرار النسخ موجود في صف الأزرار ونصه نسخ :: !!$('.joke-card__actions > button.btn#copy') && txt('#copy') === 'نسخ 📋'
لما النسخ ينجح بيتنسخ نص النكتة الحالية وبتظهر رسالة تم النسخ :: let copied = null; Object.defineProperty(win.navigator, 'clipboard', { value: { writeText: (t) => { copied = t; return Promise.resolve(); } }, configurable: true }); click('#copy'); await wait(60); return copied === ev('current.text') && txt('#copy') === 'تم النسخ ✓';
لما النسخ يفشل بتظهر رسالة ماقدرتش أنسخ :: Object.defineProperty(win.navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('no')) }, configurable: true }); click('#copy'); await wait(60); return txt('#copy') === 'ماقدرتش أنسخ';
الزرار بيرجع لنصه الأصلي بعد ثانية ونص :: Object.defineProperty(win.navigator, 'clipboard', { value: { writeText: () => Promise.resolve() }, configurable: true }); click('#copy'); await wait(80); const mid = txt('#copy'); await wait(1700); return mid === 'تم النسخ ✓' && txt('#copy') === 'نسخ 📋';
استخدمت clipboard.writeText وsetTimeout :: /clipboard\s*\.\s*writeText\s*\(/.test(src.js) && /setTimeout\s*\(/.test(src.js)
:::
:::hint
جوا الـ handler: `navigator.clipboard.writeText(current.text).then(() => { ... }).catch(() => { ... });` وبعدها `setTimeout(() => { copyBtn.textContent = "نسخ 📋"; }, 1500);`
:::

## step: زرار المفضّلة

آخر الأزرار: قلب 🤍 بيحط النكتة في المفضّلة. أضفه في HTML:

```html
        <button class="btn btn--fav" id="fav" aria-pressed="false">🤍 مفضّلة</button>
```

هنخزّن المفضّلة في **`Set`** من الـ `id`s (مفيش تكرار، و`has` سريعة). الحالة والعناصر في أماكنهم:

```js
const favBtn = document.querySelector("#fav");
const cardEl = document.querySelector("#card");
```

```js
const favorites = new Set();
```

ودالة `renderFav` بتعرض حالة الزرار والكارت، ودالة `toggleFav` بتقلب الحالة. ضيفهم في قسم الدوال:

```js
function renderFav() {
  const isFav = favorites.has(current.id);
  cardEl.classList.toggle("is-fav", isFav);
  favBtn.setAttribute("aria-pressed", isFav);
  favBtn.textContent = isFav ? "❤️ في المفضّلة" : "🤍 مفضّلة";
}

function toggleFav() {
  if (favorites.has(current.id)) {
    favorites.delete(current.id);
  } else {
    favorites.add(current.id);
  }
  renderFav();
}
```

وفي آخر `showJoke` (علشان لما تتغيّر النكتة القلب يعكس حالتها هي):

```js
  renderFav();
```

وفي الأحداث:

```js
favBtn.addEventListener("click", toggleFav);
```

وفي CSS:

```css
.joke-card.is-fav {
  border-color: #f472b6;
}

.btn--fav[aria-pressed="true"] {
  border-color: #db2777;
  background: #fce7f3;
  color: #9d174d;
}
```

- المفضّلة **حالة منفصلة** (`favorites`)، والنكتة الحالية مجرد **سؤال عليها**: `favorites.has(current.id)`.
- **`classList.toggle("is-fav", isFav)`** بتضيف الكلاس أو بتشيله حسب `isFav`، فالكارت بيتلوّن بإطار وردي.
- **`aria-pressed`** بيقول لقارئ الشاشة إن الزرار «مفعّل». بنعمل له `setAttribute`، وفي CSS بنستخدم الـ attribute نفسه كشرط: `.btn--fav[aria-pressed="true"]`. الحالة الواحدة بتتحكم في الشكل والـ accessibility.
- أضفنا `renderFav()` في `showJoke`: لو النكتة الجاية مفضّلة القلب يبان مفعّل، ولو لأ يرجع عادي.

:::tests
زرار المفضّلة موجود وغير مفعّل في الأول :: !!$('.joke-card__actions > button.btn.btn--fav#fav') && $('#fav').getAttribute('aria-pressed') === 'false' && ev('favorites instanceof Set')
الضغطة بتفعّل الزرار والكارت وبتحفظ الـ id :: ev('favorites.clear(); showJoke(jokes[0])'); click('#fav'); return $('#fav').getAttribute('aria-pressed') === 'true' && $('#card').classList.contains('is-fav') && txt('#fav').includes('في المفضّلة') && ev('favorites.has(jokes[0].id)');
الضغطة التانية بتلغي التفعيل :: ev('favorites.clear(); showJoke(jokes[0])'); click('#fav'); click('#fav'); return $('#fav').getAttribute('aria-pressed') === 'false' && !$('#card').classList.contains('is-fav') && ev('favorites.size') === 0;
القلب بيعكس حالة كل نكتة لوحدها :: ev('favorites.clear(); showJoke(jokes[0])'); click('#fav'); ev('showJoke(jokes[1])'); const other = $('#fav').getAttribute('aria-pressed') === 'false' && !$('#card').classList.contains('is-fav'); ev('showJoke(jokes[0])'); return other && $('#fav').getAttribute('aria-pressed') === 'true';
شكل الحالة المفعّلة: إطار وردي للكارت وخلفية للزرار :: const s = doc.createElement('style'); s.textContent = '*,*::before,*::after{transition:none !important;}'; doc.head.appendChild(s); ev('favorites.clear(); showJoke(jokes[2])'); click('#fav'); return colorIs('#card', 'border-top-color', '#f472b6') && colorIs('#fav', 'background-color', '#fce7f3');
استخدمت Set :: /new\s+Set\s*\(/.test(src.js) && /\.has\s*\(/.test(src.js)
:::
:::hint
`const favorites = new Set();` ثم `renderFav` تحسب `isFav = favorites.has(current.id)` وتعمل `toggle` للكلاس وتحدّث `aria-pressed` والنص. و`toggleFav` تعمل `delete` لو موجود أو `add` لو مش موجود ثم تنادي `renderFav()`.
:::

## step: قايمة المفضّلة

المفضّلة محتاجة مكان تتشاف فيه. أضف القسم ده في HTML تحت الكارت:

```html
    <section class="favorites">
      <h2 class="favorites__title">المفضّلة (<span id="fav-count">0</span>)</h2>
      <ul class="favorites__list" id="fav-list"></ul>
      <p class="favorites__empty" id="fav-empty">
        لسه مفيش نكت مفضّلة. اضغط 🤍 على أي نكتة.
      </p>
    </section>
```

وفي JavaScript: عناصر القسم، ودالة بترسم القايمة من الـ `Set`:

```js
const favListEl = document.querySelector("#fav-list");
const favCountEl = document.querySelector("#fav-count");
const favEmptyEl = document.querySelector("#fav-empty");
```

```js
function renderFavorites() {
  favListEl.replaceChildren();

  favorites.forEach((id) => {
    const joke = jokes.find((j) => j.id === id);

    const li = document.createElement("li");
    li.className = "favorites__item";
    li.dataset.id = id;

    const span = document.createElement("span");
    span.textContent = joke.text;

    const del = document.createElement("button");
    del.className = "favorites__remove";
    del.textContent = "✕";
    del.setAttribute("aria-label", "شيل من المفضّلة");

    li.append(span, del);
    favListEl.append(li);
  });

  favCountEl.textContent = favorites.size;
  favEmptyEl.hidden = favorites.size > 0;
}
```

وبعد ما نقلب المفضّلة (جوه `toggleFav`، وقبل قفلة الدالة) نعيد رسم القايمة:

```js
  renderFavorites();
```

وحذف نكتة من القايمة بزرار ✕ بـ **Event Delegation** (ضيفه في الأحداث):

```js
favListEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".favorites__remove");
  if (!btn) return;

  const id = Number(btn.closest("li").dataset.id);
  favorites.delete(id);
  renderFav();
  renderFavorites();
});
```

وفي آخر الملف نرسم القايمة أول مرة:

```js
renderFavorites();
```

وبعدين CSS القسم:

```css
.favorites {
  margin-top: 32px;
}

.favorites__title {
  margin: 0 0 12px;
  font-size: 1.1rem;
}

.favorites__list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.favorites__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: #fff;
  border: 1px solid #fed7aa;
  border-radius: 12px;
}

.favorites__remove {
  flex: none;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: #ffedd5;
  color: #9a3412;
  font-size: 1rem;
  cursor: pointer;
}

.favorites__remove:hover {
  background: #fed7aa;
}

.favorites__empty {
  margin: 0;
  color: #4b5563;
}
```

- **`replaceChildren()`** بتفضّي القايمة قبل ما نرسمها من جديد: نمط **«فضّي ثم ارسم»** بيمنع التكرار.
- كل عنصر بنبنيه بـ **`createElement`** و**`textContent`** (مش `innerHTML`): نص النكتة بيتعامل معاه كنص عادي، فأمان.
- **`li.dataset.id = id`**: بنخزّن رقم النكتة على العنصر نفسه علشان نعرف مين اللي اتحذف.
- **الـ delegation**: listener واحد على `ul` بدل ما نربط listener لكل زرار ✕ (والقايمة بتتبني من جديد كل مرة). و`closest` بتوصل للزرار حتى لو الضغطة وقعت على حاجة جواه.
- **`dataset.id` نص**، فبنحوّله بـ `Number(...)` علشان `favorites.delete(id)` تلاقي الـ id (الـ Set بتفرّق بين `"3"` و`3`).
- **`favEmptyEl.hidden`**: رسالة «لسه مفيش» بتظهر لما القايمة فاضية بس. ومتحطش `display` على العنصر ده في CSS، لأنه بيلغي تأثير `hidden`.
- لازم بعد الحذف نادي **`renderFav()`** كمان: لو النكتة المحذوفة هي المعروضة، القلب يرجع غير مفعّل.

:::tests
القسم موجود: عنوان بالعدّاد وقايمة ورسالة الفراغ :: !!$('section.favorites > h2.favorites__title > #fav-count') && !!$('ul#fav-list.favorites__list') && !!$('p#fav-empty.favorites__empty')
لما مفيش مفضّلة: قايمة فاضية والعدّاد 0 والرسالة ظاهرة :: ev('favorites.clear(); showJoke(jokes[0]); renderFavorites()'); return $$('#fav-list li').length === 0 && txt('#fav-count') === '0' && $('#fav-empty').hidden === false;
نكتتين مفضّلتين بيظهروا بالترتيب والعدّاد 2 والرسالة مخفية :: ev('favorites.clear(); showJoke(jokes[0]); renderFavorites()'); click('#fav'); ev('showJoke(jokes[1])'); click('#fav'); const items = $$('#fav-list li'); return items.length === 2 && txt('#fav-count') === '2' && $('#fav-empty').hidden === true && items[0].textContent.includes(ev('jokes[0].text')) && items[1].textContent.includes(ev('jokes[1].text'));
زرار ✕ بيحذف النكتة من القايمة ومن الـ Set :: ev('favorites.clear(); showJoke(jokes[0]); renderFavorites()'); click('#fav'); ev('showJoke(jokes[1])'); click('#fav'); click('#fav-list li:first-child .favorites__remove'); return $$('#fav-list li').length === 1 && txt('#fav-count') === '1' && !ev('favorites.has(jokes[0].id)') && ev('favorites.has(jokes[1].id)');
حذف النكتة المعروضة بيطفّي القلب :: ev('favorites.clear(); showJoke(jokes[0]); renderFavorites()'); click('#fav'); ev('showJoke(jokes[1])'); click('#fav'); ev('showJoke(jokes[0])'); click('#fav-list li:first-child .favorites__remove'); return $('#fav').getAttribute('aria-pressed') === 'false';
القلب بيشيل النكتة من القايمة كمان :: ev('favorites.clear(); showJoke(jokes[0]); renderFavorites()'); click('#fav'); click('#fav'); return $$('#fav-list li').length === 0 && txt('#fav-count') === '0' && $('#fav-empty').hidden === false;
استخدمت closest وdataset وcreateElement :: /\.closest\s*\(/.test(src.js) && /dataset/.test(src.js) && /createElement\s*\(/.test(src.js)
شكل القايمة: من غير نقط وعناصر flex :: ev('favorites.clear(); showJoke(jokes[0]); renderFavorites()'); click('#fav'); return css('#fav-list', 'list-style-type') === 'none' && css('#fav-list li', 'display') === 'flex' && rect('#fav-list .favorites__remove').width >= 44;
:::
:::hint
`renderFavorites` تبدأ بـ `favListEl.replaceChildren()` وبعدين `favorites.forEach(id => ...)` تلاقي النكتة بـ `jokes.find` وتبني `li` فيه `span` للنص و`button.favorites__remove` للحذف، وفي الآخر تحدّث `favCountEl.textContent` و`favEmptyEl.hidden`.
:::

## step: أزرار الفئات (HTML وCSS)

قبل الـ JavaScript نجهّز الشكل: صف أزرار فلترة فوق الكارت. أضف في HTML بعد الهيدر:

```html
    <div class="chips" role="group" aria-label="فئة النكت">
      <button class="chip is-active" data-category="all" aria-pressed="true">الكل</button>
      <button class="chip" data-category="code" aria-pressed="false">برمجة</button>
      <button class="chip" data-category="school" aria-pressed="false">مدرسة</button>
      <button class="chip" data-category="life" aria-pressed="false">حياة</button>
    </div>
```

وفي CSS:

```css
.chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
}

.chip {
  padding: 8px 18px;
  border: 2px solid #fdba74;
  border-radius: 999px;
  background: #fff;
  color: #9a3412;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.chip:hover {
  background: #ffedd5;
}

.chip:focus-visible {
  outline: 3px solid #c2410c;
  outline-offset: 2px;
}

.chip.is-active {
  border-color: #c2410c;
  background: #c2410c;
  color: #fff;
}
```

- **`data-category`** بيربط كل زرار بالفئة اللي هيفلتر بيها. القيم `code` و`school` و`life` هي **نفس** مفاتيح الفئات في `jokes`، و`all` معناها بدون فلتر.
- **`role="group"` و`aria-label`**: قارئ الشاشة يعرف إن الأزرار دي مجموعة واحدة اسمها «فئة النكت».
- **`aria-pressed`** و**`is-active`**: الزرار المختار عليه الاتنين. الأول للـ accessibility والتاني للشكل.
- **`justify-content: center`** و**`flex-wrap`**: الأزرار في النص، وبتلفّ على الموبايل.
- **ارتفاع الزرار ٤٤px على الأقل** علشان يسهل الضغط بالإصبع.

:::tests
صف الفئات فوق الكارت وله role وaria-label :: !!$('div.chips[role="group"][aria-label]') && !!($('.chips').compareDocumentPosition($('#card')) & 4)
٤ أزرار بالترتيب الكل وبرمجة ومدرسة وحياة :: $$('.chips > button.chip').map(b => b.dataset.category).join() === 'all,code,school,life' && $$('.chips .chip').map(b => b.textContent.trim()).join() === 'الكل,برمجة,مدرسة,حياة'
الأول مفعّل وباقي الأزرار لأ :: $$('.chip').map(b => b.classList.contains('is-active') + ':' + b.getAttribute('aria-pressed')).join() === 'true:true,false:false,false:false,false:false'
الأزرار كبسولات في الوسط وبتلفّ :: css('.chips', 'display') === 'flex' && css('.chips', 'justify-content') === 'center' && css('.chips', 'flex-wrap') === 'wrap' && parseFloat(css('.chip', 'border-radius')) >= 20
المفعّل بلون #c2410c ونصه أبيض وغير المفعّل أبيض :: colorIs('.chip.is-active', 'background-color', '#c2410c') && colorIs('.chip.is-active', 'color', '#ffffff') && colorIs('.chip:not(.is-active)', 'background-color', '#ffffff')
الأزرار مريحة للمس (٤٤px) ومفيش تمرير أفقي @320 :: $$('.chip').every(b => b.getBoundingClientRect().height >= 44) && doc.documentElement.scrollWidth <= 320
:::
:::hint
`div.chips[role="group"][aria-label="فئة النكت"]` وجواه ٤ أزرار `button.chip` بـ `data-category` و`aria-pressed`. الأول عليه `is-active`.
:::

## step: تفعيل الفلترة

دلوقتي نخلّي الأزرار تشتغل. أولاً اختار الصف وعرّف **حالة** الفئة المختارة:

```js
const chipsEl = document.querySelector(".chips");
let activeCategory = "all";
```

وبدّل `randomJoke` بنسخة بتختار من **الفئة النشطة** بس:

```js
function randomJoke() {
  const pool = jokes.filter(
    (j) => activeCategory === "all" || j.category === activeCategory
  );
  const others = pool.filter((j) => j !== current);
  const list = others.length > 0 ? others : pool;
  return list[Math.floor(Math.random() * list.length)];
}
```

وضيف الـ handler في الأحداث:

```js
chipsEl.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;

  activeCategory = chip.dataset.category;

  chipsEl.querySelectorAll(".chip").forEach((c) => {
    const isActive = c === chip;
    c.classList.toggle("is-active", isActive);
    c.setAttribute("aria-pressed", isActive);
  });

  showJoke(randomJoke());
});
```

- **`activeCategory`** حالة جديدة. النكتة العشوائية بقت تتحدّد من **الحالتين**: الفئة النشطة والنكتة الحالية.
- **`pool`** هي النكت المسموحة (الكل، أو فئة معيّنة). **`others`** هي الـ pool من غير النكتة الحالية. لو الـ pool فيه نكتة واحدة بس `others` هتبقى فاضية، فبنرجع لـ `pool` علشان الدالة ما تفشلش أبداً.
- **Event Delegation** تاني: listener واحد على الصف كله، و`closest(".chip")` بتجيب الزرار المضغوط.
- جوه `forEach` بنحدّث **كل** الأزرار: واحد بس `is-active` و`aria-pressed="true"`. وبنعرض نكتة من الفئة الجديدة فوراً.

:::tests
اختيار «مدرسة» بيعرض فوراً نكتة مدرسة :: ev('showJoke(jokes[0])'); click('.chip[data-category="school"]'); return ev('current.category') === 'school';
بعد اختيار فئة كل النكت الجاية منها :: click('.chip[data-category="life"]'); for (let i = 0; i < 40; i++) { click('#new-joke'); if (ev('current.category') !== 'life') return false; } return true;
الزرار المختار هو بس المفعّل (is-active وaria-pressed) :: click('.chip[data-category="code"]'); return $$('.chip').map(b => b.classList.contains('is-active') + ':' + b.getAttribute('aria-pressed')).join() === 'false:false,true:true,false:false,false:false';
كل فئة بتشتغل :: return ['code', 'school', 'life'].every((c) => { click('.chip[data-category="' + c + '"]'); return ev('current.category') === c; });
«الكل» بيرجّع النكت المتنوّعة :: click('.chip[data-category="all"]'); const cats = new Set(); for (let i = 0; i < 100; i++) { click('#new-joke'); cats.add(ev('current.category')); } return cats.size === 3 && $('.chip.is-active').dataset.category === 'all';
randomJoke لسه ما بترجّعش الحالية جوه الفئة :: click('.chip[data-category="code"]'); for (let i = 0; i < 100; i++) { if (ev('randomJoke() === current')) return false; } return true;
عندك حالة activeCategory :: ev('typeof activeCategory') === 'string' && /activeCategory/.test(src.js)
:::
:::hint
`activeCategory = chip.dataset.category;` ثم `forEach` على كل الـ `.chip` لتحديث `is-active` و`aria-pressed`، وبعدين `showJoke(randomJoke())`. و`randomJoke` بتفلتر الأول بـ `activeCategory === "all" || j.category === activeCategory`.
:::

## step: اختصارات الكيبورد

نخلّي التطبيق يشتغل بالكيبورد: **`N`** لنكتة جديدة و**`F`** للمفضّلة. حدث `keydown` على `document` كله:

```js
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.code === "KeyN") {
    showJoke(randomJoke());
  } else if (e.code === "KeyF") {
    toggleFav();
  }
});
```

- **`e.code`** هو **المكان الفعلي للزرار** على الكيبورد (`KeyN`)، مش الحرف اللي بيكتبه. لو المستخدم كيبوردة عربي، `e.key` هتبقى `"ن"` مش `"n"` والاختصار مش هيشتغل. **`e.code` بتشتغل مع أي لغة.**
- `if (e.ctrlKey || e.metaKey || e.altKey) return;` بتتجاهل اختصارات المتصفح (`Ctrl+F` للبحث مثلاً). من غيرها كنا هنكسر البحث في المتصفح!
- استخدمنا `toggleFav()` و`showJoke(randomJoke())` اللي كتبناهم قبل كده: لأن الكود اتقسّم لدوال صغيرة، الاختصار أخد **سطرين بس**.

:::tests
زرار N بيجيب نكتة جديدة :: const before = ev('current'); doc.body.dispatchEvent(new win.KeyboardEvent('keydown', { code: 'KeyN', key: 'n', bubbles: true })); return ev('current') !== before && txt('#text') === ev('current.text');
زرار F بيقلب المفضّلة :: ev('favorites.clear(); showJoke(jokes[0])'); const f = () => doc.body.dispatchEvent(new win.KeyboardEvent('keydown', { code: 'KeyF', key: 'f', bubbles: true })); f(); const on = ev('favorites.has(jokes[0].id)') && $('#fav').getAttribute('aria-pressed') === 'true'; f(); return on && !ev('favorites.has(jokes[0].id)');
بيشتغل مع الكيبورد العربي (key عربي وcode KeyN) :: const before = ev('current'); doc.body.dispatchEvent(new win.KeyboardEvent('keydown', { code: 'KeyN', key: 'ن', bubbles: true })); return ev('current') !== before;
Ctrl مضغوط مبيعملش حاجة :: const before = ev('current'); doc.body.dispatchEvent(new win.KeyboardEvent('keydown', { code: 'KeyN', key: 'n', ctrlKey: true, bubbles: true })); return ev('current') === before;
أي زرار تاني مبيعملش حاجة :: const before = ev('current'); doc.body.dispatchEvent(new win.KeyboardEvent('keydown', { code: 'KeyX', key: 'x', bubbles: true })); return ev('current') === before;
استخدمت keydown وe.code :: /["']keydown["']/.test(src.js) && /\.code\b/.test(src.js)
:::
:::hint
`document.addEventListener("keydown", (e) => { ... })` وجواها `if (e.ctrlKey || e.metaKey || e.altKey) return;` ثم `if (e.code === "KeyN") ... else if (e.code === "KeyF") ...`
:::

## step: اللمسات الأخيرة

آخر خطوة: **إتاحة وحركة**. أولاً: النكتة بتتغيّر من غير ما الصفحة تتحمّل، فقارئ الشاشة مش هيعرف. نضيف `aria-live` على الفقرة:

```html
      <p class="joke-card__text" id="text" aria-live="polite">
        المبرمج راح السوبرماركت. مراته قالتله: هات علبة لبن، ولو لقيت بيض
        هات ١٠. رجع ومعاه ١٠ علب لبن. قالتله: ليه؟ قالها: لقيت بيض!
      </p>
```

ثانياً: حركة دخول للكارت مع كل نكتة جديدة. في CSS:

```css
.joke-card.enter {
  animation: pop 0.35s ease;
}

@keyframes pop {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .joke-card.enter {
    animation: none;
  }
}
```

وفي `showJoke` (في آخر الدالة) بنعيد تشغيل الحركة:

```js
  cardEl.classList.remove("enter");
  void cardEl.offsetWidth;
  cardEl.classList.add("enter");
```

- **`aria-live="polite"`**: أي تغيير في النص يتقرأ لمستخدم قارئ الشاشة من غير ما يقاطع اللي بيقراه.
- **سر إعادة تشغيل الحركة**: الـ animation بتشتغل لما الكلاس **يتضاف**. لو الكلاس موجود أصلاً مش هيحصل حاجة، فبنشيله الأول. وسطر **`void cardEl.offsetWidth`** بيجبر المتصفح يحسب التخطيط، فبيحس إن الكلاس اتشال فعلاً قبل ما نرجّعه. من غيره الشيل والإضافة بيتجمّعوا وبيتلغوا.
- **`@media (prefers-reduced-motion: reduce)`**: ناس كتير بتقفّل الحركة من إعدادات الجهاز (دوخة أو حساسية). بنحترم اختيارهم ونلغي الحركة.
- جرّب بنفسك: ضيّق نافذة المعاينة لـ ٣٢٠px وشوف إن كل حاجة لسه مظبوطة.

:::tests
فقرة النكتة عليها aria-live=polite :: $('#text').getAttribute('aria-live') === 'polite'
الكارت بياخد كلاس enter مع كل نكتة جديدة :: click('#new-joke'); const a = $('#card').classList.contains('enter'); click('#new-joke'); return a && $('#card').classList.contains('enter');
الحركة اسمها pop ومدّتها بين 0.2 و0.6 ثانية :: click('#new-joke'); const d = parseFloat(css('#card', 'animation-duration')); return css('#card', 'animation-name') === 'pop' && d >= 0.2 && d <= 0.6 && /@keyframes\s+pop\b/.test(src.css);
فيه إلغاء للحركة لمن يفضّل تقليل الحركة :: /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)[\s\S]*animation\s*:\s*none/.test(src.css)
الحركة بتتعاد من أول وجديد (فيه تحديث للتخطيط بين الإزالة والإضافة) :: /classList\s*\.\s*remove\s*\(\s*["']enter["']\s*\)[\s\S]*(offsetWidth|offsetHeight|getBoundingClientRect|getAnimations|requestAnimationFrame)[\s\S]*classList\s*\.\s*add\s*\(\s*["']enter["']\s*\)/.test(src.js)
على الموبايل كل حاجة جوه الشاشة والأزرار مريحة @320 :: doc.documentElement.scrollWidth <= 320 && $$('.btn').every(b => b.getBoundingClientRect().right <= 320 && b.getBoundingClientRect().height >= 44)
:::
:::hint
في آخر `showJoke`: `cardEl.classList.remove("enter");` ثم `void cardEl.offsetWidth;` ثم `cardEl.classList.add("enter");`. وفي CSS: `.joke-card.enter { animation: pop 0.35s ease; }` مع `@keyframes pop`.
:::
