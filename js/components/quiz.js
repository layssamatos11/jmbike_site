import { quizSteps, quizRecommend, waLink } from '../data.js';
import { burstConfetti } from './effects.js';

export function initQuiz() {
  const qEl = document.getElementById('question');
  const oEl = document.getElementById('opts');
  const bar = document.getElementById('bar');
  const lbl = document.getElementById('stepLabel');
  const back = document.getElementById('backBtn');
  const body = document.getElementById('quizBody');
  const result = document.getElementById('quizResult');
  const recEl = document.getElementById('quizRec');
  const msgEl = document.getElementById('quizMsg');
  const sendEl = document.getElementById('quizSend');
  const againEl = document.getElementById('quizAgain');
  if (!qEl || !oEl) return;

  let cur = 0;
  let answers = {};

  function render() {
    const st = quizSteps[cur];
    lbl.textContent = `Pergunta ${cur + 1} de ${quizSteps.length}`;
    bar.style.width = `${(cur / quizSteps.length) * 100}%`;
    qEl.textContent = st.q;
    back.style.display = cur ? '' : 'none';
    oEl.innerHTML = '';

    st.opts.forEach((o, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt enter' + (answers[st.key] === o.v ? ' sel' : '');
      b.style.animationDelay = `${i * 55}ms`;
      b.innerHTML = `<span class="ic">${o.ic}</span><b>${o.t}</b><span>${o.s}</span>`;
      b.onclick = () => {
        answers[st.key] = o.v;
        b.classList.add('sel');
        setTimeout(next, 260);
      };
      oEl.appendChild(b);
    });
  }

  function next() {
    if (cur < quizSteps.length - 1) {
      cur++;
      render();
    } else {
      bar.style.width = '100%';
      const rec = quizRecommend(answers);
      const msg =
        `Olá, JM Bike! Fiz o teste no site e quero uma bike para ${answers.uso}.\n` +
        `• Quem pedala: ${answers.quem}\n` +
        `• Investimento: ${answers.faixa}\n` +
        `• Sugestão do site: ${rec.title}\n` +
        `Pode me mostrar as opções que vocês têm?`;
      if (recEl) {
        recEl.innerHTML = `<b>${rec.title}</b><p>${rec.text}</p>`;
      }
      msgEl.textContent = msg;
      sendEl.href = waLink(msg);
      body.style.display = 'none';
      result.classList.add('show');
      burstConfetti(result);
    }
  }

  back.onclick = () => {
    if (cur > 0) {
      cur--;
      render();
    }
  };

  againEl.onclick = () => {
    cur = 0;
    answers = {};
    result.classList.remove('show');
    body.style.display = 'block';
    render();
  };

  render();
}
