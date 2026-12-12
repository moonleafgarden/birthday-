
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


// BIRTHDAY CAKE

let audioStream = null;
let audioContext = null;
let animationId = null;
let blownOut = false;

const cakeModal = document.getElementById("cakeModal");
const candles = document.getElementById("candles");
const cakeResult = document.getElementById("cakeResult");
const cakeInstruction = document.getElementById("cakeInstruction");

document.getElementById("cakeBtn").addEventListener("click", () => {
  blownOut = false;
  candles.classList.remove("blown-out");
  cakeResult.classList.remove("show");
  cakeResult.textContent = "";
  cakeInstruction.textContent =
    "Take a breath and blow out your candles!";

  document.getElementById("micBtn").disabled = false;
  document.getElementById("micBtn").textContent =
    "🎤 Blow into your microphone";

  openModal("cakeModal");
});

function celebrateCake() {
  if (blownOut) return;

  blownOut = true;
  candles.classList.add("blown-out");

  cakeInstruction.textContent = "You did it!";
  cakeResult.textContent =
    "✨ Happy 21st Birthday, Anas! May all your wishes come true! ✨";

  cakeResult.classList.add("show");

  stopMicrophone();

  document.getElementById("micBtn").disabled = true;
  document.getElementById("micBtn").textContent =
    "Candles blown out! 🎉";

  // Confetti
  for (let i = 0; i < 35; i++) {
    const confetti = document.createElement("span");
    confetti.textContent = ["✦", "★", "✧", "🎉"][
      Math.floor(Math.random() * 4)
    ];

    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-20px";
    confetti.style.fontSize = "20px";
    confetti.style.zIndex = "9999";
    confetti.style.pointerEvents = "none";

    document.body.appendChild(confetti);

    const animation = confetti.animate(
      [
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        { transform: `translateY(100vh) rotate(500deg)`, opacity: 0 }
      ],
      { duration: 2500 + Math.random() * 1500 }
    );

    animation.onfinish = () => confetti.remove();
  }
}

document.getElementById("blowBtn").addEventListener(
  "click",
  celebrateCake
);

document.getElementById("micBtn").addEventListener(
  "click",
  async () => {
    try {
      audioStream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });

      audioContext = new AudioContext();

      const source = audioContext.createMediaStreamSource(audioStream);
      const analyser = audioContext.createAnalyser();

      analyser.fftSize = 1024;
      source.connect(analyser);

      const data = new Uint8Array(analyser.fftSize);

      cakeInstruction.textContent =
        "Microphone ready! Blow towards your phone!";

      let loudFrames = 0;

      function detectBlow() {
        if (blownOut) return;

        analyser.getByteTimeDomainData(data);

        let sum = 0;

        for (let i = 0; i < data.length; i++) {
          const value = (data[i] - 128) / 128;
          sum += value * value;
        }

        const volume = Math.sqrt(sum / data.length);

        if (volume > 0.09) {
          loudFrames++;
        } else {
          loudFrames = Math.max(0, loudFrames - 2);
        }

        if (loudFrames > 12) {
          celebrateCake();
          return;
        }

        animationId = requestAnimationFrame(detectBlow);
      }

      detectBlow();

    } catch (error) {
      cakeInstruction.textContent =
        "Microphone unavailable. Use the button below instead!";
    }
  }
);

function stopMicrophone() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }

  if (audioStream) {
    audioStream.getTracks().forEach(track => track.stop());
    audioStream = null;
  }

  if (audioContext) {
    audioContext.close();
    audioContext = null;
  }
}

document.querySelectorAll('[data-close="cakeModal"]').forEach(button => {
  button.addEventListener("click", stopMicrophone);
});

cakeModal.addEventListener("click", event => {
  if (event.target === cakeModal) {
    stopMicrophone();
  }
});


// NEW YEAR ADVENTURE

const nyOverlay = document.getElementById("newYearGame");

const nyIntro = document.getElementById("nyIntro");
const giftGame = document.getElementById("giftGame");
const memoryGame = document.getElementById("memoryGame");
const nyFinal = document.getElementById("nyFinal");

document.getElementById("newYearBtn").addEventListener("click", () => {
    nyOverlay.style.display = "flex";
});

document.getElementById("nyClose").addEventListener("click", () => {
    nyOverlay.style.display = "none";
});

document.getElementById("nyStart").addEventListener("click", () => {
    nyIntro.hidden = true;
    giftGame.hidden = false;
    startGiftGame();
});

document.getElementById("nyFinish").addEventListener("click", () => {
    nyOverlay.style.display = "none";
});

function startGiftGame() {
    const grid = document.getElementById("giftGrid");
    const count = document.getElementById("giftCount");
    const message = document.getElementById("giftMessage");

    grid.innerHTML = "";
    count.textContent = "0";
    message.textContent = "Tap the snow to search!";

    let gifts = [];

    while (gifts.length < 5) {
        const number = Math.floor(Math.random() * 12);
        if (!gifts.includes(number)) gifts.push(number);
    }

    let found = 0;

    for (let i = 0; i < 12; i++) {
        const tile = document.createElement("button");
        tile.className = "gift-tile";
        tile.textContent = "❄️";

        tile.addEventListener("click", () => {
            if (tile.disabled) return;

            tile.disabled = true;

            if (gifts.includes(i)) {
                tile.textContent = "🎁";
                tile.classList.add("found");
                found++;
                count.textContent = found;
                message.textContent = "You found a present! ✨";
            } else {
                tile.textContent = "🌨️";
                message.textContent = "No present here. Keep looking!";
            }

            if (found === 5) {
                message.textContent = "You found all the presents! 🎉";

                const next = document.createElement("button");
                next.textContent = "Next game →";
                next.addEventListener("click", () => {
                    giftGame.hidden = true;
                    memoryGame.hidden = false;
                    startMemoryGame();
                });

                giftGame.appendChild(next);
            }
        });

        grid.appendChild(tile);
    }
}

function startMemoryGame() {
    const grid = document.getElementById("memoryGrid");
    const count = document.getElementById("pairCount");
    const message = document.getElementById("memoryMessage");

    const symbols = ["🎄", "🎁", "⭐", "❄️", "🦌", "🔔"];
    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);

    grid.innerHTML = "";
    count.textContent = "0";
    message.textContent = "Find the matching cards!";

    let firstCard = null;
    let secondCard = null;
    let locked = false;
    let pairs = 0;

    cards.forEach((symbol) => {
        const card = document.createElement("button");
        card.className = "memory-card";
        card.textContent = "?";
        card.dataset.symbol = symbol;

        card.addEventListener("click", () => {
            if (
                locked ||
                card.classList.contains("flipped") ||
                card.classList.contains("matched")
            ) return;

            card.textContent = symbol;
            card.classList.add("flipped");

            if (!firstCard) {
                firstCard = card;
                return;
            }

            secondCard = card;
            locked = true;

            if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
                firstCard.classList.add("matched");
                secondCard.classList.add("matched");

                firstCard.classList.remove("flipped");
                secondCard.classList.remove("flipped");

                pairs++;
                count.textContent = pairs;

                firstCard = null;
                secondCard = null;
                locked = false;

                if (pairs === 6) {
                    message.textContent = "Perfect! You found every pair! 🎉";

                    const finish = document.createElement("button");
                    finish.textContent = "Reveal my surprise ✨";
                    finish.addEventListener("click", () => {
                        memoryGame.hidden = true;
                        nyFinal.hidden = false;
                    });

                    memoryGame.appendChild(finish);
                }
            } else {
                message.textContent = "Not a match! Try again.";

                setTimeout(() => {
                    firstCard.textContent = "?";
                    secondCard.textContent = "?";

                    firstCard.classList.remove("flipped");
                    secondCard.classList.remove("flipped");

                    firstCard = null;
                    secondCard = null;
                    locked = false;
                }, 800);
            }
        });

        grid.appendChild(card);
    });
}
