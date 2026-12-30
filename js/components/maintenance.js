import { services, signs, waLink, WA_ICON } from '../data.js';

export function initMaintenance() {
  const chipsEl = document.getElementById('svcChips');
  const svcMsg = document.getElementById('svcMsg');
  const svcSend = document.getElementById('svcSend');
  const svcHint = document.getElementById('svcHint');
  if (!chipsEl) return;

  const chosen = {};

  function renderSvc() {
    const list = Object.keys(chosen).filter((k) => chosen[k]);
    if (!list.length) {
      svcMsg.style.display = 'none';
      svcSend.style.opacity = 0.45;
      svcSend.style.pointerEvents = 'none';
      svcHint.style.display = 'block';
      return;
    }
    const msg =
      `Olá, JM Bike! 🔧 Quero orçamento de manutenção pra minha bike:\n` +
      list.map((s) => `• ${s}`).join('\n') +
      `\nQuando posso levar aí?`;
    svcMsg.textContent = msg;
    svcMsg.style.display = 'block';
    svcSend.href = waLink(msg);
    svcSend.style.opacity = 1;
    svcSend.style.pointerEvents = 'auto';
    svcHint.style.display = 'none';
  }

  services.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = s;
    b.onclick = () => {
      chosen[s] = !chosen[s];
      b.classList.toggle('sel', chosen[s]);
      renderSvc();
    };
    chipsEl.appendChild(b);
  });
}

export function initChecklist() {
  const checksEl = document.getElementById('checks');
  const verdict = document.getElementById('verdict');
  if (!checksEl || !verdict) return;

  let marked = 0;

  function renderVerdict() {
    if (!marked) {
      verdict.classList.remove('show');
      return;
    }
    let t, sub;
    if (marked === 1) {
      t = 'Um sinal só — mas já vale olhar.';
      sub = 'Um ajuste rápido pode evitar um conserto maior (e mais caro) depois.';
    } else if (marked <= 3) {
      t = 'Sua bike está pedindo revisão. 🔧';
      sub = `Com ${marked} sinais, o ideal é trazer pra gente avaliar antes do próximo pedal forte.`;
    } else {
      t = 'Revisão urgente! 🚨';
      sub = `Com ${marked} sinais, pedalar assim é risco pra você e pra bike. Traz ela pra JM Bike.`;
    }
    const msg = `Olá, JM Bike! Fiz o checklist no site e marquei ${marked} sinal(is) de que minha bike precisa de revisão. Quero agendar uma avaliação.`;
    verdict.innerHTML =
      `<b>${t}</b>` +
      `<p style="color:var(--mut);margin:6px 0 16px">${sub}</p>` +
      `<a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(msg)}">${WA_ICON}Agendar avaliação no WhatsApp</a>`;
    verdict.classList.add('show');
  }

  signs.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'check';
    b.innerHTML = `<span class="box"></span><span>${s}</span>`;
    b.onclick = () => {
      const on = b.classList.toggle('on');
      b.querySelector('.box').textContent = on ? '✓' : '';
      marked += on ? 1 : -1;
      renderVerdict();
    };
    checksEl.appendChild(b);
  });
}
