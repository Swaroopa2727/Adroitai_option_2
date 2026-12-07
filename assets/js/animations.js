(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && !reduce && !window.matchMedia('(pointer: coarse)').matches) {
    heroVisual.addEventListener('pointermove', event => {
      const rect = heroVisual.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - .5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - .5) * 10;
      heroVisual.style.setProperty('--parallax-x', `${x.toFixed(1)}px`);
      heroVisual.style.setProperty('--parallax-y', `${y.toFixed(1)}px`);
    });
    heroVisual.addEventListener('pointerleave', () => {
      heroVisual.style.setProperty('--parallax-x', '0px');
      heroVisual.style.setProperty('--parallax-y', '0px');
    });
  }
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduce) items.forEach(item => item.classList.add('is-visible'));
  else {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
    items.forEach(item => observer.observe(item));
  }
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length || reduce) return;
  const runCounter = node => {
    const end = Number(node.dataset.count), suffix = node.dataset.suffix || '';
    const start = performance.now(), duration = 1100;
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      node.textContent = `${Math.round(end * (1 - Math.pow(1 - progress, 3)))}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { runCounter(entry.target); counterObserver.unobserve(entry.target); }
  }), { threshold: .7 });
  counters.forEach(node => counterObserver.observe(node));
})();
