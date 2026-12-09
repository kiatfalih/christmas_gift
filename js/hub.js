/* The scrollable area under the gift on the first page: countdown and the two games. */
const hubCount = document.getElementById("hubCount");

function renderHubCount() {
  const n = daysToChristmas();
  const id = currentLang === "id";
  if (n > 0) {
    hubCount.textContent =
      n === 1
        ? id
          ? "tinggal 1 hari lagi sampai Natal"
          : "1 day until christmas"
        : id
          ? `${n} hari lagi sampai Natal`
          : `${n} days until christmas`;
  } else if (n === 0) {
    hubCount.textContent = id ? "selamat Natal 🎄" : "merry christmas 🎄";
  } else {
    hubCount.textContent = ""; // after christmas: hide the counter
  }
}

document.getElementById("wheelOpen").addEventListener("click", openWheel);
document.getElementById("quizOpen").addEventListener("click", openQuiz);
document.getElementById("scrollHint").addEventListener("click", () => {
  document.getElementById("hub").scrollIntoView({ behavior: "smooth" });
});
renderHubCount();
