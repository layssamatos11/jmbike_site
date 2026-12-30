export const WA = 'https://wa.me/5565996059919?text=';
export const MARQUEE_WORDS = 'Bikes ✦ Infantil ✦ Peças ✦ Capacetes ✦ Roupa de ciclismo ✦ Manutenção ✦ Revisão ✦ ';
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

export const categories = [
 {img:'assets/images/img-04.jpg',alt:'Fileira de bicicletas expostas dentro da JM Bike',t:'Bikes',p:'Pra cidade, trilha e trabalho: bike certa pro seu pedal e pro seu bolso.',m:'Olá, JM Bike! Quero ver as bikes que vocês têm hoje. Pode me mostrar as opções?'},
 {img:'assets/images/img-05.jpg',alt:'Bicicletas infantis azuis com cestinha rosa dentro da JM Bike',t:'Infantil',p:'Bike no tamanho certo pra criança pedalar segura — e crescer pedalando.',m:'Olá, JM Bike! Procuro uma bike infantil. Quais tamanhos vocês têm?'},
 {img:'assets/images/img-06.jpg',alt:'Vitrines e prateleiras de peças e acessórios dentro da JM Bike',t:'Peças',p:'Corrente, freio, pneu, câmbio e o que mais sua bike precisar pra rodar redonda.',m:'Olá, JM Bike! Preciso de uma peça pra minha bike. Pode me ajudar?'},
 {img:'assets/images/img-07.webp',alt:'Capacete e roupa de ciclismo',t:'Capacetes e roupas',p:'Capacete, camisa e acessórios pra pedalar protegido e confortável.',m:'Olá, JM Bike! Quero ver capacetes e roupas de ciclismo. O que vocês têm?'},
 {img:'assets/images/img-03.jpg',alt:'Oficina da JM Bike com bicicletas no suporte de manutenção e bancada de peças',t:'Manutenção',p:'Revisão, freio, câmbio e regulagem geral pra sua bike voltar a rodar redonda.',m:'Olá, JM Bike! Quero manutenção/revisão na minha bike. Quando posso levar?'}
];

export const services = ['Freio falhando / pastilha','Câmbio desregulado','Corrente gasta ou caindo','Pneu furado / careca','Roda empenada','Barulho estranho','Revisão completa','Não sei — quero avaliação'];

export const signs = ['O freio demora pra parar ou faz barulho','A marcha pula, trava ou não entra','A corrente cai ou está enferrujada','O pneu vive murcho ou está careca','A roda balança quando gira','Faz mais de 6 meses da última revisão'];
