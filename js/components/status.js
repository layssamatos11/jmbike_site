import { MARQUEE_WORDS } from '../data.js';

export function initMarquee() {
  const mq = document.getElementById('mq');
  if (mq) mq.textContent = MARQUEE_WORDS.repeat(4);
}

export function initOpenStatus() {
  try {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Cuiaba' }));
    const d = now.getDay();
    const m = now.getHours() * 60 + now.getMinutes();
    let open = false;
    if (d >= 1 && d <= 5) open = (m >= 450 && m < 690) || (m >= 810 && m < 1050);
    if (d === 6) open = m >= 450 && m < 720;

    const openNow = document.getElementById('openNow');
    const openBadge = document.getElementById('openBadge');
    if (openNow) {
      openNow.textContent = open
        ? '🟢 Aberta agora — passa aqui ou chama no WhatsApp!'
        : '🔴 Fechada agora — manda mensagem que respondemos no próximo horário.';
    }
    if (openBadge) {
      openBadge.textContent = (open ? 'Aberta agora' : 'JM Bike') + ' · Jardim Industriário I · Cuiabá';
    }
  } catch (e) {}
}
