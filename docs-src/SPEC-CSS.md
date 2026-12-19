# SPEC-CSS — إضافة CSS لمواصفة التوثيق (اقرأ SPEC.md الأول، ده ملحق)

الموقع: توثيق عربي للمبتدئين بـ **العامية المصرية**. الأسلوب والـ Markdown grammar والـ lint هما نفس HTML بالظبط
(`docs-src/SPEC.md`). الملف ده بيضيف اللي مختلف في CSS.

## 1) أماكن الملفات
- كل صفحة: `docs-src/css/<cat>/<id>.md` (الـ `cat` و`id` من `docs-src/css/manifest.json` — **متغيّرهومش**).
- أمثلة جاهزة تقلّدها: **`docs-src/css/spacing/padding.md`** (خاصية normal، النموذج الذهبي)، وللـ compact اتفرّج على
  `docs-src/html/attrs/attr-accept.md`، وللـ guide على `docs-src/html/start/block-inline.md`.
- الفحص: `node tools/docs.js check docs-src/css/<cat>/<id>.md` — لازم يطلع `OK` (الـ warnings المقبولة بس: سطر كود أطول من 96).
  متفحصش الـ build الكامل ومتعدّلش `categories.json` ولا `manifest.json`.

## 2) الـ Front matter (CSS)
```
---
id: <id من المانيفست>
kind: property | selector | pseudoclass | pseudoelement | atrule | function | datatype | guide
cat: <cat>
chip: <chip من المانيفست>        # للـ guide متحطّش chip
title: <عنوان عربي قصير>          # عربي بس! من غير أقواس لاتينية. مثال: «المسافة الداخلية (padding)» / «حالة التمرير بالماوس» / «دالة الحساب»
en: <الاسم الإنجليزي>             # مثال: CSS padding property
status: stable | experimental | deprecated | obsolete
support: all | limited | none     # all = Baseline متاح في كل المتصفحات الحديثة. limited = لسه جديد/مش في كلهم (وضّح في supportNote)
supportNote: (اختياري، سطر عربي)
size: compact | (سيبه فاضي = normal)    # زي المانيفست بالظبط
mdn: <mdn من المانيفست>           # مسار بعد https://developer.mozilla.org/en-US/docs/Web/CSS/
summary: جملة أو اتنين بالمصري (بتظهر تحت العنوان وفي البحث)
keywords: عربي وإنجليزي مفصول بفاصلة (مرادفات، كلمات المبتدئين: «مسافة، ظل، توسيط…»)
related: ids من css (كمان `html:div` لو عنصر HTML) — 2 على الأقل، لازم يكونوا موجودين في `categories.json`
---
```
الـ guides: `kind: guide` من غير chip/mdn/support (ولا size).

## 3) الأقسام المطلوبة حسب النوع (`## key`)
| النوع | إجباري |
|---|---|
| guide | `intro` (≥600 حرف)، `examples` (≥3) + أي `## section: عنوان` تحب (شروحات، جداول مقارنة بالقوائم…)، و`quiz`/`refs` مفضّلين |
| property | intro، try، syntax، **values**، use، avoid، examples، mistakes، quiz، refs (+`a11y` لو منطقي) |
| selector / pseudoclass / pseudoelement / atrule / function / datatype | intro، try، syntax، use، avoid، examples، mistakes، quiz، refs (+`values` لو في قيم/معاملات تتشرح، +`a11y`) |

الحدود الدنيا (الـ lint بيرفض لو أقل): normal = intro ≥500 حرف، examples ≥4، mistakes ≥2، quiz ≥3، use ≥3، avoid ≥2، values ≥3 (property).
compact = intro ≥320، examples ≥3، mistakes ≥1، quiz ≥2، use ≥2، avoid ≥1، values ≥2.
**الـ compact مش معناه كسول**: برضه شرح بالمصري ومعلومة صح، بس أقصر. الـ normal: اشرح بعمق ومثال عملي واقعي.

### قسم `values`
كل قيمة مسموحة (أو دالة/معامل) عنوان `### قيمة` (ممكن `### value {deprecated}` أو `{experimental}`) وتحته فقرة شرح بالمصري (+ مثال كود صغير لو يفيد).
عنوان القيمة كود لاتيني عادي بدون backticks: `### flex-start` أو `### <length>` أو `### 0` — الحد 48 حرف.
اشرح **إيه اللي بتعمله القيمة وإمتى تستخدمها**، مش بس اسمها.

## 4) الأمثلة الحيّة (الأهم)
- بلوك ```` ```html ```` = **مثال حي** بيتعرض في iframe، فاكتب فيه `<style>` + HTML صغير يبيّن الأثر **بصرياً** (ألوان واضحة، حدود، أبعاد كفاية). ده الأساس في CSS.
- ```` ```css nolive ```` أو ```` ```css ```` = كود ثابت للشرح (الصيغة، bad/good في mistakes).
- الصفحة المعروضة RTL، الخط 16px. الـ iframe مفيهوش إنترنت: **متستخدمش صور/خطوط خارجية**. للصور استخدم `<div>` ملوّن أو SVG inline أو gradient.
- **ألوان دافئة هادية** في الأمثلة (بني `#7a4a1d` `#c9772f` `#b5551f`، أخضر `#3d7a5a`، كريمي `#efe0bd` `#f3e6c9`، أزرق رمادي `#4c78a3`)، **ممنوع** الأبيض الصريح `#fff` والأسود `#000` والألوان الصارخة (neon).
- المثال لازم يتفرج عليه المبتدئ ويفهم: كل مثال عنوانه `### 1) …` + جملة شرح عربي (مش بتبدأ بـ `#`) + كود + 2-4 نقاط.
- جرّب تفكّر في الـ hover: الأمثلة مفيش فيها JS تفاعلي أوتوماتيك، فلو الخاصية محتاجة تفاعل (`:hover`، `:focus`) اكتب في الشرح «مرّر الماوس / اضغط Tab»؛
  و/أو اعمل `<input>`/`<details>`/`<button>` تتفاعل بنفسها. لو الحالة صعب تتعمل (زي `:visited`) اشرحها بصيغة كود وبس (`nolive`).
- كل مثال لازم يشتغل فعلاً في Chrome الحديث. **اتأكد من صحة الـ CSS** — متألفش خصائص/قيم مش موجودة.

## 5) الأسلوب (مهم جداً)
- **عامية مصرية** طبيعية («بيعمل، عايز، دلوقتي، كده، يعني، ازاي، علشان، مش، لسه، اتعلّم»)، مش فصحى مكلّفة ومش عامية سوقية. مصطلحات CSS تفضل إنجليزي بين backticks.
- المخاطَب مبتدئ ما يعرفش غير HTML الأساسي. اشرح الكلمة الصعبة أول ما تظهر. استخدم **تشبيهات من الحياة** (`> [!analogy]`) و`> [!tip]` و`> [!warn]` و`> [!key]` و`> [!note]`.
- فقرة intro: ابدأ بـ «إيه هي ببساطة» وبعدين «إزاي المتصفح بيتعامل معاها»، وبعدين نقطة بتلخبط المبتدئين.
- **صحة تقنية أولاً**: لو مش متأكد من تفصيلة أو دعم المتصفحات ابحث (WebSearch) أو اكتب بحذر. متألفش خصائص أو أرقام دعم.
- ربط ذكي بصفحات تانية: `[[id]]` للـ CSS (مثال `[[box-sizing]]`, `[[hover]]`, `[[at-media]]`, `[[fn-calc]]`, `[[dt-length]]`, `[[kw-important]]`)،
  و`[[html:div]]` لعنصر HTML، و`[[id|نص مخصص]]`. وبرضه backticks زي `` `margin-top` `` و`` `:hover` `` و`` `@media` `` و`` `calc()` `` و`` `<div>` `` و`` `<length>` `` بتتحوّل لروابط تلقائياً لو الصفحة موجودة.
  اربط بكثرة (أول مرة بس في الفقرة) لكن بس لصفحات موجودة في `categories.json` (شوف الأيدي: `node tools/docs.js ids --lib css` و`--lib html`).
- ممنوع: جداول Markdown (`| |`)، وسوم HTML خام برّه backticks في الشرح (`<div>` لازم backticks)، وبدء سطر وصف المثال بـ `#`.
- بلوك الـ quiz: `### السؤال` ثم 4 اختيارات `- [ ]` و`- [x]` واحد صح، ثم سطر شرح بعده. كل الأسئلة بتختبر الفهم مش الحفظ.
- `refs`: 2-3 لينكات https (أولها MDN بنفس الـ mdn من الـ front matter: `https://developer.mozilla.org/en-US/docs/Web/CSS/<mdn>`)، ممكن web.dev أو CSS-Tricks لو أنت متأكد إن الرابط موجود.

## 6) إيه اللي بيتغيّر حسب النوع
- **property**: `syntax` فيه الصيغة الرسمية المبسطة + أمثلة القيم؛ `values` كل قيمة شرح؛ اذكر **القيمة المبدئية** (initial) وهل بتتوارث (inherited) وهل بتتحرك (animatable) في نقطة من `syntax` bullets.
- **pseudoclass/pseudoelement**: `syntax` بالـ selector (مثلاً `a:hover { … }`)، وضّح **إمتى بتتفعّل**، الـ specificity (بتتعامل زي class)، وأمثلة حيّة قابلة للتجربة.
- **atrule**: وضّح الصيغة (`@media (condition) { … }`) وكل جزء، والأماكن اللي بتتكتب فيها.
- **function**: الصيغة، المعاملات (في `values`)، الخصائص اللي بتقبلها، وأمثلة.
- **datatype**: إيه الأنواع/الوحدات/القيم المسموحة وأين بتتستخدم (`values`).
- **selector**: الصيغة، مثال HTML + CSS، الـ specificity، الفرق عن الأقارب.

## 7) تفاصيل لينت مهمة (من تجربة HTML)
- الوصف بعد عنوان `###` لازم فيه حروف عربية. `try` بلوك واحد ```html قصير.
- `mistakes`: `### عنوان` ثم بلوك `bad` وبلوك `good` (لغة `css` أو `html`) ثم فقرة «ليه».
- لو كتبت `## a11y` لازم نقطتين على الأقل.
- العنوان `title` عربي بس. الأرقام اللاتينية مسموحة.
- متكتبش `<style>` برّه بلوك ```html.
- سطور الكود ≤ 96 حرف قدر الإمكان.
