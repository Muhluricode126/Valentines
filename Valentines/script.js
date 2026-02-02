const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const question = document.getElementById("question");
const card = document.querySelector(".card");
const music = document.getElementById("bgMusic");
const countdownEl = document.getElementById("countdown");

let noCount = 0;
let heartbeatInterval;

const name = "My Love ❤️";
const text = `Will you be my Valentine, ${name}?`;

const messages = [
  "Are you sure? 🥺",
  "Disappoint me again💔",
  "Are you saying no to me, utlhoka Mpama😢",
  "Okay… now you’re just being mean 😭",
  "You know you want to say yes ❤️"
];

////////////////////
// TYPEWRITER
////////////////////
let i = 0;
function typeText() {
  if (i < text.length) {
    question.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeText, 70);
  }
}
typeText();

////////////////////
// MUSIC + HEARTBEAT
////////////////////
document.body.addEventListener("click", () => {
  music.play();
}, { once: true });

music.addEventListener("play", () => {
  heartbeatInterval = setInterval(() => {
    card.classList.add("heartbeat");
    yesBtn.classList.add("heartbeat");

    setTimeout(() => {
      card.classList.remove("heartbeat");
      yesBtn.classList.remove("heartbeat");
    }, 300);
  }, 512); // ~117 BPM
});

////////////////////
// COUNTDOWN
////////////////////
function updateCountdown() {
  const now = new Date();
  const valentines = new Date(now.getFullYear(), 1, 14);
  const diff = valentines - now;

  if (diff <= 0) {
    countdownEl.innerText = "❤️ It's Valentine’s Day ❤️";
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  countdownEl.innerText =
    `⏳ ${d}d ${h}h ${m}m ${s}s until Valentine’s Day`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

////////////////////
// NO BUTTON
////////////////////
function moveNo() {
  noCount++;

  card.classList.add("shaking");
  setTimeout(() => card.classList.remove("shaking"), 400);

  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  if (noCount >= 5) {
    question.innerText = messages[Math.min(noCount - 5, messages.length - 1)];
  }

  if (noCount >= 10) {
    noBtn.disabled = true;
    noBtn.innerText = "Locked 🔒";
  }
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", moveNo);

////////////////////
// CONFETTI
////////////////////
function launchConfetti() {
  const emojis = ["❤️", "💖", "💕", "💘", "💞"];

  for (let i = 0; i < 50; i++) {
    const c = document.createElement("div");
    c.classList.add("confetti");
    c.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = (Math.random() * 2 + 2) + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}

////////////////////
// YES BUTTON
////////////////////
yesBtn.addEventListener("click", () => {
  clearInterval(heartbeatInterval);
  launchConfetti();

  // Remove card, but keep audio & hearts
  card.remove();

  // Add YES screen
  const finalDiv = document.createElement("div");
  finalDiv.classList.add("fade-in");
  finalDiv.style.textAlign = "center";
  finalDiv.style.color = "white";

  finalDiv.innerHTML = `
    <h1>YOU SAID YES ❤️🥹</h1>
    <img src="her-photo.jpg"
         style="width:260px;border-radius:20px;box-shadow:0 0 30px red;">
    <p>Happy Valentine’s Day 🌹</p>
  `;

  document.body.appendChild(finalDiv);
});
