/*
  Settings you might want to change.

  REPLY_URL: shows a "reply to me" button under the final letter.
  Leave it as "" to hide the button. Examples:
    WhatsApp:  "https://wa.me/628123456789?text=" + encodeURIComponent("hi, i read your gift 🎁")
    Instagram: "https://ig.me/m/your_username"
    Email:     "mailto:you@example.com"
*/
const REPLY_URL =
  "https://wa.me/6288211522098?text=" +
  encodeURIComponent("hi, i read ur gift 🎁");

/* today's date, from her device. Add ?today=2026-12-27 to the address to test another day. */
function getToday() {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(
    new URLSearchParams(location.search).get("today") || "",
  );
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}

/* REPLY_URL with a different pre-filled message (used by the wheel and the quiz) */
function replyLink(text) {
  if (!REPLY_URL) return "";
  try {
    const u = new URL(REPLY_URL);
    if (u.hostname === "wa.me") u.searchParams.set("text", text);
    else if (u.protocol === "mailto:") u.searchParams.set("body", text);
    return u.toString();
  } catch (e) {
    return REPLY_URL;
  }
}
