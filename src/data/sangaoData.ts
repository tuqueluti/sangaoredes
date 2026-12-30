export type ProductCategory =
  | 'Todos'
  | 'Futevôlei & Vôlei'
  | 'Redes de Proteção'
  | 'Beach Tennis & Quadras'
  | 'Futebol & Basquete'
  | 'Postes & Manutenção'
  | 'Sob Medida';

export interface ProductMediaSlide {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
  label?: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  shortSubtitle: string;
  category: Exclude<ProductCategory, 'Todos'>;
  sportTags: string[];
  price: number | null;
  originalPrice?: number;
  discountLabel?: string;
  installments?: string;
  freeShipping?: boolean;
  badge?: string;
  soldCount?: string;
  rating?: { value: number; count: number };
  description: string;
  specs: string[];
  image: string;
  imageFit?: 'cover' | 'contain';
  media?: ProductMediaSlide[];
  channel: 'mercadolivre' | 'whatsapp';
  url: string;
  whatsappText: string;
  featured?: boolean;
  colorVariants?: number;
}

export const BRAND_LOGOS = [
  {
    id: 'sangao-redes',
    name: 'Sangão Redes Esportivas®',
    logo: '/images/logos/sangao-redes-branca-vermelha.png',
    role: 'Fábrica Matriz · Redes & Estruturas',
  },
  {
    id: 'futsangao',
    name: 'Futsangão®',
    logo: '/images/logos/futsangao-branca-vermelha.png',
    role: 'Kit Portátil Futevôlei & Vôlei',
  },
  {
    id: 'beachsangao',
    name: 'Beachsangão',
    logo: '/images/logos/beachsangao-branca-vermelha.png',
    role: 'Linha Beach Tennis & Arenas',
  },
  {
    id: 'pickleball',
    name: 'Sangão Pickleball',
    logo: '/images/logos/pickleball-branca-vermelha.png',
    role: 'Redes Personalizadas de Pickleball',
  },
] as const;

export const COMPANY_INFO = {
  brandName: 'Sangão Redes Esportivas',
  legalName: 'Sangão Redes Esportivas Ltda.',
  cnpj: '36.208.029/0001-00',
  foundedYear: 1996,
  presenceLabel: 'BRASIL + • Presença dentro e fora do país',
  /** Hierarquia Oficial de Assinaturas (Manual de Marca, Pág. 18) */
  slogan: 'A rede que conecta o esporte.',
  emotionalSignature: 'Conectando pessoas ao esporte.',
  commercialSignature: 'Seu lazer é nosso compromisso.',
  purpose: 'Movimentar pessoas através do esporte.',
  essence: 'Conectar pessoas através do esporte.',
  conceptDivider: 'Uma rede pode dividir uma quadra. Mas o esporte é o que conecta as pessoas.',
  positioning:
    'A Sangão é uma marca brasileira de redes esportivas que une qualidade, inovação e paixão pelo esporte para desenvolver produtos que conectam pessoas e tornam a experiência esportiva mais segura, resistente e duradoura.',
  mission:
    'Levar o esporte para todos os lugares, conectando pessoas, histórias e emoções por meio de redes que inspiram movimento e paixão.',
  vision:
    'Ser referência mundial em redes esportivas, reconhecida por unir qualidade, inovação e paixão pelo esporte.',
  heroHeadline: 'A REDE QUE CONECTA O ESPORTE.',
  heroSubtitle:
    'Desde 1996 em Araranguá/SC, desenvolvemos redes esportivas, redes de proteção, acessórios e estruturas resistentes para quadras, arenas, clubes, escolas, condomínios e espaços esportivos no Brasil e no exterior.',
  whatsappNumberDisplay: '+55 48 9946-8951',
  whatsappUrl: 'https://wa.me/554899468951',
  whatsappQuoteUrl:
    'https://wa.me/554899468951?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Sang%C3%A3o%20Redes%20e%20gostaria%20de%20um%20or%C3%A7amento.',
  email: 'sangaoredes.mkt@gmail.com',
  emailAdmin: 'sangaoredes.adm@gmail.com',
  city: 'Araranguá',
  state: 'SC',
  regionLabel: 'Desde 1996 · Araranguá, SC',
  streetAddress: 'Rua Enfermeira Sandra Helena da Silva, 1049',
  district: 'Jardim das Avenidas',
  postalCode: '88906-010',
  country: 'BR',
  geo: { lat: -28.9438, lng: -49.4936 },
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Sang%C3%A3o%20Redes%20Esportivas%2C%20Ararangu%C3%A1%20-%20SC&t=&z=15&ie=UTF8&output=embed',
  mapsDirectUrl:
    'https://maps.google.com/?q=Sang%C3%A3o%20Redes%20Esportivas,%20Ararangu%C3%A1%20-%20SC',
  mlStoreUrl:
    'https://www.mercadolivre.com.br/loja/sangao-redes-esportivas?official_store_id=332702',
  mlStoreId: '332702',
  mlFollowers: '+390 seguidores',
  mlLogoUrl: 'https://http2.mlstatic.com/D_NQ_NP_720903-MLA108502478887_032026-F.jpg',
  originStory:
    'A Sangão Redes Esportivas nasceu em 1996, em Araranguá (SC), movida pela paixão pelo esporte e pelo compromisso de desenvolver redes esportivas, telas de proteção, acessórios e estruturas resistentes, seguras e duradouras para quadras, campos, arenas, clubes, condomínios e escolas.',
  arenasPitch:
    'Estamos entre jogadores, amigos, famílias, arenas, clubes e federações dentro e fora do Brasil. Mais do que fabricar redes, participamos dos espaços onde o esporte ganha vida, pessoas se encontram e novas histórias começam.',
  mlAuthorityNote:
    'Atendimento direto de fábrica em Araranguá (SC) para projetos sob medida e envio para todo o Brasil pela nossa Loja Oficial certificada no Mercado Livre (#332702).',
} as const;

/** Cinco Valores Oficiais — Manual de Identidade de Marca (Página 11) */
export const BRAND_VALUES = [
  {
    title: 'Conexão',
    description:
      'Acreditamos no poder do esporte para aproximar pessoas, criar vínculos e transformar momentos em histórias.',
  },
  {
    title: 'Paixão',
    description:
      'Colocamos energia, dedicação e amor em tudo o que fazemos, porque o esporte deve ser vivido de verdade.',
  },
  {
    title: 'Qualidade',
    description:
      'Produtos resistentes, seguros e duradouros, porque confiança também faz parte do jogo.',
  },
  {
    title: 'Inovação',
    description:
      'Buscamos novas ideias, tecnologias e soluções para acompanhar a evolução de quem vive o esporte.',
  },
  {
    title: 'Espírito Esportivo',
    description:
      'Jogamos limpo. Valorizamos parceria, respeito, ética e união dentro e fora das quadras.',
  },
] as const;

/** Embaixador Oficial SHARK & Territórios de Campanha (Manual Páginas 30–36) */
export const SHARK_CAMPAIGNS = [
  {
    tag: '#DesafioDoShark',
    title: 'Desafio do Shark',
    description: 'Participação da comunidade através de vídeos, jogadas e desafios esportivos.',
  },
  {
    tag: '#TimeDoShark',
    title: 'Time do Shark',
    description:
      'Comunidade de atletas, arenas e parceiros reunidos em eventos, campeonatos e ações especiais.',
  },
  {
    tag: 'Pode jogar forte. Aqui a rede aguenta.',
    title: 'Rede que Aguenta o Jogo',
    description:
      'Demonstração real de resistência, acabamento e durabilidade em quadras de sol intenso e maresia.',
  },
] as const;

export const SPORT_GATEWAYS = [
  {
    id: 'futevolei',
    code: '01',
    name: 'Futevôlei',
    subtitle: 'Futsangão portátil, redes 4 faixas com proteção UV e Mikasa FT-5',
    categoryFilter: 'Futevôlei & Vôlei' as ProductCategory,
    image: '/images/produtos/futsangao-canva-real.jpg',
  },
  {
    id: 'beach-tennis',
    code: '02',
    name: 'Beach Tennis',
    subtitle: 'Redes oficiais, fitas 16x8m, raquetes e bolinhas Sangão',
    categoryFilter: 'Beach Tennis & Quadras' as ProductCategory,
    image: '/images/produtos/raquete-bt-sangao.jpg',
  },
  {
    id: 'protecao',
    code: '03',
    name: 'Contenção & Arenas',
    subtitle: 'Telas malha 4x4 e 5x5 fio 2mm e projetos sob medida',
    categoryFilter: 'Redes de Proteção' as ProductCategory,
    image: '/images/produtos/ml/redes-protecao-4x4-4x20-1.webp',
  },
  {
    id: 'postes-areia',
    code: '04',
    name: 'Postes & Manutenção',
    subtitle: 'Mastros Copa em aço epóxi, peneira, rodo com rodas e rastelo',
    categoryFilter: 'Postes & Manutenção' as ProductCategory,
    image: '/images/produtos/mastro-regulavel-arena.jpg',
  },
] as const;

export const FOUR_PILLARS = [
  {
    code: '01',
    title: 'Kits de Areia',
    summary:
      'Soluções móveis práticas como o Futsangão e os Mastros Reguláveis Copa, feitos para montagem rápida e ajuste preciso de altura em qualquer espaço.',
    tag: 'Portabilidade e ajuste',
  },
  {
    code: '02',
    title: 'Redes Oficiais',
    summary:
      'Fabricação no padrão oficial de 4 faixas impermeáveis de alta gramatura, costura reforçada e opção de cabo de aço de tensionamento rápido.',
    tag: 'Padrão de torneio',
  },
  {
    code: '03',
    title: 'Acabamento Real',
    summary:
      'Anilhas e ilhós de latão niquelado à prova de ferrugem, costura com fios de alta tenacidade e proteção UV no polietileno virgem.',
    tag: 'Resistência à maresia',
  },
  {
    code: '04',
    title: 'Arenas de Elite',
    summary:
      'Redes personalizadas com logomarcas e cores de patrocinadores sob medida, somadas a telas em polietileno virgem para contenção lateral e aérea.',
    tag: 'Projetos sob medida',
  },
] as const;

export const ENGINEERING_SPECS = [
  {
    metric: '+2 a 3 anos',
    metricLabel: 'Vida útil extra sob sol pleno',
    title: 'Proteção UV no fio',
    detail:
      'Proteção UV aditivada diretamente no polietileno virgem e nos filamentos contra radiação solar intensa, pensada para o clima do litoral catarinense.',
  },
  {
    metric: '100% Latão',
    metricLabel: 'Niquelado antimarítimo',
    title: 'Ilhós e argolas sem ferrugem',
    detail:
      'Argolas e ilhós produzidos com niquelamento em latão puro para impedir que a salinidade e a umidade oxidem os pontos de maior tensão da rede.',
  },
  {
    metric: 'Epóxi Curado',
    metricLabel: 'Cobertura eletrostática em pó',
    title: 'Estruturas em aço blindadas',
    detail:
      'Mastros, rastelos, pinos e sistemas de regulagem recebem pintura eletrostática em poliéster de cura, evitando descascamento, desbotamento e corrosão rápida.',
  },
  {
    metric: '3 a 6 meses',
    metricLabel: 'Garantia direta de fábrica',
    title: 'Garantia integral de reforço',
    detail:
      'Cobertura direta contra defeitos físicos de fabricação em cada linha tecida, costura industrial e solda, com suporte da matriz em Araranguá/SC.',
  },
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: 'futsangao-campeao',
    sku: 'SNG-FUTSANGAO-PRO',
    name: 'Redinha Futsangão Portátil para Futevôlei e Vôlei',
    shortSubtitle: 'Campeão de vendas • 6 variações de cor • Montagem em minutos',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Vôlei', 'Praia', 'Lazer'],
    price: 520,
    installments: '10x de R$ 52,00 sem juros',
    freeShipping: true,
    badge: 'Campeão de Vendas',
    rating: { value: 5.0, count: 1 },
    colorVariants: 6,
    description:
      'O kit portátil oficial da Sangão Redes para jogar futevôlei e vôlei em qualquer lugar. Leve, resistente e fácil de armar em areia, grama ou quintal, transformando qualquer espaço em quadra em poucos minutos.',
    specs: [
      'Kit portátil completo para futevôlei e vôlei recreativo ou treino',
      'Disponível em 6 variações de cor na Loja Oficial',
      'Rede com proteção UV e acabamento resistente à maresia',
      'Transporte compacto para praia, sítio, parque e arena',
    ],
    image: '/images/produtos/futsangao-real.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/futsangao-campeao-1.webp',
        alt: 'Redinha Futsangão no gramado — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/futsangao-real.jpg',
        alt: 'Kit portátil Futsangão montado com fita vermelha e bola FT-5',
        fit: 'cover',
        label: 'Foto Real',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/futsangao_1.jpg',
        alt: 'Futsangão armada em campo aberto',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/futsangao_3.jpg',
        alt: 'Detalhe de tensão da redinha Futsangão',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/hero-futevolei.mp4',
        poster: '/media/hero-poster.jpg',
        label: 'Vídeo em Jogo',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://produto.mercadolivre.com.br/MLB-5483916920-redinha-futsango-para-futevlei-_JM?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero informações e cores disponíveis da Redinha Futsangão.',
    featured: true,
  },
  {
    id: 'redes-protecao-4x4-4x20',
    sku: 'SNG-PROT-4X4-4X20',
    name: 'Redes de Proteção Malha 4x4 Quadra Esportiva (4m x 20m)',
    shortSubtitle: 'Contenção esportiva preta • Polietileno virgem com proteção UV',
    category: 'Redes de Proteção',
    sportTags: ['Futevôlei', 'Beach Tennis', 'Society', 'Poliesportiva'],
    price: 783.2,
    installments: '12x de R$ 75,74',
    freeShipping: true,
    badge: '+100 vendidos',
    soldCount: '+100 vendidos',
    description:
      'Tela de proteção esportiva em malha fechada 4x4 cm, ideal para retenção de bolas menores (beach tennis, tênis, futevôlei e futsal) em fechamentos laterais, fundos e coberturas de quadras.',
    specs: [
      'Medida pronta: 4 metros de altura x 20 metros de comprimento (80 m²)',
      'Malha 4x4 cm que bloqueia até bolinhas de beach tennis',
      'Polietileno virgem de alta densidade com proteção UV',
      'Cor preta de baixa interferência visual para jogadores e público',
    ],
    image: '/images/produtos/ml/redes-protecao-4x4-4x20-1.webp',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/redes-protecao-4x4-4x20-1.webp',
        alt: 'Rede de Proteção Malha 4x4 Quadra Esportiva — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/redes-protecao-4x4-real.jpg',
        alt: 'Tela de contenção malha 4x4 instalada em quadra de areia',
        fit: 'cover',
        label: 'Instalada',
      },
      {
        type: 'video',
        src: '/media/produtos/protecao-4x4.mp4',
        poster: '/media/produtos/protecao-4x4-poster.jpg',
        label: 'Vídeo Malha 4×4',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/redes-de-protecao-malha-4x4-quadra-esportiva/up/MLBU3952038824?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero orçamento da Rede de Proteção Malha 4x4 (4mx20m).',
    featured: true,
  },
  {
    id: 'rede-volei-futevolei-4faixas-preto',
    sku: 'SNG-RVF-4F-PRT',
    name: 'Rede de Vôlei e Futevôlei Simples Sangão (4 Faixas • Preto)',
    shortSubtitle: 'Modelo simples sem personalização • Lona impermeável e proteção UV',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Vôlei de Praia', 'Areia'],
    price: 299,
    installments: '6x de R$ 49,83 sem juros',
    freeShipping: true,
    badge: 'Linha Oficial',
    description:
      'Rede simples sem personalização com acabamento reforçado em 4 faixas de lona preta impermeável de alta gramatura, costura industrial de alta tenacidade e proteção UV. Compatível com cabo de aço para tensionamento firme.',
    specs: [
      'Modelo simples sem personalização em 4 faixas impermeáveis (cor preta)',
      'Polietileno virgem com proteção UV contra ressecamento solar',
      'Ilhós de latão niquelado preparados para clima litorâneo',
      'Opção de uso com cabo de aço de tensionamento rápido',
    ],
    image: '/images/produtos/ml/rede-volei-futevolei-4faixas-preto-1.webp',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rede-volei-futevolei-4faixas-preto-1.webp',
        alt: 'Rede de Vôlei e Futevôlei Simples Sangão Preta — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'video',
        src: '/media/hero-futevolei.mp4',
        poster: '/media/hero-poster.jpg',
        label: 'Vídeo na Arena',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rede-de-volei-e-futevolei-simples-sangao-cor-preto/p/MLB75316129?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, tenho interesse na Rede de Vôlei e Futevôlei Sangão cor Preta.',
    featured: true,
  },
  {
    id: 'poste-mastro-regulagem',
    sku: 'SNG-MASTRO-COPA',
    name: 'Poste Mastro Regulável Copa para Rede Esportiva',
    shortSubtitle: 'Trilho deslizante de altura • Aço com pintura epóxi',
    category: 'Postes & Manutenção',
    sportTags: ['Futevôlei', 'Vôlei', 'Beach Tennis', 'Arenas'],
    price: 1100,
    installments: '10x de R$ 110,00 sem juros',
    badge: 'Padrão Arena',
    description:
      'Postes robustos desenvolvidos para alternar rapidamente entre beach tennis (1,70m), futevôlei (2,20m) e vôlei (2,24m / 2,43m) através de trilho deslizante de regulagem em aço com pintura eletrostática epóxi.',
    specs: [
      'Sistema de trilho deslizante para ajuste rápido das alturas oficiais',
      'Estrutura em aço tratado com pintura eletrostática em pó epóxi',
      'Alta resistência contra maresia, chuva e exposição contínua ao sol',
      'Ideal para arenas multiuso de beach tennis, futevôlei e vôlei',
    ],
    image: '/images/produtos/mastro-regulavel-arena.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/poste-mastro-regulagem-1.webp',
        alt: 'Poste Mastro Regulável Copa — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/regulagem_1.jpg',
        alt: 'Sistema deslizante de regulagem de altura',
        fit: 'cover',
        label: 'Sistema',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/regulagem_dji_31.jpg',
        alt: 'Poste mastro instalado em arena de areia',
        fit: 'cover',
        label: 'Na Arena',
      },
      {
        type: 'video',
        src: '/media/produtos/redes-story.mp4',
        poster: '/media/produtos/redes-story-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/poste-mastro-para-regulagem-de-rede-esportiva/up/MLBU4498645081?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, gostaria de orçamento para o Poste Mastro Regulável Copa em Aço.',
    featured: true,
  },
  {
    id: 'fita-demarcacao-16x8',
    sku: 'SNG-FITA-16X8',
    name: 'Fita de Demarcação Oficial 16x8m (Areia)',
    shortSubtitle: 'Polipropileno alta tenacidade • Ilhós de latão e pinos metálicos',
    category: 'Beach Tennis & Quadras',
    sportTags: ['Beach Tennis', 'Vôlei de Praia', 'Futevôlei'],
    price: 220,
    installments: '6x de R$ 36,67 sem juros',
    freeShipping: true,
    badge: 'Medida Oficial',
    description:
      'Fita oficial de demarcação 16m x 8m para quadras de beach tennis, vôlei de praia e futevôlei. Produzida em polipropileno virgem de alta tenacidade com ilhós niquelados antiferrugem e pinos metálicos inclusos.',
    specs: [
      'Medida oficial 16m x 8m para esportes de areia',
      'Polipropileno de alta tenacidade com proteção UV',
      'Ilhós de latão niquelado antimarítimo e pinos metálicos inclusos',
    ],
    image: '/images/produtos/fita-16x8-pinos.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/fita-demarcacao-16x8-1.webp',
        alt: 'Fita de Demarcação 16x8m com pinos — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/fita-16x8-pinos.jpg',
        alt: 'Fita de demarcação 16x8m estendida na areia',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/fita_simples_2128.jpg',
        alt: 'Detalhe de ilhós e fixação da fita',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/fita-demarcacao.mp4',
        poster: '/media/produtos/fita-demarcacao-poster.jpg',
        label: 'Vídeo do Produto',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://produto.mercadolivre.com.br/MLB-4068166425-fita-de-demarcaco-16x8-sango-redes-esportivas-_JM?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero orçamento da Fita de Demarcação 16x8m.',
    featured: true,
  },
  {
    id: 'fita-demarcacao-18x9',
    sku: 'SNG-FITA-18X9',
    name: 'Fita de Demarcação 18x9m Multiesportes Preta',
    shortSubtitle: 'Futevôlei oficial • Alta visibilidade na areia clara',
    category: 'Beach Tennis & Quadras',
    sportTags: ['Futevôlei', 'Vôlei', 'Multiesportes'],
    price: 170,
    installments: '5x de R$ 34,00 sem juros',
    description:
      'Fita de demarcação no formato oficial 18m x 9m para futevôlei e vôlei multiesportes. Acabamento preto nítido sobre a areia com identificação oficial Sangão e fixação firme nos cantos.',
    specs: [
      'Dimensão 18m x 9m padrão futevôlei oficial',
      'Trama reforçada em polipropileno com proteção UV',
      'Fácil montagem e enrolamento após o jogo',
    ],
    image: '/images/produtos/fita-18x9-preta.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/fita-demarcacao-18x9-1.webp',
        alt: 'Fita de Demarcação 18x9m Preta — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/fita-18x9-preta.jpg',
        alt: 'Fita de demarcação 18x9m na quadra de futevôlei',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/fita_pers_3421.jpg',
        alt: 'Fita Sangão instalada na areia',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/fita-demarcacao.mp4',
        poster: '/media/produtos/fita-demarcacao-poster.jpg',
        label: 'Vídeo do Produto',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/fita-de-demarcacao-18x9-multiesportes-sangao-redes-esportiva/up/MLBU4047855436?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero orçamento da Fita de Demarcação 18x9m.',
    featured: true,
  },
  {
    id: 'rede-protecao-5x5-fio2mm',
    sku: 'SNG-PROT-5X5-2MM',
    name: 'Rede de Proteção Malha 5x5 Fio 2mm Preta (2m x 20m)',
    shortSubtitle: 'Fio 2mm reforçado • Fechamento lateral e fundo de quadra',
    category: 'Redes de Proteção',
    sportTags: ['Proteção', 'Quadra', 'Futevôlei', 'Futebol'],
    price: 526,
    installments: '10x de R$ 52,60 sem juros',
    freeShipping: true,
    badge: '10x sem juros',
    description:
      'Rede de proteção confeccionada em fio 2mm com malha 5x5 cm e proteção UV. Combina leveza estrutural e firmeza ao impacto contínuo de bolas em quadras esportivas.',
    specs: [
      'Malha 5x5 cm em fio 2mm de polietileno virgem',
      'Dimensão 2m x 20m na cor preta',
      'Proteção UV para uso externo prolongado',
      'Ideal para laterais, divisórias entre quadras e contenção',
    ],
    image: '/images/produtos/ml/rede-protecao-5x5-fio2mm-1.webp',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rede-protecao-5x5-fio2mm-1.webp',
        alt: 'Rede de Proteção Malha 5x5 Fio 2mm Preta — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/ml/redes-protecao-4x4-4x20-1.webp',
        alt: 'Rede de proteção aplicada em fechamento de quadra',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'video',
        src: '/media/produtos/protecao-geral.mp4',
        poster: '/media/produtos/protecao-geral-poster.jpg',
        label: 'Vídeo do Produto',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rede-de-protecao-malha-5x5-fio-2mm/up/MLBU5644211172?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero orçamento da Rede de Proteção Malha 5x5 Fio 2mm.',
    featured: true,
  },
  {
    id: 'rodo-nivelador-rodas',
    sku: 'SNG-RODO-RODAS',
    name: 'Rodo Nivelador com Rodas para Quadra de Areia',
    shortSubtitle: 'Nivelamento uniforme sem esforço • Uso profissional em arenas',
    category: 'Postes & Manutenção',
    sportTags: ['Manutenção', 'Arenas', 'Beach Tennis'],
    price: 699.9,
    installments: '10x de R$ 69,99 sem juros',
    description:
      'Rodo nivelador de areia equipado com rodas de apoio para nivelamento uniforme e ágil de grandes áreas entre partidas e torneios, diminuindo a fadiga da equipe de manutenção.',
    specs: [
      'Sistema com rodas largas para deslize firme na areia fofa',
      'Acabamento em pintura eletrostática epóxi antiferrugem',
      'Desenvolvido para rotina de arenas comerciais e clubes',
    ],
    image: '/images/produtos/rodo-rodas-areia.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rodo-nivelador-rodas-1.webp',
        alt: 'Rodo Nivelador com Rodas — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/rodo_rodas_1932.jpg',
        alt: 'Rodo nivelador com rodas sobre areia',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/rodo_rodas_1935.jpg',
        alt: 'Detalhe das rodas e lâmina niveladora',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/rodo-areia.mp4',
        poster: '/media/produtos/rodo-areia-poster.jpg',
        label: 'Vídeo na Areia',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rodo-nivelador-com-rodas-p-quadra-de-areia/up/MLBU4211643888?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero orçamento do Rodo Nivelador com Rodas para Areia.',
    featured: true,
  },
  {
    id: 'rastelo-nivelador-profissional',
    sku: 'SNG-RASTELO-PRO',
    name: 'Rastelo Nivelador Profissional Sangão Redes',
    shortSubtitle: 'Liga de aço leve • Pintura epóxi resistente ao sol e maresia',
    category: 'Postes & Manutenção',
    sportTags: ['Manutenção', 'Areia', 'Futevôlei', 'Beach Tennis'],
    price: 492,
    installments: '9x de R$ 54,67 sem juros',
    description:
      'Preparador e limpador robusto de areia em liga de aço leve com pintura eletrostática epóxi de longa durabilidade sob sol intenso e maresia. Destaque da linha de manutenção Sangão.',
    specs: [
      'Liga de aço leve de alta resistência mecânica',
      'Pintura epóxi contra oxidação e exposição marítima',
      'Dentes calibrados para descompactar e nivelar a quadra',
    ],
    image: '/images/produtos/rastelo-areia-real.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rastelo-nivelador-profissional-1.webp',
        alt: 'Rastelo Nivelador Profissional — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/rastelo_1789.jpg',
        alt: 'Rastelo nivelador Sangão em ação na areia',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/rastelo_1791.jpg',
        alt: 'Detalhe dos dentes do rastelo nivelador',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/rodo-areia.mp4',
        poster: '/media/produtos/rodo-areia-poster.jpg',
        label: 'Vídeo Manutenção',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rastelo-nivelador-sangao-redes-esportivas/up/MLBU3854650748?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero informações do Rastelo Nivelador Profissional.',
  },
  {
    id: 'peneira-coletora-areia',
    sku: 'SNG-PENEIRA-AREIA',
    name: 'Peneira Coletora de Resíduos para Quadra de Areia',
    shortSubtitle: '+50 vendidos • Limpeza rápida de pedras, folhas e detritos',
    category: 'Postes & Manutenção',
    sportTags: ['Manutenção', 'Arena de Areia', 'Beach Tennis', 'Futevôlei'],
    price: 600,
    installments: '10x de R$ 60,00 sem juros',
    freeShipping: true,
    badge: '+50 vendidos',
    soldCount: '+50 vendidos',
    description:
      'Equipamento essencial para manutenção profissional de arenas de beach tennis, futevôlei e vôlei de praia. Filtra pedrinhas, folhas, tampinhas e resíduos mantendo a areia macia e segura para atletas descalços.',
    specs: [
      'Estrutura em aço leve com pintura eletrostática epóxi',
      'Coleta contínua de resíduos sem remover areia limpa',
      'Reduz o tempo de preparo diário das quadras',
    ],
    image: '/images/produtos/peneira-areia-real.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/peneira-coletora-areia-1.webp',
        alt: 'Peneira Coletora de Resíduos para Areia — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/peneira_rodo_14.jpg',
        alt: 'Peneira coletora operando na quadra de areia',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/rodo_peneira_23.jpg',
        alt: 'Limpeza de resíduos na arena',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/rodo-areia.mp4',
        poster: '/media/produtos/rodo-areia-poster.jpg',
        label: 'Vídeo Manutenção',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/peneira-coletora-de-residuos-para-areia/up/MLBU3842303969?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero informações da Peneira Coletora de Resíduos para Areia.',
  },
  {
    id: 'kit-10-bolinhas-beach-tennis',
    sku: 'SNG-BT-BOLAS10',
    name: 'Kit com 10 Bolinhas de Beach Tennis Sangão',
    shortSubtitle: 'Stage 2 baixa pressão • Alta visibilidade laranja/verde na areia',
    category: 'Beach Tennis & Quadras',
    sportTags: ['Beach Tennis', 'Treino', 'Arenas'],
    price: 140,
    freeShipping: true,
    description:
      'Kit com 10 bolinhas oficiais de beach tennis com selo Sangão, calibradas para quadras de areia em aulas, treinos e jogos competitivos.',
    specs: [
      'Pacote com 10 unidades de alta visibilidade na areia',
      'Quique calibrado Stage 2 para beach tennis',
      'Frete grátis na Loja Oficial Mercado Livre',
    ],
    image: '/images/produtos/bolinha-bt-sangao.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/kit-10-bolinhas-beach-tennis-1.webp',
        alt: 'Kit 10 Bolinhas Beach Tennis Sangão — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/bola_bt_1.jpg',
        alt: 'Bolinhas de Beach Tennis Sangão na areia',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/bola_bt_2.jpg',
        alt: 'Detalhe do feltro Stage 2 Sangão',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/bolinhas-bt.mp4',
        poster: '/media/produtos/bolinhas-bt-poster.jpg',
        label: 'Vídeo do Produto',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/kit-com-10-bolinhas-de-beach-tennis-cor-laranja/p/MLB67669201?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, tenho interesse no Kit com 10 Bolinhas de Beach Tennis.',
  },
  {
    id: 'aro-basquete-rede-brinde',
    sku: 'SNG-BASQ-ARO',
    name: 'Aro e Tabela de Basquete + Rede de Brinde',
    shortSubtitle: '25% OFF na Loja Oficial • Aço reforçado com rede inclusa',
    category: 'Futebol & Basquete',
    sportTags: ['Basquete', 'Lazer', 'Quadra'],
    price: 150,
    originalPrice: 200,
    discountLabel: '25% OFF',
    freeShipping: true,
    badge: '25% OFF',
    description:
      'Aro de basquete resistente com pintura protetiva e rede esportiva de polietileno de brinde. Ideal para quadras residenciais, escolas, condomínios e áreas de lazer.',
    specs: [
      'Aro metálico reforçado pronto para fixação em tabela ou parede',
      'Acompanha rede de basquete Sangão de brinde',
      '25% de desconto direto na Loja Oficial Mercado Livre',
    ],
    image: '/images/produtos/aro-basquete-laranja.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/aro-basquete-laranja.jpg',
        alt: 'Aro e tabela de basquete em altura oficial com rede branca Sangão',
        fit: 'cover',
        label: 'Proporção Oficial',
      },
      {
        type: 'image',
        src: '/images/produtos/ml/aro-basquete-rede-brinde-1.webp',
        alt: 'Aro de Basquete + Rede de Brinde — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/basquete_1.jpg',
        alt: 'Tabela e rede de basquete instalada na quadra',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/basquete_2.jpg',
        alt: 'Detalhe da rede branca trançada de basquete',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/redes-story.mp4',
        poster: '/media/produtos/redes-story-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/aro-de-basquete-rede-de-brinde/up/MLBU5157105032?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, tenho interesse no Aro de Basquete + Rede de Brinde.',
  },
  {
    id: 'bola-mikasa-ft5-futevolei',
    sku: 'SNG-BOLA-FT5',
    name: 'Bola Oficial Mikasa FT-5 Futevôlei (Amarela / Branca)',
    shortSubtitle: 'Padrão oficial de torneios • Disponível no catálogo de fábrica',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Areia', 'Oficial'],
    price: null,
    badge: 'Oficial FT-5',
    description:
      'A bola mais respeitada nas arenas de futevôlei do Brasil, disponível nas versões amarela e branca no estoque oficial da Sangão Redes para equipar sua arena ou kit completo.',
    specs: [
      'Construção vulcanizada de 32 gomos com alta durabilidade na areia',
      'Opções oficiais Amarela e Branca',
      'Condições especiais para combos com rede, fita e mastro',
    ],
    image: '/images/produtos/bola-mikasa-ft5.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/bola-mikasa-ft5.jpg',
        alt: 'Bola oficial Mikasa FT-5 de futevôlei',
        fit: 'cover',
        label: 'Foto Real',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/bola_mikasa_ft5_1.jpg',
        alt: 'Bola Mikasa FT-5 na areia',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/bola_mikasa_ft5_2.jpg',
        alt: 'Detalhe dos gomos vulcanizados Mikasa FT-5',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/hero-futevolei.mp4',
        poster: '/media/hero-poster.jpg',
        label: 'Vídeo em Jogo',
      },
    ],
    channel: 'whatsapp',
    url: 'https://wa.me/554899468951?text=Ol%C3%A1%2C%20quero%20consultar%20a%20Bola%20Mikasa%20FT-5%20de%20Futev%C3%B4lei!',
    whatsappText: 'Olá, quero consultar a Bola Mikasa FT-5 de Futevôlei!',
  },
  {
    id: 'raquete-beach-tennis-sangao',
    sku: 'SNG-RAQUETE-BT',
    name: 'Raquete de Beach Tennis Sangão Redes',
    shortSubtitle: 'Linha oficial de areia • Leveza e controle de impacto',
    category: 'Beach Tennis & Quadras',
    sportTags: ['Beach Tennis', 'Arenas', 'Locação'],
    price: null,
    badge: 'Linha Oficial',
    description:
      'Raquete oficial Sangão desenvolvida para uso intenso em quadras de areia, aulas de iniciação, locação em arenas e jogos recreativos.',
    specs: [
      'Face texturizada com furação equilibrada para controle',
      'Durabilidade real para uso recorrente em arenas, aulas e pousadas',
      'Consulte lotes para locação e combos com rede e bolinhas',
    ],
    image: '/images/produtos/raquete-bt-sangao.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/raquete-bt-sangao.jpg',
        alt: 'Raquete de Beach Tennis Sangão Redes',
        fit: 'cover',
        label: 'Foto Real',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/raquete_1.jpg',
        alt: 'Detalhe da face e furação da raquete Sangão',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/raquete-bt.mp4',
        poster: '/media/produtos/raquete-bt-poster.jpg',
        label: 'Vídeo do Produto',
      },
    ],
    channel: 'whatsapp',
    url: 'https://wa.me/554899468951?text=Ol%C3%A1%2C%20quero%20consultar%20a%20Raquete%20de%20Beach%20Tennis%20Sang%C3%A3o!',
    whatsappText: 'Olá, quero consultar a Raquete de Beach Tennis Sangão!',
  },
  {
    id: 'rede-volei-futevolei-amarelo',
    sku: 'SNG-RVF-AMA',
    name: 'Rede de Vôlei e Futevôlei Sangão (Cor Amarelo)',
    shortSubtitle: 'Alta visibilidade na areia • 6x sem juros',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Vôlei de Praia'],
    price: 299,
    installments: '6x de R$ 49,83 sem juros',
    freeShipping: true,
    description:
      'Versão em amarelo de alto contraste da rede de vôlei e futevôlei Sangão, oferecendo leitura imediata da borda superior em jogos noturnos com refletores ou sob sol forte.',
    specs: [
      'Faixas amarelas impermeáveis com costura reforçada',
      'Proteção UV para arenas abertas e praias',
      'Alta resistência ao impacto e à tensão constante',
    ],
    image: '/images/produtos/rede-volei-futevolei-amarelo.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rede-volei-futevolei-amarelo-1.webp',
        alt: 'Rede de Vôlei e Futevôlei Amarela — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/rede-volei-futevolei-amarelo.jpg',
        alt: 'Rede amarela Sangão em quadra de areia',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'video',
        src: '/media/produtos/redes-story.mp4',
        poster: '/media/produtos/redes-story-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rede-de-volei-e-futevolei-simples-sangao-cor-amarelo/p/MLB74227205?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, tenho interesse na Rede de Vôlei e Futevôlei Sangão cor Amarela.',
  },
  {
    id: 'rede-volei-futevolei-verde',
    sku: 'SNG-RVF-VRD',
    name: 'Rede de Vôlei e Futevôlei Sangão (Cor Verde)',
    shortSubtitle: 'Acabamento de fábrica • Proteção UV e maresia',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Vôlei de Praia'],
    price: 299,
    installments: '6x de R$ 49,83 sem juros',
    freeShipping: true,
    description:
      'Rede esportiva Sangão com faixas na cor verde, costurada com fios de alta tenacidade e proteção UV para clubes, condomínios, pousadas e arenas de areia.',
    specs: [
      'Faixas impermeáveis na cor verde com costura de alta tenacidade',
      'Proteção UV direta na matéria-prima do fio',
      'Envio direto da fábrica com frete grátis pelo Mercado Livre',
    ],
    image: '/images/produtos/rede-volei-futevolei-verde.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rede-volei-futevolei-verde-1.webp',
        alt: 'Rede de Vôlei e Futevôlei Verde — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/rede-volei-futevolei-verde.jpg',
        alt: 'Rede verde Sangão tensionada na areia',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'video',
        src: '/media/produtos/redes-story.mp4',
        poster: '/media/produtos/redes-story-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rede-de-volei-e-futevolei-simples-sangao-cor-verde/p/MLB74434333?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, tenho interesse na Rede de Vôlei e Futevôlei Sangão cor Verde.',
  },
  {
    id: 'poste-mastro-catraca-volei',
    sku: 'SNG-MASTRO-CATRACA',
    name: 'Poste Mastro Vôlei Voleibol com Catraca Simples',
    shortSubtitle: 'Tensionamento mecânico profissional • Estrutura pesada',
    category: 'Postes & Manutenção',
    sportTags: ['Vôlei', 'Voleibol', 'Ginásio', 'Arena'],
    price: 2752,
    installments: '10x de R$ 275,30 sem juros',
    description:
      'Conjunto de postes oficiais para voleibol equipados com catraca de tensionamento mecânico, entregando esticamento firme da faixa superior para quadras oficiais, clubes e escolas.',
    specs: [
      'Catraca mecânica integrada para tensionamento de cabo de aço',
      'Pintura eletrostática epóxi de alta durabilidade',
      'Fabricação estrutural robusta para uso diário intensivo',
    ],
    image: '/images/produtos/mastro-duplo-arena.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/poste-mastro-catraca-volei-1.webp',
        alt: 'Poste Mastro Vôlei com Catraca Simples — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/mastro-duplo-arena.jpg',
        alt: 'Conjunto de postes com catraca em quadra',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/regulagem_com_mastro.jpg',
        alt: 'Detalhe estrutural do mastro Sangão',
        fit: 'cover',
        label: 'Detalhe',
      },
      {
        type: 'video',
        src: '/media/produtos/redes-story.mp4',
        poster: '/media/produtos/redes-story-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/poste-mastro-volei-voleibol-com-catraca-simples/up/MLBU4518390450?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero informações do Poste Mastro Vôlei com Catraca Simples.',
  },
  {
    id: 'par-rede-futsal-fio4mm',
    sku: 'SNG-FUTSAL-4MM',
    name: 'Par de Redes de Futsal Malha 12x12 Fio 4mm Polietileno',
    shortSubtitle: 'Fio grosso 4mm • Alta absorção de chutes fortes',
    category: 'Futebol & Basquete',
    sportTags: ['Futsal', 'Futebol', 'Quadra Poliesportiva'],
    price: 285,
    installments: '6x de R$ 47,50 sem juros',
    freeShipping: true,
    description:
      'Par de redes para traves de futsal produzidas em fio 4mm de polietileno virgem branco, malha 12x12 cm com proteção UV para ginásios cobertos e quadras externas.',
    specs: [
      'Par completo (2 redes) para traves de futsal padrão',
      'Fio grosso 4mm em polietileno virgem de alta resistência',
      'Malha 12x12 cm na cor branca com proteção UV',
    ],
    image: '/images/produtos/par-rede-futsal-4mm.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/par-rede-futsal-fio4mm-1.webp',
        alt: 'Par de Redes Futsal Malha 12x12 Fio 4mm — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/par-rede-futsal-4mm.jpg',
        alt: 'Rede de futsal fio 4mm instalada na trave',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'video',
        src: '/media/produtos/redes-story.mp4',
        poster: '/media/produtos/redes-story-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/par-de-rede-futsal-malha-12x12-fio-4mm-polietileno/up/MLBU4034226659?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero orçamento do Par de Redes de Futsal Fio 4mm.',
  },
  {
    id: 'mini-traves-gol-par',
    sku: 'SNG-MINITRAVE-PAR',
    name: 'Mini Traves de Gol (Par) com Rede Sangão',
    shortSubtitle: 'Treino técnico, golzinho e recreação • Acabamento preto',
    category: 'Futebol & Basquete',
    sportTags: ['Futebol', 'Society', 'Treino', 'Recreação'],
    price: 499.9,
    installments: '9x de R$ 55,54 sem juros',
    freeShipping: true,
    description:
      'Par de mini traves de gol resistentes acompanhadas de redes de polietileno Sangão. Ideais para treinos de precisão, escolinhas, gramados e quadras de areia.',
    specs: [
      'Conjunto com 2 mini traves + redes inclusas',
      'Estrutura metálica com pintura resistente ao tempo',
      'Estabilidade firme em grama, piso ou areia',
    ],
    image: '/images/produtos/mini-traves-gol-preto.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/mini-traves-gol-par-1.webp',
        alt: 'Mini Traves de Gol Par (Branca) — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/ml/mini-traves-gol-par-2.webp',
        alt: 'Mini Traves de Gol Par (Preta) — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre 2',
      },
      {
        type: 'image',
        src: '/images/produtos/mini-traves-gol-preto.jpg',
        alt: 'Mini traves Sangão no gramado',
        fit: 'cover',
        label: 'Em Campo',
      },
      {
        type: 'video',
        src: '/media/produtos/mini-traves.mp4',
        poster: '/media/produtos/mini-traves-poster.jpg',
        label: 'Vídeo do Produto',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/mini-traves-de-gol-par/p/MLB74008134?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero orçamento do Par de Mini Traves de Gol.',
  },
  {
    id: 'par-antenas-fibra-vidro',
    sku: 'SNG-ANTENA-FV',
    name: 'Par de Antenas Oficiais em Fibra de Vidro (Vôlei / Futevôlei)',
    shortSubtitle: 'Flexíveis e resistentes • Acompanha capas de fixação rápida',
    category: 'Beach Tennis & Quadras',
    sportTags: ['Futevôlei', 'Vôlei de Praia', 'Torneios'],
    price: 145,
    description:
      'Par de antenas oficiais flexíveis para delimitação aérea da rede em jogos e torneios de vôlei e futevôlei. Confeccionadas em fibra de vidro de alta resistência com capas protetoras de encaixe rápido.',
    specs: [
      'Par completo em fibra de vidro flexível oficial',
      'Capas protetoras de fixação rápida compatíveis com qualquer rede',
      'Pintura contrastante de fácil visualização para arbitragem',
    ],
    image: '/images/produtos/par-antenas-fibra-vidro.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/par-antenas-fibra-vidro-1.webp',
        alt: 'Par de Antenas Fibra de Vidro — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/par-antenas-fibra-vidro.jpg',
        alt: 'Antenas oficiais fixadas na rede',
        fit: 'cover',
        label: 'Em Quadra',
      },
      {
        type: 'video',
        src: '/media/hero-futevolei.mp4',
        poster: '/media/hero-poster.jpg',
        label: 'Vídeo em Quadra',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/par-de-antenas-para-volei-e-futevolei-fibra-de-vidro/up/MLBU3188945843?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, tenho interesse no Par de Antenas de Fibra de Vidro.',
  },
  {
    id: 'rede-futevolei-7m-malha10x10',
    sku: 'SNG-RFV-700',
    name: 'Rede de Futevôlei Oficial 7,00m x 0,80m Malha 10x10',
    shortSubtitle: 'Comprimento 7 metros • Malha 10x10 branca com proteção UV',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Areia'],
    price: 105,
    freeShipping: true,
    description:
      'Rede de futevôlei de 7,00m de comprimento por 80cm de altura em malha 10x10 cm, leve, prática e com proteção UV para uso em praias, condomínios e quadras compactas.',
    specs: [
      'Medidas: 7,00m (comprimento) x 0,80m (altura)',
      'Malha 10x10 cm na cor branca em polietileno com proteção UV',
      'Frete grátis pela Loja Oficial Sangão',
    ],
    image: '/images/produtos/rede-futevolei-7m-branca.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rede-futevolei-7m-malha10x10-1.webp',
        alt: 'Rede Futevôlei 7m Malha 10x10 — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/rede-futevolei-7m-branca.jpg',
        alt: 'Rede de futevôlei branca 7m na areia',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'video',
        src: '/media/hero-futevolei.mp4',
        poster: '/media/hero-poster.jpg',
        label: 'Vídeo em Jogo',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rede-de-futevolei-oficial-700-comp-x-80alt-malha-10x10/up/MLBU5871852834?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero informações da Rede de Futevôlei 7,00m x 0,80m.',
  },
  {
    id: 'rede-futevolei-6m-malha10x10',
    sku: 'SNG-RFV-600',
    name: 'Rede de Futevôlei Oficial 6,00m x 0,80m Malha 10x10',
    shortSubtitle: 'Comprimento 6 metros • Ideal para espaços reduzidos',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Praia', 'Quintal'],
    price: 90,
    freeShipping: true,
    description:
      'Rede de futevôlei 6,00m x 0,80m em malha 10x10 cm de polietileno virgem branco com proteção UV. Tamanho sob medida para quadras residenciais e áreas de lazer.',
    specs: [
      'Medidas: 6,00m (comprimento) x 0,80m (altura)',
      'Malha 10x10 cm branca com proteção UV',
      'Fácil de tensionar e transportar',
    ],
    image: '/images/produtos/rede-futevolei-6m-branca.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rede-futevolei-6m-malha10x10-1.webp',
        alt: 'Rede Futevôlei 6m Malha 10x10 — foto oficial Mercado Livre',
        fit: 'contain',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/rede-futevolei-6m-branca.jpg',
        alt: 'Rede de futevôlei branca 6m instalada',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'video',
        src: '/media/hero-futevolei.mp4',
        poster: '/media/hero-poster.jpg',
        label: 'Vídeo em Jogo',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rede-de-futevolei-oficial-600-comp-x-80alt-malha-10x10/up/MLBU5487408051?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero informações da Rede de Futevôlei 6,00m x 0,80m.',
  },
  {
    id: 'rede-futevolei-5m-malha10x10',
    sku: 'SNG-RFV-500',
    name: 'Rede de Futevôlei Oficial 5,00m x 0,80m Malha 10x10',
    shortSubtitle: 'Comprimento 5 metros • Leve e resistente ao sol',
    category: 'Futevôlei & Vôlei',
    sportTags: ['Futevôlei', 'Lazer'],
    price: 75,
    freeShipping: true,
    description:
      'Rede compacta de futevôlei 5,00m x 0,80m em malha 10x10 cm branca. A porta de entrada mais prática para treinos de controle de bola e lazer em espaços menores.',
    specs: [
      'Medidas: 5,00m (comprimento) x 0,80m (altura)',
      'Malha 10x10 cm em polietileno com proteção UV',
      'Preço direto de fábrica na Loja Oficial',
    ],
    image: '/images/produtos/rede-futevolei-5m-branca.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/rede-futevolei-5m-malha10x10-1.webp',
        alt: 'Rede Futevôlei 5m Malha 10x10 — foto oficial Mercado Livre',
        fit: 'cover',
        label: 'Foto Mercado Livre',
      },
      {
        type: 'image',
        src: '/images/produtos/rede-futevolei-5m-branca.jpg',
        alt: 'Rede de futevôlei 5m na areia',
        fit: 'cover',
        label: 'Na Areia',
      },
      {
        type: 'video',
        src: '/media/hero-futevolei.mp4',
        poster: '/media/hero-poster.jpg',
        label: 'Vídeo em Jogo',
      },
    ],
    channel: 'mercadolivre',
    url: 'https://www.mercadolivre.com.br/rede-de-futevolei-oficial-500-comp-x-80alt-malha-10x10/up/MLBU5818467015?pdp_filters=official_store%3A332702',
    whatsappText: 'Olá, quero informações da Rede de Futevôlei 5,00m x 0,80m.',
  },
  {
    id: 'redes-esportivas-personalizadas',
    sku: 'SNG-SOBMEDIDA-LOGO',
    name: 'Redes Esportivas Personalizadas com Logomarca',
    shortSubtitle: 'Foto real de entrega • Cores da sua arena ou patrocinador',
    category: 'Sob Medida',
    sportTags: ['Arenas', 'Torneios', 'Patrocinadores', 'Personalizado'],
    price: null,
    badge: 'Sob Medida',
    description:
      'Exclusividade para sua arena, clube ou campeonato. Fabricação sob medida com aplicação de logomarcas em alta definição e faixas nas cores oficiais do seu evento ou patrocinador.',
    specs: [
      'Inserção de logomarcas e identidade visual nas 4 faixas impermeáveis',
      'Acabamento em costura industrial de alta tenacidade',
      'Atendimento a federações, torneios e arenas em todo o Brasil',
    ],
    image: '/images/produtos/rede-personalizada-real.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/rede-personalizada-real.jpg',
        alt: 'Rede esportiva personalizada entregue para arena',
        fit: 'cover',
        label: 'Foto Real',
      },
      {
        type: 'image',
        src: '/images/produtos/gallery/rede_jogo_2095.jpg',
        alt: 'Detalhe de impressão e costura da faixa personalizada',
        fit: 'cover',
        label: 'Acabamento',
      },
      {
        type: 'video',
        src: '/media/sangao-30-anos.mp4',
        poster: '/media/sangao-30-anos-poster.jpg',
        label: 'Vídeo 30 Anos',
      },
    ],
    channel: 'whatsapp',
    url: 'https://wa.me/554899468951?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20para%20Redes%20Esportivas%20Personalizadas!',
    whatsappText: 'Olá, gostaria de um orçamento para Redes Esportivas Personalizadas!',
    featured: true,
  },
  {
    id: 'redes-protecao-sob-medida',
    sku: 'SNG-SOBMEDIDA-PROT',
    name: 'Redes de Proteção Sob Medida para Arenas e Quadras',
    shortSubtitle: 'Lateral, fundo e cobertura aérea • Projeto direto da fábrica',
    category: 'Sob Medida',
    sportTags: ['Proteção', 'Arenas', 'Society', 'Beach Tennis', 'Futevôlei'],
    price: null,
    badge: 'Sob Medida',
    description:
      'Redes de contenção de altíssima resistência produzidas sob medida em polietileno virgem de alta densidade com proteção UV para fechamento lateral, fundos e teto de quadras esportivas.',
    specs: [
      'Corte e acabamento exatos para o projeto arquitetônico da sua arena',
      'Opções de malha 4x4, 5x5, 10x10 e 12x12 conforme a modalidade',
      'Fios virgens de alta tenacidade com proteção UV contra impacto e maresia',
      'Consultoria técnica e orçamento direto pela fábrica em Araranguá/SC',
    ],
    image: '/images/produtos/ml/redes-protecao-4x4-4x20-1.webp',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/ml/redes-protecao-4x4-4x20-1.webp',
        alt: 'Rede de contenção sob medida para quadras e arenas',
        fit: 'cover',
        label: 'Foto Real',
      },
      {
        type: 'image',
        src: '/images/produtos/redes-protecao-4x4-real.jpg',
        alt: 'Fechamento de quadra de areia com malha preta Sangão',
        fit: 'cover',
        label: 'Em Arena',
      },
      {
        type: 'video',
        src: '/media/produtos/protecao-geral.mp4',
        poster: '/media/produtos/protecao-geral-poster.jpg',
        label: 'Vídeo Contenção',
      },
    ],
    channel: 'whatsapp',
    url: 'https://wa.me/554899468951?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20para%20Redes%20de%20Prote%C3%A7%C3%A3o%20para%20Arenas%20e%20Quadras!',
    whatsappText:
      'Olá, gostaria de um orçamento para Redes de Proteção Sob Medida para Arenas e Quadras!',
  },
  {
    id: 'rede-pickleball-oficial',
    sku: 'SNG-PICKLE-PRO',
    name: 'Rede de Pickleball Personalizada Oficial',
    shortSubtitle: 'Personalizada com logo da sua arena • Estrutura portátil com rodízios ou fixa',
    category: 'Sob Medida',
    sportTags: ['Pickleball', 'Personalizada', 'Quadra', 'Oficial'],
    price: null,
    badge: 'Personalizada • Oficial',
    description:
      'Rede oficial de Pickleball Sangão totalmente personalizável com a logomarca e as cores da sua arena, clube ou patrocinador nas mangas laterais e faixas. Confeccionada sob medidas oficiais com fios de alta tenacidade com proteção UV, costura reforçada e opção de estrutura portátil sobre rodízios ou tensionamento por cabo de aço.',
    specs: [
      'Personalização completa nas faixas laterais e inferiores com a logo da sua marca',
      'Disponível com estrutura portátil sobre rodízios ou cabo de aço galvanizado',
      'Fios de alta tenacidade com proteção UV e lona superior de PVC reforçado',
      'Produção direta de fábrica em Araranguá/SC para arenas, clubes e torneios',
    ],
    image: '/images/produtos/pickleball-drive/pickleball-5.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/pickleball-drive/pickleball-5.jpg',
        alt: 'Rede de Pickleball Personalizada Sangão com raquete e bolinha na quadra',
        fit: 'cover',
        label: 'Foto Real',
      },
      {
        type: 'image',
        src: '/images/produtos/pickleball-drive/pickleball-2.png',
        alt: 'Detalhe lateral da Rede de Pickleball Personalizada com rodízios',
        fit: 'cover',
        label: 'Personalizada',
      },
      {
        type: 'image',
        src: '/images/produtos/pickleball-drive/pickleball-1.png',
        alt: 'Rede de Pickleball Oficial armada de ponta a ponta na quadra',
        fit: 'cover',
        label: 'Quadra Completa',
      },
      {
        type: 'image',
        src: '/images/produtos/pickleball-drive/pickleball-3.png',
        alt: 'Estrutura com rodízios e acabamento industrial Sangão',
        fit: 'cover',
        label: 'Estrutura',
      },
      {
        type: 'image',
        src: '/images/produtos/pickleball-drive/pickleball-6.jpg',
        alt: 'Rede de Pickleball personalizada instalada em quadra externa',
        fit: 'cover',
        label: 'Quadra Externa',
      },
      {
        type: 'image',
        src: '/images/produtos/pickleball-drive/pickleball-4.png',
        alt: 'Mascote Shark jogando na Rede de Pickleball Sangão',
        fit: 'cover',
        label: 'Mascote Shark',
      },
      {
        type: 'video',
        src: '/media/sangao-vinheta-30-anos.mp4',
        poster: '/media/sangao-vinheta-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'whatsapp',
    url: 'https://wa.me/554899468951?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20para%20Rede%20de%20Pickleball%20Personalizada!',
    whatsappText: 'Olá, gostaria de um orçamento para Rede de Pickleball Personalizada Oficial!',
    featured: true,
  },
  {
    id: 'rede-padel-profissional',
    sku: 'SNG-PADEL-PRO',
    name: 'Rede de Pádel Profissional de Alta Resistência',
    shortSubtitle: 'Polipropileno virgem • Proteção UV e absorção de impacto',
    category: 'Sob Medida',
    sportTags: ['Pádel', 'Arenas', 'Profissional'],
    price: null,
    badge: 'Linha Pro',
    description:
      'Desenvolvida especificamente para quadras e arenas de Pádel. Fabricada em fios de polipropileno virgem com proteção UV, lonas laterais protetoras e desenho calibrado para absorver impactos fortes sem deformar.',
    specs: [
      'Fios de polipropileno virgem com proteção UV',
      'Lonas laterais protetoras de acabamento profissional',
      'Projetada para alto fluxo de partidas em clubes e arenas de Pádel',
    ],
    image: '/images/produtos/padel-drive/padel-1.jpg',
    imageFit: 'cover',
    media: [
      {
        type: 'image',
        src: '/images/produtos/padel-drive/padel-1.jpg',
        alt: 'Rede de Pádel Sangão instalada em quadra com raquetes',
        fit: 'cover',
        label: 'Foto Real 1',
      },
      {
        type: 'image',
        src: '/images/produtos/padel-drive/padel-2.jpg',
        alt: 'Rede de Pádel personalizada Sangão em vista frontal da quadra',
        fit: 'cover',
        label: 'Foto Real 2',
      },
      {
        type: 'image',
        src: '/images/produtos/padel-drive/padel-3.jpg',
        alt: 'Atleta em quadra de Pádel com rede oficial Sangão',
        fit: 'cover',
        label: 'Em Jogo',
      },
      {
        type: 'image',
        src: '/images/produtos/padel-drive/padel-4.jpg',
        alt: 'Quadra coberta equipada com rede de Pádel Sangão',
        fit: 'cover',
        label: 'Quadra Coberta',
      },
      {
        type: 'image',
        src: '/images/produtos/padel-drive/padel-5.jpg',
        alt: 'Estrutura completa de quadra de Pádel com rede Sangão',
        fit: 'cover',
        label: 'Estrutura',
      },
      {
        type: 'video',
        src: '/media/produtos/redes-story.mp4',
        poster: '/media/produtos/redes-story-poster.jpg',
        label: 'Vídeo Sangão',
      },
    ],
    channel: 'whatsapp',
    url: 'https://wa.me/554899468951?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20para%20Rede%20de%20P%C3%A1del%20Profissional!',
    whatsappText: 'Olá, gostaria de um orçamento para Rede de Pádel Profissional!',
  },
];

export const SEO_FAQ_ITEMS = [
  {
    question: 'Qual malha de rede de proteção escolher para quadra de futevôlei, beach tennis ou society?',
    answer:
      'Para quadras de beach tennis e tênis, a malha 4x4 cm é a mais indicada porque impede a passagem de bolinhas pequenas mesmo em rebatidas rápidas. Para quadras exclusivas de futevôlei, vôlei ou contenção lateral de futebol society, a malha 5x5 cm (fio 2mm) ou 10x10 cm e 12x12 cm entrega firmeza mecânica com menor carga de vento na estrutura.',
  },
  {
    question: 'Quanto tempo dura uma rede esportiva com proteção UV no litoral?',
    answer:
      'As redes da Sangão Redes Esportivas contam com proteção UV diretamente no polietileno virgem e usam ilhós de latão niquelado antimarítimo. Esse conjunto entrega em média de 2 a 3 anos a mais de vida útil sob sol pleno e maresia em comparação com redes comuns de nylon reciclado ou ilhós de aço comum.',
  },
  {
    question: 'Qual a diferença entre a rede oficial de 4 faixas e o kit portátil Futsangão?',
    answer:
      'A rede oficial de 4 faixas impermeáveis é voltada para quadras fixas, arenas e campeonatos com postes permanentes e tensionamento por cabo de aço. Já o Futsangão é o kit portátil campeão de vendas da Sangão: monta e desmonta em poucos minutos na praia, na grama ou no quintal, acompanhando toda a estrutura leve para jogar futevôlei e vôlei em qualquer lugar.',
  },
  {
    question: 'Vocês fabricam redes sob medida e personalizadas com logo para arenas e torneios?',
    answer:
      'Sim. A fábrica matriz em Araranguá (SC) produz redes de proteção lateral, fundo e cobertura aérea exatamente nas dimensões da sua quadra, além de redes esportivas personalizadas — incluindo futevôlei, beach tennis, vôlei e pickleball — com logomarcas e cores de arenas, eventos, federações e patrocinadores em costura industrial.',
  },
  {
    question: 'Como funciona a compra pelo Mercado Livre, a entrega para outros estados e a garantia?',
    answer:
      'Você pode comprar nossos modelos a pronta entrega diretamente na Loja Oficial Sangão Redes Esportivas no Mercado Livre (loja certificada #332702), com frete grátis em diversos anúncios e parcelamento em até 10x sem juros, ou fechar projetos sob medida direto pelo WhatsApp de fábrica (+55 48 9946-8951). Enviamos para todo o Brasil com garantia direta de fábrica de 3 a 6 meses contra defeitos físicos de fabricação.',
  },
  {
    question: 'Quais medidas oficiais de fita de demarcação devo usar na minha quadra de areia?',
    answer:
      'Para beach tennis e vôlei de praia em duplas, a medida oficial é 16m x 8m. Para futevôlei oficial em quadra completa e jogos multiesportes, a medida tradicional é 18m x 9m. Fabricamos ambas em polipropileno de alta tenacidade com ilhós niquelados antiferrugem.',
  },
] as const;

export const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Futevôlei & Vôlei',
  'Redes de Proteção',
  'Beach Tennis & Quadras',
  'Futebol & Basquete',
  'Postes & Manutenção',
  'Sob Medida',
];
