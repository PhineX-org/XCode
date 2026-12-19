---
id: form-basics
type: lesson
title: أساسيات الفورم
summary: تفهم الفورم بتشتغل إزاي، وتكتب form بـ action و method، وتعمل حقول input بـ name، وزرار إرسال، وتفرق بين GET و POST.
time: 17
level: مبتدئ
tags: form, input, button, name, action, method, get, post
---

## 🧭 فكرة الدرس

كل مرة سجّلت دخول أو كتبت في خانة بحث أو بعت رسالة لموقع، انت استخدمت **فورم**. الفورم هو الطريقة اللي بتخلّي الصفحة **تاخد معلومات من المستخدم** وتبعتها لحد (غالباً سيرفر).

لحد دلوقتي كل اللي كتبناه كان بيتفرج عليه المستخدم بس. من الدرس ده بقى المستخدم هو اللي بيكتب. وده بيفتح عالم تاني: تسجيل دخول، بحث، حجز، تعليقات، دفع.

> [!analogy] التشبيه
> الفورم زي **استمارة ورقية** في الجهة الحكومية: فيها خانات (حقول) لكل واحدة اسم («الاسم»، «العنوان»)، وفي الآخر بتسلّمها للموظف (زرار الإرسال). والعنوان المكتوب على الظرف هو الـ `action`.

## 📋 أول فورم

الفورم بيتكوّن من ٣ حاجات: الوسم `<form>`، وحقول `<input>`، وزرار `<button>`:

```html live h=200
<form>
  <input type="text" name="username">
  <button type="submit">إرسال</button>
</form>
```

اكتب في الخانة وجرّب الزرار. في المعاينة مفيش صفحة تانية تتفتح، فالمنصة بتمسك الإرسال وبتقولك إنه حصل. في موقعك الحقيقي الصفحة هتتبعت للسيرفر.

نفككه:

:::terms
form :: الحاوية اللي بتلم الحقول وبتعرف المتصفح إن كل اللي جواها يتبعت مع بعض.
input :: حقل إدخال. شكله وسلوكه بيتغيّر حسب الـ `type` بتاعه (هنشوف أنواعه في الدرس الجاي).
name :: **أهم attribute** في الحقل: اسم المعلومة اللي هتتبعت للسيرفر.
button :: الزرار. لما `type="submit"` بيبعت الفورم.
:::

## 🏷️ ليه الـ name مهم أوي؟

لما المستخدم يدوس إرسال، المتصفح بيجمع كل حقل في صورة **اسم = قيمة**. الاسم هو قيمة الـ `name`، والقيمة هي اللي المستخدم كتبه. لو الحقل من غير `name`، **مش هيتبعت أصلاً**!

```html
<form action="/search" method="get">
  <input type="text" name="q">
  <input type="text" name="city">
  <button type="submit">بحث</button>
</form>
```

لو المستخدم كتب في الأول «كشري» وفي التاني «القاهرة»، المتصفح هيجمّعهم كده:

```text
q=كشري&city=القاهرة
```

والسيرفر بيقرا الاسم `q` ويعرف إن «كشري» هو اللي بيدوّر عليه. ده معنى إن الـ `name` هو **مفتاح** الحقل.

> [!key] قاعدة
> كل حقل مطلوب يتبعت **لازم** يبقى له `name`. اختار اسم بالإنجليزي، بسيط ومعبّر: `email` و`password` و`full_name`.

## 🎯 action و method

الـ `<form>` نفسه ليه attributes بتقول **يبعت فين** و**إزاي**:

:::terms
action :: عنوان الصفحة أو السيرفر اللي هيستلم البيانات. لو اتسابت فاضية بيتبعت لنفس الصفحة.
method :: طريقة الإرسال: `get` أو `post`.
:::

### GET و POST: الفرق بالبساطة

| | GET | POST |
|---|---|---|
| البيانات بتظهر في | عنوان الصفحة (URL) | جسم الطلب (مخفية عن العنوان) |
| تنفع لـ | بحث، فلترة، حاجات مش حساسة | تسجيل دخول، دفع، رفع ملفات، تعديل بيانات |
| ممكن تتحفظ في المفضلة | آه | لأ |
| حجم البيانات | محدود | كبير |

مثال تسجيل الدخول:

```html
<form action="/login" method="post">
  <input type="email" name="email">
  <input type="password" name="password">
  <button type="submit">دخول</button>
</form>
```

لو استخدمنا `get` هنا، الباسورد هيظهر في عنوان الصفحة ويتحفظ في سجل المتصفح، وده خطر. **أي حاجة حساسة: `post`**.

> [!warn] خلي بالك
> `post` مش معناها إن البيانات مشفّرة. هي بس مش ظاهرة في العنوان. حماية البيانات الحقيقية بتيجي من `https` وإعدادات السيرفر.

## 🔘 الزرار

فيه ٣ أنواع للزرار جوه الفورم:

```html
<button type="submit">إرسال</button>
<button type="reset">مسح الكل</button>
<button type="button">زرار عادي (مش بيبعت)</button>
```

+ `submit`: بيبعت الفورم. (ده الافتراضي لو مكتبتش `type`.)
+ `reset`: بيرجّع كل الحقول لقيمها الأولى. استخدمه بحذر، المستخدمين بيدوسوه بالغلط.
+ `button`: مش بيعمل حاجة لوحده، بنستخدمه لما نربطه بـ JavaScript.

مفيش حاجة تمنعك تستخدم `<input type="submit" value="إرسال">` بدل `<button>`، لكن `button` أحسن لأنك تقدر تحط جواه نص أو أيقونة أو صورة.

## 🛠️ جرّب بنفسك

:::try html title="فورم بحث" h=240
اعمل فورم بحث كامل:

1. وسم `form` بـ `action="/search"` و`method="get"`.
2. حقل `input` من نوع `text` اسمه (`name`) هو `q`.
3. زرار `button` من نوع `submit` نصه «بحث».
---starter
<!-- اكتب الفورم هنا -->

---tests
فيه form :: !!$('form')
الـ action هو /search :: $('form').getAttribute('action') === '/search'
الـ method هو get :: $('form').method === 'get'
فيه حقل text اسمه q جوه الفورم :: !!$('form input[type="text"][name="q"]')
فيه زرار submit فيه نص :: !!$('form button[type="submit"]') && txt('form button').length > 1
---solution
<form action="/search" method="get">
  <input type="text" name="q">
  <button type="submit">بحث</button>
</form>
---hint
الـ `action` و`method` بيتحطوا في وسم الفتح بتاع `form`، والـ `name` في وسم `input`.
:::

:::try html title="فورم تسجيل دخول" h=260
اعمل فورم تسجيل دخول بـ `post` فيه حقل `email` اسمه `email`، وحقل `password` اسمه `password`، وزرار إرسال نصه «دخول».
---starter
<!-- اكتب الفورم هنا -->

---tests
الفورم بيستخدم post :: !!$('form') && $('form').method === 'post'
فيه حقل email اسمه email :: !!$('form input[type="email"][name="email"]')
فيه حقل password اسمه password :: !!$('form input[type="password"][name="password"]')
فيه زرار إرسال نصه فيه كلمة دخول :: txt('form button[type="submit"]').includes('دخول')
---solution
<form action="/login" method="post">
  <input type="email" name="email">
  <input type="password" name="password">
  <button type="submit">دخول</button>
</form>
---hint
نوع الحقل (`type`) هو اللي بيحدد شكله: `email` و`password`.
:::

## 🔍 أخطاء شائعة

### ١) حقل من غير name

```html bad
<form>
  <input type="text">
  <button>إرسال</button>
</form>
```

```html good
<form>
  <input type="text" name="username">
  <button>إرسال</button>
</form>
```

الحقل الأول مش هيتبعت خالص لأن مفيش له اسم.

### ٢) الزرار برا الفورم

لو حطيت `<button type="submit">` **بعد** `</form>`، مش هيبعت الفورم. لازم الزرار والحقول كلها جوه `<form>` وإلا استخدم الـ attribute `form="id"` (موضوع متقدم).

### ٣) باسورد بـ GET

```html bad
<form method="get">
  <input type="password" name="password">
</form>
```

الباسورد هيبان في العنوان. استخدم `method="post"` دايماً للحاجات الحساسة.

### ٤) استخدام id بدل name

الـ `id` للـ CSS وJavaScript والـ label. أما اللي بيتبعت للسيرفر فهو الـ **name**.

## ✅ ملخص

+ `form` بيلم الحقول، و`action` بيقول يبعت فين، و`method` بيقول إزاي.
+ كل حقل لازم له `name` عشان يتبعت.
+ `get` للبحث والفلترة، و`post` للحاجات الحساسة.
+ `button type="submit"` بيبعت، و`reset` بيمسح، و`button` عادي.

## quiz

### إيه اللي بيحصل لحقل من غير `name` لما الفورم يتبعت؟
- [ ] بيتبعت فاضي
- [ ] بيطلّع خطأ
- [x] مش بيتبعت خالص
- [ ] بيتبعت باسم `input`

المتصفح بيبعت الحقول اللي ليها `name` بس.

### أنهي method مناسب لتسجيل الدخول؟
- [ ] `get`
- [x] `post`
- [ ] `put`
- [ ] مفيش فرق

`get` بيظهر البيانات في العنوان، وده خطر للباسورد.

### أنهي زرار بيبعت الفورم؟
- [ ] `<button type="reset">`
- [ ] `<button type="button">`
- [x] `<button type="submit">`
- [ ] `<button type="clear">`

`submit` هو اللي بيبعت.

### لو كتب المستخدم «كشري» في حقل `name="q"` والفورم `get`، إيه اللي هيظهر في العنوان؟
- [ ] `?كشري=q`
- [x] `?q=كشري`
- [ ] `/q/كشري`
- [ ] مفيش حاجة

البيانات بتتبعت على شكل `اسم=قيمة`.
