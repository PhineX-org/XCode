# PhineX Docs — Authoring Spec (HTML library)

You are writing entries for an Arabic, DevDocs-style documentation site for **absolute beginners**.
Every entry is ONE markdown file: `docs-src/html/<category>/<id>.md`.
The gold-standard example is `docs-src/html/links/a.md` — **open it first and imitate its depth, structure and tone.**

## 0. Golden rules

1. **Audience** = a complete beginner who speaks Egyptian Arabic and has never coded. Explain *why*, not only *what*. Define every technical word the first time you use it (e.g. "الـ Attribute يعني خاصية بنكتبها جوه الوسم").
2. **Language = Egyptian colloquial (عامية مصرية) — this is a hard requirement from the site owner.** Write the way a friendly Egyptian teacher *talks* to a beginner, not the way a textbook reads. Use: «ده / دي / دول», «اللي», «كده», «عشان», «بيعمل / بتعمل / هيبقى / هتلاقي», «مش», «إزاي», «ليه», «إمتى», «فين», «لسه», «خالص», «أوي», «شوية», «حاجة», «عايز», «ينفع / مينفعش», «تخيّل كده», «بص», «خلّي بالك», «الموضوع بسيط», «يعني». Avoid stiff MSA forms such as «يُعتبر», «حيث إنّ», «وذلك», «لذا», «يتم + مصدر», «قم بـ», «يمكنك», «سوف», «لا يوجد», «هذا/هذه». Prefer «تقدر», «هـ…», «مفيش», «ده/دي». Keep technical words in English inside `backticks` or as plain English (browser, screen reader, SEO, tag, attribute…); define each one the first time in simple colloquial words. No emojis in prose. Short sentences. Talk to the reader as «انت».

   **Voice sample (target):** «بص، الـ `<div>` ده زي صندوق كرتون فاضي: مفيهوش معنى لوحده، بس بتحط جواه حاجات وتقدر بعدين تظبّطه. المتصفح مش بيعرف إيه اللي جواه، فمتتوقعش إنه يفهم إنه "قائمة" ولا "عنوان". ولو لقيت عنصر بيعبّر عن اللي جواه أحسن، استخدمه بدل الـ `<div>`.»

   **Depth requirement:** explain the *why* and the *how the browser thinks*. For every concept: (1) what it is in one simple sentence, (2) a real-life analogy or a mental picture, (3) what the browser actually does with it, (4) the common trap, (5) a tiny example then a realistic one. Never stop at «ده بيعمل كذا» — say *why it exists* and *what breaks if you do it wrong*. Examples must be explained line by line when they introduce a new idea.

3. **Accuracy beats everything.** Do NOT invent attributes, behaviours or browser support. If you are not 100 % sure, use your WebSearch tool (mode `standard`) to check MDN / WHATWG wording (developer.mozilla.org, html.spec.whatwg.org). **WebFetch is NOT available to you (permission prompts stall) — use WebSearch only, or your own knowledge.** If something is experimental / limited, say so.
4. **Real depth.** Each page should feel like a mini-lesson: what it is → real-life analogy → how it looks in code → when/when-not → every attribute explained → many graduated examples → common mistakes → accessibility → a short quiz.
5. **Many examples.** Beginners learn from examples. Start with the tiniest possible one, then add one new idea per example, finish with a small real-world mini-page.
6. **Link to other elements automatically**: whenever prose mentions another HTML element, write it in backticks **with angle brackets**: `` `<div>` `` — the site turns it into a link. Mention related elements generously (comparisons: «الفرق بين `<b>` و `<strong>`…»). For non-element entries use `[[id]]` or `[[id|label]]` (e.g. `[[global-attributes]]`, `[[semantic-html|الـ Semantic HTML]]`). Never write a raw tag outside backticks.
7. **Don't touch CSS docs / don't mention a CSS docs page.** (CSS is documented later.) You may use small inline CSS in examples when it helps visualise something, but keep HTML the hero.
8. Never leave placeholders (TODO, lorem ipsum…). Never copy MDN text verbatim — explain in your own words, in Arabic.

## 1. File layout

```
---
front matter
---

## intro
...
## try
...
```

### Front matter (every field is `key: value` on ONE line)

| key | needed for | meaning |
|---|---|---|
| `id` | all | = file name (without `.md`). |
| `kind` | all | `element` · `guide` · `doctype` · `comment` |
| `cat` | all | = folder name = category id from `categories.json`. |
| `tag` | element | tag name without `<>` (= id). |
| `label` | doctype/comment | text shown in the sidebar. |
| `chip` | doctype/comment | text shown in the header chip, e.g. `<!DOCTYPE html>`. |
| `title` | all | Arabic title, e.g. `عنصر الرابط`. Short (2–5 words). |
| `en` | all | official English name, e.g. `HTML anchor element`. |
| `status` | all | `stable` · `deprecated` · `obsolete` (removed/ancient) · `experimental` (limited support). |
| `display` | element | default display: `block`, `inline`, `inline-block`, `none`, `table`, `table-row`, `table-cell`, `list-item`, `contents`, `other`… |
| `void` | element | `yes` if the element has NO closing tag/children (`<br>`, `<img>`…), else `no`. |
| `support` | element/doctype/comment | `all` (works everywhere) · `limited` (partial/experimental) · `none` (obsolete). |
| `support_note` | optional | one short Arabic sentence shown under the support banner. |
| `summary` | all | ONE Arabic sentence, 20–170 chars, plain text (no `<` `>`), used in search results and hover previews. |
| `keywords` | all | ≥ 3 search words, comma separated, Arabic **and** English (e.g. `رابط, لينك, link, hyperlink, href`). |
| `related` | element | ≥ 2 ids of related entries, comma separated. |
| `size` | optional | `compact` for tiny elements (lowers minimum counts; use sparingly: `wbr rt rp col bdi bdo data` and obsolete/old tags). |

Rules: `obsolete` ⇒ `support: none`. `experimental` ⇒ `support: limited`. `stable` ⇒ normally `support: all`.

## 2. Sections (`## name`) — order is free, the site re-orders them

| section | required for | content |
|---|---|---|
| `## intro` | all | 3–5 paragraphs (≥ 650 chars total; compact ≥ 380; obsolete ≥ 220): what it is, why it exists, how it behaves, how it differs from similar elements. Put ONE `> [!analogy]` callout (real-life comparison). May contain bullets, callouts, short static code. |
| `## try` | stable/deprecated elements | One short caption paragraph + **exactly one** ```` ```html ```` block = the live, editable "جرّبها" demo. Visual, small (≤ 14 lines). |
| `## syntax` | stable/deprecated elements | A static code block showing the full syntax with placeholder values, then a bullet list explaining each part (`- \`<a>\` — الوسم الافتتاحي…`). |
| `## use` | stable/deprecated | bullet list "إمتى أستخدمه" (≥ 3; compact ≥ 2). |
| `## avoid` | stable/deprecated | bullet list "إمتى لأ / بدايل أحسن" (≥ 2; compact ≥ 1). Name the better element with `` `<tag>` ``. |
| `## instead` | deprecated/obsolete | what to use today + a good modern code block. (Never for stable.) |
| `## attributes` | stable | `### name` per *element-specific* attribute (see §4). If the element has none, write ONE paragraph before any `###` saying so (and linking `[[global-attributes]]`). Always mention global attributes briefly in a preamble paragraph. |
| `## examples` | all | `### Title` per example (see §5). ≥ 5 (compact 3; guides 3; deprecated 2; obsolete 1). |
| `## rules` | stable | bullets `- key: value`; keys: `parents` (يتحط جوه إيه), `children` (إيه اللي ينفع يتحط جواه), `closing` (الوسم الختامي), `role` (الـ ARIA role الضمني), `dom` (واجهة DOM مثل `HTMLAnchorElement`), `layout` (سلوك العرض الافتراضي). ≥ 3 (compact: optional). Values may contain `` `<tag>` `` links. |
| `## mistakes` | stable/deprecated | `### Title` per common beginner mistake: one ```` ```html bad ```` block + one ```` ```html good ```` block + a paragraph «ليه؟». ≥ 2 (compact/deprecated 1). |
| `## a11y` | stable | bullets ≥ 2 about accessibility (screen readers, keyboard, contrast, alt text, …). |
| `## tips` | optional | pro tips (bullets or short paragraphs). |
| `## section: العنوان` | optional | any extra free section (Arabic title). May contain `###` sub-headings. |
| `## quiz` | stable | `### السؤال؟` then 3–4 options `- [ ] ...` with exactly ONE `- [x] ...`, then a paragraph explaining the answer. ≥ 3 questions (compact 2). Mix "what", "which is correct" and "find the bug". Obsolete: optional. |
| `## refs` | stable/deprecated | bullets of external links: `- [MDN: <a>](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a)` — only links you are confident exist (MDN reference page of the element + WHATWG spec if sure). |

**Guides** (`kind: guide`) need only `intro` + `examples`; may add `use`, `avoid`, `mistakes`, `tips`, `quiz`, `refs`, `section:*`. No `tag`, no `display`/`void`/`support`.

### Allowed markdown in prose

* paragraphs (blank line between), bullet lists (`- `), numbered lists (`1. `)
* inline: `` `code` ``, `**bold**`, `*italic*`, `[[id]]`, `[[id|label]]`, `[text](https://...)`
* callouts: `> [!tip] ...`, `> [!warn] ...`, `> [!note] ...`, `> [!analogy] ...`, `> [!key] ...` (one blockquote = one callout; continue on following `>` lines)
* fenced code, language: `html`, `css`, `js`, `text`
* **NOT allowed**: tables, images, raw HTML outside backticks, headings other than the structural ones, nested lists, ASCII double-spaced indentation tricks.

### Code fences

* ```` ```html ```` inside `## try` and `## examples` ⇒ **live** (rendered in a sandboxed iframe, user can edit it). Everywhere else ⇒ static (highlighted only).
* Add `nolive` for code that must not run (```` ```html nolive ````), e.g. snippets showing only `<head>` content, partial snippets that need a server, anything that can't be seen visually. Add `live` to force a live block elsewhere.
* `h=300` after the language sets a minimum preview height in px (use for `<dialog>`, `<iframe>`, `<details>` toggled open, `<canvas>`…).
* `bad` / `good` flags only inside `## mistakes`.
* Keep code lines ≤ 80 chars (phones!). Indent with 2 spaces.
* Backticks inside code are forbidden in `html` blocks that use template literals — use normal quotes in JS.
* A full document (starts with `<!DOCTYPE html>`) is allowed in live examples when `<head>` things matter.

## 3. Writing live examples (they run inside the docs page!)

* Self-contained. **No external CSS/JS/fonts/CDNs, no network.**
* Content in Arabic (names, sentences) — the preview is RTL by default (`<html dir="rtl" lang="ar">`) unless your code is a full document.
* Images: just write a natural `<img src="cat.jpg" alt="قطة" width="200" height="120">` — missing images are automatically replaced with a labelled placeholder in the preview. For video/audio use `src="sample.mp4"`, `src="sample.mp3"` (both exist). `<track>` subtitles: use `src="sample.vtt"`.
* Links: `href="https://example.com"` / `href="page2.html"` are fine — clicking them in the preview only shows a hint, it never navigates. `href="#section"` scrolls inside the preview.
* Forms never really submit in the preview (validation messages still work) — so form examples are safe.
* `console.log` output in `<script>` is captured and shown under the preview. `alert()` is not available in the preview (do not use it); use the DOM or console.
* If the visible effect is outside the page (e.g. `<title>`, `<meta>`), use `nolive` and describe the effect in prose, or use a full-document example where something visible changes.
* Add small inline `<style>` only to make a concept visible (borders, background colours) — keep it tiny.
* Make examples *incremental*: example N adds one idea to example N-1.
* Every example needs an explanation paragraph (what you see, why, what to try changing) — and may add a bullet list "line by line" after the code.

## 4. Attribute entries (`## attributes`)

```
### href
وصف بالعربي: بيعمل إيه، بياخد إيه، ليه مهم، مثال.

- `https://...` — رابط لموقع تاني
- `#id` — قفزة جوه الصفحة

```html
<a href="#contact">اتصل بينا</a>
```
```

* Heading may carry flags: `### align {deprecated}` · `{required}` · `{boolean}` · `{experimental}`.
* Cover **every attribute specific to the element** (and obsolete ones flagged `{deprecated}`) — but never invent. For elements with huge attribute lists (`input`, `form`, `video`…) cover all the real ones in a compact style (≥ 1 description paragraph each; a code snippet is optional for minor ones).
* Values go in a bullet list: `- \`value\` — شرح`.

## 5. Examples (`## examples`)

```
### 1) أبسط مثال
شرح بالعربي قبل الكود (ليه بنعمل كده؟)

```html
<code here>
```

- سطر بسطر: `<a>` بيفتح…
- جرّب تغيّر…
```

* Title style: `### 1) …`, `### 2) …` (numbering + short Arabic title).
* Exactly **one code block per example**, plus ≥ 1 paragraph; bullets optional.
* Progression: basics → one new attribute/idea each → combos with other elements (link to them) → mini real-world page (card, nav bar, form, article…).

## 6. Mistakes (`## mistakes`)

```
### نسيت وسم الإغلاق
```html bad
<p>فقرة
<p>فقرة تانية
```
```html good
<p>فقرة</p>
<p>فقرة تانية</p>
```
ليه ده غلط؟ …
```

## 7. Obsolete / deprecated elements

* `obsolete` (dead, removed from the standard): required `intro` (what it did, why it died — ≥ 220 chars), `instead` (what to use today, with a modern code block), `examples` (≥ 1: the old code *and* its modern replacement as two bullets/blocks or a before/after pair). Add a big warning callout `> [!warn]` in intro: «ده عنصر قديم — متستخدموش». Optional `refs`, `quiz`.
* `deprecated` (still works but discouraged): all stable sections except `attributes`/`rules`/`a11y`/`quiz` become optional; `instead` required.
* Keep them short but still beginner-friendly. Their `try` demo may show the old behaviour only if browsers still render it, otherwise omit `try` (and `syntax`).

## 8. Checking your work

Run (from `/home/claude/site`):

```
node tools/docs.js check docs-src/html/<cat>/<id>.md [more files…]
```

Fix every `ERROR`; read the `warn` lines too. Do NOT edit `tools/`, `categories.json`, or files outside your assignment. When you are done, run `check` on all your files once more and report which ids were written.

## 9. Quality bar (self-review before finishing)

* Would a 14-year-old Egyptian beginner understand every sentence?
* Is every attribute / behaviour you claim real? Is the browser-support claim honest?
* Are there ≥ 5 *different* examples, each one teaching something new?
* Did you link related elements with `` `<tag>` `` often (≥ 6 distinct links on a normal page)?
* Do the live examples actually show something visible and correct when run in a browser?

## 10. Size & effort budget (important — authoring tokens are limited)

* Target size per entry: **stable element 12–20 KB**, `compact` element 7–11 KB, obsolete/deprecated 4–9 KB, guide 15–28 KB. Never exceed ~30 KB. Depth comes from clear explanation and well-chosen examples, not from repetition.
* Write each file **once, correctly** (avoid re-reading or rewriting whole files); then run `check`. Fix with small targeted edits.
* Don't spend turns on screenshots unless a live example is really tricky. Prioritise: accuracy → clarity for beginners → examples → polish.
* If you are cut off mid-assignment, files already written are kept — so write and check files **one by one, in the order listed**.
