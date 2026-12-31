import { MARQUEE_WORDS, closedDates, holidayNotice } from '../data.js';

export function initMarquee() {
  const mq = document.getElementById('mq');
  if (mq) mq.innerHTML = MARQUEE_WORDS.map((w) => `<span>${w}</span>`).join('').repeat(4);
}

function cuiabaNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Cuiaba',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    day: days[get('weekday')] ?? new Date().getDay(),
    minutes: Number(get('hour')) * 60 + Number(get('minute'))
  };
}

export function initOpenStatus() {
  try {
    const { date, day, minutes } = cuiabaNow();
    const closedToday = closedDates.includes(date);
    let open = false;
    if (day >= 1 && day <= 5) open = (minutes >= 450 && minutes < 690) || (minutes >= 810 && minutes < 1050);
    if (day === 6) open = minutes >= 450 && minutes < 720;
    if (closedToday) open = false;

    const openNow = document.getElementById('openNow');
    const openBadge = document.getElementById('openBadge');
    const badge = document.getElementById('statusBadge');
    const closedLabel = closedToday ? 'Fechada hoje' : 'Fechada agora';
    if (openNow) {
      openNow.textContent = open
        ? 'Aberta agora — passa aqui ou chama no WhatsApp!'
        : `${closedLabel} — manda mensagem que respondemos no próximo horário.`;
      openNow.classList.toggle('is-closed', !open);
    }
    if (openBadge) {
      openBadge.textContent = (open ? 'Aberta agora' : closedLabel) + ' · Jardim Industriário I · Cuiabá';
    }
    if (badge) badge.classList.toggle('is-closed', !open);

    if (holidayNotice && date <= holidayNotice.until) {
      document.querySelectorAll('[data-holiday]').forEach((el) => {
        el.textContent = holidayNotice.text;
        el.hidden = false;
      });
    }
  } catch (e) {}
}
