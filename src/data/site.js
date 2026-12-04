export const SITE = {
  name: 'Isaura Ribeiro Advocacia',
  lawyer: 'Isaura Ribeiro',
  oab: 'OAB/RS 114.425',
  whatsapp: 'https://wa.me/5551989040555',
  phoneDisplay: '(51) 98904-0555',
  phoneE164: '+5551989040555',
  instagram: 'https://instagram.com/isauraribeiro.adv',
  instagramHandle: '@isauraribeiro.adv',
  // Trocar pelo link direto do perfil da Isaura no Google (botão Compartilhar do perfil)
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=Advogada+Isaura+Ribeiro+Porto+Alegre',
  city: 'Porto Alegre',
  // Avaliações reais do perfil do Google, copiadas sem alterar o texto.
  // Formato: { name: 'Nome como aparece no Google', stars: 5, text: '...' }
  reviews: [],
  url: 'https://isauraribeiroadvocacia.com.br',
};

export const AREAS = [
  { slug: 'pensao-alimenticia', title: 'Pensão alimentícia', category: 'pensao',
    short: 'Pedido, revisão e cobrança de pensão, inclusive durante a gravidez.' },
  { slug: 'guarda-e-convivencia', title: 'Guarda e convivência', category: 'guarda',
    short: 'Guarda compartilhada ou unilateral e regras de convivência com os filhos.' },
  { slug: 'divorcio', title: 'Divórcio', category: 'divorcio',
    short: 'Divórcio e fim de união estável, com ou sem acordo.' },
  { slug: 'inventario', title: 'Inventário e herança', category: 'inventario',
    short: 'Inventário judicial ou em cartório, partilha de bens e testamento.' },
  { slug: 'bpc-loas', title: 'BPC/LOAS', category: 'bpc-loas',
    short: 'Benefício para crianças com deficiência ou autismo e para idosos.' },
];

export const CATEGORIES = {
  'pensao': 'Pensão',
  'guarda': 'Guarda',
  'divorcio': 'Divórcio',
  'inventario': 'Inventário',
  'bpc-loas': 'BPC/LOAS',
  'direitos-das-maes': 'Direitos das mães',
};

// Áreas atendidas pela rede de advogados parceiros (a confirmar com a Isaura)
export const PARTNER_AREAS = ['Trabalhista', 'Consumidor', 'Criminal', 'Imobiliário', 'Previdenciário', 'Empresarial'];
