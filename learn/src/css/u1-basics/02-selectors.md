---
id: selectors
type: lesson
title: الـ Selectors الأساسية
summary: تختار العناصر اللي عايز تنسّقها بالـ type والـ class والـ id والـ universal، وتجمّع أكتر من selector، وتختار الأبناء والأحفاد، وتعرف الفرق بين class و id.
time: 17
level: مبتدئ
tags: selector, class, id, universal, descendant, child, group
---

## 🧭 فكرة الدرس

في الدرس اللي فات كتبنا `h1 { color: red }` ودي قاعدة على كل العناوين. لكن في الواقع محتاج تقول «الزرار ده بس» أو «كل الكروت» أو «الفقرة الأولى في المقال». اللي بيحدد **مين اللي هيتنسّق** هو الـ **Selector (المحدّد)**.

الـ selectors هي مهارة CSS الأساسية. لو اتقنتها، هتعرف تشاور على أي عنصر في الصفحة بدقة، من غير ما تغيّر الـ HTML.

> [!analogy] التشبيه
> زي ما بتنده في الفصل: «يا **طلاب الصف الأول**» (type)، «يا **أصحاب القميص الأحمر**» (class)، «يا **أحمد** تعالى هنا» (id). ولو قلت «**كل واحد** في الفصل» (universal). كل طريقة بتحدد ناس مختلفة.

## 🏷️ ١) Type Selector: بالوسم

بتكتب اسم الوسم من غير حاجة تانية. وبيشمل **كل** العناصر من النوع ده:

```css
p { color: gray; }
h2 { color: navy; }
```

```html live h=200
<style>
  p  { color: seagreen; }
  h2 { color: crimson; }
</style>
<h2>عنوان</h2>
<p>فقرة 1</p>
<p>فقرة 2</p>
```

ممتاز للتنسيق العام، لكنه مش بيفرّق بين فقرة وفقرة.

## 🎯 ٢) Class Selector: بالـ class

لما عايز تنسّق **مجموعة محددة**، بتديها اسم في HTML بـ `class`، وتشاور عليها في CSS **بنقطة** قبل الاسم:

```html
<p class="note">ملاحظة</p>
<p>فقرة عادية</p>
```

```css
.note {
  background: lightyellow;
  padding: 8px;
}
```

```html live h=190
<style>
  .note { background: lightyellow; padding: 8px; }
</style>
<p class="note">فقرة بكلاس note</p>
<p>فقرة عادية</p>
<p class="note">كمان واحدة note</p>
```

+ الـ class ممكن يتكرر على **أي عدد من العناصر**.
+ العنصر الواحد ممكن ياخد **أكتر من class**: `class="note important"`.
+ و`.note` بتشتغل على أي وسم عليه الكلاس ده (فقرة أو div أو غيره).

ده أكتر selector هتستخدمه في الشغل الحقيقي.

## 🪪 ٣) ID Selector: بالـ id

الـ `id` فريد لعنصر واحد في الصفحة، وبتشاور عليه **بعلامة `#`**:

```html
<h1 id="main-title">عنوان الصفحة</h1>
```

```css
#main-title {
  color: tomato;
}
```

### class ولا id؟

| | class | id |
|---|---|---|
| الرمز | `.name` | `#name` |
| العدد في الصفحة | أي عدد | **واحد بس** |
| قوته في الـ CSS | متوسطة | أعلى بكتير |
| الاستخدام | الأساسي للتنسيق | الروابط الداخلية والـ JS |

> [!key] نصيحة المحترفين
> **استخدم class للتنسيق دايماً**. الـ id قوته عالية في CSS، وده بيعمل مشاكل لما تحاول تعدّل عليه بعدين. سيب الـ id للروابط الداخلية (`href="#section"`) وللـ JavaScript.

## 🌍 ٤) Universal Selector: الكل

النجمة `*` بتشاور على **كل** العناصر في الصفحة:

```css
* {
  box-sizing: border-box;
  margin: 0;
}
```

بنستخدمه كتير في أول ملف CSS لتصفير القيم الافتراضية. (هنفهم `box-sizing` و`margin` في درس الـ Box Model.)

## 👥 ٥) تجميع Selectors: الفاصلة

لو عايز نفس التنسيق على أكتر من selector، افصل بينهم بفاصلة بدل ما تكرر القاعدة:

```css
h1, h2, h3 {
  color: navy;
  font-family: sans-serif;
}
```

```html live h=190
<style>
  h1, h2, .accent { color: darkorange; }
</style>
<h1>عنوان 1</h1>
<h2>عنوان 2</h2>
<p class="accent">فقرة بكلاس accent</p>
<p>فقرة عادية</p>
```

## 🌳 ٦) Descendant و Child: علاقات الأب والابن

أحياناً عايز تنسّق عنصر **حسب مكانه**. مثلاً الروابط اللي جوه الـ `nav` بس.

### الأحفاد (مسافة)

```css
nav a {
  color: white;
}
```

كل `a` جوه `nav` بأي عمق. المسافة بين الـ selectors معناها «جوه».

### الأبناء المباشرين (`>`)

```css
ul > li {
  list-style: none;
}
```

بتشاور على الـ `li` اللي **ابن مباشر** لـ `ul` بس، مش الأحفاد.

```html live h=250
<style>
  .menu li { color: crimson; }
  .menu > li { font-weight: bold; }
</style>
<ul class="menu">
  <li>أول بند
    <ul>
      <li>بند فرعي</li>
    </ul>
  </li>
  <li>تاني بند</li>
</ul>
```

الأحمر على كل `li` جوه `.menu` (حتى الفرعي)، والبولد على الأبناء المباشرين بس.

## 🔗 دمج Type مع Class

لو كتبت الاتنين من غير مسافة، بتقصد **العنصر ده بالكلاس ده**:

```css
p.note { ... }   /* فقرة عليها class note */
.note p { ... }  /* فقرة جوه عنصر عليه class note */
```

الفرق مسافة واحدة! الأولى بدون مسافة (نفس العنصر)، والتانية بمسافة (جوه).

## 🛠️ جرّب بنفسك

:::try css title="اختار صح" h=300
في الصفحة عناصر مختلفة. اكتب قواعد CSS:

1. كل `h2` لونه `crimson`.
2. العناصر اللي عليها class `card` ليها `background` بـ `#f1f5f9` و`padding` بـ `12px`.
3. العنصر اللي `id` بتاعه `special` لونه `teal`.
4. الـ `li` اللي **ابن مباشر** لـ `.list` ليها `font-weight` بـ `bold`.
---html
<h2>عنوان</h2>
<div class="card">كارت 1</div>
<div class="card">كارت 2</div>
<p id="special">فقرة مميزة</p>
<ul class="list">
  <li>بند</li>
  <li>بند تاني</li>
</ul>
---starter
/* اكتب قواعدك هنا */

---tests
العنوان crimson :: css('h2', 'color') === rgb('crimson')
الكروت لها خلفية #f1f5f9 :: colorIs('.card', 'background-color', '#f1f5f9')
الكروت padding 12px :: css('.card', 'padding-top') === '12px'
الفقرة special لونها teal :: css('#special', 'color') === rgb('teal')
بنود القايمة bold :: Number(css('.list > li', 'font-weight')) >= 600
---solution
h2 { color: crimson; }
.card { background: #f1f5f9; padding: 12px; }
#special { color: teal; }
.list > li { font-weight: bold; }
---hint
النقطة `.` للـ class، والعلامة `#` للـ id، وبدون علامة للوسم.
:::

:::try css title="جمّع وفرّق" h=260
في الصفحة `h1` و`h2` و`p`. اكتب:

1. قاعدة واحدة بفاصلة تخلّي `h1` و`h2` لونهم `navy`.
2. قاعدة للـ `p` اللي جوه `.intro` بس (حفيد) لونها `gray`.
---html
<h1>عنوان</h1>
<h2>فرعي</h2>
<div class="intro"><p>مقدمة</p></div>
<p>فقرة برا</p>
---starter
/* اكتب هنا */

---tests
h1 و h2 لونهم navy :: css('h1', 'color') === rgb('navy') && css('h2', 'color') === rgb('navy')
الفقرة جوه intro رمادي :: css('.intro p', 'color') === rgb('gray')
الفقرة برا مش رمادي :: css('body > p', 'color') !== rgb('gray')
---solution
h1, h2 { color: navy; }
.intro p { color: gray; }
---hint
الفاصلة `,` بتجمّع، والمسافة بتختار الحفيد.
:::

## 🔍 أخطاء شائعة

### ١) نسيان النقطة قبل اسم الـ class

```css bad
note { color: red; }
```

```css good
.note { color: red; }
```

من غير النقطة، المتصفح بيدوّر على وسم اسمه `<note>`.

### ٢) نقطة في الـ HTML

```html bad
<p class=".note">...</p>
```

```html good
<p class="note">...</p>
```

النقطة بتتكتب في الـ CSS بس، في الـ HTML بنكتب الاسم من غير نقطة.

### ٣) تكرار الـ id

لو كذا عنصر ليهم نفس الـ id، CSS هيطبّق على كلهم، لكن ده غلط في HTML. استخدم class.

### ٤) الخلط بين المسافة وعدمها

`div.box` (div عليها box) غير `div .box` (عنصر box جوه div). مسافة واحدة بتغيّر المعنى تماماً.

## ✅ ملخص

+ `p` للوسم، `.name` للـ class، `#name` للـ id، `*` للكل.
+ الفاصلة `,` بتجمّع selectors، والمسافة للأحفاد، و`>` للأبناء المباشرين.
+ الـ class للتنسيق، والـ id للروابط والـ JS.
+ `div.box` (نفس العنصر) غير `div .box` (جوه).

## quiz

### إزاي تشاور على العناصر اللي عليها `class="card"`؟
- [ ] `card { }`
- [x] `.card { }`
- [ ] `#card { }`
- [ ] `*card { }`

النقطة للـ class.

### أنهي selector قوته أعلى؟
- [ ] `p`
- [ ] `.note`
- [x] `#note`
- [ ] كلهم زي بعض

الـ id أقوى من الـ class والوسم.

### إيه معنى `ul > li`؟
- [ ] كل `li` جوه `ul` بأي عمق
- [x] الـ `li` اللي ابن مباشر لـ `ul` بس
- [ ] `ul` أو `li`
- [ ] `ul` اللي بعده `li`

العلامة `>` للأبناء المباشرين.

### قاعدة `h1, h2, h3 { color: red }` معناها؟
- [ ] `h3` جوه `h2` جوه `h1`
- [x] نفس اللون لكل واحد فيهم
- [ ] اللي اتكتبت أخيراً بس
- [ ] غلط في الكتابة

الفاصلة بتجمّع.
