export interface ExperiencePackage {
  name: string;
  price: string;
  description: string;
  includes: string[];
}

export interface Experience {
  slug: string;
  title: string;
  tag: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  heroImage: string;
  gallery: string[];
  duration: string;
  capacity: string;
  price: string;
  priceNote: string;
  includes: string[];
  idealFor: string[];
  packages: ExperiencePackage[];
  testimonial: { text: string; author: string; role: string };
  faq: { question: string; answer: string }[];
}

export const EXPERIENCES: Experience[] = [
  {
    slug: "mesa-do-chef",
    title: "Mesa do Chef",
    tag: "Privativo",
    tagline: "Dentro da cozinha. No coração da criação.",
    shortDescription:
      "Uma experiência exclusiva para até 6 pessoas dentro da cozinha. Assista à preparação de cada prato ao vivo e interaja diretamente com o Chef Laurent.",
    longDescription:
      "A Mesa do Chef é a experiência mais íntima que o VELOURS oferece. Posicionada dentro da própria cozinha, a mesa acomoda até seis convidados que acompanham cada etapa da preparação dos pratos em tempo real. O Chef Laurent Moreau conduz a noite pessoalmente, explicando técnicas, ingredientes e as histórias por trás de cada composição. É uma conversa entre a cozinha e a mesa — um formato que pouquíssimos restaurantes no mundo ousam oferecer. A cada etapa do menu, o chef se aproxima dos convidados para servir, explicar e responder perguntas. Um ritual de sete tempos que transforma a refeição em memória.",
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ],
    duration: "4 a 5 horas",
    capacity: "Até 6 pessoas",
    price: "R$ 980",
    priceNote: "por pessoa · inclui menu de 7 tempos e harmonização completa",
    includes: [
      "Menu exclusivo de 7 tempos criado para a noite",
      "Harmonização de vinhos selecionada pelo sommelier",
      "Água, pão artesanal e mise en place",
      "Tour guiado pela cozinha antes do jantar",
      "Conversa direta com o Chef Laurent durante o serviço",
      "Menu impresso assinado como lembrança",
      "Foto profissional com o chef ao final da noite",
    ],
    idealFor: [
      "Aniversários e datas especiais",
      "Pedidos de casamento",
      "Experiências de presente para amantes de gastronomia",
      "Grupos de amigos íntimos",
    ],
    packages: [
      {
        name: "Mesa do Chef — Clássico",
        price: "R$ 980 / pessoa",
        description: "Menu de 7 tempos com harmonização de vinhos.",
        includes: ["7 tempos exclusivos", "Harmonização completa", "Foto com o chef"],
      },
      {
        name: "Mesa do Chef — Grand Cru",
        price: "R$ 1.450 / pessoa",
        description: "Menu de 9 tempos com vinhos Grand Cru e finalização com destilados raros.",
        includes: ["9 tempos exclusivos", "Vinhos Grand Cru selecionados", "Destilados raros no fechamento", "Receituário personalizado"],
      },
    ],
    testimonial: {
      text: "Jamais esquecerei. Ver o chef preparar cada prato a centímetros de distância, explicar cada escolha, cada corte — foi a refeição mais memorável da minha vida.",
      author: "Ana Beatriz Fontes",
      role: "São Paulo, SP",
    },
    faq: [
      {
        question: "A mesa do chef está disponível todos os dias?",
        answer: "A Mesa do Chef acontece apenas às terças, quartas e quintas, mediante reserva com mínimo de 15 dias de antecedência. O Chef Laurent conduz pessoalmente cada noite.",
      },
      {
        question: "É possível adaptar o menu para restrições alimentares?",
        answer: "Sim. Ao realizar a reserva, informamos todas as restrições e o chef cria adaptações sem comprometer a experiência. Não atendemos dietas veganas neste formato.",
      },
      {
        question: "Existe um valor mínimo de consumo?",
        answer: "A Mesa do Chef inclui o menu completo e a harmonização no preço por pessoa. Bebidas adicionais são cobradas à parte.",
      },
    ],
  },
  {
    slug: "harmonizacao-de-vinhos",
    title: "Harmonização de Vinhos",
    tag: "Sommelerie",
    tagline: "Cada taça amplifica o que está no prato.",
    shortDescription:
      "Nosso sommelier André Costa seleciona seis taças que acompanham cada etapa do menu degustação, criando combinações que elevam cada sabor.",
    longDescription:
      "A Harmonização de Vinhos do VELOURS é conduzida pelo sommelier André Costa, formado pela École du Vin de Bordeaux e com passagens por caves em Borgonha, Napa Valley e Douro. André seleciona pessoalmente cada rótulo para o menu da temporada, criando um diálogo entre o que está no copo e o que está no prato. A noite começa com uma breve introdução sobre cada vinho, sua origem e por que ele foi escolhido para aquele momento. O serviço é generoso: cada taça é reposta ao longo do prato. A adega do VELOURS conta com mais de 600 rótulos de 28 países — das clássicas regiões da Borgonha e Champagne até as emergentes vinícolas de Santa Catarina e Serra Gaúcha.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1474722883778-792e7990302f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    ],
    duration: "3 a 4 horas",
    capacity: "2 a 20 pessoas",
    price: "R$ 490",
    priceNote: "por pessoa · adicional ao menu degustação",
    includes: [
      "6 taças de vinho selecionadas pelo sommelier",
      "Apresentação de cada rótulo ao longo do serviço",
      "Notas de degustação impressas",
      "Opção de adquirir garrafas da harmonização",
      "Água e pão artesanal inclusos",
    ],
    idealFor: [
      "Apreciadores de vinho",
      "Casais em datas especiais",
      "Grupos de amigos",
      "Clientes do Menu Degustação que desejam a experiência completa",
    ],
    packages: [
      {
        name: "Harmonização Clássica",
        price: "R$ 490 / pessoa",
        description: "6 taças selecionadas pelo sommelier para o menu da temporada.",
        includes: ["6 taças", "Notas de degustação", "Apresentação dos rótulos"],
      },
      {
        name: "Harmonização Grand Cru",
        price: "R$ 890 / pessoa",
        description: "8 taças com rótulos Grand Cru e Premier Cru de Borgonha, Champagne e Toscana.",
        includes: ["8 taças Grand Cru", "Notas de degustação detalhadas", "Opção de compra das garrafas com desconto de 20%", "Foto com o sommelier"],
      },
      {
        name: "Masterclass de Vinhos",
        price: "R$ 320 / pessoa (mín. 6 pessoas)",
        description: "Sessão educativa de 2h com o sommelier antes do jantar: teoria, degustação às cegas e harmonização guiada.",
        includes: ["2h de masterclass", "4 vinhos para degustação guiada", "Apostila exclusiva", "Certificado de participação"],
      },
    ],
    testimonial: {
      text: "André transformou o jantar em uma aula magistral. Nunca mais verei uma taça de Borgonha da mesma forma. A harmonização com o risoto de porcini foi reveladora.",
      author: "Rodrigo Almeida",
      role: "Consultor de Investimentos · São Paulo",
    },
    faq: [
      {
        question: "A harmonização é obrigatória com o Menu Degustação?",
        answer: "Não. A harmonização é sempre opcional e pode ser solicitada no momento da reserva ou na chegada ao restaurante.",
      },
      {
        question: "Vocês atendem grupos que não consomem álcool?",
        answer: "Sim. Oferecemos harmonização sem álcool com sucos prensados a frio, kombuchá e chás especiais, também selecionados pelo sommelier.",
      },
      {
        question: "Posso comprar garrafas da harmonização para levar?",
        answer: "Sim. Toda garrafa servida na noite pode ser adquirida pela adega com 15% de desconto sobre o preço de tabela.",
      },
    ],
  },
  {
    slug: "menu-degustacao",
    title: "Menu Degustação",
    tag: "Sazonal",
    tagline: "Sete tempos. Uma história que muda com as estações.",
    shortDescription:
      "Sete tempos que contam a história das estações do ano — ingredientes que chegam frescos do mercado, transformados em composições que surpreendem a cada visita.",
    longDescription:
      "O Menu Degustação é a expressão máxima do VELOURS. Composto por sete tempos cuidadosamente sequenciados, o menu muda completamente a cada estação do ano, refletindo os melhores ingredientes disponíveis no mercado. O chef Laurent acredita que a sazonalidade não é uma restrição — é a maior fonte de criatividade da cozinha. Cada prato é pensado para criar um arco narrativo ao longo da noite: da delicadeza das entradas ao impacto dos principais, do frescor dos pré-sobremesas à intensidade das sobremesas. Não há cardápio impresso antes da noite — a revelação de cada prato faz parte da experiência. Os ingredientes são escolhidos no mercado pelo chef na manhã de cada serviço.",
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80",
    ],
    duration: "3 a 4 horas",
    capacity: "2 a 30 pessoas",
    price: "R$ 680",
    priceNote: "por pessoa · harmonização não inclusa",
    includes: [
      "7 tempos sazonais criados pelo Chef Laurent",
      "Mise en place completa com amuse-bouche e mignardises",
      "Pão artesanal assado na hora com manteiga de ervas",
      "Água mineral e café ou chá ao final",
      "Menu impresso ao final da noite como lembrança",
    ],
    idealFor: [
      "Primeira visita ao VELOURS",
      "Celebrações importantes",
      "Apreciadores de haute cuisine",
      "Jantares românticos",
    ],
    packages: [
      {
        name: "Menu Degustação · 7 Tempos",
        price: "R$ 680 / pessoa",
        description: "A experiência completa da temporada, sem harmonização.",
        includes: ["7 tempos sazonais", "Mise en place completa", "Menu impresso"],
      },
      {
        name: "Menu Degustação + Harmonização",
        price: "R$ 1.170 / pessoa",
        description: "Os 7 tempos com a harmonização clássica de 6 vinhos do sommelier André.",
        includes: ["7 tempos sazonais", "6 taças harmonizadas", "Notas de degustação", "Menu impresso"],
      },
      {
        name: "Menu Degustação Grand Cru",
        price: "R$ 1.570 / pessoa",
        description: "Os 7 tempos com a harmonização Grand Cru — rótulos de Borgonha, Champagne e Toscana.",
        includes: ["7 tempos sazonais", "8 taças Grand Cru", "Acesso à cave para escolha de rótulos extras", "Menu e notas impressos"],
      },
    ],
    testimonial: {
      text: "Quatro estações, quatro visitas — e nunca repetiu um único prato. O Menu Degustação do VELOURS é um dos grandes privilégios de morar em São Paulo.",
      author: "Fernanda Paiva",
      role: "Crítica Gastronômica · Veja SP",
    },
    faq: [
      {
        question: "O menu é revelado com antecedência?",
        answer: "Não divulgamos o menu antes da noite — a revelação de cada tempo faz parte da experiência. Informamos apenas as proteínas e alérgenos mediante solicitação.",
      },
      {
        question: "É possível adaptar o menu para dietas especiais?",
        answer: "Sim, desde que informado com pelo menos 48h de antecedência. Atendemos restrições vegetarianas, sem glúten e sem lactose.",
      },
      {
        question: "Com que frequência o menu muda?",
        answer: "O menu muda a cada início de estação: março, junho, setembro e dezembro. Dentro da temporada, pequenos ajustes são feitos conforme a disponibilidade dos ingredientes.",
      },
    ],
  },
  {
    slug: "mesa-executiva",
    title: "Mesa Executiva",
    tag: "Corporativo",
    tagline: "Negócios de alto nível merecem o cenário perfeito.",
    shortDescription:
      "Uma sala privativa para refeições corporativas de alto nível — onde a confidencialidade, o serviço impecável e a gastronomia de excelência criam o ambiente ideal para relações estratégicas.",
    longDescription:
      "No mundo dos negócios de alto valor, o ambiente de uma reunião define o tom das relações. A Mesa Executiva do VELOURS foi projetada especificamente para executivos, conselheiros e líderes que entendem que uma refeição bem planejada pode ser o momento decisivo de uma negociação, o início de uma parceria ou o fortalecimento de um vínculo estratégico. A Sala Boiserie — nossa sala privativa de jantar — acomoda de 4 a 16 pessoas em isolamento completo, com serviço discreto e dedicado, infraestrutura para apresentações, e um menu cuidadosamente elaborado para manter o foco nas conversas. Nossos garçons são treinados para servir com o mínimo de interrupção possível. A sala possui sistema de som independente, projetor 4K e conexão Wi-Fi de alta velocidade.",
    image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    ],
    duration: "2 a 5 horas",
    capacity: "4 a 16 pessoas",
    price: "R$ 420",
    priceNote: "por pessoa · mínimo de 4 convidados · NF disponível",
    includes: [
      "Sala Boiserie exclusiva pelo período contratado",
      "Serviço dedicado com garçom exclusivo",
      "Menu executivo de 3 a 7 tempos (conforme pacote)",
      "Água, café, chá e petit-fours sem limite",
      "Projetor 4K, tela retrátil e Wi-Fi dedicado",
      "Sistema de som ambiente personalizável",
      "Nota fiscal e fatura corporativa para pessoa jurídica",
      "Cardápio personalizado com o logo da empresa (opcional)",
    ],
    idealFor: [
      "Jantares de negociação com clientes estratégicos",
      "Recepção de executivos e conselheiros internacionais",
      "Celebrações de fechamento de deals e marcos corporativos",
      "Reuniões de board e comitê executivo",
      "Offsite de liderança com refeição incluída",
      "Entretenimento corporativo de alto nível",
    ],
    packages: [
      {
        name: "Business Lunch",
        price: "R$ 420 / pessoa",
        description: "Almoço executivo de 3 tempos em até 2 horas. Ideal para reuniões com pauta definida.",
        includes: ["3 tempos executivos", "Água e bebidas não alcoólicas", "Café e petit-fours", "Sala por até 2h"],
      },
      {
        name: "Executive Dinner",
        price: "R$ 680 / pessoa",
        description: "Jantar de 5 tempos com harmonização básica. Ideal para recepção de clientes e parceiros.",
        includes: ["5 tempos exclusivos", "Harmonização de 4 vinhos", "Água e bebidas", "Sala por até 4h", "NF corporativa"],
      },
      {
        name: "Grand Corporate",
        price: "R$ 1.280 / pessoa",
        description: "Experiência premium de 7 tempos com harmonização Grand Cru e serviço à francesa. Para ocasiões que exigem o melhor.",
        includes: ["7 tempos prestige", "Harmonização Grand Cru", "Sommelier dedicado à mesa", "Serviço à francesa", "Cardápio com logo da empresa", "Sala por até 5h", "NF corporativa"],
      },
    ],
    testimonial: {
      text: "Usamos a Mesa Executiva para receber nosso conselho internacional. O nível de discrição, o serviço e a qualidade da comida superaram qualquer expectativa. Os convidados falaram da noite por meses.",
      author: "Carlos Drummond Neto",
      role: "CFO · Grupo Ômega Capital",
    },
    faq: [
      {
        question: "O VELOURS emite nota fiscal para empresas?",
        answer: "Sim. Emitimos NF-e para pessoa jurídica em todos os pacotes corporativos. Também enviamos fatura mensal para empresas com conta recorrente.",
      },
      {
        question: "É possível personalizar o menu com restrições alimentares de convidados?",
        answer: "Sim. Enviamos uma ficha de preferências com antecedência para todos os convidados. O chef adapta individualmente cada prato sem comprometer a experiência do grupo.",
      },
      {
        question: "Há equipamentos para apresentações?",
        answer: "A Sala Boiserie conta com projetor 4K, tela retrátil, HDMI, USB-C, Wi-Fi dedicado de 500Mbps e sistema de videoconferência. Suporte técnico disponível se necessário.",
      },
      {
        question: "Com quanto tempo de antecedência devo reservar?",
        answer: "Recomendamos mínimo de 7 dias para grupos de até 8 pessoas e 15 dias para grupos maiores. Para datas de alto movimento (fim de ano, feriados), o mínimo é 30 dias.",
      },
    ],
  },
];

export function getExperienceBySlug(slug: string): Experience | undefined {
  return EXPERIENCES.find((e) => e.slug === slug);
}
