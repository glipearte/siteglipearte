import { NavItem, PricingCategory, SocialLink } from './types';

export const BRAND_NAME = "Glipearte";
export const TAGLINE = "Festas incríveis começam aqui.";
export const LOGO_URL = "https://images.unsplash.com/photo-1530103862676-de3c9da59af7?auto=format&fit=crop&q=80&w=200&h=200"; // Placeholder representing a party theme

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', path: '/' },
  { label: 'Como Funciona', path: '/conceito' },
  { label: 'Catálogo & Preços', path: '/catalogo' },
  { label: 'Galeria', path: '/galeria' },
  { label: 'Quem Somos', path: '/sobre' },
  { label: 'Contato', path: '/contato' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'WhatsApp', url: 'https://wa.me/5585986853750', icon: 'whatsapp' },
  { name: 'Instagram', url: 'https://instagram.com/glipearte', icon: 'instagram' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61570541947090&locale=pt_BR', icon: 'facebook' },
];

export const PAYMENT_METHODS = [
  'Visa', 'Mastercard', 'Hipercard', 'Pix', 'Amex', 'Elo'
];

export const PRICING_DATA: PricingCategory[] = [
  {
    id: 'kits-bronze',
    title: 'Kits Pegue e Monte - Bronze',
    description: 'Opções econômicas para festas intimistas.',
    options: [
      {
        name: 'Opção 1',
        price: 70.00,
        items: ['1 painel 50cm', '1 jarro', '3 bandejas', '1 boleira', '1 display']
      },
      {
        name: 'Opção 2',
        price: 130.00,
        items: ['1 painel 50cm', '1 jarro', '4 bandejas', '1 boleira', '2 displays', '1 mini-arco de balões']
      },
      {
        name: 'Opção 3',
        price: 200.00,
        items: ['1 painel 50cm', '1 jarro', '4 bandejas', '1 boleira', '3 displays', '1 mini-arco de balões com fio de fada (pisca-pisca)', 'Mesa ripada quadrada']
      }
    ],
    extras: [
      { name: 'Tapete', price: 20.00 },
      { name: 'Mini Arco de Balões', price: 40.00 },
      { name: 'Escadinha', price: 20.00 }
    ],
    disclaimer: 'Retirada, Montagem e Devolução por conta do cliente'
  },
  {
    id: 'kits-prata',
    title: 'Kit Prata',
    description: 'Ideal para festas de médio porte.',
    options: [
      {
        name: 'Kit Completo',
        price: 250.00,
        items: ['1 painel redondo 1,20m', '3 cilindros', '1 jarro', '2 bandejas', '1 boleira', '1 boleira cake', '2 displays']
      }
    ],
    extras: [
      { name: 'Escadinha', price: 20.00 },
      { name: 'Arco de balões', price: 200.00 }
    ],
    disclaimer: 'Retirada, Montagem e Devolução por conta do cliente'
  },
  {
    id: 'kits-ouro',
    title: 'Kit Ouro',
    description: 'A experiência completa para sua celebração.',
    options: [
      {
        name: 'Kit Completo',
        price: 350.00,
        items: ['1 painel redondo 1,20m', '1 painel retangular 1,50m x 2,20m', '3 cilindros', '1 jarro', '3 bandejas', '1 boleira', '1 tapete', '2 displays']
      }
    ],
    extras: [
      { name: 'Escadinha', price: 20.00 },
      { name: 'Arco de balões', price: 200.00 }
    ],
    disclaimer: 'Retirada, Montagem e Devolução por conta do cliente'
  },
  {
    id: 'capas',
    title: 'Capas para Mesa',
    options: [
      { name: 'Capa para uma mesa 70x70', price: 60.00 },
      { name: 'Capa para duas mesas 70x140', price: 75.00 }
    ],
    note: 'Obs.: Não acompanha mesas'
  },
  {
    id: 'baloes',
    title: 'Balões e Estruturas',
    options: [
      { name: 'Caixa de Balão Presente', price: 15.00, note: 'cada' },
      { name: 'Árvore de Natal', price: 55.00 },
      { name: 'Box de Balão Natalino 1', price: 35.00 },
      { name: 'Box de Balão Natalino 2 (Papai Noel)', price: 40.00 },
      { name: 'Box de Balão Natalino 3', price: 65.00 },
      { name: 'Box de Balão Ano Novo Estrela Dourada', price: 45.00 },
      { name: 'Mini Arco de Balões (Para painel 50cm)', price: 40.00 },
      { name: 'Arco de Balões Simples', price: 200.00 },
      { name: 'Arco de Balões Metalizados', price: 300.00 },
      { name: 'Guirlanda de Balão Para Mesa', price: 60.00 }
    ]
  }
];