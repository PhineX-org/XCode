---
id: head-meta-seo
type: lesson
title: الـ head والـ meta وSEO
summary: تضبط الـ head صح: title ووصف الصفحة وviewport للموبايل وOpen Graph للمشاركة والأيقونة، وتفهم أساسيات SEO.
time: 17
level: متوسط
tags: head, meta, seo, viewport, open-graph, favicon
---

## 🧭 فكرة الدرس

كل الشغل اللي اتعلمناه كان في الـ `body`: اللي المستخدم بيشوفه. لكن الـ `head` فيه ناس بتقراه **مش بتشوف الصفحة**: Google اللي بيقرر تظهر في البحث ولا لأ، وواتساب وفيسبوك لما حد يشارك لينك موقعك، والمتصفح اللي بيحتاج يعرف يعرض الصفحة صح على الموبايل.

يعني الـ `head` هو **كارت التعريف بتاعك** للعالم الخارجي. شغل بسيط جداً، بس تأثيره كبير على إن موقعك يتلاقي ويتشارك ويتفتح صح.

> [!analogy] التشبيه
> الـ `head` زي **غلاف الكتاب وكلمة الغلاف الخلفي**: القارئ ممكن مايفتحش الكتاب أصلاً لو الغلاف ما جذبوش. وكمان فهرس المكتبة (Google) بيقرا بيانات الغلاف عشان يصنّف الكتاب.

## 📛 عنوان الصفحة: title

```html
<title>كورس HTML من الصفر | X Code</title>
```

+ بيظهر على **تاب المتصفح**، وفي **نتايج Google** كعنوان أزرق، وفي المفضلة.
+ خليه **مميز لكل صفحة** (مش نفس العنوان في كل الصفحات).
+ الطول الأفضل حوالي 50-60 حرف (بعدها Google بيقطع).
+ حط الكلمة المهمة في الأول، واسم الموقع في الآخر.

## 📝 وصف الصفحة: meta description

```html
<meta name="description"
      content="اتعلم HTML خطوة بخطوة بالعربي المصري،
      من أول صفحة لحد موقع كامل، مع مشاريع وتمارين.">
```

الجملة اللي بتظهر **تحت العنوان** في نتايج البحث. مش بترفع ترتيبك مباشرة، لكن وصف جذاب بيخلّي الناس تضغط أكتر. الطول المناسب 120-160 حرف. اكتبه لإنسان مش لروبوت.

## 📱 الـ viewport: أهم سطر للموبايل

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

من غير السطر ده، المتصفح على الموبايل بيعرض صفحتك كأنها صفحة كمبيوتر مصغّرة (980px) والنص بيبقى صغير جداً. السطر ده بيقول «اعرض الصفحة بعرض الشاشة الفعلي». **ضروري في كل صفحة** عشان الصفحة تشتغل صح على الموبايل (وده أساس الـ responsive اللي هنتعلمه في CSS).

## 🔤 الترميز واللغة

```html
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
```

لحد دلوقتي بنكتبهم في كل صفحة. `lang` بتساعد قارئات الشاشة ومحركات البحث والترجمة التلقائية، و`charset` بتضمن إن العربي يظهر صح. الـ `charset` لازم يبقى في أول 1024 بايت من الملف، فخليه أول حاجة في الـ `head`.

## 📣 المشاركة: Open Graph

لما حد يبعت لينك موقعك على واتساب أو فيسبوك أو تويتر، بيظهر **كارت** فيه صورة وعنوان ووصف. ده بيتحكم فيه بـ **Open Graph**:

```html
<meta property="og:title" content="كورس HTML من الصفر">
<meta property="og:description" content="اتعلم HTML بالعربي المصري">
<meta property="og:image" content="https://example.com/cover.jpg">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/html">
```

من غيرها المنصة بتخمّن وغالباً الكارت بيطلع وحش. لاحظ إنها بتستخدم `property` مش `name`.

## 🎯 باقي الـ head المفيد

```html
<link rel="icon" href="favicon.svg">
<meta name="theme-color" content="#0f172a">
<link rel="canonical" href="https://example.com/html">
<meta name="robots" content="noindex">
```

:::terms
rel="icon" :: الأيقونة الصغيرة على التاب (favicon).
theme-color :: لون شريط المتصفح على الموبايل.
canonical :: العنوان «الأصلي» للصفحة لو ليها أكتر من رابط، عشان Google ميعتبرهاش نسخ مكررة.
robots noindex :: بيقول لـ Google «متفهرسش الصفحة دي». مفيد لصفحات الإدارة.
:::

## 🔎 أساسيات SEO لصفحة الـ HTML

الـ SEO (Search Engine Optimization) معناه تحسين صفحتك عشان تظهر في البحث. من جانب الـ HTML، ٩٠٪ منه اللي اتعلمته بالفعل:

:::steps
title مميز ومعبّر :: كل صفحة ليها عنوان لوحدها فيه الكلمة المفتاحية.
h1 واحد واضح :: بيقول لـ Google الصفحة عن إيه.
هيكل دلالي وعناوين مرتّبة :: بيساعد Google يفهم الأقسام.
alt على الصور :: بيفهم الصور ويظهرها في بحث الصور.
روابط بنصوص واضحة :: «كورس CSS» أحسن من «اضغط هنا».
سرعة وموبايل :: viewport وصور صغيرة.
:::

## 🛠️ جرّب بنفسك

:::try html title="كمّل الـ head" h=260
الـ head ده ناقص. كمّله:

1. `title` فيه كلمة «كورس» (على الأقل 10 حروف).
2. `meta name="description"` وصفها 40 حرف أو أكتر.
3. `meta name="viewport"` بالقيمة الصح (`width=device-width, initial-scale=1`).
4. `meta property="og:title"` بأي عنوان.
---starter
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
</head>
<body>
  <h1>أهلاً</h1>
</body>
</html>
---tests
فيه title فيه كلمة كورس :: doc.title.includes('كورس') && doc.title.length >= 10
فيه وصف للصفحة (40 حرف على الأقل) :: ($('meta[name="description"]') || {content: ''}).content.length >= 40
فيه viewport صح :: !!$('meta[name="viewport"]') && /width\s*=\s*device-width/.test($('meta[name="viewport"]').content) && /initial-scale\s*=\s*1/.test($('meta[name="viewport"]').content)
فيه og:title :: !!$('meta[property="og:title"]') && $('meta[property="og:title"]').content.length > 2
الـ charset لسه موجود :: !!$('meta[charset]')
---solution
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>كورس HTML من الصفر | X Code</title>
  <meta name="description" content="اتعلم HTML خطوة بخطوة بالعربي المصري مع مشاريع وتمارين.">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta property="og:title" content="كورس HTML من الصفر">
</head>
<body>
  <h1>أهلاً</h1>
</body>
</html>
---hint
كل ده بيتكتب جوه `<head>`، وبيتكرر وسم `meta` بـ attributes مختلفة.
:::

## 🔍 أخطاء شائعة

### ١) نفس الـ title في كل الصفحات

لو كل صفحاتك عنوانها «موقعي»، Google مش هيفرّق بينها والمستخدم مش هيعرف يميّز التابات.

### ٢) نسيان الـ viewport

أكتر غلطة بتخلّي الموقع شكله وحش على الموبايل. اكتبه في كل صفحة.

### ٣) وصف طويل أو مكرر

Google بيقطع الوصف الطويل، والمكرر بيقلّل قيمة الصفحات. اكتب وصف مختلف لكل صفحة.

### ٤) كلمات مفتاحية محشورة

كتابة «كورس html كورس مجاني كورس عربي كورس...» في العنوان والوصف بتضر. اكتب لإنسان بشكل طبيعي.

## ✅ ملخص

+ الـ `head` لمحركات البحث والمتصفح ومنصات المشاركة.
+ `title` مميز و`meta description` جذاب.
+ `viewport` ضروري للموبايل.
+ Open Graph بيتحكم في كارت المشاركة.
+ SEO للـ HTML = عناوين وهيكل وروابط و alt كويسين.

## quiz

### إيه اللي بيعمله `<meta name="viewport" ...>`؟
- [ ] بيغيّر الألوان
- [x] بيخلّي الصفحة تتعرض بعرض شاشة الموبايل الفعلي
- [ ] بيزوّد السرعة
- [ ] بيخفي الـ head

من غيره الموبايل بيعرض صفحة كمبيوتر مصغّرة.

### فين بيظهر الـ `meta description`؟
- [ ] على تاب المتصفح
- [x] تحت العنوان في نتايج البحث
- [ ] في آخر الصفحة
- [ ] مش بيظهر

وصف جذاب بيزوّد الضغطات.

### إيه فايدة Open Graph؟
- [ ] تسريع الصفحة
- [ ] تأمين الصفحة
- [x] التحكم في كارت المعاينة لما حد يشارك الرابط
- [ ] ضغط الصور

`og:title` و`og:image` بتحدد الكارت.

### أنهي title أحسن لصفحة كورس CSS؟
- [ ] `موقعي`
- [ ] `صفحة 2`
- [x] `كورس CSS من الصفر | X Code`
- [ ] `كورس كورس CSS كورس مجاني CSS`

عنوان مميز، فيه الكلمة المهمة، من غير حشو.
