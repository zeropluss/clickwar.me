// 粒子Canvas动效 for Hero区
const canvas = document.getElementById('hero-particles');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  const colors = ['#FF3B3B', '#FFD447', '#3985FF', '#2ECC71'];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = 320;
  }
  window.addEventListener('resize', resize);
  resize();
  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      dx: (Math.random() - 0.5) * 0.7,
      dy: Math.random() * -1.2 - 0.2,
      alpha: Math.random() * 0.5 + 0.5
    };
  }
  function updateParticles() {
    if (particles.length < 80) {
      particles.push(createParticle());
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      p.alpha -= 0.003;
      if (p.y < 0 || p.alpha <= 0) {
        particles.splice(i, 1);
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(updateParticles);
  }
  updateParticles();
} 