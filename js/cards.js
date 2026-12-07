/*
  Chapter 5: tap a card and it lifts to the centre of the screen
  while the page behind it blurs. "back", Esc or a tap outside closes it.
*/
const ideaModal = document.getElementById("ideaModal");
const ideaCard = ideaModal.querySelector(".idea-modal-card");
const ideaBody = ideaModal.querySelector(".idea-modal-body");
let activeIdea = null;
let ideaTimer = 0;

/* where the tapped card sits compared with the centred one */
function ideaOffset(card) {
  const r = card.getBoundingClientRect();
  const m = ideaCard.getBoundingClientRect();
  return `translate(${r.left + r.width / 2 - (m.left + m.width / 2)}px, ${
    r.top + r.height / 2 - (m.top + m.height / 2)
  }px) scale(${r.width / m.width})`;
}

function openIdea(card) {
  if (activeIdea) return;
  activeIdea = card;
  clearTimeout(ideaTimer);
  ideaBody.innerHTML = card.innerHTML;
  ideaModal.classList.add("open");
  ideaModal.setAttribute("aria-hidden", "false");
  // start on top of the tapped card, then glide to the centre
  ideaCard.style.transition = "none";
  ideaCard.style.transform = ideaOffset(card);
  card.classList.add("lifted");
  ideaCard.getBoundingClientRect(); // force a reflow
  ideaCard.style.transition = "";
  ideaCard.style.transform = "";
  document.getElementById("ideaBack").focus({ preventScroll: true });
}

function closeIdea(instant) {
  if (!activeIdea) return;
  const card = activeIdea;
  activeIdea = null;
  ideaModal.classList.remove("open");
  ideaModal.setAttribute("aria-hidden", "true");
  if (instant) {
    ideaCard.style.transform = "";
    card.classList.remove("lifted");
    return;
  }
  ideaCard.style.transform = ideaOffset(card);
  ideaTimer = setTimeout(() => {
    card.classList.remove("lifted");
    ideaCard.style.transform = "";
  }, 380);
}

document.querySelectorAll(".idea").forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.addEventListener("click", () => openIdea(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openIdea(card);
    }
  });
});
document
  .getElementById("ideaBack")
  .addEventListener("click", () => closeIdea());
ideaModal.addEventListener("click", (e) => {
  if (e.target === ideaModal) closeIdea();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && activeIdea) {
    closeIdea();
    e.stopImmediatePropagation(); // only close the card, not the panel behind it
  }
});
