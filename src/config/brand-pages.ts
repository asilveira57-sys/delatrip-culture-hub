/**
 * Conteúdo institucional das páginas de marca (/<slug-da-marca>).
 *
 * COMO EDITAR
 * -----------
 * Cada marca herda o template genérico em `templatePadrao()`. Para
 * personalizar uma marca, adicione uma entrada em `BRAND_PAGES` usando o slug
 * da marca (mesmo slug de `src/data/brands.json`) e sobrescreva só os campos
 * que quiser. Tudo é opcional.
 *
 * Exemplo:
 *   "abduzido": {
 *     eyebrow: "Marca parceira",
 *     headline: "Abduzido — design autoral brasileiro",
 *     resumo: "Peças com identidade forte...",
 *     sobre: ["Parágrafo 1...", "Parágrafo 2..."],
 *     destaques: [{ titulo: "Feito no Brasil", descricao: "..." }],
 *     pais: "Brasil",
 *     fundacao: "2016",
 *     site: "https://...",
 *     instagram: "https://instagram.com/...",
 *     capa: "https://.../banner.jpg",
 *     seoTitle: "Abduzido na DeLaTrip",
 *     seoDescription: "Catálogo completo Abduzido...",
 *   },
 */

export type BrandDestaque = { titulo: string; descricao: string };

export type BrandPageContent = {
  eyebrow: string;
  headline: string;
  resumo: string;
  sobre: string[];
  destaques: BrandDestaque[];
  pais?: string | null;
  fundacao?: string | null;
  site?: string | null;
  instagram?: string | null;
  capa?: string | null;
  seoTitle?: string;
  seoDescription?: string;
  /** FAQ fixa da marca; o FAQ cadastrado no admin tem prioridade. */
  faq?: { pergunta: string; resposta: string }[];
};

export type BrandPageOverride = Partial<BrandPageContent>;

/** Template genérico aplicado a toda marca que ainda não foi editada. */
function templatePadrao(nome: string, totalProdutos: number): BrandPageContent {
  return {
    eyebrow: "Marca no catálogo DeLaTrip",
    headline: nome,
    resumo: `${nome} faz parte da curadoria da DeLaTrip. Conheça a marca e veja abaixo os produtos disponíveis no catálogo.`,
    sobre: [
      `${nome} integra a seleção de marcas da DeLaTrip, escolhida por qualidade, acabamento e identidade dentro da cultura canábica brasileira.`,
      `Esta página institucional reúne a apresentação da marca e ${totalProdutos} ${
        totalProdutos === 1 ? "produto relacionado" : "produtos relacionados"
      } no nosso catálogo. Consulte preço e disponibilidade na loja oficial.`,
    ],
    destaques: [
      {
        titulo: "Curadoria DeLaTrip",
        descricao: "Marca selecionada e acompanhada pelo nosso time de compras.",
      },
      {
        titulo: "Produtos originais",
        descricao: "Itens adquiridos de distribuidores e representantes oficiais.",
      },
      {
        titulo: "Compra na loja oficial",
        descricao: "Cada produto leva ao site oficial ou ao Mercado Livre da DeLaTrip.",
      },
    ],
    pais: null,
    fundacao: null,
    site: null,
    instagram: null,
    capa: null,
  };
}

/**
 * Personalizações por marca. Comece adicionando as marcas principais aqui.
 */
export const BRAND_PAGES: Record<string, BrandPageOverride> = {
  mascotte: {
    eyebrow: "Marca holandesa",
    headline: "Mascotte: sedas, filtros e acessórios da Holanda",
    resumo:
      "A Mascotte é feita pela Mignot & De Block, empresa familiar de Eindhoven. Tem sedas Original, Brown, Organic e Pink, a linha Combi com piteira, filtros de carvão e bandejas.",
    sobre: [
      "A Mascotte é a marca principal da Mignot & De Block, empresa familiar de Eindhoven, na Holanda, que começou em 1858 como fábrica de charutos. A seda veio depois da Segunda Guerra Mundial: papel para enrolar estava em falta e a importação não era permitida. Frank Mignot achou a solução numa editora de Bíblias em Limburg, e o papel fino usado ali virou a primeira seda Mascotte.",
      "Nos anos 1990, a Mignot & De Block comprou a divisão de acessórios da alemã Gizeh. Desde então as duas marcas são do mesmo grupo, mas cada uma mantém linhas próprias.",
      "A linha de sedas tem a Original (branca e fina), a Brown (não branqueada), a Organic (de cânhamo) e a Pink, nos tamanhos 1¼, king size slim e em rolo. A Combi junta seda e piteira no mesmo livreto, com fecho magnético, e tem versões com filtro de carvão ativado.",
      "No catálogo também estão os cones, as piteiras de papel Original e Brown, os filtros de carvão Procell (6 mm) e Active Filter, bandejas e cinzeiros de metal, dichavadores de alumínio e policarbonato e a máquina de enrolar Handroller 1¼.",
    ],
    destaques: [
      {
        titulo: "Linha Combi",
        descricao:
          "Seda e piteira no mesmo livreto, com fecho magnético. Há versões com filtro de carvão ativado de 6 mm.",
      },
      {
        titulo: "Filtros de carvão",
        descricao:
          "Procell em 6 mm, em várias cores, e Active Filter, para quem prefere filtro a piteira de papel.",
      },
      {
        titulo: "Do grupo da Gizeh",
        descricao:
          "A Mignot & De Block também é dona da Gizeh desde os anos 1990. As marcas dividem fábrica, não linhas.",
      },
    ],
    pais: "Holanda",
    fundacao: "1858 (empresa)",
    seoTitle: "Mascotte: sedas, Combi, filtros de carvão e acessórios | DeLaTrip",
    seoDescription:
      "História da Mascotte, marca holandesa da Mignot & De Block, e o catálogo: sedas Original, Brown, Organic e Pink, linha Combi, filtros Procell e bandejas.",
    faq: [
      {
        pergunta: "A Mascotte é de que país?",
        resposta:
          "Da Holanda. A marca é da Mignot & De Block, empresa familiar de Eindhoven fundada em 1858 como fábrica de charutos.",
      },
      {
        pergunta: "Qual a diferença entre Mascotte Original e Brown?",
        resposta:
          "A Original é de papel branco e fino. A Brown é de papel não branqueado, de cor marrom-clara. A Organic é de cânhamo.",
      },
      {
        pergunta: "O que é a Mascotte Combi?",
        resposta:
          "É a linha de seda com piteira da Mascotte: folhas e piteiras no mesmo livreto, com fecho magnético. Algumas versões trazem filtros de carvão ativado.",
      },
      {
        pergunta: "Mascotte e Gizeh são da mesma empresa?",
        resposta:
          "Sim. A Mignot & De Block comprou a divisão de acessórios da Gizeh nos anos 1990, e as duas marcas fazem parte do mesmo grupo.",
      },
    ],
  },
  gizeh: {
    eyebrow: "Marca alemã · desde 1920",
    headline: "Gizeh: sedas e filtros de carvão alemães desde 1920",
    resumo:
      "A Gizeh nasceu em Colônia, na Alemanha, em 1920. É conhecida pelos filtros de carvão, pela seda Black com fecho magnético e pela linha Pink.",
    sobre: [
      "A Gizeh começou a produzir seda em 2 de janeiro de 1920, numa oficina no centro de Colônia, na Alemanha, com três funcionários. Nos anos 1970, levou ao mercado europeu os próprios tubos com filtro e, em 1973, lançou a Silver Tip Boy, uma máquina de encher tubos patenteada.",
      "Na década de 1990, a empresa se dividiu: a parte de acessórios foi vendida à holandesa Mignot & De Block, dona da Mascotte, e passou a se chamar Gizeh Raucherbedarf. A marca completou 100 anos em 2020 e hoje está em mais de 80 países.",
      "No catálogo, o ponto forte são os filtros de carvão ativado: Procell (Black, Pink, Green e Prism), Rainbow, Black e Slim, em 6 e 8 mm, além dos filtros de acetato. Nas sedas, a linha Black traz o livreto com fecho magnético escondido, e a linha Pink tem seda 1¼, king size, versões com tips e com filtro de carvão.",
      "Completam a linha os cones, as bandejas e os cinzeiros de metal com estampas, dichavadores de metal e de plástico e o case Triple Tube.",
    ],
    destaques: [
      {
        titulo: "Filtros de carvão",
        descricao:
          "A maior variedade do catálogo: Procell, Rainbow, Black e Slim, em 6 e 8 mm, avulsos ou em display.",
      },
      {
        titulo: "Gizeh Black",
        descricao:
          "Livreto preto com fecho magnético escondido, que mantém as folhas fechadas no bolso.",
      },
      {
        titulo: "Mais de 100 anos",
        descricao: "Fundada em Colônia em 1920. Desde os anos 1990, é do mesmo grupo da Mascotte.",
      },
    ],
    pais: "Alemanha",
    fundacao: "1920",
    seoTitle: "Gizeh: sedas Black e Pink, filtros de carvão e acessórios | DeLaTrip",
    seoDescription:
      "História da Gizeh, marca alemã fundada em Colônia em 1920, e o catálogo: filtros de carvão Procell e Rainbow, sedas Black e Pink, cones e bandejas.",
    faq: [
      {
        pergunta: "A Gizeh é de que país?",
        resposta:
          "Da Alemanha. A marca foi fundada em Colônia em 1920 e hoje pertence ao grupo holandês Mignot & De Block, o mesmo da Mascotte.",
      },
      {
        pergunta: "Qual o tamanho dos filtros de carvão Gizeh?",
        resposta:
          "A maioria tem 6 mm, o tamanho slim. Há também versões de 8 mm, mais largas, que pedem uma seda de tamanho maior.",
      },
      {
        pergunta: "O que tem de diferente na Gizeh Black?",
        resposta:
          "O livreto tem um fecho magnético escondido, que mantém as folhas fechadas mesmo no bolso ou no case.",
      },
      {
        pergunta: "A Gizeh faz seda rosa?",
        resposta:
          "Sim. A linha Pink tem seda 1¼, king size, king size com tips e versões com filtro de carvão, além de filtros e bandejas rosa.",
      },
    ],
  },
  "bem-bolado": {
    eyebrow: "Marca brasileira",
    headline: "Bem Bolado: sedas, piteiras e filtros feitos para o Brasil",
    resumo:
      "Marca paulista de sedas e acessórios, com as linhas POP, Brown e Premium, piteiras de papel em vários tamanhos, filtros, cones e dichavadores.",
    sobre: [
      "A Bem Bolado é uma marca brasileira, de São Paulo, criada na década de 2010, quando quase não havia marcas nacionais de seda. Hoje faz parte do Grupo Bem Bolado, que reúne quatro marcas, e divide as prateleiras com outras nacionais, como Papelito, aLeda e A Piteira.",
      "A marca é conhecida pela presença na música e no carnaval: patrocina blocos, eventos com artistas e o selo Podpah Records. Também lançou roupas de cânhamo e algodão orgânico.",
      'As sedas vêm em três linhas principais. A POP é a branca, em 1¼ e king size, com edição Pink colorida com pigmento alimentício. A Brown é de papel naturalmente marrom, sem cloro, e foi relançada com a campanha "Naturalmente Brown". A Premium completa o trio.',
      "O ponto forte do catálogo são as piteiras de papel, nos tamanhos Slim, Large, Extra Large, Super Large e Hiper Large, inclusive a linha Girls in Green. Há ainda filtros Clássico, POP, Brown e de menta, cones POP em cartuchos de três e dichavadores de alumínio, zinco e policarbonato.",
    ],
    destaques: [
      {
        titulo: "Piteiras em 5 tamanhos",
        descricao:
          "Do Slim ao Hiper Large, em livreto avulso ou caixa. Dá para acertar a piteira para cada seda.",
      },
      {
        titulo: "Linha Brown",
        descricao:
          "Seda e piteira de papel naturalmente marrom, sem cloro e sem aditivos químicos.",
      },
      {
        titulo: "Marca nacional",
        descricao: "Feita para o mercado brasileiro, com presença em headshops do país inteiro.",
      },
    ],
    pais: "Brasil",
    seoTitle: "Bem Bolado: sedas POP e Brown, piteiras e filtros | DeLaTrip",
    seoDescription:
      "Conheça a Bem Bolado, marca brasileira de sedas e acessórios: linhas POP, Brown e Premium, piteiras do Slim ao Hiper Large, filtros, cones e dichavadores.",
    faq: [
      {
        pergunta: "A Bem Bolado é uma marca brasileira?",
        resposta: "Sim. É de São Paulo e faz parte do Grupo Bem Bolado.",
      },
      {
        pergunta: "Qual a diferença entre Bem Bolado POP e Brown?",
        resposta:
          "A POP é de papel branco. A Brown é de papel naturalmente marrom, sem cloro e sem aditivos químicos.",
      },
      {
        pergunta: "Quais os tamanhos de piteira da Bem Bolado?",
        resposta:
          "Slim, Large, Extra Large, Super Large e Hiper Large. Quanto maior, mais larga e mais firme é a piteira.",
      },
      {
        pergunta: "A Bem Bolado faz cone?",
        resposta:
          "Sim. Os cones POP vêm em cartuchos com três unidades, nas versões branca e brown.",
      },
    ],
  },
  raw: {
    eyebrow: "Marca americana · feita na Espanha",
    headline: "RAW: sedas naturais não branqueadas",
    resumo:
      "Criada por Josh Kesselman em 2005, a RAW popularizou a seda não branqueada, sem corante e com goma vegetal. É fabricada em Alcoy, na Espanha.",
    sobre: [
      "A RAW é obra de Josh Kesselman, que se interessou por seda ainda criança, vendo o pai fazer mágica com folhas da marca Marfil. Ele abriu uma tabacaria em 1993, fundou a distribuidora HBI em Phoenix, nos Estados Unidos, em 1997, e lançou a RAW em 2005.",
      "A ideia era uma seda o mais natural possível: papel não branqueado, sem corante e com goma vegetal, que não interferisse no sabor. Por isso a RAW tem a cor marrom-clara e a transparência que viraram a marca registrada dela. As sedas são feitas em Alcoy, na Espanha, cidade com séculos de tradição em papel de seda.",
      "As linhas principais são a Classic (o papel natural não branqueado), a Organic Hemp (de cânhamo orgânico) e a Black (a mais fina da marca), em 1¼, king size slim e single wide. A RAW também faz cones, piteiras de papel e o Cone Loader, que enche vários cones de uma vez.",
      "No catálogo há ainda bandejas de metal em vários tamanhos, cinzeiros, cases e itens da colaboração RAW x Matuê. As roupas da marca estão na página Raw Brazil.",
    ],
    destaques: [
      {
        titulo: "Papel não branqueado",
        descricao:
          "Sem cloro e sem corante, com goma vegetal. É o que dá a cor marrom-clara à seda.",
      },
      {
        titulo: "Feita em Alcoy",
        descricao: "Cidade espanhola com tradição de séculos na fabricação de papel de seda.",
      },
      {
        titulo: "Linha completa",
        descricao:
          "Sedas, cones, piteiras, bandejas, cinzeiros e o carregador de cones Cone Loader.",
      },
    ],
    pais: "EUA (fabricada na Espanha)",
    fundacao: "2005",
    seoTitle: "RAW: sedas Classic, Organic e Black, cones e bandejas | DeLaTrip",
    seoDescription:
      "História da RAW, criada por Josh Kesselman em 2005 e fabricada em Alcoy, e o catálogo: sedas Classic, Organic Hemp e Black, cones, piteiras e bandejas.",
    faq: [
      {
        pergunta: "A RAW é de onde?",
        resposta:
          "A marca é americana, de Phoenix, e foi criada por Josh Kesselman em 2005. As sedas são fabricadas em Alcoy, na Espanha.",
      },
      {
        pergunta: "Por que a seda RAW é marrom-clara?",
        resposta:
          "Porque o papel não é branqueado nem leva corante. A cor é a da própria fibra vegetal.",
      },
      {
        pergunta: "Qual a diferença entre RAW Classic, Organic e Black?",
        resposta:
          "A Classic é o papel natural não branqueado. A Organic Hemp é de cânhamo orgânico. A Black é a mais fina da marca.",
      },
      {
        pergunta: "O que é o RAW Cone Loader?",
        resposta:
          "É um carregador que enche vários cones de uma vez, usado por quem prepara muitos cones.",
      },
    ],
  },
  smoking: {
    eyebrow: "Marca espanhola · desde 1924",
    headline: "Smoking: sedas espanholas de Barcelona desde 1924",
    resumo:
      "A Smoking é da Miquel y Costas, fabricante de papel de Capellades, perto de Barcelona. A cor da embalagem indica o tipo de papel: Brown, Deluxe, Master, Red e Gold.",
    sobre: [
      "A Smoking pertence à Miquel y Costas & Miquel, empresa de Capellades, perto de Barcelona, onde a família Miquel fabrica papel desde o século XVIII. A marca Smoking foi registrada em 1924, já pensando na venda para outros países.",
      "A Miquel y Costas é uma das maiores fabricantes de papel para cigarro do mundo e também produz outras marcas de seda, como Bambú e Pure Hemp, além de papel para marcas de terceiros.",
      "Cada linha tem uma cor de embalagem que diferencia o papel. A Brown é a não branqueada e a mais procurada no Brasil, nos tamanhos 1¼, king size e nas versões XS e XL. A Deluxe, a Master, a Red e a Gold completam a linha. Há também cones Deluxe em 1¼ e king size.",
      "Nos filtros, a Smoking tem as linhas Classic, Brown, Menthol, biodegradável e Ultra Slim, em vários comprimentos, e filtros de carvão. O catálogo traz ainda a piteira de papel Mega e o isqueiro maçarico recarregável.",
    ],
    destaques: [
      {
        titulo: "Cor indica o papel",
        descricao:
          "Brown, Deluxe, Master, Red e Gold: cada embalagem corresponde a um tipo de seda.",
      },
      {
        titulo: "Smoking Brown",
        descricao: "Papel não branqueado em 1¼, king size, XS e XL, em livreto ou caixa.",
      },
      {
        titulo: "Filtros variados",
        descricao:
          "Classic, Brown, Menthol, biodegradável, Ultra Slim e carvão, em vários comprimentos.",
      },
    ],
    pais: "Espanha",
    fundacao: "1924",
    seoTitle: "Smoking: sedas Brown e Deluxe, cones e filtros | DeLaTrip",
    seoDescription:
      "História da Smoking, marca da Miquel y Costas registrada em 1924, e o catálogo: sedas Brown, Deluxe, Master, Red e Gold, cones, filtros e piteiras.",
    faq: [
      {
        pergunta: "A Smoking é de que país?",
        resposta:
          "Da Espanha. A marca é da Miquel y Costas & Miquel, de Capellades, perto de Barcelona, e foi registrada em 1924.",
      },
      {
        pergunta: "O que significam as cores das sedas Smoking?",
        resposta:
          "Cada cor corresponde a um tipo de papel. A Brown, por exemplo, é a não branqueada. Confira a descrição de cada linha antes de escolher.",
      },
      {
        pergunta: "A Smoking faz cone?",
        resposta:
          "Sim. Os cones Smoking Deluxe vêm em 1¼, com seis unidades, e em king size, com três.",
      },
      {
        pergunta: "Quem fabrica a seda Smoking?",
        resposta:
          "A Miquel y Costas & Miquel, uma das maiores fabricantes de papel para cigarro do mundo, que também produz Bambú e Pure Hemp.",
      },
    ],
  },
  papelito: {
    eyebrow: "Marca brasileira",
    headline: "Papelito: sedas brasileiras do livreto amarelo",
    resumo:
      "Marca nacional de sedas, piteiras e filtros, com linhas Tradicional, Brown, Insane, Pink, Alfafa e Hemp, do 1¼ ao king size com tips.",
    sobre: [
      "A Papelito é uma marca brasileira de seda vendida há muitos anos no país e reconhecida de longe pelo amarelo do livreto. Em 2026 a marca passou por uma nova identidade visual, premiada no iF Design Award, que reforça a produção nacional e o jeito direto de falar com quem fuma.",
      "A linha Tradicional é a seda branca clássica, em 1¼, king size, versão longa e king size com tips. A Brown é de papel não branqueado e tem a maior variedade de tamanhos, incluindo as versões Slim. A Insane, nas cores branca e brown, a Pink, a Alfafa Verde e a Hemp (de cânhamo) completam as sedas.",
      "Nas piteiras de papel, a Papelito tem a Tradicional, a Biodegradável Slim e as Large e Ultra Large Duplas, que vêm em folhas maiores para dobrar duas vezes. Há também filtros Tradicional 6 mm, Slim Longo e Ultra Longo, e o Tubelito, tubo para guardar o cigarro já enrolado.",
    ],
    destaques: [
      {
        titulo: "Marca nacional",
        descricao: "Produção brasileira e presença em tabacarias do país inteiro há muitos anos.",
      },
      {
        titulo: "Muitos tamanhos",
        descricao:
          "Do 1¼ ao king size, com versões slim, longa e king size com tips na mesma linha.",
      },
      {
        titulo: "Piteiras duplas",
        descricao:
          "Large e Ultra Large Dupla, com folha maior, para quem gosta de piteira mais firme.",
      },
    ],
    pais: "Brasil",
    seoTitle: "Papelito: sedas Tradicional, Brown, Insane e piteiras | DeLaTrip",
    seoDescription:
      "Conheça a Papelito, marca brasileira de sedas: linhas Tradicional, Brown, Insane, Pink, Alfafa e Hemp, piteiras duplas, filtros e o tubo Tubelito.",
    faq: [
      {
        pergunta: "A Papelito é uma marca brasileira?",
        resposta:
          "Sim. É uma das marcas de seda nacionais mais conhecidas, com o livreto amarelo como marca registrada.",
      },
      {
        pergunta: "Qual a diferença entre Papelito Tradicional e Brown?",
        resposta:
          "A Tradicional é de papel branco. A Brown é de papel não branqueado, de cor marrom-clara.",
      },
      {
        pergunta: "O que é a piteira Papelito Dupla?",
        resposta:
          "É a piteira de papel com folha maior, nas versões Large e Ultra Large, que permite dobrar mais vezes e deixa a piteira mais firme.",
      },
      {
        pergunta: "O que é o Tubelito?",
        resposta: "É um tubo da Papelito para guardar e levar o cigarro já enrolado sem amassar.",
      },
    ],
  },
  squadafum: {
    eyebrow: "Marca brasileira",
    headline: "Squadafum: acessórios de silicone, vidro e metal",
    resumo:
      "Marca brasileira criada por três amigos de infância, com bongs, cuias e potes de silicone, cinzeiros, bandejas, potes ultravioleta e peças para bong.",
    sobre: [
      "A Squadafum é uma marca brasileira fundada por três amigos de infância. Hoje tem mais de 70 produtos, vendidos também fora do país.",
      "O silicone é o ponto forte: cuias, potes de 10, 13 e 25 ml (o de 25 ml com divisória), cinzeiros redondos e quadrados, inclusive nas versões tie dye, e a cuia feita em parceria com a Girls in Green.",
      "Para quem usa bong, a Squadafum tem modelos de vidro com percolador e gelo, bowls de 14 mm, quartz banger, domeless, carb caps de cerâmica e quartzo e o dabber de vidro. Os potes ultravioleta, de 50 ml a 1 litro, usam vidro escuro que bloqueia a luz visível e ajudam a conservar ervas.",
      "Completam a linha as bandejas de metal em dois tamanhos, os pipes de alumínio Classic e Heat Cooler, dichavadores, tubos mocó, a piteira de vidro e a seda king size slim da marca.",
    ],
    destaques: [
      {
        titulo: "Silicone",
        descricao:
          "Cuias, potes e cinzeiros que não quebram, aguentam calor e são fáceis de lavar.",
      },
      {
        titulo: "Peças para bong",
        descricao:
          "Bowls de 14 mm, quartz banger, domeless, carb caps e dabber para montar ou repor.",
      },
      {
        titulo: "Potes ultravioleta",
        descricao: "Vidro escuro que bloqueia a luz visível, em tamanhos de 50 ml a 1 litro.",
      },
    ],
    pais: "Brasil",
    seoTitle: "Squadafum: cuias e potes de silicone, bongs e potes UV | DeLaTrip",
    seoDescription:
      "Conheça a Squadafum, marca brasileira de acessórios: cuias, potes e cinzeiros de silicone, bongs, peças de 14 mm, potes ultravioleta e bandejas de metal.",
    faq: [
      {
        pergunta: "A Squadafum é uma marca brasileira?",
        resposta:
          "Sim. Foi fundada no Brasil por três amigos de infância e hoje também vende para outros países.",
      },
      {
        pergunta: "Para que serve o pote ultravioleta da Squadafum?",
        resposta:
          "O vidro escuro bloqueia a luz visível, que degrada ervas e tabaco com o tempo. Com a tampa de rosca, o pote também segura umidade e cheiro.",
      },
      {
        pergunta: "As peças de bong da Squadafum servem em qualquer bong?",
        resposta:
          "Servem nos bongs com junta de 14 mm, o padrão mais comum. Confira se a peça é macho ou fêmea antes de comprar.",
      },
      {
        pergunta: "Cuia de silicone pode ir na água quente?",
        resposta:
          "Pode. O silicone aguenta calor e não quebra, então dá para lavar com água quente e detergente neutro.",
      },
    ],
  },
  ocb: {
    eyebrow: "Marca francesa · desde 1918",
    headline: "OCB: sedas francesas desde 1918",
    resumo:
      "OCB vem de Odet, Cascadec e Bolloré: o rio, a fábrica e a família que criaram a marca na Bretanha, em 1918. Tem sedas Premium, Ultimate, Virgin, Organic e X-Pert, filtros e máquinas de enrolar.",
    sobre: [
      "A história da OCB começa em 1822, quando a família Bolloré abriu um moinho de papel às margens do rio Odet, na Bretanha, no noroeste da França. Em 1893, a produção foi para uma fábrica nova em Cascadec, e foi ali que a marca nasceu, em 1918. O nome junta as três origens: Odet, Cascadec e Bolloré.",
      "A OCB virou a seda mais vendida da França nas décadas seguintes. Em 2000, a marca passou para a Republic Technologies, grupo que também fabrica outras sedas e filtros e vende OCB em vários países.",
      "No catálogo, a linha Premium é a clássica, de livreto preto. A Ultimate é a mais fina, a Virgin é de papel não branqueado e a Organic é de cânhamo orgânico. A X-Pert completa as sedas. Elas vêm em 1¼, king size slim, king size com tips ou com filtros e em rolo de 4 metros.",
      "A OCB também é forte em filtros: Slim de 6 mm, Long Slim, Ultra Long, Regular de 7,5 mm, Menthol, Ecológico, Slim Gommed (com cola, que fixa na seda) e X-Pert Extra Slim de 5,2 mm. Há ainda a máquina de enrolar automática de 78 mm e isqueiros recarregáveis.",
    ],
    destaques: [
      {
        titulo: "Mais de 100 anos",
        descricao: "Marca criada em 1918 na Bretanha, a partir de um moinho de papel de 1822.",
      },
      {
        titulo: "Filtros para cada gosto",
        descricao:
          "Do Extra Slim de 5,2 mm ao Regular de 7,5 mm, com versões longas, mentoladas e com cola.",
      },
      {
        titulo: "Linha Virgin",
        descricao: "Seda de papel não branqueado, para quem prefere papel natural.",
      },
    ],
    pais: "França",
    fundacao: "1918",
    seoTitle: "OCB: sedas Premium, Ultimate, Virgin, Organic e filtros | DeLaTrip",
    seoDescription:
      "História da OCB, marca francesa criada em 1918, e o catálogo: sedas Premium, Ultimate, Virgin, Organic e X-Pert, filtros de 5,2 a 7,5 mm e bolador.",
    faq: [
      {
        pergunta: "O que significa OCB?",
        resposta:
          "Odet, Cascadec e Bolloré: o rio onde ficava o primeiro moinho, a fábrica onde a marca nasceu e a família que a criou, na Bretanha, França.",
      },
      {
        pergunta: "Qual a diferença entre OCB Premium, Ultimate e Virgin?",
        resposta:
          "A Premium é a seda clássica, de livreto preto. A Ultimate é a mais fina da marca. A Virgin é de papel não branqueado.",
      },
      {
        pergunta: "Quais os tamanhos de filtro OCB?",
        resposta:
          "Extra Slim de 5,2 mm, Slim de 6 mm (em versões curta, longa e ultra longa) e Regular de 7,5 mm.",
      },
      {
        pergunta: "O que é o filtro OCB Slim Gommed?",
        resposta:
          "É o filtro slim de 6 mm com uma faixa de cola, que gruda na seda e não escorrega na hora de enrolar.",
      },
    ],
  },
  "g-rollz": {
    eyebrow: "Marca de Amsterdã",
    headline: "G-Rollz: blunts, cones e bandejas com humor",
    resumo:
      "Marca de Amsterdã conhecida pelas embalagens bem-humoradas. Tem blunts de cânhamo com sabor, com terpenos e de erva-mate, cones, bandejas de metal e tubos.",
    sobre: [
      "A G-Rollz vem de Amsterdã, na Holanda, e ficou conhecida pelas embalagens com humor: personagens famosos redesenhados como animais, num estilo próprio. A mesma linguagem aparece nas bandejas, latas e tubos da marca.",
      "O carro-chefe são as blunts. A linha principal tem sabores como Blueberry, Mango Pulp, Russian Cream e Strawberry Pop. A Terpene usa terpenos, os compostos de aroma das plantas, em versões como Natural OGK, Watermelon e Rose. A Yerba Mate é feita de erva-mate, em vez de cânhamo.",
      "A G-Rollz também tem cones, como o Berry Blue da colaboração com a Apes, bandejas de metal pequenas e médias, inclusive a coleção com a dupla Cheech & Chong, latas-estojo e tubos para guardar o cigarro enrolado.",
    ],
    destaques: [
      {
        titulo: "Blunts de sabor",
        descricao: "Mais de 30 opções no catálogo, entre frutas, terpenos e erva-mate.",
      },
      {
        titulo: "Blunts de erva-mate",
        descricao: "Uma alternativa à blunt de cânhamo, com sabor e queima diferentes.",
      },
      {
        titulo: "Collabs",
        descricao:
          "Bandejas com Cheech & Chong e cones com a Apes, no estilo de ilustração da marca.",
      },
    ],
    pais: "Holanda",
    seoTitle: "G-Rollz: blunts de sabor, terpenos, erva-mate e bandejas | DeLaTrip",
    seoDescription:
      "Conheça a G-Rollz, marca de Amsterdã: blunts de sabor, com terpenos e de erva-mate, cones, bandejas de metal da coleção Cheech & Chong, latas e tubos.",
    faq: [
      {
        pergunta: "A G-Rollz é de onde?",
        resposta:
          "De Amsterdã, na Holanda. A marca é conhecida pelas embalagens ilustradas e bem-humoradas.",
      },
      {
        pergunta: "O que é a blunt G-Rollz Terpene?",
        resposta:
          "É a blunt aromatizada com terpenos, compostos naturais de aroma das plantas, em sabores como Natural OGK, Watermelon e Rose.",
      },
      {
        pergunta: "Blunt de erva-mate é diferente da de cânhamo?",
        resposta:
          "Sim. A folha é feita de erva-mate, com sabor e queima próprios. Na G-Rollz, ela vem em versões como Natural OGK e Purple Haze.",
      },
      {
        pergunta: "Quantas blunts vêm no pacote G-Rollz?",
        resposta:
          "Depende da linha: a maioria vem com 2 unidades por pacote, e algumas linhas vêm com 4.",
      },
    ],
  },
  sadhu: {
    eyebrow: "Sedas e acessórios",
    headline: "Sadhu: sedas Morning, Evening e Night e acessórios",
    resumo:
      "As sedas Sadhu são organizadas por momento do dia: Morning, Evening e Night. A marca também tem cuias e cinzeiros de silicone, tesouras, piteiras de vidro, potes UV e isqueiros.",
    sobre: [
      "A Sadhu organiza as sedas pelo momento do dia, em três linhas: Morning, Evening e Night. A Morning tem a versão Silver em king size, a Evening tem uma versão Brown e a Night aparece também na linha Black, de livreto preto. Há 1¼, king size e versões longas, e algumas trazem tips no livreto.",
      "Os filtros seguem a mesma divisão (Morning Slim, Evening Eco Slim e Night Longo Slim), e os kits Spliff juntam seda e filtro da mesma linha.",
      "Fora das sedas, a Sadhu tem uma das linhas de acessórios mais completas do catálogo: cuias e mini cuias de silicone em várias cores, cinzeiros de silicone e o automotivo, tesouras de metal, de plástico e de poda, piteiras de vidro achatadas e longas, potes herméticos ultravioleta, máquinas de enrolar de 78 e 110 mm, cases e isqueiros maçarico e Clipper com estampa da marca.",
    ],
    destaques: [
      {
        titulo: "Morning, Evening, Night",
        descricao:
          "Três linhas de seda e filtro, organizadas por momento do dia, em vários tamanhos.",
      },
      {
        titulo: "Silicone",
        descricao: "Cuias, mini cuias e cinzeiros em várias cores, inclusive tie dye e neon.",
      },
      {
        titulo: "Tesouras",
        descricao: "Metal, plástico e de poda com trava, avulsas ou em kit com cuia.",
      },
    ],
    seoTitle: "Sadhu: sedas Morning, Evening e Night, cuias e tesouras | DeLaTrip",
    seoDescription:
      "Conheça a Sadhu: sedas e filtros das linhas Morning, Evening e Night, kits Spliff, cuias e cinzeiros de silicone, tesouras, piteiras de vidro e potes UV.",
    faq: [
      {
        pergunta: "Qual a diferença entre Sadhu Morning, Evening e Night?",
        resposta:
          "São as três linhas de seda e filtro da marca, nomeadas pelo momento do dia. A Evening tem versão Brown e a Night tem versão Black, de livreto preto. Confira a descrição de cada produto para ver o papel.",
      },
      {
        pergunta: "O que é o kit Sadhu Spliff?",
        resposta: "É um kit com seda e filtro da mesma linha, nas versões Evening e Night.",
      },
      {
        pergunta: "A Sadhu tem cinzeiro para carro?",
        resposta:
          "Tem. O cinzeiro automotivo Sadhu encaixa no porta-copos e existe em plástico e em silicone.",
      },
      {
        pergunta: "Quais os tamanhos da máquina de enrolar Sadhu?",
        resposta: "78 mm, para sedas 1¼, e 110 mm, para sedas king size.",
      },
    ],
  },
};

export function getBrandPageContent(
  slug: string,
  nome: string,
  totalProdutos: number,
): BrandPageContent {
  const base = templatePadrao(nome, totalProdutos);
  const custom = BRAND_PAGES[slug];
  return custom ? { ...base, ...custom } : base;
}
