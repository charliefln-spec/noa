export const WHATSAPP_NUMBER = '5548996229262';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface CorsetPiece {
  id: 'luna' | 'noir' | 'rouge' | 'blush' | 'ivory';
  name: string;
  bg: string;
  swatchColor: string;
  isLight: boolean;
  phrase: string;
  image: string;
  objectPosition?: string;
  alt: string;
  fabric: string;
  price: string;
  leadTime: string;
  buttonVariant: 'btn-1' | 'btn-3';
  whatsappMsg: string;
}

export const CORSET_PIECES: CorsetPiece[] = [
  {
    id: 'luna',
    name: 'Luna',
    bg: '#E9DCC6',
    swatchColor: '#E9DCC6',
    isLight: true,
    phrase: 'Estrutura que valoriza. Sensualidade que permanece.',
    image: '/img/luna.jpg',
    alt: 'Corset Luna de renda marfim',
    fabric: 'Renda marfim (confirmar)',
    price: 'A confirmar com ela',
    leadTime: 'Informado no atendimento',
    buttonVariant: 'btn-3',
    whatsappMsg: 'Oi! Quero encomendar o Corset Luna.',
  },
  {
    id: 'noir',
    name: 'Noir',
    bg: '#0E0907',
    swatchColor: '#0E0907',
    isLight: false,
    phrase: 'Clássico. Sexy. Atemporal.',
    image: '/img/noir.jpg',
    alt: 'Corset Noir de renda preta',
    fabric: 'Renda preta (confirmar)',
    price: 'A confirmar com ela',
    leadTime: 'Informado no atendimento',
    buttonVariant: 'btn-3',
    whatsappMsg: 'Oi! Quero encomendar o Corset Noir.',
  },
  {
    id: 'rouge',
    name: 'Rouge',
    bg: '#5A1520',
    swatchColor: '#6B1A26',
    isLight: false,
    phrase: 'Poder, estilo e desejo.',
    image: '/img/rouge.jpg',
    alt: 'Corset Rouge bordô com calça de alfaiataria clara',
    fabric: 'Cetim ou veludo bordô (confirmar)',
    price: 'A confirmar com ela',
    leadTime: 'Informado no atendimento',
    buttonVariant: 'btn-1',
    whatsappMsg: 'Oi! Quero encomendar o Corset Rouge.',
  },
  {
    id: 'blush',
    name: 'Blush',
    bg: '#4A2B2A',
    swatchColor: '#C99A8E',
    isLight: false,
    phrase: 'Delicadeza com atitude.',
    image: '/img/blush.jpg',
    objectPosition: '50% 20%',
    alt: 'Corset Blush de renda rosé, usado com jeans',
    fabric: 'Renda rosé (confirmar)',
    price: 'A confirmar com ela',
    leadTime: 'Informado no atendimento',
    buttonVariant: 'btn-1',
    whatsappMsg: 'Oi! Quero encomendar o Corset Blush.',
  },
  {
    id: 'ivory',
    name: 'Ivory',
    bg: '#EDE3D3',
    swatchColor: '#F3ECE0',
    isLight: true,
    phrase: 'Minimalismo sexy.',
    image: '/img/ivory.jpg',
    objectPosition: '50% 25%',
    alt: 'Corset Ivory de renda branca, usado com saia de cetim',
    fabric: 'Cetim marfim liso (confirmar)',
    price: 'A confirmar com ela',
    leadTime: 'Informado no atendimento',
    buttonVariant: 'btn-3',
    whatsappMsg: 'Oi! Quero encomendar o Corset Ivory.',
  },
];

export const ESSENCE_CARDS = [
  {
    id: 'profano',
    prefix: 'Dulce',
    emphasis: 'Profano.',
    description: 'Liso. Minimalismo e elegância.',
    image: '/img/ela-profano.jpg',
    alt: 'Dulce com o corset da linha Dulce Profano',
    whatsappMsg: 'Oi! Quero conhecer a linha Dulce Profano.',
  },
  {
    id: 'tortura',
    prefix: 'Dulce',
    emphasis: 'Tortura.',
    description: 'A força também é feminina.',
    image: '/img/ela-tortura.jpg',
    alt: 'Dulce com o corset da linha Dulce Tortura',
    whatsappMsg: 'Oi! Quero conhecer a linha Dulce Tortura.',
  },
  {
    id: 'dulce',
    prefix: 'Essência',
    emphasis: 'Dulce.',
    description: 'A Dulce também é estilo.',
    image: '/img/ela-caos.jpg',
    alt: 'Dulce com o corset da linha Dulce',
    whatsappMsg: 'Oi! Quero conhecer a linha Dulce.',
  },
];

export const LOOK_ITEMS = [
  {
    title: 'Com jeans e trench.',
    description: 'Do almoço ao bar, sem trocar de roupa.',
    image: '/img/trench.jpg',
    objectPosition: '50% 35%',
    alt: 'Corset Noir com jeans e trench creme',
  },
  {
    title: 'Com alfaiataria.',
    description: 'O encontro entre o clássico e o proibido.',
    image: '/img/ela-alfaiataria.jpg',
    objectPosition: '50% 25%',
    alt: 'Dulce com corset off-white, calça de alfaiataria e blazer nos ombros',
  },
  {
    title: 'Com cetim.',
    description: 'Pra festa, pro ensaio, pra noite inteira.',
    image: '/img/modelo-blush.jpg',
    objectPosition: '50% 30%',
    alt: 'Corset Blush com saia midi de cetim',
  },
];

export const CAMPAIGN_CARDS = [
  {
    id: 'rouge-bar',
    prefix: 'Rouge',
    emphasis: 'no bar.',
    description: 'Com calça de couro.',
    image: '/img/modelo-rouge.jpg',
    alt: 'Mulher de cabelo cacheado com o Corset Rouge e calça de couro num bar à noite',
    whatsappMsg: 'Oi! Vi a campanha e quero o Corset Rouge.',
  },
  {
    id: 'blush-jantar',
    prefix: 'Blush',
    emphasis: 'no jantar.',
    description: 'Com saia de cetim.',
    image: '/img/modelo-blush.jpg',
    alt: 'Mulher loira com o Corset Blush e saia de cetim num jantar à luz de velas',
    whatsappMsg: 'Oi! Vi a campanha e quero o Corset Blush.',
  },
  {
    id: 'poa-aniversario',
    prefix: 'Poá',
    emphasis: 'no aniversário.',
    description: 'Com saia preta curta.',
    image: '/img/modelo-poa.jpg',
    alt: 'Mulher ruiva sorrindo com o corset de poá num jantar de aniversário',
    whatsappMsg: 'Oi! Vi a campanha e quero o corset de poá.',
  },
];

export interface FaqItem {
  question: string;
  answerPrefix: string;
  pendingText?: string;
  pendingKey?: string;
  answerSuffix?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como sei o meu tamanho?',
    answerPrefix:
      'Pela fita: busto, abaixo do busto e cintura. Me manda pelo WhatsApp que eu confirmo antes de você pagar qualquer coisa.',
  },
  {
    question: 'Quanto tempo demora?',
    answerPrefix: 'Cada peça é feita depois da sua encomenda. Prazo atual: ',
    pendingText: 'a confirmar com ela',
    pendingKey: 'prazo',
    answerSuffix: ', a partir do sinal, mais o envio.',
  },
  {
    question: 'Como funciona o pagamento?',
    answerPrefix: '',
    pendingText:
      'A confirmar com ela: quanto é o sinal pra entrar na produção, quando se paga o restante e se aceita PIX, cartão e parcelas.',
    pendingKey: 'pagamento',
  },
  {
    question: 'E se não servir?',
    answerPrefix: 'Eu confirmo as suas medidas antes do sinal, justamente pra isso não acontecer. ',
    pendingText: 'Política de ajuste e troca a confirmar com ela.',
    pendingKey: 'troca',
  },
  {
    question: 'Aperta? Dá pra ficar a noite toda?',
    answerPrefix:
      'É estrutura, não tortura. Ele segura a postura e deixa você sentar, dançar e respirar. ',
    pendingText: '(confirmar com ela)',
    pendingKey: 'conforto',
  },
  {
    question: 'Entrega pra todo o Brasil?',
    answerPrefix: '',
    pendingText: 'A confirmar com ela: envio nacional, frete e retirada.',
    pendingKey: 'envio',
  },
  {
    question: 'Como cuido da peça?',
    answerPrefix: '',
    pendingText: 'Instruções de lavagem a confirmar com ela.',
    pendingKey: 'lavagem',
  },
];
