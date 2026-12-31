import { categories, waLink, WA_ICON } from '../data.js';

export function initCatalog() {
  const catsEl = document.getElementById('cats');
  if (!catsEl) return;

  categories.forEach((c, i) => {
    const d = document.createElement('article');
    d.className = 'cat';
    d.style.setProperty('--d', `${i * 80}ms`);
    d.innerHTML =
      `<div class="ph"><img loading="lazy" src="${c.img}" alt="${c.alt}" style="object-position:${c.pos || 'center'}"></div>` +
      `<div class="bd"><h3><svg class="ico" aria-hidden="true"><use href="#${c.ic}"></use></svg>${c.t}</h3><p>${c.p}</p>` +
      `<a target="_blank" rel="noopener" href="${waLink(c.m)}">${WA_ICON}Consultar no WhatsApp</a></div>`;
    catsEl.appendChild(d);
  });
}
