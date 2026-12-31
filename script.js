
const envelope = document.getElementById("envelope");
const intro = document.getElementById("intro");
const letterSection = document.getElementById("letterSection");

let opened = false;

envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  intro.classList.add("opening");

  setTimeout(() => {
    intro.classList.add("hide");

    setTimeout(() => {
      intro.style.display = "none";
      letterSection.classList.add("show");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 700);
  }, 1100);
});

// Новогодний снег
const snow = document.getElementById("snow");

for (let i = 0; i < 45; i++) {
  const flake = document.createElement("span");

  flake.style.position = "fixed";
  flake.style.top = "-15px";
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.color = "white";
  flake.style.opacity = Math.random() * 0.7 + 0.2;
  flake.style.fontSize = Math.random() * 8 + 5 + "px";
  flake.style.pointerEvents = "none";
  flake.style.zIndex = "10";
  flake.textContent = "❄";

  const duration = Math.random() * 10 + 8;
  flake.style.animation = `fall ${duration}s linear infinite`;
  flake.style.animationDelay = -Math.random() * duration + "s";

  snow.appendChild(flake);
}

const style = document.createElement("style");
style.textContent = `
@keyframes fall {
  from {
    transform: translateY(-20px) rotate(0deg);
  }
  to {
    transform: translateY(110vh) rotate(360deg);
  }
}
`;
document.head.appendChild(style);
