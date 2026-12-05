
const hero = document.querySelector(".hero");
const birthdayZone = document.getElementById("birthdayZone");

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

document.getElementById("wishesBtn").addEventListener("click", () => {
  alert("21 wishes are waiting for you! 🎁");
});

document.getElementById("letterBtn").addEventListener("click", () => {
  alert("A little letter is coming soon! 💌");
});

document.getElementById("secretBtn").addEventListener("click", () => {
  alert("You found the secret! ⭐");
});
