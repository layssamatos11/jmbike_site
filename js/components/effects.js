const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function burstConfetti(anchor) {
  if (reduce || !anchor) return;
  const r = anchor.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = Math.max(80, r.top + 60);
  const cols = ['#8dff57', '#37d148', '#e8ffc2', '#22c55e', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const p = document.createElement('span');
    p.className = 'confetti';
    const ang = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 190;
    p.style.left = `${cx}px`;
    p.style.top = `${cy}px`;
    p.style.background = cols[i % cols.length];
    p.style.setProperty('--tx', `${Math.cos(ang) * dist}px`);
    p.style.setProperty('--ty', `${Math.sin(ang) * dist + 90}px`);
    p.style.setProperty('--r', `${Math.random() * 540 - 270}deg`);
    p.style.setProperty('--t', `${0.8 + Math.random() * 0.6}s`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  }
}

export function initEffects() {
  // Parallax no hero
  const bg = document.getElementById('heroBg');
  if (bg) {
    addEventListener('scroll', () => {
      const y = scrollY;
      if (y < innerHeight) bg.style.transform = `translateY(${y * 0.28}px) scale(1.02)`;
    }, { passive: true });
  }

  // Reveal ao rolar
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('in');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  // Barra de progresso de scroll
  const sBar = document.getElementById('scrollBar');
  function updateScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (sBar && max > 0) sBar.style.width = `${(scrollY / max) * 100}%`;
  }
  addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (!reduce && matchMedia('(pointer:fine)').matches) {
    // Spotlight que segue o mouse
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest('.card,.cat');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });

    // Tilt 3D suave
    function attachTilt(el, maxDeg, base) {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${-py * maxDeg}deg) rotateY(${px * maxDeg}deg) ${base}`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    }

    const fac = document.querySelector('.facade');
    if (fac) attachTilt(fac, 7, 'scale(1.02)');
    document.querySelectorAll('.cat').forEach((c) => attachTilt(c, 6, 'translateY(-7px)'));
  }

  // Ripple click
  document.addEventListener('click', (e) => {
    if (reduce) return;
    const t = e.target.closest('.btn,.opt,.chip');
    if (!t) return;
    const r = t.getBoundingClientRect();
    const sp = document.createElement('span');
    const size = Math.max(r.width, r.height);
    sp.className = 'ripple';
    sp.style.width = sp.style.height = `${size}px`;
    sp.style.left = `${e.clientX - r.left - size / 2}px`;
    sp.style.top = `${e.clientY - r.top - size / 2}px`;
    t.appendChild(sp);
    setTimeout(() => sp.remove(), 600);
  });
}
