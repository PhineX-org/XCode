---
id: js-quiz-5
type: quiz
title: اختبار وحدة الـ DOM والأحداث
summary: اختبار على اختيار العناصر وتغيير النص والكلاسات وإنشاء العناصر، والأحداث وpreventDefault والـ delegation، وقراءة الفورمز والتحقق، ونمط الحالة وrender اللي بنيت بيه العدّاد والنكت والمهام.
level: متوسط
tags: javascript, quiz, dom, events, forms, delegation, state
---

## quiz

### إيه الفرق بين `querySelector` و `querySelectorAll`؟
- [ ] الأولى للـ id والتانية للكلاس
- [x] الأولى بترجّع أول عنصر مطابق (أو `null`)، والتانية بترجّع كل المطابقين في NodeList
- [ ] الأولى أسرع وبتغيّر العنصر
- [ ] مفيش فرق

الاتنين بيستخدموا CSS selector. الأولى عنصر واحد أو `null`، والتانية قايمة بكل العناصر (ممكن تكون فاضية).

### إيه اللي بيحصل في السطر ده؟
```js
box.textContent = "<b>مهم</b>";
```
- [ ] الكلمة بتظهر بولد
- [x] بيظهر النص `<b>مهم</b>` بالوسوم زي ما هو
- [ ] خطأ في الكود
- [ ] مفيش حاجة بتظهر

`textContent` بيتعامل مع القيمة كنص خام، وده الأأمن مع بيانات المستخدم. `innerHTML` هو اللي بيبني منها عناصر.

### إيه الغلط في الكود ده؟
```js
const el = document.querySelector("item");
el.classList.add("active");
```
- [ ] `add` مش موجودة
- [x] الـ selector بيدوّر على وسم اسمه `item`، المفروض `.item` لو كلاس، فبيرجّع `null` وبيطلع خطأ
- [ ] لازم `getElementById`
- [ ] الكلاس لازم يبدأ بنقطة

بدون النقطة بيدوّر على وسم HTML. لما ما يلاقيش بيرجّع `null`، وقراءة `classList` منه بتطلع خطأ.

### أنهي سطر بيغيّر لون الخلفية صح؟
- [ ] `el.style.background-color = "red"`
- [ ] `el.style("backgroundColor", "red")`
- [x] `el.style.backgroundColor = "red"`
- [ ] `el.css.backgroundColor = red`

أسماء CSS في `style` بتتكتب camelCase والقيمة نص. وفي الغالب الأفضل نغيّر **كلاس** ونسيب CSS تتحكم في الشكل.

### إيه الناتج؟
```js
// <button data-item-id="42"></button>
const btn = document.querySelector("button");
console.log(btn.dataset.itemId + 1);
```
- [ ] `43`
- [x] `"421"`
- [ ] `NaN`
- [ ] `undefined`

`dataset` بيرجّع نصوص دايماً، فالجمع مع رقم دمج نصوص. لازم `Number(btn.dataset.itemId)` علشان `43`.

### إيه اللي ناقص علشان العنصر يظهر؟
```js
const li = document.createElement("li");
li.textContent = "جديد";
```
- [ ] `li.show()`
- [x] `list.append(li)` أو أي إضافة لعنصر موجود في الصفحة
- [ ] `document.render(li)`
- [ ] مفيش، هيظهر لوحده

العنصر اللي بنعمله بـ `createElement` بيفضل في الذاكرة لحد ما نضيفه لشجرة الصفحة.

### إزاي تضيف listener صح؟
- [ ] `btn.addEventListener("click", save())`
- [x] `btn.addEventListener("click", save)`
- [ ] `btn.addEventListener(save, "click")`
- [ ] `btn.on("click", save)`

بنمرّر الدالة نفسها من غير أقواس. الأقواس بتنفّذها فوراً وبتمرّر الناتج.

### ليه بنكتب `e.preventDefault()` في `submit` الفورم؟
- [ ] لتسريع الإرسال
- [x] علشان نمنع الصفحة من إنها تتحمّل من جديد وإحنا بنتعامل مع البيانات بـ JavaScript
- [ ] لمسح الحقول
- [ ] لإيقاف الـ bubbling

الإرسال الافتراضي بيعمل تحميل جديد للصفحة وبيضيّع حالتها.

### قايمة مهام بتتبني من جديد مع كل `render`. أنهي أسلوب بيحافظ على شغل زرار الحذف دايماً؟
- [ ] `addEventListener` على كل زرار بعد كل `render`
- [x] listener واحد على القايمة الأب وبنستخدم `e.target.closest(".delete")`
- [ ] `onclick` في الـ HTML لكل زرار
- [ ] مش ممكن يفضل شغال

الأب بيفضل ثابت، والـ bubbling بيوصّل الحدث ليه من أي ابن حالي أو مستقبلي (Event Delegation).

### إيه ناتج الكود ده لما المستخدم يكتب `5` في الخانة؟
```js
const age = document.querySelector("#age").value;
console.log(typeof age);
```
- [ ] `number`
- [x] `string`
- [ ] `undefined`
- [ ] `object`

قيمة `value` دايماً نص حتى لو الحقل `type="number"`.

### إيه الأسلوب الصح لقراءة اختيار radio بالاسم `plan`؟
- [ ] `document.querySelector("plan").value`
- [x] `document.querySelector('input[name="plan"]:checked').value`
- [ ] `document.querySelector("#plan").checked`
- [ ] `document.getElementByName("plan")`

بنختار الزرار المفعّل بـ `:checked` وبنقرا `value` بتاعه.

### في نمط «الحالة ثم render»، أنهي ترتيب صح لـ handler زيادة العدّاد؟
- [ ] غيّر النص في الصفحة مباشرة ثم زوّد المتغيّر
- [x] زوّد المتغيّر `count`، وبعدين نادِ `render()` تعرضه
- [ ] نادِ `render()` الأول ثم زوّد المتغيّر
- [ ] زوّد المتغيّر بس والصفحة هتتحدّث لوحدها

الحالة (`count`) هي مصدر الحقيقة، ودالة `render` هي اللي بتعكسها في الصفحة بعد كل تغيير.

### ليه استخدمنا `e.code === "KeyN"` للاختصار بدل `e.key === "n"`؟
- [ ] لأنها أسرع
- [x] لأن `e.code` هي مكان الزرار الفعلي وبتشتغل حتى لو كيبورد المستخدم عربي (`e.key` ساعتها بتبقى `"ن"`)
- [ ] لأن `e.key` مش موجودة
- [ ] لأنها بتمنع الـ bubbling

`code` مرتبط بمكان الزرار على الكيبورد، و`key` مرتبط بالحرف اللي بيطلع حسب لغة الكيبورد.
