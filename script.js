const intro = document.querySelector("#intro");
const site = document.querySelector("#portfolio");
const enterButton = document.querySelector("#enter-button");
const replayButton = document.querySelector("#replay-intro");

function enterPortfolio() {
  intro.classList.add("is-gone");
  site.classList.add("is-visible");
  site.inert = false;
  document.body.classList.add("is-entered");
  window.setTimeout(() => {
    intro.hidden = true;
    document.querySelector("#home").focus({ preventScroll: true });
  }, 900);
}

function replayIntro(event) {
  event.preventDefault();
  intro.hidden = false;
  intro.classList.remove("is-gone");
  site.classList.remove("is-visible");
  site.inert = true;
  document.body.classList.remove("is-entered");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

enterButton.addEventListener("click", enterPortfolio);
replayButton.addEventListener("click", replayIntro);
document.querySelector("#year").textContent = new Date().getFullYear();

for (const card of document.querySelectorAll(".tilt")) {
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 2}deg) rotateY(${x * 2}deg)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
}
