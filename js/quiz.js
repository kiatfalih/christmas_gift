/*
  This or that: ten quick picks, then a playful result she can send to you.
  >>> Edit the pairs below. "mood" is optional: cozy / adventure options decide her team at the end. <<<
*/
const QUIZ = [
  [
    { emoji: "☕", label: { en: "coffee", id: "kopi" } },
    { emoji: "🍵", label: { en: "tea", id: "teh" } },
  ],
  [
    { emoji: "🌅", label: { en: "early morning", id: "pagi-pagi" } },
    { emoji: "🌙", label: { en: "late night", id: "tengah malam" } },
  ],
  [
    {
      emoji: "🏖️",
      label: { en: "a day at the beach", id: "sehari di pantai" },
      mood: "adventure",
    },
    {
      emoji: "🛋️",
      label: { en: "a cozy day at home", id: "sehari santai di rumah" },
      mood: "cozy",
    },
  ],
  [
    { emoji: "🍟", label: { en: "salty snacks", id: "camilan asin" } },
    { emoji: "🍰", label: { en: "sweet snacks", id: "camilan manis" } },
  ],
  [
    {
      emoji: "🎬",
      label: { en: "movie night in", id: "nonton film di rumah" },
      mood: "cozy",
    },
    {
      emoji: "🎢",
      label: { en: "a theme park", id: "taman hiburan" },
      mood: "adventure",
    },
  ],
  [
    { emoji: "🐱", label: { en: "cats", id: "kucing" } },
    { emoji: "🐶", label: { en: "dogs", id: "anjing" } },
  ],
  [
    { emoji: "🌧️", label: { en: "rainy days", id: "hari hujan" } },
    { emoji: "☀️", label: { en: "sunny days", id: "hari cerah" } },
  ],
  [
    {
      emoji: "🎧",
      label: { en: "music all the time", id: "musik terus-terusan" },
    },
    { emoji: "🤫", label: { en: "peace and quiet", id: "tenang dan sunyi" } },
  ],
  [
    {
      emoji: "✈️",
      label: { en: "a spontaneous trip", id: "jalan-jalan dadakan" },
      mood: "adventure",
    },
    {
      emoji: "🗓️",
      label: { en: "a well-planned trip", id: "jalan-jalan yang direncanain" },
      mood: "cozy",
    },
  ],
  [
    { emoji: "💬", label: { en: "texting", id: "chat" } },
    { emoji: "📞", label: { en: "calling", id: "telepon" } },
  ],
];

const quizPanel = document.getElementById("quizPanel");
const quizStage = document.getElementById("quizStage");
let quizStep = 0;
let quizPicks = [];

function quizLang() {
  return currentLang === "id" ? "id" : "en";
}
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function renderQuiz() {
  const lang = quizLang();
  quizStage.textContent = "";
  if (quizStep < QUIZ.length) {
    quizStage.appendChild(
      el("div", "quiz-progress", `${quizStep + 1} / ${QUIZ.length}`),
    );
    const pair = el("div", "quiz-pair");
    QUIZ[quizStep].forEach((opt, i) => {
      if (i === 1)
        pair.appendChild(el("div", "quiz-or", lang === "id" ? "atau" : "or"));
      const b = el("button", "quiz-opt");
      b.type = "button";
      b.append(
        el("span", "emoji", opt.emoji),
        el("span", "label", opt.label[lang]),
      );
      b.addEventListener("click", () => {
        b.classList.add("chosen");
        quizPicks.push(i);
        quizStep++;
        setTimeout(renderQuiz, 280);
      });
      pair.appendChild(b);
    });
    quizStage.appendChild(pair);
    return;
  }
  renderQuizResult(lang);
}

function renderQuizResult(lang) {
  const chosen = quizPicks.map((p, i) => QUIZ[i][p]);
  const cozy = chosen.filter((c) => c.mood === "cozy").length;
  const adv = chosen.filter((c) => c.mood === "adventure").length;
  const team =
    cozy >= adv
      ? {
          emoji: "🛋️",
          title: lang === "id" ? "tim santai di rumah" : "team cozy",
          blurb:
            lang === "id"
              ? "kamu suka dunia yang lembut, hangat, dan agak tenang."
              : "you like your world soft, warm, and a little quiet.",
        }
      : {
          emoji: "🎢",
          title: lang === "id" ? "tim petualang" : "team adventure",
          blurb:
            lang === "id"
              ? "kamu suka hari-hari yang agak kacau dan penuh cerita."
              : "you like your days with a little chaos and a lot of stories.",
        };
  const card = el("div", "wheel-card");
  card.append(
    el("div", "emoji", team.emoji),
    el("div", "cat", lang === "id" ? "kamu masuk" : "you're"),
    el("div", "q", team.title),
    el("p", "", team.blurb),
  );
  const chips = el("div", "chips");
  chosen.forEach((c) =>
    chips.appendChild(el("span", "chip", `${c.emoji} ${c.label[lang]}`)),
  );
  card.appendChild(chips);
  if (REPLY_URL) {
    const lines = chosen.map((c, i) => {
      const other = QUIZ[i][1 - quizPicks[i]];
      return lang === "id"
        ? `• ${c.label.id} (bukan ${other.label.id})`
        : `• ${c.label.en} (not ${other.label.en})`;
    });
    const msg =
      (lang === "id"
        ? `hasil pilih salah satu-ku (${team.title}):\n`
        : `my this-or-that (${team.title}):\n`) + lines.join("\n");
    const a = el(
      "a",
      "btn secondary reply-btn",
      lang === "id" ? "kirim hasilku ↗" : "send my results ↗",
    );
    a.href = replyLink(msg);
    a.target = "_blank";
    a.rel = "noopener";
    card.appendChild(a);
  }
  const again = el(
    "button",
    "btn reply-btn",
    lang === "id" ? "main lagi ↻" : "play again ↻",
  );
  again.type = "button";
  again.addEventListener("click", resetQuiz);
  card.appendChild(again);
  quizStage.appendChild(card);
}

function resetQuiz() {
  quizStep = 0;
  quizPicks = [];
  renderQuiz();
}
function openQuiz() {
  closeLetters();
  closeAdvent();
  closeWheel();
  resetQuiz();
  quizPanel.classList.add("open");
  quizPanel.setAttribute("aria-hidden", "false");
  quizPanel.scrollTop = 0;
}
function closeQuiz() {
  quizPanel.classList.remove("open");
  quizPanel.setAttribute("aria-hidden", "true");
}

document.getElementById("quizClose").addEventListener("click", closeQuiz);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeQuiz();
});
renderQuiz();
