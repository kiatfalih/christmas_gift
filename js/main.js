/* Navigation between chapters, gift click handlers and falling snow. */
const screens = [...document.querySelectorAll(".screen")];
const nav = document.getElementById("nav");
const dots = document.getElementById("dots");
const progress = document.getElementById("progress");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const LAST_PAGE = screens.length - 1;

let page = 0;
let giftOpened = false;

/* nav labels are set from JS, so they follow the chosen language here */
function updateNavLabels() {
  prevBtn.textContent = tr("← back");
  nextBtn.textContent = tr(page === LAST_PAGE ? "start over ↺" : "next →");
}

function show(n) {
  page = Math.max(0, Math.min(LAST_PAGE, n));

  if (page === 0) {
    giftOpened = false;
    document.getElementById("gift").classList.remove("open");
    resetReveal();
  }
  resetFinal();
  if (page === LAST_PAGE) playFinal();
  setMusicForPage(page);
  closeIdea(true);
  closeLetters();
  closeAdvent();
  closeWheel();
  closeQuiz();

  screens.forEach((s, i) => s.classList.toggle("active", i === page));
  nav.classList.toggle("hidden", page === 0);
  dots.textContent = screens.map((_, i) => (i === page ? "●" : "○")).join("");
  prevBtn.style.visibility = page === 1 ? "hidden" : "visible";
  updateNavLabels();
  progress.style.width = (page / LAST_PAGE) * 100 + "%";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Gift: click the box or the button (Enter / Space also work on the box) */
const giftEl = document.getElementById("gift");
document.getElementById("unwrap").addEventListener("click", openGift);
giftEl.addEventListener("click", openGift);
giftEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") openGift();
});

prevBtn.addEventListener("click", () => show(page - 1));
nextBtn.addEventListener("click", () =>
  show(page === LAST_PAGE ? 0 : page + 1),
);

/* Snow */
const snow = document.getElementById("snow");
for (let i = 0; i < 45; i++) {
  const f = document.createElement("span");
  f.className = "flake";
  f.textContent = Math.random() > 0.5 ? "❄" : "·";
  f.style.left = Math.random() * 100 + "%";
  f.style.fontSize = 8 + Math.random() * 14 + "px";
  f.style.animationDuration = 7 + Math.random() * 14 + "s";
  f.style.animationDelay = -Math.random() * 15 + "s";
  snow.appendChild(f);
}
