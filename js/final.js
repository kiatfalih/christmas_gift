/* ---- last chapter: title first, then the letter fades in by itself ---- */
let finalT = [];
function resetFinal() {
  finalT.forEach(clearTimeout);
  finalT = [];
  const i = document.getElementById("lastIntro");
  i.classList.remove("out");
  i.style.display = "";
  document.getElementById("finalLetter").classList.remove("revealed");
}
function playFinal() {
  finalT.push(
    setTimeout(() => {
      document.getElementById("lastIntro").classList.add("out");
      finalT.push(
        setTimeout(() => {
          document.getElementById("lastIntro").style.display = "none";
          document.getElementById("finalLetter").classList.add("revealed");
          window.scrollTo({ top: 0 });
          markEndSeen();
        }, 900),
      );
    }, 3800),
  );
}

/* "reply to me" button: only shown when REPLY_URL is filled in (js/config.js) */
const replyBtn = document.getElementById("replyBtn");
if (REPLY_URL) {
  replyBtn.href = REPLY_URL;
  replyBtn.classList.remove("hidden");
}
