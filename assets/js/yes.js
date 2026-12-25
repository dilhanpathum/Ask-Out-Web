const container = document.querySelector(".container");
const heartCount = window.innerWidth < 768 ? 24 : 36;
const frag = document.createDocumentFragment();
for (let i = 0; i < heartCount; i++) {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  frag.appendChild(heart);
}
container.appendChild(frag);

function animateHearts() {
  const spreadX = Math.min(620, Math.floor(window.innerWidth * 0.55));
  const spreadY = Math.min(440, Math.floor(window.innerHeight * 0.55));
  anime({
    targets: ".heart",
    translateX: function () {
      return anime.random(-spreadX, spreadX);
    },
    translateY: function () {
      return anime.random(-spreadY, spreadY);
    },
    rotate: 45,
    scale: function () {
      return anime.random(1, 3.5);
    },
    easing: "easeInOutSine",
    duration: 1800,
    delay: anime.stagger(28),
    complete: animateHearts,
  });
}

animateHearts();
