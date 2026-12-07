/*
  Daily gifts: one small thing opens each day from 25 Dec to 1 Jan.
  Days that are not due yet are blurred and locked. The lock uses the date on her device.

  >>> Edit the gifts below (English "en" and Indonesian "id"). <<<
  - Keep 8 entries, one per day, in order (day 1 = 25 Dec ... day 8 = 1 Jan).
  - reply: true adds a "reply to me" link under the gift (needs REPLY_URL in js/config.js).
  - link: optional extra link.
  To test a date, open the site with ?today=2026-12-27 at the end of the address.
*/
const ADVENT_YEAR = 2026;

const ADVENT_DAYS = [
  {
    emoji: "🎄",
    title: { en: "my christmas wish for you", id: "harapan Natalku buat kamu" },
    text: {
      en: `merry christmas, yaya.

this is the first of eight little gifts, one for each day until the new year. nothing big, just small things that i hope make you smile.

my wish for you today is simple: a quiet moment, something warm to eat or drink, and a reason to laugh. if i could, i'd be there to give you all three myself.

someday, hopefully.`,
      id: `selamat Natal, yaya.

ini yang pertama dari delapan hadiah kecil, satu untuk tiap hari sampai tahun baru. nggak ada yang besar, cuma hal-hal kecil yang semoga bikin kamu senyum.

harapanku buat kamu hari ini sederhana: waktu tenang sebentar, sesuatu yang hangat buat dimakan atau diminum, dan alasan buat ketawa. kalau bisa, aku mau ada di sana ngasih ketiganya sendiri.

suatu hari nanti, semoga.`,
    },
  },
  {
    emoji: "🎵",
    title: { en: "song of the day", id: "lagu hari ini" },
    text: {
      en: `today's song is "One In A Million" by Rex Orange County.

listen to it once without doing anything else. then tell me the first word that comes to your mind.`,
      id: `lagu hari ini "One In A Million" dari Rex Orange County.

dengerin sekali aja tanpa ngapa-ngapain lagi. terus kasih tahu aku kata pertama yang muncul di kepalamu.`,
    },
    link: {
      url: "https://open.spotify.com/search/Rex%20Orange%20County%20One%20In%20A%20Million",
      label: { en: "find it on spotify ↗", id: "cari di spotify ↗" },
    },
    reply: true,
  },
  {
    emoji: "💭",
    title: { en: "a small question", id: "satu pertanyaan kecil" },
    text: {
      en: `what's one tiny thing that made you smile this week? it can be anything: food, a joke, a cat on the street.

send me your answer. i'll tell you mine.`,
      id: `apa satu hal kecil yang bikin kamu senyum minggu ini? apa aja boleh: makanan, jokes, kucing di jalan.

kirim jawabanmu ke aku. nanti aku kasih tahu punyaku.`,
    },
    reply: true,
  },
  {
    emoji: "👀",
    title: { en: "something i noticed", id: "yang aku sadari" },
    text: {
      en: `something i've noticed: every time you send me a pap, or like that time you asked me to rate your tiktok video, i always end up looking at your eyes first. and then your smile.

i can't really explain it. there's just something about those two that makes me forget what i was about to say.`,
      id: `satu hal yang aku sadari: tiap kali kamu ngirim pap, atau kayak waktu itu kamu minta aku nge-rate video TikTok kamu, aku selalu ngeliat mata kamu dulu. terus senyum kamu.

aku nggak bisa jelasin. cuma ada sesuatu di dua hal itu yang bikin aku lupa mau ngomong apa.`,
    },
    reply: true,
  },
  {
    emoji: "📸",
    title: { en: "tiny challenge", id: "tantangan kecil" },
    text: {
      en: `take a photo of something that made your day a little better. no explanation needed.

send it to me, and i'll send you one back.`,
      id: `foto satu hal yang bikin harimu sedikit lebih baik. nggak perlu dijelasin.

kirim ke aku, nanti aku kirim satu balik.`,
    },
    reply: true,
  },
  {
    emoji: "🎲",
    title: { en: "would you rather", id: "pilih mana" },
    text: {
      en: `1) a beach day or a cozy rain day?
2) one perfect meal or ten good snacks?
3) a long road trip or a spontaneous flight?

answer all three. i want to know how your brain works.`,
      id: `1) seharian di pantai atau seharian santai pas hujan?
2) satu makanan sempurna atau sepuluh camilan enak?
3) road trip panjang atau terbang dadakan?

jawab ketiganya. aku pengin tahu cara kerja otakmu.`,
    },
    reply: true,
  },
  {
    emoji: "🌅",
    title: { en: "last day of the year", id: "hari terakhir tahun ini" },
    text: {
      en: `what's one thing you want to leave behind this year, and one thing you want to take with you into the next?

send me yours. i'll send you mine. (mine includes getting to know you. just saying.)`,
      id: `apa satu hal yang pengin kamu tinggalin di tahun ini, dan satu hal yang pengin kamu bawa ke tahun depan?

kirim punyamu. nanti aku kirim punyaku. (punyaku termasuk kenal sama kamu. cuma bilang aja.)`,
    },
    reply: true,
  },
  {
    emoji: "🎆",
    title: { en: "a new year", id: "tahun baru" },
    text: {
      en: `happy new year, yaya.

thank you for being one of the best parts of this december. whatever happens next, i'm really glad this story started.

no pressure, no rush. just us, taking it one day at a time.`,
      id: `selamat tahun baru, yaya.

makasih udah jadi salah satu bagian terbaik dari Desember ini. apa pun yang terjadi nanti, aku beneran senang cerita ini dimulai.

nggak ada tekanan, nggak buru-buru. cuma kita, jalanin satu hari demi satu hari.`,
    },
  },
];

const adventPanel = document.getElementById("adventPanel");
const adventGrid = document.getElementById("adventGrid");
const adventMsg = document.getElementById("adventMsg");
const adventShortcut = document.getElementById("adventShortcut");
const adventBtn = document.getElementById("adventBtn");
const ADVENT_READ_KEY = "xmasAdventRead";
const MONTHS = {
  en: [
    "jan",
    "feb",
    "mar",
    "apr",
    "may",
    "jun",
    "jul",
    "aug",
    "sep",
    "oct",
    "nov",
    "dec",
  ],
  id: [
    "jan",
    "feb",
    "mar",
    "apr",
    "mei",
    "jun",
    "jul",
    "agu",
    "sep",
    "okt",
    "nov",
    "des",
  ],
};

function adventDate(i) {
  return new Date(ADVENT_YEAR, 11, 25 + i); // JS rolls 32 Dec over to 1 Jan
}
function fmtDate(date, lang) {
  return `${date.getDate()} ${MONTHS[lang][date.getMonth()]}`;
}
function adventRead() {
  try {
    return JSON.parse(localStorage.getItem(ADVENT_READ_KEY)) || [];
  } catch (e) {
    return [];
  }
}
function markAdventRead(i) {
  try {
    const list = adventRead();
    if (!list.includes(i))
      localStorage.setItem(ADVENT_READ_KEY, JSON.stringify([...list, i]));
  } catch (e) {}
}
function hasNewGift() {
  const today = getToday();
  const read = adventRead();
  return ADVENT_DAYS.some(
    (_, i) => today >= adventDate(i) && !read.includes(i),
  );
}

/* the shortcut on the first page shows after she has reached the end once */
function refreshAdventShortcut() {
  let seen = false;
  try {
    seen = localStorage.getItem(SEEN_KEY) === "1";
  } catch (e) {}
  adventShortcut.classList.toggle("hidden", !seen);
  const fresh = hasNewGift();
  adventShortcut.classList.toggle("has-new", fresh);
  adventBtn.classList.toggle("has-new", fresh);
}

function renderAdvent() {
  const lang = currentLang === "id" ? "id" : "en";
  const today = getToday();
  const read = adventRead();
  adventGrid.textContent = "";
  adventMsg.textContent = "";
  ADVENT_DAYS.forEach((d, i) => {
    const date = adventDate(i);
    const unlocked = today >= date;
    const isToday = +today === +date;
    const card = document.createElement("div");
    card.className = "idea letter-card advent-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    const emoji = document.createElement("div");
    emoji.className = "emoji";
    const title = document.createElement("h3");
    const when = document.createElement("div");
    when.className = "advent-date";

    if (!unlocked) {
      card.classList.add("locked");
      emoji.textContent = "🎁";
      title.textContent = lang === "id" ? `hari ke-${i + 1}` : `day ${i + 1}`;
      when.textContent =
        (lang === "id" ? "buka " : "opens ") + fmtDate(date, lang);
      card.append(emoji, title, when);
      card.addEventListener("click", () => {
        adventMsg.textContent =
          lang === "id"
            ? `belum waktunya. yang ini terbuka tanggal ${fmtDate(date, lang)}.`
            : `not yet. this one opens on ${fmtDate(date, lang)}.`;
        card.classList.remove("nudge");
        void card.offsetWidth;
        card.classList.add("nudge");
      });
    } else {
      if (isToday) card.classList.add("today");
      card.classList.add(read.includes(i) ? "read" : "new");
      emoji.textContent = d.emoji;
      title.textContent = d.title[lang];
      when.textContent = isToday
        ? lang === "id"
          ? "hari ini"
          : "today"
        : fmtDate(date, lang);
      const text = document.createElement("div");
      text.className = "reveal letter-text";
      text.textContent = d.text[lang];
      const links = [];
      if (d.link) links.push([d.link.url, d.link.label[lang]]);
      if (d.reply && REPLY_URL)
        links.push([
          REPLY_URL,
          lang === "id" ? "balas aku ↗" : "reply to me ↗",
        ]);
      links.forEach(([url, label]) => {
        const a = document.createElement("a");
        a.className = "advent-link";
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = label;
        text.append(document.createElement("br"), a);
      });
      card.append(emoji, title, when, text);
      const open = () => {
        markAdventRead(i);
        card.classList.remove("new");
        card.classList.add("read");
        refreshAdventShortcut();
        openIdea(card);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    }
    adventGrid.appendChild(card);
  });
}

function openAdvent() {
  closeLetters();
  renderAdvent();
  adventPanel.classList.add("open");
  adventPanel.setAttribute("aria-hidden", "false");
  adventPanel.scrollTop = 0;
  markEndSeen();
}
function closeAdvent() {
  closeIdea(true);
  adventPanel.classList.remove("open");
  adventPanel.setAttribute("aria-hidden", "true");
}

adventBtn.addEventListener("click", openAdvent);
adventShortcut.addEventListener("click", openAdvent);
document.getElementById("adventClose").addEventListener("click", closeAdvent);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAdvent();
});

renderAdvent();
refreshAdventShortcut();
