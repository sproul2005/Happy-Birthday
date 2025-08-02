document.getElementById("startBtn").addEventListener("click", () => {
  document.querySelector(".landing").classList.add("hidden");
  document.getElementById("mainContent").classList.remove("hidden");
  document.getElementById("bgMusic").play();
  createBalloons();
});

document.getElementById("musicBtn").addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  if (music.paused) {
    music.play();
    document.getElementById("musicBtn").textContent = "🔊";
  } else {
    music.pause();
    document.getElementById("musicBtn").textContent = "🔇";
  }
});

const photos = [
  { src: "1.jpg", caption: "Your smile lights up the world!" },
  { src: "2.jpg", caption: "Your laughter is my favorite melody. " },
  { src: "9.jpg", caption: "Stay amazing forever 💫." },
  { src: "12.jpg", caption: "Keep glowing, keep growing" },
  { src: "10.jpg", caption: "Cheers to more adventures!" },
  { src: "7.jpg", caption: "You shine brighter every day." },
  { src: "11.jpg", caption: "You're a blessing in every way." },
  { src: "5.jpg", caption: "Unforgettable memories with you." },
   { src: "13.jpg", caption: "We laugh. We fight. We love. We’re unbreakable ❤️" },
    { src: "14.jpg", caption: "Love you like no one else ever could 💖" },
     { src: "15.jpg", caption: "Two hearts. One bond, Always 💫" }
  
];

let photoIndex = 0;

function updatePhoto() {
  const img = document.getElementById("photo");
  const caption = document.getElementById("caption");
  img.src = photos[photoIndex].src;
  caption.textContent = photos[photoIndex].caption;
}

function nextPhoto() {
  photoIndex = (photoIndex + 1) % photos.length;
  updatePhoto();
}

function prevPhoto() {
  photoIndex = (photoIndex - 1 + photos.length) % photos.length;
  updatePhoto();
}

function revealSecret() {
  document.getElementById("secretMsg").classList.remove("hidden");
}

function createBalloons() {
  const container = document.querySelector(".balloon-container");
  for (let i = 0; i < 20; i++) {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.style.left = `${Math.random() * 100}%`;
    balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 80%)`;
    balloon.style.animationDuration = `${5 + Math.random() * 5}s`;
    container.appendChild(balloon);
  }
}
