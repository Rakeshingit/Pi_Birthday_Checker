// Add a smooth fade effect when message appears
document.addEventListener("DOMContentLoaded", function () {
  const message = document.querySelector(".message");
  if (message) {
    message.style.opacity = "0";
    setTimeout(() => {
      message.style.transition = "opacity 1s ease";
      message.style.opacity = "1";
    }, 200);
  }
});

// === Floating Pi Dust Animation ===
const canvas = document.getElementById('piBackground');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 0.4 - 0.2;
    this.speedY = Math.random() * 0.4 - 0.2;
    this.alpha = Math.random() * 0.8 + 0.2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 229, 255, ${this.alpha})`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00e5ff';
    ctx.fill();
  }
}

function init() {
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});

// === Background Music Toggle ===
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;

music.volume = 0.3; // Soft volume
musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    music.pause();
    musicToggle.textContent = '🎵';
  } else {
    music.play();
    musicToggle.textContent = '🔇';
  }
  isPlaying = !isPlaying;
});

// Handle form without reloading page
document.getElementById('piForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const birthday = document.getElementById('birthday').value;
  
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ birthday })
  });
  
  const result = await response.json();
  document.getElementById('result').textContent = result.message;
});
