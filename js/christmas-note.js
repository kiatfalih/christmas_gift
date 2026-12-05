/*
  Before the gift opens: a little note saying it's nicer to wait for Christmas.
  It only shows before 25 December. "open it anyway" lets her go ahead.
*/
const xmasNote = document.getElementById("xmasNote");
const xmasCount = document.getElementById("xmasCount");
const xmasWaitBtn = document.getElementById("xmasWait");
let xmasConfirmed = false;

function daysToChristmas() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const xmas = new Date(now.getFullYear(), 11, 25);
  return Math.round((xmas - today) / 86400000);
}

/* the day counter is built in JS, so it follows the chosen language here */
function renderXmasCount() {
  const n = daysToChristmas();
  if (n <= 0) return;
  const id = currentLang === "id";
  xmasCount.textContent =
    n === 1
      ? id
        ? "tinggal 1 hari lagi"
        : "just 1 day to go"
      : id
        ? `${n} hari lagi`
        : `${n} days to go`;
}

/* called by openGift(): returns true when the note was shown instead */
function needsChristmasNote() {
  if (xmasConfirmed || daysToChristmas() <= 0) return false;
  renderXmasCount();
  xmasNote.classList.add("open");
  xmasNote.setAttribute("aria-hidden", "false");
  xmasWaitBtn.focus({ preventScroll: true });
  return true;
}

function closeXmasNote() {
  xmasNote.classList.remove("open");
  xmasNote.setAttribute("aria-hidden", "true");
}

xmasWaitBtn.addEventListener("click", closeXmasNote);
document.getElementById("xmasOpen").addEventListener("click", () => {
  xmasConfirmed = true;
  closeXmasNote();
  openGift();
});
xmasNote.addEventListener("click", (e) => {
  if (e.target === xmasNote) closeXmasNote();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeXmasNote();
});
