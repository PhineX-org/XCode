---
id: pseudo-classes
type: lesson
title: الـ Pseudo-classes
summary: بتنسّق العناصر حسب حالتها (hover و focus و active) وحسب مكانها (first-child و nth-child و not) وحسب حالة الفورم (checked و disabled و invalid) من غير ما تضيف أي class في الـ HTML.
time: 20
level: مبتدئ
tags: pseudo-class, hover, focus, active, nth-child, not, checked, disabled
---

## 🧭 فكرة الدرس

لحد دلوقتي كنا بنشاور على العناصر **بشكلها الثابت**: وسم أو class أو id. لكن الصفحة الحقيقية **بتتغيّر**: الماوس بيعدّي على زرار، المستخدم بيدوس على حقل، الـ checkbox بيتعلّم، الزرار بيتقفل. وكمان فيه عناصر محتاج تميّزها بمكانها: «أول بند»، «كل بند زوجي»، «آخر عنصر».

الـ **pseudo-class (الفئة الشبه)** هي علامة بتتكتب بعد الـ selector بنقطتين `:` وبتقول «العنصر ده **بس لما** يكون في الحالة دي». يعني `button:hover` معناها «الزرار لما الماوس يكون فوقه». والجميل إن ده كله CSS صافي، من غير JavaScript ومن غير ما تلمس الـ HTML.

> [!analogy] التشبيه
> الإشارة المرورية نفسها (العنصر) ثابتة، لكن لونها بيتغيّر حسب الحالة: أحمر لما تكون «واقف»، أخضر لما تكون «ماشي». الـ pseudo-class هو اللي بيقولك «لما الإشارة تكون في حالة كذا، اعمل التنسيق ده».

الشكل العام: `selector:pseudo-class { ... }` ومن غير مسافات قبل أو بعد النقطتين.

## 🖱️ ١) حالات التفاعل

دي أشهر مجموعة، وبتخلّي الصفحة «حيّة»:

| الـ pseudo-class | متى بتشتغل |
|---|---|
| `:hover` | الماوس فوق العنصر |
| `:active` | العنصر بيتضغط عليه حالاً (إصبع على الماوس) |
| `:focus` | العنصر مركّز عليه (حقل بتكتب فيه، أو وصلت له بالـ Tab) |
| `:focus-visible` | زي `:focus` بس لما التركيز جاي من **الكيبورد** (أو لما المتصفح يشوف إنه محتاج حلقة واضحة) |
| `:focus-within` | الأب لما أي حاجة جواه متركّز عليها |

```css
.btn {
  background: #4f46e5;
  color: white;
}
.btn:hover {
  background: #4338ca;      /* أغمق لما الماوس يعدّي */
}
.btn:active {
  transform: scale(0.97);   /* بيتضغط شوية لما تدوس */
}
.btn:focus-visible {
  outline: 3px solid #a5b4fc;
  outline-offset: 3px;
}
```

```html live h=210
<style>
  .btn {
    padding: 10px 24px; border: 0; border-radius: 8px;
    background: #4f46e5; color: white; font-size: 1rem; cursor: pointer;
  }
  .btn:hover { background: #4338ca; }
  .btn:active { transform: scale(0.95); }
  input { padding: 8px; border: 2px solid #cbd5e1; border-radius: 6px; }
  input:focus { border-color: #4f46e5; outline: none; }
</style>
<p>مرّر الماوس على الزرار وادوس عليه:</p>
<button class="btn">زرار تفاعلي</button>
<p>ودوس جوه الحقل:</p>
<input placeholder="اكتب هنا">
```

### إيه الفرق بين focus و focus-visible؟

لما تدوس على زرار بالماوس، المتصفح ممكن يديه `:focus` لكن مش بالضرورة عايز حلقة كبيرة حواليه. أما لما حد بيتنقل بـ **Tab** فالحلقة ضرورية عشان يعرف هو فين. الـ `:focus-visible` هو اللي بيفرّق، وعلشان كده هو الأفضل لحلقة الأزرار والروابط. أما الحقول النصية فبنستخدم `:focus` لأنهم دايماً محتاجين يوضّحوا إن المستخدم بيكتب فيهم.

> [!warn] الموبايل مفيهوش hover
> على الشاشات اللمس مفيش «ماوس فوق العنصر». فمتخبّيش معلومة مهمة ورا `:hover`، واعتبره تحسين بصري إضافي بس. الحاجة الأساسية لازم تكون ظاهرة من غيره.

## 🔢 ٢) حسب المكان: Structural

بتختار العنصر **بترتيبه** وسط إخوانه من غير أي class:

```css
li:first-child { font-weight: bold; }     /* أول li */
li:last-child  { border-bottom: 0; }      /* آخر li */
li:nth-child(2) { color: crimson; }       /* التاني بالظبط */
li:nth-child(odd)  { background: #f1f5f9; }  /* الفردي: 1 3 5 */
li:nth-child(even) { background: white; }    /* الزوجي: 2 4 6 */
```

الـ `:nth-child()` أقوى واحدة، وبتقبل:

+ رقم: `:nth-child(3)` التالت.
+ كلمة: `odd` (فردي) أو `even` (زوجي).
+ معادلة `an+b`: `:nth-child(3n)` كل تالت عنصر (3 و6 و9)، و`:nth-child(n+4)` من الرابع لآخره، و`:nth-child(-n+3)` أول ٣ بس.

```html live h=250
<style>
  ul { list-style: none; padding: 0; width: 220px; }
  li { padding: 8px 12px; }
  li:nth-child(odd) { background: #e0e7ff; }
  li:first-child { font-weight: bold; }
  li:last-child { color: crimson; }
</style>
<ul>
  <li>الأول</li><li>التاني</li><li>التالت</li>
  <li>الرابع</li><li>الخامس</li>
</ul>
```

وبرضه فيه: `:only-child` (الابن الوحيد)، و`:first-of-type` و`:last-of-type` (أول وآخر عنصر **من نوعه**، مفيد لما الأب فيه وسوم مختلفة).

## 🚫 ٣) الـ :not(): الاستثناء

بتختار «كل حاجة **ما عدا** دي»:

```css
li:not(.done) { font-weight: bold; }
a:not([href]) { color: gray; }
.card:not(:last-child) { margin-bottom: 16px; }
```

المثال الأخير مشهور جداً: مسافة تحت كل كارت **ما عدا الأخير** (علشان مسافة زيادة متظهرش في آخر القايمة).

## 📝 ٤) حالات الفورم

بتتغيّر مع تفاعل المستخدم من غير JS:

```css
input:checked + label { color: seagreen; font-weight: bold; }
input:disabled { background: #e2e8f0; cursor: not-allowed; }
input:required { border-left: 4px solid orange; }
input:invalid { border-color: crimson; }
input:valid { border-color: seagreen; }
```

+ **`:checked`**: الـ checkbox أو الـ radio المعلّم.
+ **`:disabled`** و**`:enabled`**: المقفول والمفتوح.
+ **`:required`** و**`:optional`**: الحقل الإجباري والاختياري.
+ **`:valid`** و**`:invalid`**: الحقل اللي قيمته صح أو غلط حسب قواعد الـ HTML (زي `type="email"` أو `required`).

العلامة `+` في `input:checked + label` معناها «الـ label اللي **بعد** الـ input مباشرة». هنفصّلها في درس الـ combinators.

```html live h=210
<style>
  input:checked + label { color: seagreen; font-weight: bold; }
  input:invalid { border: 2px solid crimson; }
  input:valid { border: 2px solid seagreen; }
</style>
<input type="checkbox" id="c1"><label for="c1">وافقت على الشروط</label>
<p><input type="email" placeholder="اكتب إيميل صح" required></p>
```

## 🛠️ جرّب بنفسك

:::try css title="تنسيق حسب المكان" h=330
القايمة فيها خمس بنود والتاني منهم عليه class `done`. اكتب:

1. `li:first-child` يبقى `font-weight: bold`.
2. البنود الزوجية (`:nth-child(even)`) خلفيتها `#f1f5f9`.
3. `li:last-child` لونه `crimson`.
4. كل `li` **ما عدا** اللي عليه `done` (`:not(.done)`) حجم خطه `1.125rem`.
---html
<ul class="list">
  <li>أول بند</li>
  <li class="done">تاني بند</li>
  <li>تالت بند</li>
  <li>رابع بند</li>
  <li>آخر بند</li>
</ul>
---starter
/* اكتب قواعدك هنا */

---tests
أول بند بولد :: Number(css('li:nth-child(1)', 'font-weight')) >= 700
البنود الزوجية (2 و4) لونها #f1f5f9 :: colorIs('li:nth-child(2)', 'background-color', '#f1f5f9') && colorIs('li:nth-child(4)', 'background-color', '#f1f5f9')
البنود الفردية من غير خلفية :: css('li:nth-child(3)', 'background-color') === 'rgba(0, 0, 0, 0)'
آخر بند لونه crimson :: css('li:last-child', 'color') === rgb('crimson')
البنود من غير done خطها 18px :: css('li:nth-child(1)', 'font-size') === '18px' && css('li:nth-child(3)', 'font-size') === '18px'
البند اللي عليه done خطه عادي 16px :: css('li.done', 'font-size') === '16px'
---solution
li:first-child { font-weight: bold; }
li:nth-child(even) { background: #f1f5f9; }
li:last-child { color: crimson; }
li:not(.done) { font-size: 1.125rem; }
---hint
`even` للزوجي و`:not(.done)` معناها «اللي مش عليه class اسمه done». والنقطتين بيتكتبوا ملزوقين في الـ selector.
:::

:::try css title="حالات التفاعل والفورم" h=340
اكتب قواعد:

1. `.btn:hover` خلفيته `#4338ca`.
2. `input:disabled` خلفيته `#e2e8f0` و`cursor: not-allowed`.
3. `input:checked + label` لونه `seagreen` (يتغيّر لما تعلّم المربع).
---html
<button class="btn">حفظ</button>
<p><input id="off" value="حقل مقفول" disabled></p>
<p><input type="checkbox" id="agree"><label for="agree">موافق</label></p>
---starter
.btn {
  background: #4f46e5;
  color: white;
  border: 0;
  padding: 8px 20px;
}

---tests
فيه قاعدة .btn:hover بتغيّر الخلفية لـ #4338ca :: const R = [...doc.styleSheets].flatMap(s => [...s.cssRules]); return R.some(r => /\.btn:hover/.test(r.selectorText || '') && rgb(r.style.backgroundColor || r.style.background) === rgb('#4338ca'))
الحقل المقفول خلفيته #e2e8f0 :: colorIs('#off', 'background-color', '#e2e8f0')
الحقل المقفول مؤشره not-allowed :: css('#off', 'cursor') === 'not-allowed'
الـ label قبل التعليم مش خضرا :: css('label', 'color') !== rgb('seagreen')
الـ label بعد تعليم المربع بقت seagreen :: check('#agree', true); return css('label', 'color') === rgb('seagreen')
---solution
.btn {
  background: #4f46e5;
  color: white;
  border: 0;
  padding: 8px 20px;
}
.btn:hover { background: #4338ca; }
input:disabled {
  background: #e2e8f0;
  cursor: not-allowed;
}
input:checked + label { color: seagreen; }
---hint
`input:disabled` بيشاور على الحقول المقفولة. و`input:checked + label` معناها «الـ label اللي بعد input معلّم».
:::

## 🔍 أخطاء شائعة

### ١) مسافة قبل النقطتين

```css bad
a :hover { color: red; }
```

```css good
a:hover { color: red; }
```

المسافة بتغيّر المعنى: `a :hover` معناها «أي عنصر **جوه** a ماوس فوقه»، مش الرابط نفسه.

### ٢) ترتيب hover وactive

لو كتبت `:active` قبل `:hover` فالـ hover هيغطّي عليه (القوة واحدة، والأخير يكسب). اكتب `:hover` الأول ثم `:active`.

### ٣) شيل الـ outline من غير بديل

```css bad
input:focus { outline: none; }
```

من غير بديل (زي `border-color` أو `box-shadow`) المستخدم بالكيبورد مش هيعرف هو فين.

### ٤) الاعتماد على hover لوحده

على الموبايل مفيش hover. خلّي أي معلومة أو قايمة مهمة ظاهرة من غيره.

### ٥) nth-child بيعدّ كل الإخوان

`p:nth-child(2)` معناها «عنصر هو **التاني بين كل إخواته** وكمان بيبقى `p`». لو التاني وسم تاني مش هيتطبّق. لو عايز تعدّ من نوع واحد استخدم `:nth-of-type()`.

## ✅ ملخص

+ الـ pseudo-class بتتكتب بنقطتين بعد الـ selector وبتختار العنصر **في حالة معيّنة**.
+ التفاعل: `:hover` و`:active` و`:focus` و`:focus-visible`.
+ المكان: `:first-child` و`:last-child` و`:nth-child(odd/even/3n)` و`:only-child`.
+ الاستثناء: `:not(...)`.
+ الفورم: `:checked` و`:disabled` و`:required` و`:valid` و`:invalid`.
+ بدون مسافة قبل النقطتين، وhover قبل active.

## quiz

### إيه معنى `button:hover`؟
- [ ] أي زرار
- [x] الزرار لما الماوس يكون فوقه
- [ ] الزرار بعد الضغط
- [ ] الزرار المقفول

`:hover` حالة وجود الماوس فوق العنصر.

### أنهي selector بيختار البنود الزوجية في قايمة؟
- [ ] `li:even`
- [ ] `li:nth(2)`
- [x] `li:nth-child(even)`
- [ ] `li:child(2n)`

`:nth-child(even)` بيختار العناصر ٢ و٤ و٦.

### إيه اللي بيعمله `.card:not(:last-child)`؟
- [ ] بيشيل آخر كارت
- [x] بيختار كل الكروت ما عدا آخر واحد
- [ ] بيختار آخر كارت بس
- [ ] بيخفي الكروت

الـ `:not` بيستثني اللي بين القوسين.

### إزاي تنسّق label اللي بعد checkbox معلّم؟
- [ ] `label:checked`
- [x] `input:checked + label`
- [ ] `checkbox.label`
- [ ] `input.checked label`

الـ `+` بتختار الـ label اللي جاي بعد الـ input مباشرة.

### ليه `:focus-visible` أحسن للأزرار من `:focus`؟
- [ ] لأنه أسرع
- [x] لأنه بيظهر حلقة التركيز لما المستخدم بيتنقل بالكيبورد، مش مع كل ضغطة ماوس
- [ ] لأنه بيشتغل على الموبايل بس
- [ ] مفيش فرق

بيفرّق بين التركيز بالكيبورد والتركيز بالماوس.
