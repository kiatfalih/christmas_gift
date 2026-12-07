/*
  "Open when..." letters: short letters for different moments.
  She can open them any time. They show up after the final letter, and once she
  has reached the end, a shortcut appears on the very first page so she can come back to them.

  >>> Edit the letters below. Each one has an English (en) and Indonesian (id) version. <<<
  Add a new letter by copying a block. Opened letters get a small check mark.
*/
const LETTERS = [
  {
    id: "miss",
    emoji: "💌",
    title: { en: "open when you miss me", id: "buka pas kamu kangen aku" },
    text: {
      en: `hi you.

if you're reading this, then i guess we're both missing each other a little. (i hope. otherwise this is awkward.)

go text me. or call me. or send me a random photo of whatever is in front of you right now. i'd love that.

and if i don't reply right away, i'm probably typing something unnecessarily long.

or maybe i'm just playing a game right now, hehe.`,
      id: `hai kamu.

kalau kamu lagi baca ini, berarti kita lagi sama-sama agak kangen ya. (semoga. kalau nggak, ini canggung banget.)

chat aku aja. atau telepon. atau kirim foto random apa pun yang ada di depanmu sekarang. aku bakal seneng banget.

dan kalau aku nggak langsung bales, kemungkinan aku lagi ngetik sesuatu yang kepanjangan.

atau aku sedang bermain game hehehe.`,
    },
  },
  {
    id: "sleep",
    emoji: "🌙",
    title: {
      en: "open when you can't sleep",
      id: "buka pas kamu nggak bisa tidur",
    },
    text: {
      en: `it's late, isn't it?

close your eyes for a bit, even if your brain is running a whole marathon. whatever you're thinking about, it will still be there tomorrow, and it'll be easier to handle after some rest.

if you still can't sleep, text me. i'll keep you company, even if it's just talking about nothing.

goodnight, yaya. sleep well.`,
      id: `udah larut ya?

pejamin mata dulu sebentar, walaupun otakmu lagi lari maraton. apa pun yang lagi kamu pikirin, besok masih ada di situ dan bakal lebih gampang dihadapi setelah istirahat.

kalau masih nggak bisa tidur, chat aku. aku temenin, walaupun cuma ngobrolin hal nggak penting.

selamat malam, yaya. tidur yang nyenyak.`,
    },
  },
  {
    id: "badday",
    emoji: "🤗",
    title: { en: "open when you had a bad day", id: "buka pas harimu berat" },
    text: {
      en: `i'm sorry today was rough.

you don't have to explain it or make it sound better than it was. you're allowed to just be tired.

drink some water, eat something warm if you can, and be gentle with yourself tonight. and if you want to vent, i'm here. i'll listen first, and fix things only if you ask.`,
      id: `maaf ya hari ini berat.

kamu nggak perlu jelasin atau bikin ceritanya kedengeran lebih baik dari aslinya. kamu boleh cuma capek.

minum air dulu, makan yang hangat kalau bisa, dan baik-baikin diri sendiri malam ini. kalau mau curhat, aku di sini. aku dengerin dulu, dan baru kasih solusi kalau kamu minta.`,
    },
  },
  {
    id: "smile",
    emoji: "☀️",
    title: {
      en: "open when you need a smile",
      id: "buka pas kamu butuh senyum",
    },
    text: {
      en: `okay, emergency smile mode activated.

here are three facts:
1) you got through every bad day so far.
2) somewhere out there, someone (me) smiles a little when your name pops up on their phone.
3) you're allowed to do something silly right now.

so, smile. even a tiny one. i'll take it.`,
      id: `oke, mode senyum darurat diaktifkan.

ini tiga fakta:
1) kamu udah berhasil ngelewatin semua hari buruk sampai sekarang.
2) ada orang di luar sana (aku) yang senyum dikit tiap namamu muncul di hapenya.
3) kamu boleh ngelakuin hal konyol sekarang.

jadi, senyum dong. sekecil apa pun. aku terima.`,
    },
  },
  {
    id: "overthink",
    emoji: "🌧️",
    title: {
      en: "open when you're overthinking",
      id: "buka pas kamu lagi overthinking",
    },
    text: {
      en: `hey. breathe for a second.

i know your mind can make a whole story out of one tiny thing. but most of the time, the story in your head is scarier than what's actually happening.

if it's about us, just ask me. i'd much rather hear it straight than let you carry it alone. and if it's about something else, tell me about that too.`,
      id: `hei. tarik napas sebentar.

aku tahu pikiranmu bisa bikin satu cerita panjang dari hal yang kecil banget. tapi biasanya, cerita di kepala itu lebih serem daripada yang sebenarnya terjadi.

kalau soal kita, tanya aku aja. aku lebih milih denger langsung daripada kamu mikulnya sendirian. dan kalau soal hal lain, ceritain itu juga.`,
    },
  },
  {
    id: "song",
    emoji: "🎧",
    title: { en: "open when you want a song", id: "buka pas kamu pengin lagu" },
    text: {
      en: `here's the plan: put on "Nothing" by Bruno Major and just let it play.

then send me the song you're listening to right now. i want to know what's in your head.

(and no judgement if it's embarrassing. i have embarrassing songs too.)`,
      id: `rencananya gini: puter "Nothing" dari Bruno Major dan biarin aja kedengeran.

terus kirim aku lagu yang lagi kamu dengerin sekarang. aku pengin tahu isi kepalamu.

(dan nggak ada yang bakal ngejek kalau lagunya memalukan. aku juga punya lagu yang memalukan.)`,
    },
  },
];

const lettersPanel = document.getElementById("lettersPanel");
const lettersGrid = document.getElementById("lettersGrid");
const lettersShortcut = document.getElementById("lettersShortcut");
const READ_KEY = "xmasLettersRead";
const SEEN_KEY = "xmasReachedEnd";

/* remember (on her device only) which letters are opened and whether she reached the end */
function readList() {
  try {
    return JSON.parse(localStorage.getItem(READ_KEY)) || [];
  } catch (e) {
    return [];
  }
}
function markRead(id) {
  try {
    const list = readList();
    if (!list.includes(id))
      localStorage.setItem(READ_KEY, JSON.stringify([...list, id]));
  } catch (e) {}
}
function markEndSeen() {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch (e) {}
  refreshLettersShortcut();
  refreshAdventShortcut();
}
function refreshLettersShortcut() {
  let seen = false;
  try {
    seen = localStorage.getItem(SEEN_KEY) === "1";
  } catch (e) {}
  lettersShortcut.classList.toggle("hidden", !seen);
}

function renderLetters() {
  const lang = currentLang === "id" ? "id" : "en";
  const read = readList();
  lettersGrid.textContent = "";
  LETTERS.forEach((l) => {
    const card = document.createElement("div");
    card.className = "idea letter-card" + (read.includes(l.id) ? " read" : "");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = l.emoji;
    const title = document.createElement("h3");
    title.textContent = l.title[lang];
    const text = document.createElement("div");
    text.className = "reveal letter-text";
    text.textContent = l.text[lang];
    card.append(emoji, title, text);
    const open = () => {
      markRead(l.id);
      card.classList.add("read");
      openIdea(card);
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
    lettersGrid.appendChild(card);
  });
}

function openLetters() {
  closeAdvent();
  renderLetters();
  lettersPanel.classList.add("open");
  lettersPanel.setAttribute("aria-hidden", "false");
  lettersPanel.scrollTop = 0;
  markEndSeen();
}
function closeLetters() {
  closeIdea(true);
  lettersPanel.classList.remove("open");
  lettersPanel.setAttribute("aria-hidden", "true");
}

document.getElementById("lettersBtn").addEventListener("click", openLetters);
lettersShortcut.addEventListener("click", openLetters);
document.getElementById("lettersClose").addEventListener("click", closeLetters);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLetters();
});

renderLetters();
refreshLettersShortcut();
