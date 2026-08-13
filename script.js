const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const replayBtn = document.getElementById("replayBtn");
const overlay = document.getElementById("overlay");
const song = document.getElementById("song");
const dialogueText = document.getElementById("dialogueText");

// ✍️ CHANGE THIS TO YOUR OWN DIALOGUE
const dialogue = "Bas itni hi kahaani thi meri... Ek ladki thi jo bagal mein baithi thi, ek kuch doctor jo abhi bhi is ummeed mein the ki shayad yeh murda phir jaag pade.. Ek dost tha, jo pagal tha.. Ek aur ladki thi jisne apna sab kuch haar diya tha mujhpe.. Meri maa thi, baap tha, Banaras ki galiyan thi, aur yeh ek hamara sharir tha jo humein chhod chuka tha... ❤️";

// Lower number = faster typing
const typingSpeed = 55;

let timer;

function typeDialogue() {
  clearInterval(timer);
  dialogueText.textContent = "";
  let i = 0;

  timer = setInterval(() => {
    dialogueText.textContent += dialogue[i];
    i++;

    if (i >= dialogue.length) clearInterval(timer);
  }, typingSpeed);
}

function startExperience() {
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");

  song.currentTime = 0;
  song.play().catch(() => {
    // Browser blocked audio; this is normal until the visitor interacts.
  });

  typeDialogue();
}

function closeExperience() {
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  song.pause();
  clearInterval(timer);
}

openBtn.addEventListener("click", startExperience);
closeBtn.addEventListener("click", closeExperience);

replayBtn.addEventListener("click", () => {
  typeDialogue();
  song.currentTime = 0;
  song.play().catch(() => {});
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeExperience();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeExperience();
});
