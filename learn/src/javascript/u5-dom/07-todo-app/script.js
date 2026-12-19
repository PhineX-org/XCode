//@4
// ===== العناصر =====
const formEl = document.querySelector("#task-form");
const inputEl = document.querySelector("#task-input");
const listEl = document.querySelector("#task-list");
//@/
//@8
const counterEl = document.querySelector("#counter");
const emptyEl = document.querySelector("#empty");
//@/
//@10
const filtersEl = document.querySelector(".filters");
//@/
//@11
const clearBtn = document.querySelector("#clear-done");
//@/
//@12

// ===== التخزين =====
const STORAGE_KEY = "xcode-todo-v1";
//@/
//@4

// ===== الحالة =====
//@/
//@4-11
let tasks = [
  { id: 1, text: "أذاكر JavaScript", done: true },
  { id: 2, text: "أراجع الـ DOM", done: false },
  { id: 3, text: "أبني تطبيق المهام", done: false },
];
//@/
//@12
let tasks = loadTasks() ?? [
  { id: 1, text: "أذاكر JavaScript", done: true },
  { id: 2, text: "أراجع الـ DOM", done: false },
  { id: 3, text: "أبني تطبيق المهام", done: false },
];
//@/
//@10
let currentFilter = "all";
//@/
//@4

// ===== الدوال =====
//@/
//@8

function countText(n) {
  if (n === 0) return "مفيش مهام باقية";
  if (n === 1) return "باقي مهمة واحدة";
  if (n === 2) return "باقي مهمتين";
  if (n <= 10) return `باقي ${n} مهام`;
  return `باقي ${n} مهمة`;
}
//@/
//@10

function matchesFilter(task) {
  if (currentFilter === "active") return !task.done;
  if (currentFilter === "done") return task.done;
  return true;
}
//@/
//@12

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : null;
  } catch (error) {
    return null;
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn("مقدرتش أحفظ المهام", error);
  }
}
//@/
//@4

function render() {
  listEl.replaceChildren();
//@/
//@10

  const visible = tasks.filter(matchesFilter);
//@/
//@4-9

  tasks.forEach((task) => {
//@/
//@10

  visible.forEach((task) => {
//@/
//@4
    const li = document.createElement("li");
    li.className = "task";
//@/
//@6
    li.classList.toggle("is-done", task.done);
//@/
//@4
    li.dataset.id = task.id;

    const label = document.createElement("label");
    label.className = "task__label";

    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "task__check";
    check.checked = task.done;

    const text = document.createElement("span");
    text.className = "task__text";
    text.textContent = task.text;

    label.append(check, text);

    const del = document.createElement("button");
    del.className = "task__delete";
    del.textContent = "✕";
    del.setAttribute("aria-label", "حذف المهمة");

    li.append(label, del);
    listEl.append(li);
  });
//@/
//@8

  const remaining = tasks.filter((t) => !t.done).length;
  counterEl.textContent = countText(remaining);
//@/
//@8-9
  emptyEl.hidden = tasks.length > 0;
//@/
//@10
  emptyEl.hidden = visible.length > 0;
  emptyEl.textContent =
    tasks.length === 0
      ? "مفيش مهام لسه. ضيف أول مهمة! ✨"
      : "مفيش مهام في القسم ده.";
//@/
//@11
  clearBtn.disabled = !tasks.some((t) => t.done);
//@/
//@12
  saveTasks();
//@/
//@4
}
//@/
//@5

// ===== الأحداث =====
formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = inputEl.value.trim();
  if (text === "") return;

  const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
  tasks.push({ id, text, done: false });

  inputEl.value = "";
  inputEl.focus();
  render();
});
//@/
//@6

listEl.addEventListener("change", (e) => {
  if (!e.target.matches(".task__check")) return;

  const id = Number(e.target.closest("li").dataset.id);
  const task = tasks.find((t) => t.id === id);
  task.done = e.target.checked;
  render();

  listEl.querySelector(`[data-id="${id}"] .task__check`)?.focus();
});
//@/
//@7

listEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".task__delete");
  if (!btn) return;

  const id = Number(btn.closest("li").dataset.id);
  tasks = tasks.filter((t) => t.id !== id);
  render();
});
//@/
//@10

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;

  currentFilter = btn.dataset.filter;

  filtersEl.querySelectorAll(".filter").forEach((b) => {
    const isActive = b === btn;
    b.classList.toggle("is-active", isActive);
    b.setAttribute("aria-pressed", isActive);
  });

  render();
});
//@/
//@11

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  render();
});
//@/
//@4

// ===== البداية =====
render();
//@/
