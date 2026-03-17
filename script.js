const themeBtn = document.getElementById("themeBtn");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");
const countText = document.getElementById("count");

let count = 0;

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});

increaseBtn.addEventListener("click", function () {
  count++;
  countText.textContent = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;
  countText.textContent = count;
});