export const WA = 'https://wa.me/5565996059919?text=';
export const WA_PHONE = '5565996059919';
export const WA_DISPLAY = '(65) 99605-9919';
export const INSTAGRAM = 'https://www.instagram.com/jm_bike_cba';
export const INSTAGRAM_REEL = 'https://www.instagram.com/reel/DgtFLe0OoU-/';
export const GOOGLE_MAPS = 'https://www.google.com/maps/search/?api=1&query=JM+Bike+Rua+Trinta+99+Jardim+Industriario+I+Cuiaba+MT+78098-666';
export const GOOGLE_REVIEWS = 'https://www.google.com/maps/place/Jm+Bike/@-15.6510804,-55.9798487,17z/data=!3m1!4b1!4m6!3m5!1s0x939da58e42bfbbad:0x9caed7d827365f22!8m2!3d-15.6510804!4d-55.9798487!16s%2Fg%2F11s60w_zrh?hl=pt-BR';
// Dias em que a loja não abre, no formato AAAA-MM-DD (horário de Cuiabá).
export const closedDates = ['2026-12-31', '2027-01-01'];
// Aviso exibido no site até a data "until" (inclusive). Depois disso ele some sozinho.
export const holidayNotice = {
  until: '2027-01-01',
  text: 'Fim de ano: fechada dias 31/12 e 1º/01. Voltamos no sábado, 02/01, das 7h30 às 12h.'
};
export const MAP_EMBED = 'https://maps.google.com/maps?q=JM%20Bike%20Rua%20Trinta%2099%20Jardim%20Industriario%20I%20Cuiaba%20MT&z=16&output=embed';
export const MARQUEE_WORDS = ['Bikes','Infantil','Peças','Capacetes','Roupa de ciclismo','Manutenção','Revisão'];
export const WA_ICON =
  '<svg class="wa-ico" aria-hidden="true"><use href="#i-wa"></use></svg>';

export function waLink(msg) {
  return WA + encodeURIComponent(msg);
}

export const quizSteps = [
 {q:'Pra que você vai usar a bike?',key:'uso',opts:[
   {ic:'🏙️',t:'Cidade e passeio',s:'Rua, parque, rolê de fim de semana',v:'uso na cidade e passeios'},
   {ic:'⛰️',t:'Trilha e terra',s:'Estrada de chão, aventura',v:'trilha e estrada de terra'},
   {ic:'💼',t:'Trabalho e dia a dia',s:'Ir e voltar todo dia',v:'ir ao trabalho / uso diário'},
   {ic:'🚲',t:'É pra criança',s:'Primeira bike ou troca de tamanho',v:'uma criança'}]},
 {q:'Quem vai pedalar?',key:'quem',opts:[
   {ic:'📏',t:'Adulto',s:'Pra mim mesmo(a)',v:'adulto'},
   {ic:'🎈',t:'Criança pequena',s:'Até uns 7 anos',v:'criança de até 7 anos'},
   {ic:'⭐',t:'Criança maior',s:'De 8 a 12 anos',v:'criança de 8 a 12 anos'},
   {ic:'❓',t:'Ainda não sei',s:'Quero ajuda pra escolher',v:'ainda vou decidir'}]},
 {q:'Quanto você pensa em investir?',key:'faixa',opts:[
   {ic:'💚',t:'O mais em conta',s:'Quero economizar',v:'o mais em conta que tiver'},
   {ic:'⚖️',t:'Custo-benefício',s:'Equilíbrio de preço e qualidade',v:'um bom custo-benefício'},
   {ic:'🚀',t:'Quero a melhor',s:'Top de linha, sem economizar',v:'uma bike top de linha'},
   {ic:'🤔',t:'Me mostra as opções',s:'Decido vendo o que tem',v:'ver as opções primeiro'}]}
];

export function quizRecommend(answers) {
  const child = /criança/.test(answers.uso || '') || /criança/.test(answers.quem || '');
  if (child) {
    return {
      title: 'Bike infantil',
      text: 'Pelo tamanho e pela idade, o caminho é uma bike infantil no aro certo. A gente confere o tamanho na loja pra criança pedalar segura.'
    };
  }
  if ((answers.uso || '').includes('trilha')) {
    return {
      title: 'Bike de trilha',
      text: 'Pra terra e estrada de chão, o ideal é uma bike mais firme, com pneu e posição que aguentem o terreno. Te mostramos as opções de trilha que estão na loja.'
    };
  }
  if ((answers.uso || '').includes('trabalho')) {
    return {
      title: 'Bike pro dia a dia',
      text: 'Pra ir e voltar todo dia, vale uma bike confortável, fácil de manter e pronta pra rotina. A gente indica o modelo certo pelo seu trajeto.'
    };
  }
  return {
    title: 'Bike de cidade e passeio',
    text: 'Pra rua, parque e rolê de fim de semana, uma bike versátil resolve bem. Te mostramos as opções de passeio disponíveis agora.'
  };
}

export const categories = [
 {img:'assets/images/img-04.jpg',alt:'Fileira de bicicletas expostas dentro da JM Bike',pos:'center',ic:'i-bike',t:'Bikes',p:'Pra cidade, trilha e trabalho: bike certa pro seu pedal e pro seu bolso.',m:'Olá, JM Bike! Quero ver as bikes que vocês têm hoje. Pode me mostrar as opções?'},
 {img:'assets/images/img-05.jpg',alt:'Bicicletas infantis azuis com cestinha rosa dentro da JM Bike',pos:'center',ic:'i-child',t:'Infantil',p:'Bike no tamanho certo pra criança pedalar segura — e crescer pedalando.',m:'Olá, JM Bike! Procuro uma bike infantil. Quais tamanhos vocês têm?'},
 {img:'assets/images/img-06.jpg',alt:'Vitrines e prateleiras de peças e acessórios dentro da JM Bike',pos:'left center',ic:'i-gear',t:'Peças',p:'Corrente, freio, pneu, câmbio e o que mais sua bike precisar pra rodar redonda.',m:'Olá, JM Bike! Preciso de uma peça pra minha bike. Pode me ajudar?'},
 {img:'assets/images/img-06.jpg',alt:'Capacetes, camisas e roupas de ciclismo na parede da JM Bike',pos:'right center',ic:'i-helmet',t:'Capacetes e roupas',p:'Capacete, camisa e acessórios pra pedalar protegido e confortável.',m:'Olá, JM Bike! Quero ver capacetes e roupas de ciclismo. O que vocês têm?'},
 {img:'assets/images/img-03.jpg',alt:'Oficina da JM Bike com bicicletas no suporte de manutenção e bancada de peças',pos:'center',ic:'i-wrench',t:'Manutenção',p:'Revisão, freio, câmbio e regulagem geral pra sua bike voltar a rodar redonda.',m:'Olá, JM Bike! Quero manutenção/revisão na minha bike. Quando posso levar?'}
];

// sign: true = é um sinal de desgaste e conta para o aviso "sua bike pede revisão".
export const services = [
  {t:'Freio falhando ou com barulho',sign:true,ic:'i-brake'},
  {t:'Marcha pulando ou travando',sign:true,ic:'i-shift'},
  {t:'Corrente gasta ou caindo',sign:true,ic:'i-chain'},
  {t:'Pneu furado, murcho ou careca',sign:true,ic:'i-tire'},
  {t:'Roda empenada ou balançando',sign:true,ic:'i-wheel'},
  {t:'Barulho estranho',sign:true,ic:'i-noise'},
  {t:'Mais de 6 meses sem revisão',sign:true,ic:'i-calendar'},
  {t:'Revisão completa',sign:false,ic:'i-wrench'},
  {t:'Não sei — quero avaliação',sign:false,ic:'i-help'}
];
