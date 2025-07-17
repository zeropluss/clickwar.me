// 排行榜数字滚动动画
function animateNumber(el, to) {
  let start = 0;
  const duration = 1200;
  const startTime = performance.now();
  function animate(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * (to - start) + start);
    el.textContent = value.toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      el.textContent = to.toLocaleString();
    }
  }
  requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.rolling-number').forEach(el => {
    const to = parseInt(el.getAttribute('data-value'), 10);
    animateNumber(el, to);
  });
}); 