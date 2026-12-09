/*
  Spin the wheel: lands on a topic, then shows a random question for that topic.
  >>> Edit the questions below (English "en" and Indonesian "id"). Add or remove freely. <<<
*/
const WHEEL = [
  {
    emoji: "🍜",
    color: "#f7ddcc",
    name: { en: "food", id: "makanan" },
    q: {
      en: [
        "what's a food you could eat every week and never get bored of?",
        "what's your comfort food when the day was long?",
        "sweet, salty, or spicy: which one are you, honestly?",
      ],
      id: [
        "makanan apa yang bisa kamu makan tiap minggu tanpa bosan?",
        "makanan penghibur kamu pas hari lagi capek apa?",
        "manis, asin, atau pedas: kamu yang mana, jujur?",
      ],
    },
  },
  {
    emoji: "🎵",
    color: "#e4dcf1",
    name: { en: "music", id: "musik" },
    q: {
      en: [
        "what's the song you've been replaying lately?",
        "what's a song that instantly takes you back to a memory?",
        "if today had a soundtrack, what would the first song be?",
      ],
      id: [
        "lagu apa yang lagi sering kamu ulang akhir-akhir ini?",
        "lagu apa yang langsung bawa kamu balik ke satu kenangan?",
        "kalau hari ini punya soundtrack, lagu pertamanya apa?",
      ],
    },
  },
  {
    emoji: "✈️",
    color: "#d6e7f0",
    name: { en: "travel", id: "jalan-jalan" },
    q: {
      en: [
        "if you could teleport anywhere right now, where would you go?",
        "mountains, beach, or city: where do you recharge best?",
        "what's a place you've never been but feel like you already know?",
      ],
      id: [
        "kalau bisa teleport ke mana aja sekarang, kamu mau ke mana?",
        "gunung, pantai, atau kota: di mana kamu paling ke-recharge?",
        "tempat apa yang belum pernah kamu datangi tapi rasanya udah kenal?",
      ],
    },
  },
  {
    emoji: "🎬",
    color: "#f3d3d3",
    name: { en: "movies", id: "film" },
    q: {
      en: [
        "what's a movie you could rewatch forever?",
        "which fictional character do you think you're most like?",
        "what's a show you're secretly embarrassed to love?",
      ],
      id: [
        "film apa yang bisa kamu tonton ulang selamanya?",
        "karakter fiksi mana yang menurutmu paling mirip kamu?",
        "serial apa yang diam-diam kamu suka tapi malu ngaku?",
      ],
    },
  },
  {
    emoji: "😴",
    color: "#dbe8d4",
    name: { en: "daily life", id: "sehari-hari" },
    q: {
      en: [
        "what does your perfect lazy day look like?",
        "morning person or night owl? and be honest.",
        "what's the tiny thing that always makes your day better?",
      ],
      id: [
        "hari malas yang sempurna buat kamu kayak gimana?",
        "kamu tim pagi atau tim begadang? jujur ya.",
        "hal kecil apa yang selalu bikin harimu lebih baik?",
      ],
    },
  },
  {
    emoji: "💭",
    color: "#f5e6bf",
    name: { en: "dreams", id: "mimpi" },
    q: {
      en: [
        "what's something you want to learn this year?",
        "what's a goal you're quietly proud of working toward?",
        "if money didn't matter, how would you spend a normal week?",
      ],
      id: [
        "apa yang pengin kamu pelajari tahun ini?",
        "tujuan apa yang diam-diam kamu bangga lagi kamu kejar?",
        "kalau uang bukan masalah, kamu bakal ngabisin satu minggu biasa gimana?",
      ],
    },
  },
  {
    emoji: "😂",
    color: "#fbdcc2",
    name: { en: "silly", id: "receh" },
    q: {
      en: [
        "what's the weirdest thing you're oddly good at?",
        "what would your villain origin story be?",
        "which animal would you be, and why?",
      ],
      id: [
        "hal teraneh apa yang anehnya kamu jago?",
        "kayak gimana cerita asal-usul kamu kalau kamu jadi tokoh jahat?",
        "kamu jadi hewan apa, dan kenapa?",
      ],
    },
  },
  {
    emoji: "🌙",
    color: "#cfdcec",
    name: { en: "a bit deeper", id: "agak dalam" },
    q: {
      en: [
        "what's something you're proud of that almost nobody knows about?",
        "what's a small moment from this year you want to keep?",
        "what makes you feel most like yourself?",
      ],
      id: [
        "apa yang kamu banggain tapi hampir nggak ada yang tahu?",
        "momen kecil apa dari tahun ini yang pengin kamu simpan?",
        "apa yang bikin kamu paling ngerasa jadi diri sendiri?",
      ],
    },
  },
];

const wheelPanel = document.getElementById("wheelPanel");
const wheelSvg = document.getElementById("wheelSvg");
const wheelResult = document.getElementById("wheelResult");
const wheelSpinBtn = document.getElementById("wheelSpin");
const SLICE = 360 / WHEEL.length;
let wheelRotation = 0;
let wheelSpinning = false;
let wheelState = null; // { cat, q } of the last result, so it can be re-rendered in another language

/* point on the wheel: angle in degrees clockwise from the top */
function wheelPoint(deg, r) {
  const a = (deg * Math.PI) / 180;
  return [(r * Math.sin(a)).toFixed(2), (-r * Math.cos(a)).toFixed(2)];
}

function buildWheel() {
  const NS = "http://www.w3.org/2000/svg";
  wheelSvg.textContent = "";
  WHEEL.forEach((seg, i) => {
    const [x1, y1] = wheelPoint(i * SLICE - SLICE / 2, 100);
    const [x2, y2] = wheelPoint(i * SLICE + SLICE / 2, 100);
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", `M0 0 L${x1} ${y1} A100 100 0 0 1 ${x2} ${y2} Z`);
    path.setAttribute("fill", seg.color);
    path.setAttribute("stroke", "#fffaf3");
    path.setAttribute("stroke-width", "2");
    const [tx, ty] = wheelPoint(i * SLICE, 66);
    const text = document.createElementNS(NS, "text");
    text.setAttribute("x", tx);
    text.setAttribute("y", ty);
    text.setAttribute("font-size", "24");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    text.textContent = seg.emoji;
    wheelSvg.append(path, text);
  });
  const hub = document.createElementNS(NS, "circle");
  hub.setAttribute("r", "13");
  hub.setAttribute("fill", "#fffaf3");
  hub.setAttribute("stroke", "#d8b57b");
  hub.setAttribute("stroke-width", "2");
  wheelSvg.appendChild(hub);
}

function renderWheelResult() {
  wheelResult.textContent = "";
  if (!wheelState) return;
  const lang = currentLang === "id" ? "id" : "en";
  const seg = WHEEL[wheelState.cat];
  const question = seg.q[lang][wheelState.q];
  const card = document.createElement("div");
  card.className = "wheel-card";
  const emoji = document.createElement("div");
  emoji.className = "emoji";
  emoji.textContent = seg.emoji;
  const cat = document.createElement("div");
  cat.className = "cat";
  cat.textContent = seg.name[lang];
  const q = document.createElement("div");
  q.className = "q";
  q.textContent = question;
  card.append(emoji, cat, q);
  if (REPLY_URL) {
    const msg =
      lang === "id"
        ? `pertanyaan dari roda (${seg.name.id}): "${question}"\n\njawabanku: `
        : `question from the wheel (${seg.name.en}): "${question}"\n\nmy answer: `;
    const a = document.createElement("a");
    a.className = "btn secondary reply-btn";
    a.href = replyLink(msg);
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = lang === "id" ? "kirim jawabanku ↗" : "send my answer ↗";
    card.appendChild(a);
  }
  wheelResult.appendChild(card);
}

function spinWheel() {
  if (wheelSpinning) return;
  wheelSpinning = true;
  wheelSpinBtn.disabled = true;
  wheelResult.textContent = "";
  const cat = Math.floor(Math.random() * WHEEL.length);
  const q = Math.floor(Math.random() * WHEEL[cat].q.en.length);
  const jitter = (Math.random() * 2 - 1) * (SLICE / 2 - 8);
  // turn a few full circles, then stop with slice `cat` under the pointer at the top
  const toTop = (((-cat * SLICE - wheelRotation) % 360) + 360) % 360;
  wheelRotation += 360 * 5 + toTop + jitter;
  wheelSvg.style.transform = `rotate(${wheelRotation}deg)`;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    wheelSpinning = false;
    wheelSpinBtn.disabled = false;
    wheelState = { cat, q };
    renderWheelResult();
  };
  wheelSvg.addEventListener("transitionend", finish, { once: true });
  setTimeout(finish, 4600); // fallback if transitionend never fires
}

function openWheel() {
  closeLetters();
  closeAdvent();
  closeQuiz();
  wheelPanel.classList.add("open");
  wheelPanel.setAttribute("aria-hidden", "false");
  wheelPanel.scrollTop = 0;
}
function closeWheel() {
  wheelPanel.classList.remove("open");
  wheelPanel.setAttribute("aria-hidden", "true");
}

wheelSpinBtn.addEventListener("click", spinWheel);
document.getElementById("wheelClose").addEventListener("click", closeWheel);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeWheel();
});
buildWheel();
