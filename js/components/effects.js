const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function burstConfetti(anchor) {
  if (reduce || !anchor) return;
  const r = anchor.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = Math.max(80, r.top + 60);
  const cols = ['#8dff57', '#37d148', '#e8ffc2', '#22c55e'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    p.className = 'confetti';
    const ang = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 120;
    p.style.left = `${cx}px`;
    p.style.top = `${cy}px`;
    p.style.background = cols[i % cols.length];
    p.style.setProperty('--tx', `${Math.cos(ang) * dist}px`);
    p.style.setProperty('--ty', `${Math.sin(ang) * dist + 70}px`);
    p.style.setProperty('--r', `${Math.random() * 360 - 180}deg`);
    p.style.setProperty('--t', `${0.7 + Math.random() * 0.4}s`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}

export function initEffects() {
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('in');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  const sBar = document.getElementById('scrollBar');
  function updateScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (sBar && max > 0) sBar.style.width = `${(scrollY / max) * 100}%`;
  }
  addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();
}
