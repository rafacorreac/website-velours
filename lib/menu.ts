import { type LucideIcon, Beef, Fish, Salad, Wine, Cake, Soup } from "lucide-react";

export type MenuCategory = "entradas" | "principais" | "sobremesas" | "cocktails";

export const CATEGORY_LABELS: Record<MenuCategory, string> = {
  entradas: "Entradas",
  principais: "Principais",
  sobremesas: "Sobremesas",
  cocktails: "Cocktails",
};

export interface MenuItem {
  slug: string;
  name: string;
  category: MenuCategory;
  shortDescription: string;
  longDescription: string;
  price: string;
  icon: LucideIcon;
  image: string;
  heroImage: string;
  ingredients: string[];
  pairings: string[];
  story: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // ── ENTRADAS ──
  {
    slug: "vieira-grelhada",
    name: "Vieira Grelhada",
    category: "entradas",
    shortDescription: "Vieiras do Atlântico com espuma de manteiga de ervas e caviar oscietra",
    longDescription:
      "Vieiras de qualidade premium, trazidas diretamente do Atlântico Norte, grelhadas à perfeição em manteiga clarificada com ervas frescas. Servidas sobre uma base de purê sedoso de ervilha, finalizado com caviar oscietra e micro folhas de erva-cidreira. Uma entrada que celebra o oceano em toda a sua pureza.",
    price: "R$ 78",
    icon: Fish,
    image: "https://images.unsplash.com/photo-1599021419847-d8a7a6aba5b4?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1599021419847-d8a7a6aba5b4?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Vieira atlântica", "Manteiga clarificada", "Caviar oscietra", "Purê de ervilha", "Micro folhas"],
    pairings: ["Chablis Premier Cru 2021", "Champagne Blanc de Blancs"],
    story:
      "Inspirada nas costas da Bretanha, onde o mar encontra a culinária francesa mais refinada. O chef Laurent passou três meses trabalhando em um restaurante em Cancale antes de trazer esta receita para o Brasil.",
  },
  {
    slug: "tartare-wagyu",
    name: "Tartare de Wagyu",
    category: "entradas",
    shortDescription: "Wagyu A5 cortado à faca com gema curada, alcaparra e mostarda antiga",
    longDescription:
      "Wagyu A5 importado do Japão, cortado manualmente à faca para preservar sua textura incomparável. Temperado com mostarda de Dijon antiga, alcaparras de Pantelleria e finalizado com uma gema de ovo caipira curada em shoyu por 48 horas. Acompanha torradas de brioche artesanal.",
    price: "R$ 95",
    icon: Beef,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Wagyu A5 japonês", "Gema curada em shoyu", "Alcaparra de Pantelleria", "Mostarda antiga", "Trufa negra laminada"],
    pairings: ["Borgonha Rouge 2019", "Barolo Riserva 2017"],
    story:
      "O wagyu chega direto do Japão, certificado pela Kobe Beef Marketing & Distribution Promotion Association. Cada peça é selecionada pelo chef pessoalmente para garantir o marmoreio ideal.",
  },
  {
    slug: "sopa-de-trufas",
    name: "Sopa de Trufas Negras",
    category: "entradas",
    shortDescription: "Consommé transparente de cogumelos com trufa negra raspada à mesa",
    longDescription:
      "Um consommé cristalino de porcini e shitake, cozido por seis horas para extrair toda a sua essência terrosa. Servido em coupé de vidro com uma lâmina fina de foie gras poêlé e cogumelos de paris laminados. A trufa negra do Périgord é raspada generosamente à mesa pelo sommelier.",
    price: "R$ 112",
    icon: Soup,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Trufa negra Périgord", "Consommé de cogumelos", "Foie gras poêlé", "Creme fraîche", "Ciboulette"],
    pairings: ["Borgonha Branco Premier Cru", "Meursault 2020"],
    story:
      "Uma homenagem à culinária clássica francesa, onde o consommé era considerado a medida máxima do talento de um chef. A clarificação do caldo é feita à mão durante duas horas — um ritual que preservamos com orgulho.",
  },
  {
    slug: "burrata-heirloom",
    name: "Burrata com Heirloom",
    category: "entradas",
    shortDescription: "Burrata fresca com tomates heirloom, pesto de manjericão e azeite Koroneiki",
    longDescription:
      "Burrata di Andria chegada semanalmente da Puglia, Itália, servida sobre uma cama de tomates heirloom de variedades antigas — Brandywine, Cherokee Purple e Green Zebra. Finalizada com pesto de manjericão genovês, azeite extravirgem Koroneiki e flor de sal das Salinas de Tavira.",
    price: "R$ 68",
    icon: Salad,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Burrata di Andria", "Tomates heirloom multicoloridos", "Pesto genovês", "Azeite Koroneiki", "Flor de sal"],
    pairings: ["Vermentino di Sardegna", "Pinot Grigio delle Venezie"],
    story:
      "Os tomates chegam diretamente de uma pequena propriedade em Atibaia, onde o produtor Seu José cultiva variedades antigas sem agrotóxicos desde 1987. A burrata é encomendada às sextas-feiras e chega aos sábados — nunca fica mais de 48 horas conosco.",
  },
  // ── PRINCIPAIS ──
  {
    slug: "robalo-miso",
    name: "Robalo com Glacê de Miso",
    category: "principais",
    shortDescription: "Robalo selvagem lacado em miso branco com purê de couve-flor e dashi",
    longDescription:
      "Filé de robalo selvagem do litoral paulista, marinado por 24 horas em miso branco, mirin e sakê. Grelhado até obter uma crosta dourada e irresistível, servido sobre purê aveludado de couve-flor com manteiga noisette e dashi de kombu. Finalizado com cebolinha japonesa e gergelim negro tostado.",
    price: "R$ 148",
    icon: Fish,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Robalo selvagem", "Miso branco Shiro", "Purê de couve-flor", "Dashi de kombu", "Gergelim negro"],
    pairings: ["Chardonnay Borgonha 2020", "Sake Junmai Daiginjo"],
    story:
      "A técnica de lacar o peixe com miso foi aprendida pelo chef durante uma temporada no restaurante Narisawa em Tóquio. A marinada de 24 horas transforma a textura do robalo, tornando-o simultaneamente mais macio e mais complexo em sabor.",
  },
  {
    slug: "pato-laranja-foie",
    name: "Pato com Laranja e Foie",
    category: "principais",
    shortDescription: "Magret de pato com molho à l'orange clássico, foie gras grelhado e lentilhas",
    longDescription:
      "Magret de pato do Sul do Brasil, assado em baixa temperatura por quatro horas e finalizado na grelha de carvão. Acompanhado por molho à l'orange preparado com laranjas sanguíneas, cognac Armagnac e redução de vinho do Porto. Foie gras de pato grelhado e lentilhas du Puy com vinagrete de xerez completam o prato.",
    price: "R$ 168",
    icon: Beef,
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Magret de pato gaúcho", "Foie gras de pato", "Laranja sanguínea", "Lentilhas du Puy", "Armagnac"],
    pairings: ["Pinot Noir Borgonha 2018", "Sauternes (com o foie)"],
    story:
      "O clássico canard à l'orange revisitado com ingredientes brasileiros de primeira linha. Os patos chegam de uma fazenda familiar em Pelotas, RS, criados livres em pastagem — a única maneira que o chef aceita trabalhar com essa carne.",
  },
  {
    slug: "risoto-porcini",
    name: "Risoto de Porcini",
    category: "principais",
    shortDescription: "Risoto carnaroli com porcini frescos, manteiga aged e parmesão 36 meses",
    longDescription:
      "Arroz carnaroli italiano cozido lentamente no caldo de porcini, mantecado com manteiga aged importada e parmesão Reggiano maturado por 36 meses. Porcini frescos salteados em azeite de alho completam o prato. Uma ode à simplicidade italiana, onde cada ingrediente precisa ser perfeito.",
    price: "R$ 128",
    icon: Soup,
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Arroz carnaroli Acquerello", "Porcini frescos", "Parmigiano Reggiano 36m", "Manteiga aged francesa", "Vinho branco Pinot Grigio"],
    pairings: ["Barolo 2016", "Barbaresco Riserva 2015"],
    story:
      "O ritual de preparar um risoto perfeito: o chef mexe sem parar por 18 minutos, adicionando o caldo colher a colher. Não há atalhos. Os porcini chegam semanalmente da Itália, e quando não estão no pico da temporada, o prato sai temporariamente do cardápio.",
  },
  {
    slug: "lombo-black-angus",
    name: "Lombo de Black Angus",
    category: "principais",
    shortDescription: "Contra-filé dry-aged 45 dias com batatas dauphine, aspargos e béarnaise",
    longDescription:
      "Contra-filé de Black Angus dry-aged por 45 dias em câmara própria, grelhado na brasa de carvão de carvalho a 400°C. Servido com batatas dauphine crocantes por fora e cremosas por dentro, aspargos verdes da estação salteados em manteiga noisette e o clássico molho béarnaise feito com estragon fresco.",
    price: "R$ 198",
    icon: Beef,
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Black Angus dry-aged 45 dias", "Aspargo verde da estação", "Batata dauphine", "Molho béarnaise", "Carvão de carvalho"],
    pairings: ["Cabernet Sauvignon Napa Valley 2019", "Malbec Mendoza Gran Reserva 2018"],
    story:
      "O processo de dry-aging de 45 dias concentra os sabores e amacia as fibras da carne de maneira que nenhuma técnica moderna consegue replicar. Nossa câmara de maturação fica visível ao fundo do salão — convidamos os clientes a visitar antes do jantar.",
  },
  // ── SOBREMESAS ──
  {
    slug: "fondant-chocolate",
    name: "Fondant de Chocolate",
    category: "sobremesas",
    shortDescription: "Fondant de Valrhona 70% com sorvete de baunilha Madagascar e caramelo salgado",
    longDescription:
      "Fondant preparado com chocolate Valrhona Grand Cru 70% de origem única do Equador, assado por exatamente 11 minutos para garantir o coração líquido perfeito. Servido com sorvete artesanal de baunilha de Madagascar, caramelo salgado com flor de sal e cacau nibs tostados.",
    price: "R$ 58",
    icon: Cake,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Valrhona Grand Cru 70%", "Baunilha Madagascar", "Flor de sal", "Caramelo artesanal", "Cacau nibs"],
    pairings: ["Porto Vintage 2011", "Banyuls Grand Cru"],
    story:
      "O momento em que a colher entra e o chocolate flui é um dos maiores prazeres da alta gastronomia. A temperatura de serviço é controlada ao grau: o fondant vai ao forno a 190°C e sai exatamente na hora que o cliente termina sua entrada.",
  },
  {
    slug: "tarte-tatin",
    name: "Tarte Tatin Classique",
    category: "sobremesas",
    shortDescription: "Tarte tatin de maçã com crème fraîche normande e sorvete de calvados",
    longDescription:
      "A tarte tatin preparada à moda das irmãs Tatin: maçãs Golden caramelizadas lentamente na manteiga Échiré e açúcar, depois cobertas com massa folhada e invertidas ao servir. Acompanha crème fraîche normande e sorvete artesanal de calvados AO, com um fio de mel de lavanda provençal.",
    price: "R$ 52",
    icon: Cake,
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Maçã Golden francesa", "Manteiga Échiré AO", "Crème fraîche normande", "Calvados AO", "Mel de lavanda"],
    pairings: ["Calvados VSOP normando", "Sauternes Château d'Yquem"],
    story:
      "A lenda das irmãs Tatin que acidentalmente criaram a torta invertida em 1898 é uma das mais queridas da gastronomia francesa. Nossa versão segue a receita original do Maxim's de Paris, com uma camada extra de caramelo que torna a casca incrivelmente crocante.",
  },
  // ── COCKTAILS ──
  {
    slug: "negroni-velours",
    name: "Negroni Velours",
    category: "cocktails",
    shortDescription: "Nossa releitura do clássico com Campari infusionado em cacau e gin artesanal",
    longDescription:
      "Uma reinterpretação ousada do negroni tradicional: Campari infusionado por 72 horas em casca de cacau da Bahia, combinado com gin Monkey 47 da Floresta Negra e vermute rosso Carpano Antica Formula. Servido em copo baixo com uma esfera de gelo cristalino e casca de laranja sanguínea flamejada.",
    price: "R$ 42",
    icon: Wine,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Gin Monkey 47", "Campari ao cacau baiano", "Carpano Antica Formula", "Casca de laranja sanguínea", "Esfera de gelo cristalino"],
    pairings: ["Harmoniza perfeitamente com: Tartare de Wagyu"],
    story:
      "Nossa releitura do clássico italiano surgiu de uma conversa entre o chef e o barman sobre como o cacau brasileiro poderia elevar o amargo do Campari. Três meses de testes resultaram nesta receita que já conquistou críticos de São Paulo e do Rio.",
  },
  {
    slug: "velvet-sour",
    name: "Velvet Sour",
    category: "cocktails",
    shortDescription: "Whisky single malt com limão siciliano, clara de ovo e espuma de lavanda",
    longDescription:
      "Um whisky sour elevado: Glenfarclas 15 anos da Speyside, combinado com suco fresco de limão siciliano, xarope de mel de acácia e clara de ovo orgânico batida até criar uma espuma sedosa. Finalizado com bitters de lavanda e uma pétala cristalizada. Refrescante, complexo e inesquecível.",
    price: "R$ 45",
    icon: Wine,
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80",
    heroImage: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1200&q=80",
    ingredients: ["Glenfarclas 15yo Speyside", "Limão siciliano fresco", "Clara de ovo orgânico", "Espuma de lavanda", "Mel de acácia"],
    pairings: ["Harmoniza perfeitamente com: Vieira Grelhada"],
    story:
      "O whisky de malte encontra a acidez cítrica em perfeita harmonia. O nome 'Velvet' foi escolhido pela textura aveludada que a clara de ovo confere ao cocktail — uma sensação que combina perfeitamente com o ambiente do VELOURS.",
  },
];

export function getMenuItemBySlug(slug: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.slug === slug);
}
