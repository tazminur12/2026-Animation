// Fireworks
function createFirework() {
  const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffa500'];
  const firework = document.createElement('div');
  firework.classList.add('firework');
  firework.style.background = colors[Math.floor(Math.random() * colors.length)];
  firework.style.left = Math.random() * window.innerWidth + 'px';
  firework.style.top = Math.random() * window.innerHeight * 0.5 + 'px';
  document.body.appendChild(firework);

  setTimeout(() => firework.remove(), 1500);
}

// Confetti
function createConfetti() {
  const colors = ['#ff69b4', '#ffd700', '#00ff7f', '#ff4500', '#4169e1'];
  const confetti = document.createElement('div');
  confetti.classList.add('confetti', 'particle');
  confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
  confetti.style.left = Math.random() * window.innerWidth + 'px';
  confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
  confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
  document.body.appendChild(confetti);

  setTimeout(() => confetti.remove(), 5000);
}

// Snow
function createSnow() {
  const snow = document.createElement('div');
  snow.classList.add('snow', 'particle');
  snow.style.left = Math.random() * window.innerWidth + 'px';
  snow.style.animationDuration = (Math.random() * 5 + 5) + 's';
  snow.style.opacity = Math.random() * 0.8 + 0.2;
  document.body.appendChild(snow);

  setTimeout(() => snow.remove(), 10000);
}

// Start continuous effects after year change
setTimeout(() => {
  setInterval(createFirework, 400);
  setInterval(createConfetti, 150);
  setInterval(createSnow, 300);
}, 6000);

// Change year from 2025 to 2026
setTimeout(() => {
  document.querySelector('.year').textContent = '2026';
}, 3000);

// Initial big fireworks burst
setTimeout(() => {
  for (let i = 0; i < 20; i++) {
    setTimeout(createFirework, i * 100);
  }
}, 6000);

// --- Background music controls ---
(() => {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  if (!audio || !btn) return;

  function updateButton() {
    if (audio.paused) {
      btn.textContent = '🔊 Play';
      btn.setAttribute('aria-pressed', 'false');
    } else {
      btn.textContent = '⏸️ Pause';
      btn.setAttribute('aria-pressed', 'true');
    }
  }

  // Toggle playback when the button is clicked
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (audio.paused) {
      // Try to play; browsers may block autoplay until user interacts, but this click counts as interaction.
      audio.play().catch(() => {
        // ignore playback errors
      });
    } else {
      audio.pause();
    }
    updateButton();
  });

  // Keep the button state in sync if playback is changed programmatically
  audio.addEventListener('play', updateButton);
  audio.addEventListener('pause', updateButton);

  // Optional: start playing once the user interacts with the page (one-time)
  function attemptAutoplayOnInteraction() {
    document.removeEventListener('click', attemptAutoplayOnInteraction);
    audio.play().then(() => updateButton()).catch(() => {});
  }
  document.addEventListener('click', attemptAutoplayOnInteraction, { once: true });

  // Initialize button text
  updateButton();
})();