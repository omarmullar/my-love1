const btn = document.getElementById("openBtn");
const letter = document.getElementById("letter");

btn.onclick = () => {
  letter.classList.remove("hidden");
  setTimeout(() => {
    letter.classList.add("show");
  }, 10);
};

function createHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.style.position = "absolute";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = "-20px";
  heart.style.fontSize = (20 + Math.random() * 20) + "px";
  heart.style.animation = "fall 3s linear";
  document.getElementById("hearts-container").appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}
setInterval(createHeart, 200);

let index = 0;
const slides = document.querySelector(".slides");
const slideCount = document.querySelectorAll(".slide").length;

document.getElementById("next").onclick = () => {
  index = (index + 1) % slideCount;
  slides.style.transform = `translateX(${-330 * index}px)`;
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + slideCount) % slideCount;
  slides.style.transform = `translateX(${-330 * index}px)`;
};
