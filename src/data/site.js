export const SITE = {
  name: 'Isaura Ribeiro Advocacia',
  lawyer: 'Isaura Ribeiro',
  oab: 'OAB/RS 114.425',
  whatsapp: 'https://wa.me/5551989040555',
  phoneDisplay: '(51) 98904-0555',
  phoneE164: '+5551989040555',
  email: 'contato@isauraribeiroadvocacia.com.br',
  instagram: 'https://instagram.com/isauraribeiro.adv',
  instagramHandle: '@isauraribeiro.adv',
  // Link do perfil da Isaura no Google (botão Compartilhar do perfil)
  googleReviews: 'https://share.google/N9KiAmKzSACSgblWs',
  // Google Analytics 4 (ID de métricas)
  gaId: 'G-3JDHZGVJTT',
  city: 'Porto Alegre',
  // Avaliações reais do perfil do Google, copiadas sem alterar o texto.
  // Formato: { name: 'Nome como aparece no Google', info: 'X avaliações', color: '#cor do avatar', stars: 5, text: '...' }
  // Nota e total do perfil (atualizar de vez em quando)
  googleRating: { score: '4,9', count: 575 },
  reviews: [
    { name: 'Sheila Duarte', info: '3 avaliações', color: '#689F38', stars: 5, text: 'Me chamo Sheila, sou moradora de canoas e o meu atendimento foi online e superou as minhas expectativas, es una ótima profissional . Dr. Isaura Ribeiro extremamente competente e ágil no retorno. Senti muita confiança desde a primeira conversa.' },
    { name: 'Vivian Rodrigues', info: '11 avaliações · 1 foto', color: '#7B1FA2', stars: 5, text: 'Excelente profissional. Ela é extremamente diligente, atenta a cada detalhe e não mede esforços para garantir os direitos dos nossos filhos. Para nós, mães que enfrentamos a jornada de criar os filhos sozinhas, encontrar uma profissional que luta ao nosso lado com tanta garra e empatia é um verdadeiro divisor de águas.' },
    { name: 'Diulli Correa', info: '7 avaliações', color: '#C2185B', stars: 5, text: 'Quero deixar registrado o quanto fiquei satisfeita com o atendimento da Dra. Isaura e do Dr. Gustavo. O atendimento foi maravilhoso, atencioso e muito profissional. Todo o processo foi realizado de forma totalmente online, o que facilitou muito para mim, pois sou de Alvorada. Mesmo à distância, me senti muito bem acolhida, orientada e segura durante todo o atendimento. Sou muito grata pelo carinho e profissionalismo de vocês. Super recomendo! 💗' },
    { name: 'Greice Oliveira', info: 'Local Guide · 19 avaliações · 1 foto', color: '#5D4037', stars: 5, text: 'Uma excelente profissional, com uma equipe maravilhosa. Estou com a Dra. Isaura e sua equipe desde 2022/2023 e, desde então, não abro mão do trabalho, das orientações e de todo o cuidado que sempre recebi. Indico de olhos fechados, pois ter a Dra. na minha vida, me ajudando e lutando junto conosco, foi algo realmente especial e fundamental. Não abro mão, recomendo sempre e afirmo com toda certeza: foi uma das melhores escolhas que já fiz. Seguimos com muita gratidão.' },
    { name: 'Gilsom Machado Jacoby', info: '1 avaliação · 3 fotos', color: '#0288D1', stars: 5, text: 'Fiquei super satisfeito com o atendimento da Dra. Isaura e sua equipe, e melhor ainda sem precisar sair de casa. Nota 10!' },
  ],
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
export const PARTNER_AREAS = [
  { title: 'Direito Trabalhista', text: 'Foi demitida grávida, não recebeu seus direitos na demissão ou enfrenta alguma situação injusta no trabalho? Saiba quais são os seus direitos como trabalhadora.' },
  { title: 'Direito Imobiliário', text: 'Orientação em questões relacionadas à compra e venda de imóveis, contratos de aluguel, regularização de propriedades e conflitos imobiliários.' },
  { title: 'Direito Previdenciário', text: 'Teve algum benefício negado pelo INSS ou não sabe se tem direito a recebê-lo? Orientação sobre aposentadorias, salário-maternidade, pensões e outros benefícios.' },
  { title: 'Direito Criminal', text: 'Orientação e defesa jurídica em situações que envolvam questões criminais, com respeito aos seus direitos, sigilo e responsabilidade em cada etapa do processo.' },
];
