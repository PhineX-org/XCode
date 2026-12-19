---
id: textarea-select-datalist
type: lesson
title: textarea و select و datalist
summary: تعمل خانة نص كبيرة بـ textarea، وقوائم اختيار بـ select و option و optgroup، وقائمة اقتراحات بـ datalist، وتفهم أنواع الأزرار.
time: 17
level: مبتدئ
tags: textarea, select, option, optgroup, datalist, button, output
---

## 🧭 فكرة الدرس

الـ `<input>` ممتاز للمعلومات القصيرة (اسم، إيميل). لكن لو عايز المستخدم يكتب **رسالة طويلة**، أو يختار دولته من **قايمة منسدلة** فيها ٢٠٠ اختيار، أو يكتب مدينة وتتقترح عليه أسامي، محتاج أدوات تانية. الدرس ده هو الأدوات دي:

:::terms
textarea :: خانة نص متعددة الأسطر (للرسائل والتعليقات).
select :: قايمة منسدلة، بتختار منها واحد (أو أكتر).
datalist :: قايمة اقتراحات لحقل input، والمستخدم لسه يقدر يكتب أي حاجة.
:::

> [!analogy] التشبيه
> `input` زي **سطر في استمارة** (اكتب اسمك). `textarea` زي **مساحة الملاحظات** (اكتب شكواك). `select` زي **خانة «اختار من القايمة»** (المحافظة). و`datalist` زي **اقتراحات الكيبورد**: بتتقترح عليك بس انت حر.

## 📝 textarea

```html live h=200
<form>
  <label for="msg">رسالتك:</label><br>
  <textarea id="msg" name="message" rows="4" cols="30"></textarea>
</form>
```

خد بالك من الفرق عن `input`:

+ ليه **وسم قفل** (`</textarea>`).
+ النص الابتدائي بيتكتب **بين الوسمين** مش في `value`: `<textarea>أهلاً</textarea>`.
+ `rows` عدد الأسطر الظاهرة، و`cols` عدد الحروف في العرض (وبنظبطه أحسن بـ CSS بعدين).
+ `placeholder` و`required` و`maxlength` بتشتغل عادي.
+ المستخدم يقدر يكبّرها بالسحب من ركنها (في أغلب المتصفحات).

## 🔽 select و option

```html live h=190
<form>
  <label for="gov">المحافظة:</label>
  <select id="gov" name="governorate">
    <option value="">-- اختار --</option>
    <option value="cairo">القاهرة</option>
    <option value="giza">الجيزة</option>
    <option value="alex" selected>الإسكندرية</option>
  </select>
</form>
```

:::terms
select :: القايمة كلها، وبياخد `name`.
option :: كل اختيار جواه.
value :: اللي هيتبعت للسيرفر. ممكن يبقى مختلف عن النص الظاهر (النص «القاهرة» والقيمة `cairo`).
selected :: يخلّي الخيار ده متحدد من الأول.
:::

لو الـ `option` مفيهوش `value`، المتصفح بيبعت **النص** نفسه. وبنحط عادةً أول خيار فاضي (`value=""`) كتلميح «اختار»، عشان المستخدم ميبقاش مجبور على أول اختيار من غير ما يقصد.

### اختيار متعدد

```html
<select name="skills" multiple size="4">
  <option>HTML</option>
  <option>CSS</option>
  <option>JavaScript</option>
</select>
```

`multiple` بتسمح بأكتر من اختيار (بـ Ctrl أو Shift)، و`size` عدد الخيارات الظاهرة. للاختيار المتعدد، الـ checkbox غالباً أوضح للمستخدم.

### تقسيم الخيارات: optgroup

لو القايمة طويلة، قسّمها لمجموعات بعنوان:

```html live h=240
<select name="city">
  <optgroup label="مصر">
    <option>القاهرة</option>
    <option>الإسكندرية</option>
  </optgroup>
  <optgroup label="السعودية">
    <option>الرياض</option>
    <option>جدة</option>
  </optgroup>
</select>
```

## 💡 datalist: اقتراحات من غير قيود

الفرق بينه وبين `select`: في `select` المستخدم **مجبر** يختار من القايمة. في `datalist` هو بيكتب بحرية، والقايمة **بتقترح** بس:

```html live h=200
<form>
  <label for="lang">لغتك المفضلة:</label>
  <input list="langs" id="lang" name="lang">
  <datalist id="langs">
    <option value="JavaScript">
    <option value="Python">
    <option value="PHP">
  </datalist>
</form>
```

الربط بيتم بـ `list` في الـ `input` اللي بتساوي `id` الـ `datalist`. ابدأ اكتب «Py» في المعاينة وشوف الاقتراح. لاحظ إن `option` هنا من غير وسم قفل.

## 🔘 الأزرار والـ output

شفنا `button` في أول درس. بس حاجة تانية مفيدة:

```html
<button type="submit">إرسال</button>
<button type="reset">إعادة ضبط</button>
<button type="button">زرار عادي</button>
```

وفيه كمان `<output>`: وسم بيعرض **نتيجة حساب**، زي رقم الـ range اللي المستخدم بيحركه. هتستخدمه أكتر لما تتعلم JavaScript، بس تعرف إنه موجود.

## 🧭 إمتى أستخدم إيه؟

| الحالة | الأداة |
|---|---|
| رسالة طويلة | `textarea` |
| خيارات كتيرة (محافظات) واختيار واحد | `select` |
| 2-5 خيارات | `radio` (أوضح) |
| اقتراحات من غير إجبار | `input` + `datalist` |
| اختيارات متعددة قليلة | `checkbox` |

## 🛠️ جرّب بنفسك

:::try html title="فورم تواصل" h=380
اعمل فورم فيه:

1. `textarea` اسمها `message` و`rows="5"`.
2. `select` اسمها `topic` فيها 3 خيارات على الأقل، وأول واحد `value=""` نصه «اختار الموضوع».
3. حقل `input` ليه `list` مربوط بـ `datalist` فيها 3 مدن اقتراحات.
---starter
<form>
  <!-- اكتب هنا -->
</form>
---tests
فيه textarea اسمها message :: !!$('form textarea[name="message"]')
الـ textarea عندها rows بـ 5 :: $('textarea').getAttribute('rows') === '5'
فيه select اسمها topic فيها 3 خيارات على الأقل :: $('select[name="topic"]') && $('select[name="topic"]').options.length >= 3
أول option قيمته فاضية :: $('select').options[0].value === ''
فيه datalist فيها 3 خيارات :: $('datalist') && $('datalist').options.length >= 3
الـ input مربوط بالـ datalist :: !!$('input[list]') && $('input[list]').list === $('datalist')
---solution
<form>
  <textarea name="message" rows="5"></textarea>
  <select name="topic">
    <option value="">اختار الموضوع</option>
    <option value="support">دعم فني</option>
    <option value="sales">مبيعات</option>
  </select>
  <input list="cities" name="city">
  <datalist id="cities">
    <option value="القاهرة">
    <option value="الجيزة">
    <option value="الإسكندرية">
  </datalist>
</form>
---hint
الـ `list` في الـ `input` لازم تساوي `id` الـ `datalist` بالظبط.
:::

## 🔍 أخطاء شائعة

### ١) value جوه textarea

```html bad
<textarea name="msg" value="أهلاً"></textarea>
```

```html good
<textarea name="msg">أهلاً</textarea>
```

الـ `textarea` مش بتاخد `value`. النص بيتكتب بين الوسمين.

### ٢) مسافات زيادة جوه textarea

أي مسافة أو سطر بين `<textarea>` و`</textarea>` بتتحسب كجزء من النص. اكتبها على سطر واحد من غير مسافات جوه.

### ٣) نسيان الخيار الفاضي في select

من غير خيار «اختار»، أول خيار بيتحدد تلقائياً والمستخدم ممكن يبعت من غير ما ياخد قرار.

### ٤) استخدام select لاختيارين بس

لو عندك خيارين أو تلاتة، `radio` أحسن لأن كل الخيارات ظاهرة من غير ما المستخدم يفتح قايمة.

## ✅ ملخص

+ `textarea` للنصوص الطويلة، والنص بين الوسمين، ومعاها `rows`.
+ `select` + `option` لاختيار من قايمة، و`optgroup` للتجميع، و`multiple` للاختيار المتعدد.
+ `datalist` + `input list` لاقتراحات من غير إجبار.
+ الخيارات القليلة: `radio` و`checkbox` أوضح.

## quiz

### إزاي تحط نص ابتدائي في `textarea`؟
- [ ] `<textarea value="نص">`
- [x] بين وسم الفتح والقفل
- [ ] في `placeholder` بس
- [ ] مينفعش

`textarea` بتاخد محتواها بين الوسمين.

### الفرق بين `select` و `datalist`؟
- [ ] مفيش فرق
- [x] `select` بيجبر المستخدم يختار من القايمة، و`datalist` بيقترح بس ويسيبه يكتب
- [ ] `datalist` للأرقام بس
- [ ] `select` ما بيتبعتش

اقتراح مقابل اختيار إجباري.

### إيه اللي بيتبعت لو `option` مفيهوش `value`؟
- [ ] مفيش حاجة
- [x] النص الظاهر نفسه
- [ ] رقم ترتيبه
- [ ] كلمة `on`

النص بيتبعت لو مفيش `value`.

### إيه اللي بيربط `input` بـ `datalist`؟
- [ ] `for`
- [ ] `name`
- [x] `list` اللي بتساوي `id` الـ `datalist`
- [ ] `class`

الربط بـ `list` و`id`.
