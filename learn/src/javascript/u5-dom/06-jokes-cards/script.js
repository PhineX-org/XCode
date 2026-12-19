//@4
// ===== العناصر =====
const tagEl = document.querySelector("#tag");
const textEl = document.querySelector("#text");
//@/
//@5
const newBtn = document.querySelector("#new-joke");
//@/
//@6
const copyBtn = document.querySelector("#copy");
//@/
//@7
const favBtn = document.querySelector("#fav");
const cardEl = document.querySelector("#card");
//@/
//@8
const favListEl = document.querySelector("#fav-list");
const favCountEl = document.querySelector("#fav-count");
const favEmptyEl = document.querySelector("#fav-empty");
//@/
//@10
const chipsEl = document.querySelector(".chips");
//@/
//@4

// ===== البيانات =====
const jokes = [
  {
    id: 1,
    category: "code",
    text:
      "المبرمج راح السوبرماركت. مراته قالتله: هات علبة لبن، " +
      "ولو لقيت بيض هات ١٠. رجع ومعاه ١٠ علب لبن. " +
      "قالتله: ليه؟ قالها: لقيت بيض!",
  },
  {
    id: 2,
    category: "code",
    text:
      "ليه المبرمجين بيخلطوا بين الهالوين والكريسماس؟ " +
      "لأن Oct 31 = Dec 25.",
  },
  {
    id: 3,
    category: "code",
    text:
      "في البرمجة فيه حاجتين صعبين: تسمية المتغيّرات، " +
      "ومسح الكاش، وغلطة الواحد بالزيادة.",
  },
  {
    id: 4,
    category: "school",
    text:
      "المدرّس: لو معاك ١٠ جنيه وطلبت من أبوك ١٠ كمان، " +
      "يبقى معاك كام؟ الطالب: ١٠ جنيه. المدرّس: إنت مبتعرفش حساب! " +
      "الطالب: وحضرتك مبتعرفش أبويا.",
  },
  {
    id: 5,
    category: "school",
    text:
      "المدرّس: اشرحلي الفرق بين الجهل واللامبالاة. " +
      "الطالب: معرفش... وميهمنيش.",
  },
  {
    id: 6,
    category: "school",
    text:
      "الطالب: يا أستاذ، أنا اتحرمت من الدرجة النهائية " +
      "بسبب غلطة صغيرة. المدرّس: غلطة إيه؟ الطالب: إني جاوبت.",
  },
  {
    id: 7,
    category: "life",
    text:
      "العصفور اللي صحي بدري لقى الدودة. " +
      "بس الدودة اللي صحيت بدري ما كانتش محظوظة.",
  },
  {
    id: 8,
    category: "life",
    text:
      "قاله: أنا بصحى كل يوم على صوت العصافير. صاحبه: إنت ساكن " +
      "جنب حديقة؟ قاله: لأ، دي نغمة المنبه.",
  },
  {
    id: 9,
    category: "life",
    text:
      "واحد سأل صاحبه: إنت بتعمل رياضة؟ " +
      "قاله: أكيد، كل يوم بجري ورا الميكروباص.",
  },
];

const categoryNames = {
  code: "برمجة",
  school: "مدرسة",
  life: "حياة",
};

// ===== الحالة =====
let current = jokes[0];
//@/
//@10
let activeCategory = "all";
//@/
//@7
const favorites = new Set();
//@/
//@4

// ===== الدوال =====
function showJoke(joke) {
  current = joke;
  tagEl.textContent = categoryNames[joke.category];
  textEl.textContent = joke.text;
//@/
//@7
  renderFav();
//@/
//@12
  cardEl.classList.remove("enter");
  void cardEl.offsetWidth;
  cardEl.classList.add("enter");
//@/
//@4
}
//@/
//@5-9

function randomJoke() {
  const others = jokes.filter((j) => j !== current);
  return others[Math.floor(Math.random() * others.length)];
}
//@/
//@10

function randomJoke() {
  const pool = jokes.filter(
    (j) => activeCategory === "all" || j.category === activeCategory
  );
  const others = pool.filter((j) => j !== current);
  const list = others.length > 0 ? others : pool;
  return list[Math.floor(Math.random() * list.length)];
}
//@/
//@7

function renderFav() {
  const isFav = favorites.has(current.id);
  cardEl.classList.toggle("is-fav", isFav);
  favBtn.setAttribute("aria-pressed", isFav);
  favBtn.textContent = isFav ? "❤️ في المفضّلة" : "🤍 مفضّلة";
}

function toggleFav() {
  if (favorites.has(current.id)) {
    favorites.delete(current.id);
  } else {
    favorites.add(current.id);
  }
  renderFav();
//@/
//@8
  renderFavorites();
//@/
//@7
}
//@/
//@8

function renderFavorites() {
  favListEl.replaceChildren();

  favorites.forEach((id) => {
    const joke = jokes.find((j) => j.id === id);

    const li = document.createElement("li");
    li.className = "favorites__item";
    li.dataset.id = id;

    const span = document.createElement("span");
    span.textContent = joke.text;

    const del = document.createElement("button");
    del.className = "favorites__remove";
    del.textContent = "✕";
    del.setAttribute("aria-label", "شيل من المفضّلة");

    li.append(span, del);
    favListEl.append(li);
  });

  favCountEl.textContent = favorites.size;
  favEmptyEl.hidden = favorites.size > 0;
}
//@/
//@5

// ===== الأحداث =====
newBtn.addEventListener("click", () => {
  showJoke(randomJoke());
});
//@/
//@6

let copyTimer;

copyBtn.addEventListener("click", () => {
  navigator.clipboard
    .writeText(current.text)
    .then(() => {
      copyBtn.textContent = "تم النسخ ✓";
    })
    .catch(() => {
      copyBtn.textContent = "ماقدرتش أنسخ";
    });

  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyBtn.textContent = "نسخ 📋";
  }, 1500);
});
//@/
//@7

favBtn.addEventListener("click", toggleFav);
//@/
//@8

favListEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".favorites__remove");
  if (!btn) return;

  const id = Number(btn.closest("li").dataset.id);
  favorites.delete(id);
  renderFav();
  renderFavorites();
});
//@/
//@10

chipsEl.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;

  activeCategory = chip.dataset.category;

  chipsEl.querySelectorAll(".chip").forEach((c) => {
    const isActive = c === chip;
    c.classList.toggle("is-active", isActive);
    c.setAttribute("aria-pressed", isActive);
  });

  showJoke(randomJoke());
});
//@/
//@11

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.code === "KeyN") {
    showJoke(randomJoke());
  } else if (e.code === "KeyF") {
    toggleFav();
  }
});
//@/
//@4

// ===== البداية =====
showJoke(jokes[0]);
//@/
//@8
renderFavorites();
//@/
