---
id: fetch-api
type: lesson
title: fetch وجلب البيانات من الإنترنت
summary: بتتعلم تجيب بيانات من أي API بـ fetch، وتقرا الرد بـ json، وتفحص ok وstatus، وتبعت بيانات بـ POST، وتعرض حالات التحميل والخطأ في الصفحة بشكل صح.
time: 38
level: متقدم
tags: fetch, api, json, http, async
---

## 🧭 فكرة الدرس

لحد دلوقتي كل بياناتنا كانت **جوه الكود** (مصفوفة نكت، قايمة مهام). لكن المواقع الحقيقية بتجيب بياناتها من **سيرفر** على الإنترنت: الطقس، الأخبار، المنتجات، حسابك. والطريقة اللي بيتكلم بيها المتصفح مع السيرفر اسمها **`fetch`**.

> [!analogy] التشبيه
> الـ API زي **شباك الاستقبال في مطعم**. إنت (المتصفح) مش بتدخل المطبخ (قاعدة بيانات السيرفر). بتروح للشباك وتقول طلبك بالشكل المتفق عليه (**request**)، والشباك يرجعلك الأكل (**response**) في علبة معروفة الشكل (**JSON**). لو الطلب غلط أو الصنف مش موجود، الشباك برضه بيرد: «مفيش»، وده رد مش خطأ في الشبكة!

## 🌐 ١) الـ API والـ HTTP في دقيقتين

**API** = عنوان (URL) على سيرفر بيرجّعلك بيانات (غالباً بصيغة **JSON** اللي اتعلمناها). كل طلب فيه:

:::terms
URL :: العنوان، مثلاً `https://api.example.com/users/5`
Method :: نوع العملية. **GET** = هات بيانات، **POST** = ابعت بيانات جديدة، **PUT/PATCH** = عدّل، **DELETE** = امسح.
Headers :: معلومات إضافية، زي نوع المحتوى `Content-Type`.
Body :: البيانات اللي بتبعتها (في POST وPUT).
Status :: رقم الرد: **200** تمام، **201** اتعمل، **400** طلب غلط، **401** مش مسجّل دخول، **404** مش موجود، **500** مشكلة في السيرفر.
:::

## 📥 ٢) أول fetch

```js
const response = await fetch("https://api.example.com/users/5");
const user = await response.json();
console.log(user.name);
```

لاحظ إن فيه **خطوتين** بـ `await`:

1. `fetch(url)` بترجّع Promise بـ **الـ response** (بمجرد ما توصل **الترويسة**).
2. `response.json()` بتقرا **الـ body** وتحوّله لكائن JavaScript. وده برضه **Promise** تاني.

والـ response ليه خصائص مهمة:

:::terms
response.ok :: `true` لو الـ status من 200 لـ 299.
response.status :: الرقم: `200`، `404`، `500`...
response.json() :: بترجع Promise بالبيانات بعد تحويل JSON.
response.text() :: Promise بالنص الخام (لو الرد مش JSON).
:::

### الفخ الأكبر: 404 مش خطأ!

```js
const res = await fetch("/api/missing");
console.log(res.ok);      // false
console.log(res.status);  // 404
```

**`fetch` بيرفض (reject) في حالة واحدة بس: لو الاتصال نفسه فشل** (مفيش إنترنت، السيرفر مش موجود، CORS). أما لو السيرفر ردّ بـ 404 أو 500، فالـ Promise **بينجح** والرد ده «عادي» من وجهة نظر fetch. لازم **إنت** تفحص `response.ok`:

```js
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.json();
}
```

ودي دالة هتكتبها في كل مشروع: **ارمِ خطأ لو `!ok`**، علشان try/catch اللي بتستخدم الدالة تمسك الحالتين (الشبكة والسيرفر) بنفس الطريقة.

## 📤 ٣) إرسال بيانات بـ POST

```js
async function createPost(title) {
  const response = await fetch("https://api.example.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: title }),
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}
```

- التاني اللي بيتبعت لـ `fetch` هو **كائن الإعدادات** (options).
- **`method`**: نوع العملية (الافتراضي GET).
- **`headers`**: بنقول للسيرفر «أنا باعتلك JSON».
- **`body`**: لازم **نص** — فبنحوّل الكائن بـ `JSON.stringify`.

### إضافة بارامترات في العنوان

```js
const params = new URLSearchParams({ q: "قهوة", page: 2 });
const url = "https://api.example.com/search?" + params;
console.log(url);
```

```out
https://api.example.com/search?q=%D9%82%D9%87%D9%88%D8%A9&page=2
```

`URLSearchParams` بتهرّب الحروف الخاصة (زي العربي والمسافات) لوحدها. **متركّبش الـ query string بإيدك** بالدمج.

## 🧪 ٤) مثال حي من غير إنترنت

علشان نجرّب من غير ما نعتمد على سيرفر، هنستخدم **data URL** (عنوان بيحتوي البيانات نفسها). الـ fetch بيتعامل معاه زي أي API:

```html live h=190
<button id="go">هات البيانات</button>
<ul id="list"></ul>
<p id="msg"></p>
<script>
  var data = [{ name: "نور" }, { name: "سالم" }, { name: "منى" }];
  var url = "data:application/json," + encodeURIComponent(JSON.stringify(data));

  document.getElementById("go").onclick = async function () {
    var list = document.getElementById("list");
    var msg = document.getElementById("msg");
    msg.textContent = "جاري التحميل...";
    try {
      var res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      var users = await res.json();
      list.innerHTML = "";
      users.forEach(function (u) {
        var li = document.createElement("li");
        li.textContent = u.name;
        list.appendChild(li);
      });
      msg.textContent = "تم تحميل " + users.length + " أسماء";
    } catch (e) {
      msg.textContent = "حصل خطأ: " + e.message;
    }
  };
</script>
```

## 🎛️ ٥) النمط الثابت: تحميل / نجاح / خطأ / فاضي

أي شاشة بتجيب بيانات من الإنترنت لازم تتعامل مع **٤ حالات**، مش حالة واحدة:

```text
   ┌────────────┐   fetch    ┌──────────┐   ok    ┌─────────┐
   │  البداية    │ ─────────▶ │ جاري     │ ──────▶ │ نجاح    │
   └────────────┘            │ التحميل  │         │ (عرض)   │
                             └────┬─────┘         └─────────┘
                                  │ فشل / !ok
                                  ▼
                             ┌─────────┐
                             │  خطأ    │  + زر «حاول تاني»
                             └─────────┘
```

وقاعدة عملية بتتكرر في كل المشاريع:

```js
async function load() {
  status.textContent = "جاري التحميل...";
  button.disabled = true;
  try {
    const data = await getJSON(URL);
    render(data);
    status.textContent = "";
  } catch (error) {
    status.textContent = "تعذّر التحميل. حاول تاني.";
  } finally {
    button.disabled = false;
  }
}
```

- **قبل** الطلب: ابدأ رسالة التحميل وعطّل الزرار (علشان المستخدم ميضغطش ١٠ مرات).
- **try**: الطلب والعرض.
- **catch**: رسالة **مفهومة بالعربي** للمستخدم (مش `error.message` الخام).
- **finally**: رجّع الزرار، في كل الأحوال.

## ⚠️ ٦) ملاحظات مهمة

> [!warn] CORS
> المتصفح بيمنع صفحتك من قراءة رد سيرفر **تاني** إلا لو السيرفر ده سمح صراحةً (هيدر **CORS**). لو شفت في الـ console خطأ فيه كلمة CORS، فالمشكلة غالباً من إعدادات **السيرفر** مش من كودك. الـ APIs العامة المعمولة للتجارب بتسمح بيها.

> [!warn] الأسرار
> **متحطّش أبداً مفتاح API سري** (key) في كود الصفحة، لأن أي حد يفتح أدوات المطوّر هيشوفه. المفاتيح السرية مكانها السيرفر، مش المتصفح.

> [!note] ملاحظة
> الأمثلة هنا بتستخدم عناوين شكلية زي `api.example.com`. في مشاريعك بعدين هتستخدم API حقيقي بيدّيك عنوان ووثائق توضح الحقول.

## 🛠️ جرّب بنفسك

الاختبارات هنا بتستبدل `fetch` بنسخة تمثيلية، فمش محتاج إنترنت.

:::try js title="أول fetch" h=340
اكتب `async function loadUser(id)`: تعمل `fetch` للعنوان `https://api.example.com/users/` وبعده الـ `id`، وترجّع **كائن المستخدم** (بعد `json()`).
---starter
async function loadUser(id) {
  // اكتب هنا
}
---tests
بترجّع المستخدم :: win.fetch = () => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ id: 7, name: 'نور' }) }); const u = await ev('loadUser(7)'); return u.name === 'نور' && u.id === 7;
العنوان صح :: let called = ''; win.fetch = (u) => { called = String(u); return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) }); }; await ev('loadUser(42)'); return called === 'https://api.example.com/users/42';
استخدمت await وjson :: /await/.test(src.js) && /\.json\s*\(/.test(src.js)
---solution
async function loadUser(id) {
  const response = await fetch("https://api.example.com/users/" + id);
  const user = await response.json();
  return user;
}
---hint
`const response = await fetch("https://api.example.com/users/" + id);` ثم `return await response.json();`
:::

:::try js title="فحص ok" h=380
اكتب `async function getJSON(url)`: تعمل `fetch`، ولو `response.ok` طلعت `false` ارمِ `new Error` رسالته `HTTP ` وبعدها الـ `status` (مثلاً `HTTP 404`)، وإلا رجّع `json()`.
---starter
async function getJSON(url) {
  // اكتب هنا
}
---tests
بيرجّع البيانات لو تمام :: win.fetch = () => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ a: 1 }) }); const d = await ev('getJSON("/x")'); return d.a === 1;
بيرمي خطأ HTTP 404 :: win.fetch = () => Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) }); try { await ev('getJSON("/x")'); return false; } catch (e) { return e.message === 'HTTP 404'; }
بيرمي خطأ HTTP 500 :: win.fetch = () => Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve({}) }); try { await ev('getJSON("/x")'); return false; } catch (e) { return e.message === 'HTTP 500'; }
فحص ok :: /\.ok\b/.test(src.js) && /throw/.test(src.js)
---solution
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.json();
}
---hint
`if (!response.ok) { throw new Error("HTTP " + response.status); }` ثم `return response.json();`
:::

:::try js title="إرسال POST" h=420
اكتب `async function createPost(title)`: ابعت `fetch` لـ `https://api.example.com/posts` بطريقة **POST**، والـ header `Content-Type` يساوي `application/json`، والـ body هو `JSON.stringify({ title })`. ورجّع `json()` بتاع الرد.
---starter
async function createPost(title) {
  // اكتب هنا
}
---tests
بيبعت POST :: let opts = null; win.fetch = (u, o) => { opts = o; return Promise.resolve({ ok: true, status: 201, json: () => Promise.resolve({ id: 1 }) }); }; await ev('createPost("مرحبا")'); return !!opts && opts.method === 'POST';
الـ body فيه العنوان :: let opts = null; win.fetch = (u, o) => { opts = o; return Promise.resolve({ ok: true, status: 201, json: () => Promise.resolve({ id: 1 }) }); }; await ev('createPost("مرحبا")'); return JSON.parse(opts.body).title === 'مرحبا';
الـ header صح :: let opts = null; win.fetch = (u, o) => { opts = o; return Promise.resolve({ ok: true, status: 201, json: () => Promise.resolve({ id: 1 }) }); }; await ev('createPost("س")'); const h = opts.headers || {}; const ct = h['Content-Type'] || h['content-type'] || (h.get && h.get('Content-Type')); return ct === 'application/json';
بيرجّع رد السيرفر :: win.fetch = () => Promise.resolve({ ok: true, status: 201, json: () => Promise.resolve({ id: 99 }) }); const r = await ev('createPost("س")'); return r.id === 99;
---solution
async function createPost(title) {
  const response = await fetch("https://api.example.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return response.json();
}
---hint
الإعدادات: `{ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title }) }`
:::

:::try js title="اعرض المستخدمين" h=480
عند الضغط على `#load`: اكتب `جاري التحميل...` في `#status`، واعمل `fetch("/api/users")` (الرد مصفوفة من كائنات فيها `name`)، واعرض كل اسم في `li` جوه `#list`، وبعدها اكتب `تم التحميل` في `#status`. لو حصل أي خطأ (الشبكة أو `!ok`) اكتب `حصل خطأ` في `#status`.
---html
<button id="load">حمّل</button>
<p id="status"></p>
<ul id="list"></ul>
---starter
// اسمع للضغط على الزرار
---tests
بيعرض الأسماء :: win.fetch = () => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve([{ name: 'نور' }, { name: 'سالم' }]) }); click('#load'); await wait(80); return $$('#list li').map((li) => li.textContent.trim()).join() === 'نور,سالم' && txt('#status') === 'تم التحميل';
رسالة التحميل بتظهر :: win.fetch = () => new Promise(() => {}); click('#load'); await wait(30); return txt('#status') === 'جاري التحميل...';
خطأ الشبكة :: win.fetch = () => Promise.reject(new TypeError('network')); click('#load'); await wait(80); return txt('#status') === 'حصل خطأ';
خطأ 500 :: win.fetch = () => Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve([]) }); click('#load'); await wait(80); return txt('#status') === 'حصل خطأ';
---solution
const button = document.querySelector("#load");
const status = document.querySelector("#status");
const list = document.querySelector("#list");

button.addEventListener("click", async () => {
  status.textContent = "جاري التحميل...";
  list.innerHTML = "";
  try {
    const response = await fetch("/api/users");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const users = await response.json();
    users.forEach((user) => {
      const li = document.createElement("li");
      li.textContent = user.name;
      list.appendChild(li);
    });
    status.textContent = "تم التحميل";
  } catch (error) {
    status.textContent = "حصل خطأ";
  }
});
---hint
جوه `try`: `fetch` ثم فحص `ok` ثم `json()` ثم `forEach` تعمل `li`. وجوه `catch` اكتب رسالة الخطأ.
:::

## 🔍 أخطاء شائعة

### ١) نسيان await على json

```js bad
const res = await fetch(url);
const data = res.json();
console.log(data.name);
```

```js good
const res = await fetch(url);
const data = await res.json();
console.log(data.name);
```

`json()` بترجّع Promise. من غير `await` هتشتغل على Promise مش على البيانات.

### ٢) افتراض إن 404 بيرمي خطأ

```js bad
try {
  const res = await fetch("/api/missing");
  const data = await res.json();
} catch (e) {
  console.log("مش موجود");
}
```

```js good
try {
  const res = await fetch("/api/missing");
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
} catch (e) {
  console.log("مش موجود");
}
```

### ٣) إرسال كائن مباشرة في body

```js bad
fetch(url, { method: "POST", body: { title: "س" } });
```

```js good
fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "س" }),
});
```

الـ body لازم **نص**. لو بعتّ كائن هيتحوّل لـ `[object Object]`.

### ٤) تركيب الـ query string بالدمج

```js bad
const url = "/search?q=" + query + "&page=" + page;
```

```js good
const params = new URLSearchParams({ q: query, page });
const url = "/search?" + params;
```

لو `query` فيها مسافة أو `&` أو حروف عربية، الطريقة الأولى بتكسر العنوان.

## ✅ ملخص

+ **`fetch(url)`** بترجّع Promise بالـ response، و**`response.json()`** بترجّع Promise بالبيانات: **اتنين await**.
+ **`response.ok`** و**`response.status`** بيقولوا نتيجة السيرفر.
+ **`fetch` مبيرفضش لـ 404 أو 500**: لازم تفحص `ok` وترمي خطأ بنفسك. بيرفض بس لو الاتصال فشل.
+ **POST**: `method` و`headers` بـ `Content-Type` و`body` بـ `JSON.stringify`.
+ استخدم **`URLSearchParams`** لتركيب الـ query.
+ كل شاشة بتحمّل بيانات: **جاري التحميل، نجاح، خطأ، فاضي**، وعطّل الزرار أثناء الطلب.
+ **CORS** مشكلة سيرفر، و**المفاتيح السرية** مبتتحطش أبداً في كود المتصفح.

## quiz

### إيه الخطوتين اللازمتين علشان تقرا بيانات JSON من fetch؟
- [ ] `fetch(url)` بس
- [x] `await fetch(url)` ثم `await response.json()`
- [ ] `JSON.parse(fetch(url))`
- [ ] `fetch(url).text` ثم `.json`

`fetch` بترجّع الـ response، و`json()` بتقرا الـ body وتحوّله، وكل واحدة منهم Promise.

### سيرفر رد بـ status 404. إيه اللي بيحصل مع `await fetch(url)`؟
- [ ] بيرمي خطأ ويروح للـ `catch`
- [x] بيكمّل عادي والـ `response.ok` بتبقى `false`
- [ ] بيرجّع `null`
- [ ] بيعيد المحاولة

`fetch` بيرفض بس لو الاتصال نفسه فشل. أما الردود 4xx و5xx فهي ردود «ناجحة» تقنياً.

### أنهي إعدادات صح لإرسال JSON بـ POST؟
- [ ] `{ method: "POST", body: data }`
- [ ] `{ body: JSON.stringify(data) }`
- [x] `{ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }`
- [ ] `{ type: "json", data: data }`

لازم `method` وهيدر نوع المحتوى والـ `body` كنص.

### ليه نحط `finally` في دالة التحميل؟
- [ ] علشان نكرر الطلب
- [x] علشان نرجّع الزرار وننظّف الحالة في الحالتين (نجاح أو فشل)
- [ ] علشان نخفي الخطأ
- [ ] علشان نسرّع الطلب

`finally` بتتنفّذ دايماً، فمناسبة لإرجاع زرار «حمّل» لحالته الطبيعية.

### فين بنحط مفتاح API السري؟
- [ ] في ملف `script.js`
- [ ] في `localStorage`
- [x] على السيرفر، مش في كود المتصفح
- [ ] في تعليق جوه HTML

أي حاجة في كود الصفحة أو التخزين بتتشاف من أي زائر، فالمفاتيح السرية مكانها السيرفر.
