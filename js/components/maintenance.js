import { services, waLink } from '../data.js';

function verdictText(count) {
  if (!count) return '';
  if (count === 1) return 'Um sinal só, mas já vale olhar: um ajuste agora pode evitar um conserto maior depois.';
  if (count <= 3) return `Com ${count} sinais, sua bike está pedindo revisão. O ideal é trazer antes do próximo pedal forte.`;
  return `Com ${count} sinais, pedalar assim é arriscado. Traga a bike pra gente avaliar o quanto antes.`;
}

export function initMaintenance() {
  const chipsEl = document.getElementById('svcChips');
  const svcVerdict = document.getElementById('svcVerdict');
  const svcMsg = document.getElementById('svcMsg');
  const svcSend = document.getElementById('svcSend');
  const svcHint = document.getElementById('svcHint');
  if (!chipsEl) return;

  const chosen = new Set();

  function setSendEnabled(on) {
    svcSend.classList.toggle('is-disabled', !on);
    svcSend.setAttribute('aria-disabled', on ? 'false' : 'true');
    if (on) svcSend.removeAttribute('tabindex');
    else svcSend.setAttribute('tabindex', '-1');
  }

  function renderSvc() {
    const list = services.filter((s) => chosen.has(s));
    const verdict = verdictText(list.filter((s) => s.sign).length);
    svcVerdict.textContent = verdict;
    svcVerdict.classList.toggle('show', Boolean(verdict));

    if (!list.length) {
      svcMsg.style.display = 'none';
      setSendEnabled(false);
      svcHint.style.display = 'block';
      svcSend.removeAttribute('href');
      return;
    }
    const msg =
      `Olá, JM Bike! Quero orçamento de manutenção pra minha bike:\n` +
      list.map((s) => `• ${s.t}`).join('\n') +
      `\nQuando posso levar aí?`;
    svcMsg.textContent = msg;
    svcMsg.style.display = 'block';
    svcSend.href = waLink(msg);
    setSendEnabled(true);
    svcHint.style.display = 'none';
  }

  setSendEnabled(false);
  svcSend.addEventListener('click', (e) => {
    if (svcSend.getAttribute('aria-disabled') === 'true') e.preventDefault();
  });

  services.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<svg class="ico" aria-hidden="true"><use href="#${s.ic}"></use></svg><span>${s.t}</span>`;
    b.onclick = () => {
      if (!chosen.delete(s)) chosen.add(s);
      const on = chosen.has(s);
      b.classList.toggle('sel', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      renderSvc();
    };
    chipsEl.appendChild(b);
  });
}
