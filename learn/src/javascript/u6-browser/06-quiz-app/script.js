//@4
// ===== العناصر =====
const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
//@/
//@5
const feedbackEl = document.querySelector("#feedback");
const nextBtn = document.querySelector("#next");
//@/
//@6
const counterEl = document.querySelector("#counter");
const scoreEl = document.querySelector("#score");
const barEl = document.querySelector("#bar");
//@/
//@7
const gameEl = document.querySelector("#game");
const resultEl = document.querySelector("#result");
const resultScoreEl = document.querySelector("#result-score");
const resultMsgEl = document.querySelector("#result-msg");
const restartBtn = document.querySelector("#restart");
//@/
//@9
const timerEl = document.querySelector("#timer");
//@/
//@11
const bestEl = document.querySelector("#best");
//@/
//@12
const reviewEl = document.querySelector("#review");
//@/
//@4

// ===== الأسئلة (بيانات) =====
const QUESTIONS = [
  {
    text: "HTML بتعمل إيه في الصفحة؟",
    options: ["بتبني هيكلها", "بتلوّنها", "بتحرّكها", "بتخزّن بياناتها"],
    answer: "بتبني هيكلها",
  },
  {
    text: "أنهي وسم بيعمل أكبر عنوان في الصفحة؟",
    options: ["<h1>", "<h6>", "<head>", "<title>"],
    answer: "<h1>",
  },
  {
    text: "أنهي خاصية CSS بتغيّر لون الخلفية؟",
    options: ["background-color", "color", "font-color", "border-color"],
    answer: "background-color",
  },
  {
    text: "إيه نوع القيمة true في JavaScript؟",
    options: ["boolean", "string", "number", "object"],
    answer: "boolean",
  },
  {
    text: "أنهي دالة بتضيف عنصر في آخر المصفوفة؟",
    options: ["push", "pop", "shift", "slice"],
    answer: "push",
  },
  {
    text: "أنهي مقارنة بتفحص القيمة والنوع معاً؟",
    options: ["===", "==", "=", "!="],
    answer: "===",
  },
  {
    text: "في CSS، بنختار العنصر اللي له id بإيه؟",
    options: ["علامة #", "علامة .", "علامة *", "علامة &"],
    answer: "علامة #",
  },
  {
    text: "إيه اللي بيحفظ بيانات في المتصفح حتى بعد قفل الصفحة؟",
    options: ["localStorage", "let", "console.log", "alert"],
    answer: "localStorage",
  },
];
//@/
//@9

const TIME_LIMIT = 15;
//@/
//@11
const BEST_KEY = "xcode-quiz-best";
//@/
//@4

// ===== الحالة =====
//@/
//@4-7
let order = QUESTIONS;
//@/
//@8
let order = [];
//@/
//@4
let index = 0;
//@/
//@5
let locked = false;
//@/
//@6
let score = 0;
//@/
//@9
let timeLeft = TIME_LIMIT;
let timerId = null;
//@/
//@11
let best = loadBest();
//@/
//@12
let mistakes = [];
//@/
//@4

// ===== الدوال =====
//@/
//@8
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

//@/
//@9
function renderTimer() {
  timerEl.textContent = "⏱ " + timeLeft;
  timerEl.classList.toggle("is-low", timeLeft <= 5);
}

function stopTimer() {
  clearInterval(timerId);
}

function startTimer() {
  stopTimer();
  timeLeft = TIME_LIMIT;
  renderTimer();
  timerId = setInterval(() => {
    timeLeft -= 1;
    renderTimer();
    if (timeLeft <= 0) answer(null);
  }, 1000);
}

//@/
//@11
function loadBest() {
  try {
    const value = Number(localStorage.getItem(BEST_KEY));
    return Number.isFinite(value) ? value : 0;
  } catch (error) {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch (error) {
    console.warn("تعذّر حفظ أفضل نتيجة", error);
  }
}

function renderBest() {
  bestEl.textContent =
    best > 0
      ? "أفضل نتيجة: " + best + " من " + QUESTIONS.length
      : "أفضل نتيجة: —";
}

//@/
//@6
function updateStatus() {
  counterEl.textContent = "سؤال " + (index + 1) + " من " + order.length;
  scoreEl.textContent = "النقاط: " + score;
  barEl.style.width = ((index + 1) / order.length) * 100 + "%";
}

//@/
//@4
function showQuestion() {
  const q = order[index];
  questionEl.textContent = q.text;
  optionsEl.replaceChildren();
  q.options.forEach((text) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.textContent = text;
    optionsEl.append(btn);
  });
//@/
//@6
  locked = false;
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  updateStatus();
//@/
//@7
  nextBtn.textContent =
    index === order.length - 1 ? "شوف النتيجة" : "السؤال التالي";
//@/
//@9
  startTimer();
//@/
//@4
}
//@/
//@5

function answer(choice) {
  if (locked) return;
  locked = true;
//@/
//@9
  stopTimer();
//@/
//@5
  const q = order[index];
  const isRight = choice === q.answer;
//@/
//@6
  if (isRight) score += 1;
  updateStatus();
//@/
//@12
  if (!isRight) {
    mistakes.push({ text: q.text, chosen: choice, answer: q.answer });
  }
//@/
//@5
  [...optionsEl.children].forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === q.answer) {
      btn.classList.add("is-correct");
    } else if (btn.textContent === choice) {
      btn.classList.add("is-wrong");
    }
  });
//@/
//@5-8
  feedbackEl.textContent = isRight
    ? "✅ إجابة صح!"
    : "❌ للأسف غلط. الصح: " + q.answer;
//@/
//@9
  if (isRight) {
    feedbackEl.textContent = "✅ إجابة صح!";
  } else if (choice === null) {
    feedbackEl.textContent = "⌛ خلص الوقت! الصح: " + q.answer;
  } else {
    feedbackEl.textContent = "❌ للأسف غلط. الصح: " + q.answer;
  }
//@/
//@5
  nextBtn.disabled = false;
}
//@/
//@12

function renderReview() {
  reviewEl.replaceChildren();
  reviewEl.hidden = mistakes.length === 0;
  mistakes.forEach((m) => {
    const li = document.createElement("li");
    li.className = "review__item";

    const question = document.createElement("p");
    question.className = "review__q";
    question.textContent = m.text;

    const mine = m.chosen === null ? "⌛ مجاوبتش" : "إجابتك: " + m.chosen;
    const detail = document.createElement("p");
    detail.className = "review__a";
    detail.textContent = mine + " — الصح: " + m.answer;

    li.append(question, detail);
    reviewEl.append(li);
  });
}
//@/
//@7

function resultMessage(percent) {
  if (percent === 100) return "🏆 ممتاز! كل الإجابات صح";
  if (percent >= 70) return "👏 كويس جداً";
  if (percent >= 40) return "🙂 مش وحش، راجع وحاول تاني";
  return "💪 متقلقش، التكرار بيعلّم. جرّب تاني";
}

function showResult() {
  gameEl.hidden = true;
  resultEl.hidden = false;
  const percent = Math.round((score / order.length) * 100);
  resultScoreEl.textContent = score + " من " + order.length;
  resultMsgEl.textContent = resultMessage(percent);
//@/
//@11
  if (score > best) {
    best = score;
    saveBest(best);
    renderBest();
    resultMsgEl.textContent += " 🎉 رقم قياسي جديد!";
  }
//@/
//@12
  renderReview();
//@/
//@7
}

function startQuiz() {
  index = 0;
  score = 0;
//@/
//@8
  order = shuffle(QUESTIONS).map((q) => ({
    ...q,
    options: shuffle(q.options),
  }));
//@/
//@12
  mistakes = [];
//@/
//@7
  gameEl.hidden = false;
  resultEl.hidden = true;
  showQuestion();
}
//@/
//@5

// ===== الأحداث =====
optionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".option");
  if (btn) answer(btn.textContent);
});
//@/
//@6

nextBtn.addEventListener("click", () => {
//@/
//@6-6
  if (index === order.length - 1) {
    questionEl.textContent = "خلصت! نقاطك: " + score + " من " + order.length;
    optionsEl.replaceChildren();
    nextBtn.disabled = true;
    return;
  }
//@/
//@7
  if (index === order.length - 1) {
    showResult();
    return;
  }
//@/
//@6
  index += 1;
  showQuestion();
});
//@/
//@7

restartBtn.addEventListener("click", startQuiz);
//@/
//@10

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const isEnter = e.code === "Enter" || e.code === "NumpadEnter";
  const gameOn = !gameEl.hidden;

  if (gameOn && !locked) {
    const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
    const btn = m && optionsEl.children[Number(m[1]) - 1];
    if (btn) answer(btn.textContent);
  } else if (isEnter && gameOn) {
    e.preventDefault();
    nextBtn.click();
  } else if (isEnter) {
    e.preventDefault();
    startQuiz();
  }
});
//@/
//@4

// ===== التشغيل =====
//@/
//@11
renderBest();
//@/
//@4-6
showQuestion();
//@/
//@7
startQuiz();
//@/
