const track     = document.getElementById("track");
const slides    = Array.from(track.querySelectorAll(".card"));
const btnLeft   = document.querySelector(".arrow.left");
const btnRight  = document.querySelector(".arrow.right");
const dotsEl    = document.getElementById("dots");
const carouselEl = document.getElementById("carousel");
const headerEl  = document.getElementById("topHeader");

const left1  = document.getElementById("left1");
const left2  = document.getElementById("left2");
const right1 = document.getElementById("right1");
const right2 = document.getElementById("right2");

let index = 0;
let autoplayTimer = null;
const AUTOPLAY_MS = 3200;
const DEFAULT_IMG = "../imagem/TRASEIRA DA MOTO.png";

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.type = "button";
  dot.addEventListener("click", () => goTo(i));
  dotsEl.appendChild(dot);
});

function updateDots() {
  dotsEl.querySelectorAll(".dot").forEach((d, i) =>
    d.classList.toggle("active", i === index)
  );
}

function applyPageTheme() {
  const current = slides[index];
  document.body.style.background  = current.dataset.bg     || "#f2f2f2";
  headerEl.style.background       = current.dataset.header || "#000";
}

function applySideImages() {
  const current = slides[index];
  left1.src  = current.dataset.sideLeft1  || DEFAULT_IMG;
  left2.src  = current.dataset.sideLeft2  || DEFAULT_IMG;
  right1.src = current.dataset.sideRight1 || DEFAULT_IMG;
  right2.src = current.dataset.sideRight2 || DEFAULT_IMG;
}

function goTo(i) {
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
  applyPageTheme();
  applySideImages();
}

btnLeft.addEventListener("click",  () => goTo(index - 1));
btnRight.addEventListener("click", () => goTo(index + 1));

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft")  goTo(index - 1);
  if (e.key === "ArrowRight") goTo(index + 1);
});

function startAutoplay() {
  stopAutoplay();
  autoplayTimer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
}

function stopAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer);
  autoplayTimer = null;
}

carouselEl.addEventListener("mouseenter", stopAutoplay);
carouselEl.addEventListener("mouseleave", startAutoplay);

goTo(0);
startAutoplay();
