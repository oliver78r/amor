/* ========= AUDIO ========= */
const music = document.getElementById("musicAudio");
const voice = document.getElementById("voiceAudio");

const MUSIC_NORMAL = 0.25;
const MUSIC_LOW = 0.04;
const VOICE_VOLUME = 1.0;

// activar audio en móvil
document.addEventListener("click", () => {
  music.volume = MUSIC_NORMAL;
  music.play();

  // 5 segundos después entra la voz
  setTimeout(() => {
    fadeVolume(music, MUSIC_LOW, 1000);
    voice.volume = VOICE_VOLUME;
    voice.play();
  }, 5000);
}, { once: true });

// cuando termina la voz
voice.addEventListener("ended", () => {
  fadeVolume(music, MUSIC_NORMAL, 1500);
});

function fadeVolume(audio, target, duration) {
  const steps = 30;
  const stepTime = duration / steps;
  const step = (target - audio.volume) / steps;
  let count = 0;

  const fade = setInterval(() => {
    audio.volume += step;
    count++;
    if (count >= steps) {
      audio.volume = target;
      clearInterval(fade);
    }
  }, stepTime);
}

/* ========= FUEGOS ARTIFICIALES ========= */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

function firework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.6;
  const particles = 18;

  for (let i = 0; i < particles; i++) {
    const angle = (Math.PI * 2 / particles) * i;
    const speed = Math.random() * 3 + 2;
    let px = x, py = y, alpha = 1;

    const spark = setInterval(() => {
      ctx.fillStyle = `rgba(255,105,180,${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();

      px += Math.cos(angle) * speed;
      py += Math.sin(angle) * speed;
      alpha -= 0.03;

      if (alpha <= 0) clearInterval(spark);
    }, 30);
  }
}

setInterval(firework, 1800);