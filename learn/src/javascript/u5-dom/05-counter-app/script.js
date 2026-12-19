//@4
const valueEl = document.querySelector("#value");
//@/
//@5
const incBtn = document.querySelector("#inc");
const decBtn = document.querySelector("#dec");
//@/
//@6
const resetBtn = document.querySelector("#reset");
//@/
//@7
const stepEl = document.querySelector("#step");
//@/
//@4

let count = 0;

function render() {
  valueEl.textContent = count;
//@/
//@6
  valueEl.classList.toggle("positive", count > 0);
  valueEl.classList.toggle("negative", count < 0);
//@/
//@4
}

render();
//@/
//@5

incBtn.addEventListener("click", () => {
//@/
//@5-6
  count++;
//@/
//@7
  count += Number(stepEl.value);
//@/
//@5
  render();
});

decBtn.addEventListener("click", () => {
//@/
//@5-6
  count--;
//@/
//@7
  count -= Number(stepEl.value);
//@/
//@5
  render();
});
//@/
//@6

resetBtn.addEventListener("click", () => {
  count = 0;
  render();
});
//@/
