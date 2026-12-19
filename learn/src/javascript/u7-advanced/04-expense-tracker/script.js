//@4
// ===== النماذج (Classes) =====
const round2 = (n) => Math.round(n * 100) / 100;

class Expense {
  constructor({ id, title, amount, category, date }) {
    this.id = id;
    this.title = title;
    this.amount = amount;
    this.category = category;
    this.date = date;
  }
}

class ExpenseStore {
  #items;

  constructor(items = []) {
    this.#items = items.map((item) => new Expense(item));
  }

  get items() {
    return [...this.#items];
  }

  get total() {
    return round2(this.#items.reduce((sum, e) => sum + e.amount, 0));
  }

  add(data) {
    const id = Math.max(0, ...this.#items.map((e) => e.id)) + 1;
    this.#items = [...this.#items, new Expense({ ...data, id })];
  }

  remove(id) {
    this.#items = this.#items.filter((e) => e.id !== id);
  }
//@/
//@9

  get totals() {
    const sums = this.#items.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] ?? 0) + e.amount;
      return acc;
    }, {});

    return Object.entries(sums)
      .map(([category, total]) => ({ category, total: round2(total) }))
      .sort((a, b) => b.total - a.total);
  }
//@/
//@11

  toJSON() {
    return this.#items;
  }
//@/
//@4
}
//@/
//@11

// ===== التخزين =====
const STORAGE_KEY = "xcode-expenses";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidExpense(e) {
  return (
    e !== null &&
    typeof e === "object" &&
    Number.isInteger(e.id) &&
    typeof e.title === "string" &&
    Number.isFinite(e.amount) &&
    e.amount > 0 &&
    typeof e.category === "string" &&
    DATE_RE.test(e.date)
  );
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? "[]";
    const list = JSON.parse(raw);
    return new ExpenseStore(
      Array.isArray(list) ? list.filter(isValidExpense) : []
    );
  } catch {
    return new ExpenseStore();
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // التخزين مش متاح (مساحة ممتلئة مثلاً): التطبيق يكمّل من غير حفظ
  }
}
//@/
//@4-10

let store = new ExpenseStore();
//@/
//@11

let store = loadStore();
//@/
//@5

// ===== العناصر =====
const listEl = document.querySelector("#list");
const emptyEl = document.querySelector("#empty");
//@/
//@6
const formEl = document.querySelector("#form");
const titleEl = document.querySelector("#title");
const amountEl = document.querySelector("#amount");
const categoryEl = document.querySelector("#category");
const dateEl = document.querySelector("#date");
const errorEl = document.querySelector("#form-error");
//@/
//@8
const totalEl = document.querySelector("#total");
const countEl = document.querySelector("#count");
//@/
//@9
const breakdownBoxEl = document.querySelector("#breakdown-box");
const breakdownEl = document.querySelector("#breakdown");
//@/
//@10
const totalLabelEl = document.querySelector("#total-label");
const filterEl = document.querySelector("#filter");
//@/
//@12
const budgetEl = document.querySelector("#budget");
const budgetBoxEl = document.querySelector("#budget-box");
const budgetFillEl = document.querySelector("#budget-fill");
const budgetMsgEl = document.querySelector("#budget-msg");
//@/
//@5

// ===== التنسيق =====
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EGP",
});

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const ICONS = {
  "أكل": "🍔",
  "مواصلات": "🚌",
  "فواتير": "💡",
  "ترفيه": "🎮",
  "أخرى": "📦",
};

function formatMoney(amount) {
  return money.format(amount);
}

function formatDate(iso) {
  return dateFmt.format(new Date(iso));
}
//@/
//@8

function countText(n) {
  if (n === 0) return "مفيش مصاريف";
  if (n === 1) return "مصروف واحد";
  if (n === 2) return "مصروفين";
  if (n <= 10) return n + " مصاريف";
  return n + " مصروف";
}
//@/
//@10

// ===== التصفية =====
let filter = "";

function visibleItems() {
  if (filter === "") return store.items;
  return store.items.filter((e) => e.category === filter);
}
//@/
//@5-9

function visibleItems() {
  return store.items;
}
//@/
//@5

// ===== الرسم =====
function createItem(expense) {
  const li = document.createElement("li");
  li.className = "item";
  li.dataset.id = expense.id;

  const icon = document.createElement("span");
  icon.className = "item__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = ICONS[expense.category] ?? "📦";

  const body = document.createElement("div");
  body.className = "item__body";

  const title = document.createElement("p");
  title.className = "item__title";
  title.textContent = expense.title;

  const meta = document.createElement("p");
  meta.className = "item__meta";

  const date = document.createElement("bdi");
  date.textContent = formatDate(expense.date);
  meta.append(expense.category + " · ", date);

  body.append(title, meta);

  const amount = document.createElement("span");
  amount.className = "item__amount";
  amount.textContent = formatMoney(expense.amount);

  const del = document.createElement("button");
  del.className = "item__delete";
  del.type = "button";
  del.dataset.action = "delete";
  del.setAttribute("aria-label", "حذف " + expense.title);
  del.textContent = "✕";

  li.append(icon, body, amount, del);
  return li;
}

function renderList() {
  const items = visibleItems().toSorted(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  );

  listEl.replaceChildren(...items.map(createItem));
  emptyEl.hidden = items.length > 0;
//@/
//@10
  emptyEl.textContent =
    filter === ""
      ? "مفيش مصاريف لسه. ضيف أول مصروف من الفورم فوق."
      : "مفيش مصاريف في الفئة دي.";
//@/
//@5
}
//@/
//@8-9

function renderTotal() {
  totalEl.textContent = formatMoney(store.total);
  countEl.textContent = countText(store.items.length);
}
//@/
//@10

function renderTotal() {
  const items = visibleItems();
  const sum = round2(items.reduce((s, e) => s + e.amount, 0));

  totalEl.textContent = formatMoney(sum);
  countEl.textContent = countText(items.length);
  totalLabelEl.textContent =
    filter === "" ? "إجمالي المصاريف" : "إجمالي " + filter;
}
//@/
//@9

function createCat({ category, total }, all) {
  const pct = Math.round((total / all) * 100);

  const li = document.createElement("li");
  li.className = "cat";
  li.dataset.category = category;

  const row = document.createElement("div");
  row.className = "cat__row";

  const name = document.createElement("span");
  name.textContent = (ICONS[category] ?? "📦") + " " + category;

  const value = document.createElement("span");
  value.className = "cat__value";
  value.textContent = formatMoney(total) + " · " + pct + "%";

  row.append(name, value);

  const track = document.createElement("div");
  track.className = "cat__track";

  const fill = document.createElement("div");
  fill.className = "cat__fill";
  fill.style.width = pct + "%";

  track.append(fill);
  li.append(row, track);
  return li;
}

function renderBreakdown() {
  const totals = store.totals;
  const all = store.total;

  breakdownBoxEl.hidden = totals.length === 0;
  breakdownEl.replaceChildren(...totals.map((t) => createCat(t, all)));
}
//@/
//@12

// ===== الميزانية =====
const BUDGET_KEY = "xcode-expenses-budget";

function parseBudget(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function loadBudget() {
  try {
    return parseBudget(localStorage.getItem(BUDGET_KEY));
  } catch {
    return 0;
  }
}

function saveBudget() {
  try {
    localStorage.setItem(BUDGET_KEY, String(budget));
  } catch {
    // مش متاح: نكمّل من غير حفظ
  }
}

let budget = loadBudget();

function renderBudget() {
  const spent = store.total;
  const left = round2(budget - spent);
  const ratio = budget > 0 ? spent / budget : 0;

  budgetFillEl.style.width = Math.min(100, Math.round(ratio * 100)) + "%";
  budgetBoxEl.classList.toggle("is-over", budget > 0 && left < 0);

  if (budget === 0) {
    budgetMsgEl.textContent = "حدّد ميزانية علشان تتابع إنفاقك.";
  } else if (left >= 0) {
    budgetMsgEl.textContent =
      "فاضل " + formatMoney(left) + " من " + formatMoney(budget);
  } else {
    budgetMsgEl.textContent = "عدّيت الميزانية بـ " + formatMoney(-left);
  }
}
//@/
//@5

function render() {
  renderList();
//@/
//@8
  renderTotal();
//@/
//@9
  renderBreakdown();
//@/
//@12
  renderBudget();
//@/
//@5
}
//@/
//@6

// ===== الأحداث =====
function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = message === "";
}

function readForm() {
  const title = titleEl.value.trim();
  const amount = round2(Number(amountEl.value));

  if (title === "") return { error: "اكتب وصف المصروف" };
  if (!Number.isFinite(amount) || amount <= 0) {
    return { error: "المبلغ لازم يكون أكبر من صفر" };
  }

  const category = categoryEl.value;
  const date = dateEl.value || todayISO();
  return { data: { title, amount, category, date } };
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const { data, error } = readForm();
  showError(error ?? "");
  if (error) return;

  store.add(data);
//@/
//@11
  saveStore();
//@/
//@6
  formEl.reset();
  dateEl.value = todayISO();
  titleEl.focus();
  render();
});

dateEl.value = todayISO();
//@/
//@7

listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']");
  if (!btn) return;

  const item = btn.closest(".item");
  const index = [...listEl.children].indexOf(item);

  store.remove(Number(item.dataset.id));
//@/
//@11
  saveStore();
//@/
//@7
  render();

  const buttons = listEl.querySelectorAll(".item__delete");
  const next = buttons[Math.min(index, buttons.length - 1)];
  (next ?? titleEl).focus();
});
//@/
//@10

filterEl.addEventListener("change", () => {
  filter = filterEl.value;
  render();
});
//@/
//@12

budgetEl.addEventListener("input", () => {
  budget = parseBudget(budgetEl.value);
  saveBudget();
  renderBudget();
});

budgetEl.value = budget > 0 ? budget : "";
//@/
//@5

render();
//@/
