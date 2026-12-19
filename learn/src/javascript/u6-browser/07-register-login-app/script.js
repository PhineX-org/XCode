//@4
const qs = (selector) => document.querySelector(selector);

// ===== العناصر =====
const loginForm = qs("#login-form");
const registerForm = qs("#register-form");
const tabButtons = {
  login: qs("#tab-login"),
  register: qs("#tab-register"),
};
const forms = { login: loginForm, register: registerForm };
//@/
//@8
const strengthEl = qs("#strength");
const strengthText = qs("#strength-text");
//@/
//@11
const loginMsg = qs("#login-msg");
const registerMsg = qs("#register-msg");
//@/
//@13
const guestEl = qs("#guest");
const welcomeEl = qs("#welcome");
const welcomeTitle = qs("#welcome-title");
const welcomeName = qs("#welcome-name");
const welcomeSince = qs("#welcome-since");
const logoutBtn = qs("#logout");
//@/
//@14
const loginSubmit = qs("#login-submit");
//@/
//@9

// ===== التخزين =====
const USERS_KEY = "xcode-auth-users";
//@/
//@13
const SESSION_KEY = "xcode-auth-session";
//@/
//@14

// ===== حماية المحاولات =====
const MAX_ATTEMPTS = 3;
const LOCK_SECONDS = 30;
let failedAttempts = 0;
let lockLeft = 0;
let lockTimer = null;
//@/
//@4

// ===== التبويبات =====
function showTab(name) {
  Object.keys(forms).forEach((key) => {
    const active = key === name;
    forms[key].hidden = !active;
    tabButtons[key].classList.toggle("is-active", active);
    tabButtons[key].setAttribute("aria-selected", String(active));
  });
}

tabButtons.login.addEventListener("click", () => showTab("login"));
tabButtons.register.addEventListener("click", () => showTab("register"));
//@/
//@5

// ===== إظهار / إخفاء كلمة السر =====
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle");
  if (!btn) return;
  const input = qs("#" + btn.dataset.target);
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.setAttribute("aria-pressed", String(show));
  btn.textContent = show ? "🙈" : "👁";
});
//@/
//@6

// ===== التحقق من المدخلات =====
function validateName(value) {
  const name = value.trim();
  if (name.length < 2) return "اكتب اسمك (حرفين على الأقل)";
  if (name.length > 40) return "الاسم طويل جداً";
  return "";
}

function validateEmail(value) {
  const email = value.trim();
  if (email === "") return "اكتب بريدك الإلكتروني";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return "البريد غير صحيح. مثال: name@example.com";
  }
  return "";
}

function validatePassword(value) {
  if (value.length < 8) return "كلمة السر 8 خانات على الأقل";
  if (!/\p{L}/u.test(value) || !/\d/.test(value)) {
    return "لازم تحتوي على حرف ورقم";
  }
  return "";
}

function validateConfirm(password, confirm) {
  if (confirm === "") return "أكّد كلمة السر";
  if (password !== confirm) return "كلمتا السر مش متطابقتين";
  return "";
}
//@/
//@7

// ===== عرض الأخطاء =====
function setError(input, message) {
  qs("#" + input.id + "-error").textContent = message;
  input.setAttribute("aria-invalid", String(message !== ""));
}

const rules = {
  "reg-name": () => validateName(qs("#reg-name").value),
  "reg-email": () => validateEmail(qs("#reg-email").value),
  "reg-password": () => validatePassword(qs("#reg-password").value),
  "reg-confirm": () =>
    validateConfirm(qs("#reg-password").value, qs("#reg-confirm").value),
  "login-email": () => validateEmail(qs("#login-email").value),
  "login-password": () =>
    qs("#login-password").value === "" ? "اكتب كلمة السر" : "",
};

function checkField(input) {
  const rule = rules[input.id];
  const message = rule ? rule() : "";
  setError(input, message);
  return message === "";
}

document.addEventListener("focusout", (e) => {
  if (e.target.matches("input")) checkField(e.target);
});

document.addEventListener("input", (e) => {
  if (e.target.getAttribute("aria-invalid") === "true") {
    checkField(e.target);
  }
  if (e.target.id === "reg-password" && qs("#reg-confirm").value !== "") {
    checkField(qs("#reg-confirm"));
  }
});
//@/
//@8

// ===== قوة كلمة السر =====
function passwordStrength(value) {
  if (value === "") return { level: "none", label: "" };
  let points = 0;
  if (value.length >= 8) points += 1;
  if (value.length >= 12) points += 1;
  if (/\p{Ll}/u.test(value) && /\p{Lu}/u.test(value)) points += 1;
  if (/\d/.test(value)) points += 1;
  if (/[^\p{L}\d]/u.test(value)) points += 1;

  if (points <= 2) return { level: "weak", label: "ضعيفة" };
  if (points === 3) return { level: "medium", label: "متوسطة" };
  return { level: "strong", label: "قوية" };
}

function renderStrength() {
  const { level, label } = passwordStrength(qs("#reg-password").value);
  strengthEl.dataset.level = level;
  strengthText.textContent = label ? "قوة كلمة السر: " + label : "";
}

qs("#reg-password").addEventListener("input", renderStrength);
//@/
//@9

// ===== المستخدمين =====
function loadUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  } catch (error) {
    return false;
  }
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function findUser(email) {
  const target = normalizeEmail(email);
  return loadUsers().find((user) => user.email === target) || null;
}
//@/
//@10

// ===== تجزئة كلمة السر =====
function toHex(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function randomSalt() {
  return toHex(crypto.getRandomValues(new Uint8Array(16)));
}

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + ":" + password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return toHex(new Uint8Array(digest));
}
//@/
//@11

// ===== إنشاء حساب =====
function setFormMessage(el, text, kind) {
  el.textContent = text;
  el.className = text ? "form__msg is-" + kind : "form__msg";
}

async function handleRegister(e) {
  e.preventDefault();
  setFormMessage(registerMsg, "", "");

  const ids = ["reg-name", "reg-email", "reg-password", "reg-confirm"];
  const inputs = ids.map((id) => qs("#" + id));
  const valid = inputs.map(checkField);
  const firstBad = inputs.find((_, i) => !valid[i]);
  if (firstBad) {
    firstBad.focus();
    return;
  }

  const email = normalizeEmail(inputs[1].value);
  if (findUser(email)) {
    setFormMessage(registerMsg, "البريد ده مسجّل قبل كده. جرّب تدخل.", "error");
    return;
  }

  const button = qs("#register-submit");
  button.disabled = true;
  try {
    const salt = randomSalt();
    const users = loadUsers();
    users.push({
      id: Math.max(0, ...users.map((u) => u.id)) + 1,
      name: inputs[0].value.trim(),
      email,
      salt,
      hash: await hashPassword(inputs[2].value, salt),
      createdAt: new Date().toISOString(),
    });
    if (!saveUsers(users)) {
      setFormMessage(registerMsg, "مقدرناش نحفظ الحساب. جرّب تاني.", "error");
      return;
    }
  } finally {
    button.disabled = false;
  }

  registerForm.reset();
  renderStrength();
  showTab("login");
  qs("#login-email").value = email;
  setFormMessage(loginMsg, "تم إنشاء الحساب ✅ ادخل بكلمة السر.", "success");
  qs("#login-password").focus();
}

registerForm.addEventListener("submit", handleRegister);
//@/
//@13

// ===== الجلسة =====
function saveSession(user) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  } catch (error) {
    console.warn("تعذّر حفظ الجلسة", error);
  }
}

function loadSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!session) return null;
    return loadUsers().find((user) => user.id === session.userId) || null;
  } catch (error) {
    return null;
  }
}

function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.warn("تعذّر مسح الجلسة", error);
  }
}

function showWelcome(user) {
  welcomeName.textContent = user.name;
  const since = new Date(user.createdAt).toLocaleDateString("ar-EG");
  welcomeSince.textContent = "عضو من " + since;
  guestEl.hidden = true;
  welcomeEl.hidden = false;
  welcomeTitle.focus();
}

function showGuest() {
  welcomeEl.hidden = true;
  guestEl.hidden = false;
  showTab("login");
}

function startSession(user) {
  saveSession(user);
  showWelcome(user);
}

logoutBtn.addEventListener("click", () => {
  clearSession();
  showGuest();
});
//@/
//@14

// ===== قفل بعد محاولات فاشلة =====
function renderLock() {
  const text = "محاولات كتير غلط. جرّب بعد " + lockLeft + " ثانية";
  setFormMessage(loginMsg, text, "error");
}

function endLock() {
  clearInterval(lockTimer);
  lockTimer = null;
  lockLeft = 0;
  failedAttempts = 0;
  loginSubmit.disabled = false;
  setFormMessage(loginMsg, "تقدر تحاول تاني", "success");
}

function startLock() {
  lockLeft = LOCK_SECONDS;
  loginSubmit.disabled = true;
  renderLock();
  lockTimer = setInterval(() => {
    lockLeft -= 1;
    if (lockLeft > 0) {
      renderLock();
    } else {
      endLock();
    }
  }, 1000);
}

function attemptsText(n) {
  if (n === 1) return "محاولة واحدة";
  if (n === 2) return "محاولتين";
  return n + " محاولات";
}
//@/
//@12

// ===== تسجيل الدخول =====
async function handleLogin(e) {
  e.preventDefault();
//@/
//@14
  if (lockLeft > 0) return;
//@/
//@12
  setFormMessage(loginMsg, "", "");

  const emailInput = qs("#login-email");
  const passInput = qs("#login-password");
  const valid = [checkField(emailInput), checkField(passInput)];
  if (!valid[0]) {
    emailInput.focus();
    return;
  }
  if (!valid[1]) {
    passInput.focus();
    return;
  }

  const user = findUser(emailInput.value);
  const hash = user ? await hashPassword(passInput.value, user.salt) : "";
  if (!user || hash !== user.hash) {
//@/
//@12-13
    setFormMessage(loginMsg, "البريد أو كلمة السر غلط", "error");
//@/
//@14
    failedAttempts += 1;
    if (failedAttempts >= MAX_ATTEMPTS) {
      startLock();
    } else {
      const left = attemptsText(MAX_ATTEMPTS - failedAttempts);
      const text = "البريد أو كلمة السر غلط. باقي " + left;
      setFormMessage(loginMsg, text, "error");
    }
//@/
//@12
    passInput.value = "";
    passInput.focus();
    return;
  }

//@/
//@14
  failedAttempts = 0;
//@/
//@12-12
  const welcome = "أهلاً " + user.name + "! دخلت بنجاح ✅";
  setFormMessage(loginMsg, welcome, "success");
//@/
//@13
  loginForm.reset();
  startSession(user);
//@/
//@12
}

loginForm.addEventListener("submit", handleLogin);
//@/
//@4

// ===== التشغيل =====
//@/
//@4-12
showTab("login");
//@/
//@13
const savedUser = loadSession();
if (savedUser) {
  showWelcome(savedUser);
} else {
  showGuest();
}
//@/
