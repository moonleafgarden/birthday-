
const hero = document.querySelector(".hero");
const birthdayZone = document.getElementById("birthdayZone");

const modals = document.querySelectorAll(".modal");

function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

// NAVIGATION

document.getElementById("startBtn").addEventListener("click", () => {
  hero.style.display = "none";
  birthdayZone.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("backBtn").addEventListener("click", () => {
  birthdayZone.style.display = "none";
  hero.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 21 WISHES

const wishes = [
  "May happiness find you in the most unexpected places.",
  "I hope you achieve everything you've been working for.",
  "May your future be brighter than you imagine.",
  "I wish you endless reasons to smile.",
  "May you always have people who genuinely care about you.",
  "I hope life surprises you in the best possible ways.",
  "May your dreams turn into beautiful realities.",
  "I wish you confidence in every decision you make.",
  "May you never run out of things to laugh about.",
  "I hope you discover something wonderful every day.",
  "May success follow you wherever you go.",
  "I wish you good health and peaceful days.",
  "May every challenge teach you something valuable.",
  "I hope you travel to all the places you've dreamed of.",
  "May your hard work always pay off.",
  "I wish you friendships that last a lifetime.",
  "May you always find a reason to keep going.",
  "I hope your next chapter is full of adventures.",
  "May you never lose your sense of humour.",
  "I wish you more unforgettable moments.",
  "And most importantly, I hope you stay happy and healthy."
];

let currentWish = 0;

function showWish() {
  document.getElementById("wishNumber").textContent =
    String(currentWish + 1).padStart(2, "0") + " / 21";

  document.getElementById("wishText").textContent =
    wishes[currentWish];

  document.getElementById("nextWish").textContent =
    currentWish === 20 ? "Read again ↻" : "Next wish →";
}

document.getElementById("wishesBtn").addEventListener("click", () => {
  currentWish = 0;
  showWish();
  openModal("wishesModal");
});

document.getElementById("nextWish").addEventListener("click", () => {
  currentWish = (currentWish + 1) % wishes.length;
  showWish();
});

// LETTER

document.getElementById("letterBtn").addEventListener("click", () => {
  openModal("letterModal");
});

// SECRET

document.getElementById("secretBtn").addEventListener("click", () => {
  openModal("secretModal");
});

// CLOSE BUTTONS

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });
});

// CLOSE WHEN CLICKING OUTSIDE

modals.forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });
});

// ESCAPE KEY

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modals.forEach(modal => modal.classList.remove("active"));
  }
});
