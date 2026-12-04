// Edit these lines to write your own message.
const LINES = [
  "Rashni, I am asking your forgiveness for everything.",
  "Thank you for everything you have given me.",
  "I want you to always be happy.",
  "I love you, Rashni ❤",
  "Will you marry me? 💍",
];
const note = document.getElementById("note"), intro = document.getElementById("intro");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function heart() {
  const h = document.createElement("span");
  h.className = "heart"; h.textContent = "❤";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 10 + Math.random() * 18 + "px";
  h.style.animationDuration = 6 + Math.random() * 5 + "s";
  h.onanimationend = () => h.remove();
  document.body.appendChild(h);
}
async function type() {
  for (let i = 0; i < LINES.length; i++) {
    note.textContent = "";
    for (const { segment } of new Intl.Segmenter("en").segment(LINES[i])) { note.textContent += segment; await wait(90); }
    if (i < LINES.length - 1) await wait(2800);
  }
}
intro.querySelector("button").onclick = () => {
  intro.classList.add("gone");
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "r" })); // replay the reveal
  type(); setInterval(heart, 600);
};

// Twinkling stars over the portrait.
for (let i = 0; i < 70; i++) {
  const s = document.createElement("span");
  s.className = "star"; s.textContent = "✦";
  s.style.cssText = `left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;font-size:${5 + Math.random() * 11}px;animation-delay:${-Math.random() * 3}s`;
  document.body.appendChild(s);
}
