(() => {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const context = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, points = [], frame = 0;
  const resize = () => {
    const rect = canvas.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height; canvas.width = width * ratio; canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const total = Math.min(60, Math.floor(width * height / 17000));
    points = Array.from({ length: total }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18, r: Math.random() * 1.5 + .6 }));
    draw();
  };
  const draw = () => {
    context.clearRect(0, 0, width, height);
    points.forEach((p, i) => {
      if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > width) p.vx *= -1; if (p.y < 0 || p.y > height) p.vy *= -1; }
      context.beginPath(); context.arc(p.x, p.y, p.r, 0, Math.PI * 2); context.fillStyle = 'rgba(99,188,230,.62)'; context.fill();
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j], d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d < 125) { context.beginPath(); context.moveTo(p.x, p.y); context.lineTo(q.x, q.y); context.strokeStyle = `rgba(75,121,202,${(1 - d / 125) * .18})`; context.lineWidth = 1; context.stroke(); }
      }
    });
    if (!reduce) frame = requestAnimationFrame(draw);
  };
  const observer = new ResizeObserver(resize); observer.observe(canvas);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(frame); else if (!reduce) draw(); });
})();
