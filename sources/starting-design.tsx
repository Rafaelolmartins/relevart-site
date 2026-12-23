import {
  Page,
  Section,
  Text,
  Metrics,
  Table,
  Bars,
  Grid,
  Segmented,
  Select,
  Input,
  Toggle,
  Button,
  Callout,
  Rows,
  TableOfContents,
  Divider,
  LinkCards,
  useGrokTheme,
  useState,
  useMemo,
} from "grok/canvas";

type Nicho =
  | "Setup gamer & mesa"
  | "Decoração & casa"
  | "Cozinha, café & bar"
  | "Personalizados & kits"
  | "Articulados & colecionáveis"
  | "Fidgets & sazonais 2027";

type LicencaId =
  | "Deltaprints"
  | "STLFLIX"
  | "Tagify3D"
  | "Cinderwing3D"
  | "BotanyChic"
  | "ZOU3D"
  | "Chichi.stl";

type Impressora = "Snapmaker U1" | "A1 Mini + AMS" | "Ambas";
type Ordenacao = "score" | "nicho" | "licenca";

interface LicencaInfo {
  id: LicencaId;
  plataforma: string;
  precoOriginal: string;
  custoBrl: number;
  noComboPrincipal: boolean;
  marketplacesOk: string;
  fotosOficiais: string;
  url: string;
  observacao: string;
}

interface OpcaoRaw {
  id: number;
  modelo: string;
  tituloPt: string;
  nicho: Nicho;
  licenca: LicencaId;
  url: string;
  urlTipo: "direto" | "catalogo";
  impressora: Impressora;
  formato: string;
  faixaTicketBr: string;
  subscores: [number, number, number, number, number, number];
  motivoBr: string;
  jaNoPilotoAnterior: boolean;
  noTop12Sugerido: boolean;
}

interface Opcao extends OpcaoRaw {
  score: number;
}

const FX = {
  data: "23/12/2026 (00:02 UTC)",
  fonte: "open.er-api.com",
  usdBrl: 5.6588,
  eurBrl: 6.059,
};

const CRITERIOS = [
  {
    nome: "1. Demanda comprovada no BR",
    peso: 25,
    regra: "Evidência real de busca e vendas em Mercado Livre e Shopee Brasil (benchmark dez/2026), não apenas tendência externa.",
  },
  {
    nome: "2. Ticket e margem pós-taxas",
    peso: 20,
    regra: "Faixa-alvo de R$ 49 a R$ 159 em peça única ou kit, evitando a guerra de preço abaixo de R$ 30 (taxas Shopee/ML).",
  },
  {
    nome: "3. Diferencial multicolor / nome",
    peso: 15,
    regra: "Explora 4 cabeçotes da Snapmaker U1 ou AMS Lite da A1 Mini e/ou personalização por nome, dificultando cópia em 1 cor.",
  },
  {
    nome: "4. Eficiência operacional (6h/dia, PLA)",
    peso: 15,
    regra: "Encaixe confortável na mesa, poucos suportes, baixo risco de quebra no frete e acabamento rápido para operação enxuta.",
  },
  {
    nome: "5. Licença comercial limpa e econômica",
    peso: 15,
    regra: "Permissão explícita de venda em marketplaces BR dentro do teto de ~R$ 200/mês; peso maior para planos que cobrem vários SKUs.",
  },
  {
    nome: "6. Segurança de PI e giro contínuo",
    peso: 10,
    regra: "Zero franquia, personagem ou marca de terceiro; prioriza demanda o ano inteiro em relação a janelas curtas.",
  },
];

const LICENCAS: Record<LicencaId, LicencaInfo> = {
  Deltaprints: {
    id: "Deltaprints",
    plataforma: "Patreon (All-Access)",
    precoOriginal: "US$ 16,00/mês",
    custoBrl: Number((16 * FX.usdBrl).toFixed(2)),
    noComboPrincipal: true,
    marketplacesOk: "Sim (venda de impressões físicas)",
    fotosOficiais: "Sim (renders do catálogo)",
    url: "https://www.patreon.com/cw/deltaprints/membership",
    observacao: "650+ modelos de decoração, setup, cozinha e geradores paramétricos.",
  },
  STLFLIX: {
    id: "STLFLIX",
    plataforma: "Assinatura Mensal (ou Anual)",
    precoOriginal: "R$ 89,00/mês (anual R$ 999 à vista)",
    custoBrl: 89.0,
    noComboPrincipal: true,
    marketplacesOk: "Sim (acervo original sem PI)",
    fotosOficiais: "Sim (fotos e vídeos com direito de uso)",
    url: "https://help.stlflix.com/pt-BR/articles/17338035-planos-e-beneficios-da-stlflix-e-da-stlai",
    observacao: "Mensal libera os últimos 80 modelos + Drops + 300 coins iniciais; anual libera 4.000+ modelos.",
  },
  Tagify3D: {
    id: "Tagify3D",
    plataforma: "GitHub (Open-source MIT)",
    precoOriginal: "Grátis (MIT)",
    custoBrl: 0.0,
    noComboPrincipal: true,
    marketplacesOk: "Sim (licença MIT)",
    fotosOficiais: "Não (fotos próprias)",
    url: "https://github.com/doccaz/tagify3d",
    observacao: "Gerador no navegador de chaveiros, placas de nome e tags pet em relevo/duas cores.",
  },
  Cinderwing3D: {
    id: "Cinderwing3D",
    plataforma: "Patreon (Comercial)",
    precoOriginal: "US$ 10,00/mês",
    custoBrl: Number((10 * FX.usdBrl).toFixed(2)),
    noComboPrincipal: false,
    marketplacesOk: "Sim (enquanto ativo)",
    fotosOficiais: "Verificar por post",
    url: "https://www.patreon.com/cinderwing3d/membership",
    observacao: "Referência em dragões articulados print-in-place; ideal para peças grandes na U1.",
  },
  BotanyChic: {
    id: "BotanyChic",
    plataforma: "Patreon (Standard / Platinum)",
    precoOriginal: "€ 9,00/mês (€ 15 Platinum)",
    custoBrl: Number((9 * FX.eurBrl).toFixed(2)),
    noComboPrincipal: false,
    marketplacesOk: "Sim (enquanto ativo)",
    fotosOficiais: "Verificar por tier",
    url: "https://www.patreon.com/cw/BotanyChic/membership",
    observacao: "Vasos e cachepôs com texturas orgânicas exclusivas; opcional se quiser reforçar decoração.",
  },
  ZOU3D: {
    id: "ZOU3D",
    plataforma: "Patreon (Comercial)",
    precoOriginal: "US$ 10,00/mês",
    custoBrl: Number((10 * FX.usdBrl).toFixed(2)),
    noComboPrincipal: false,
    marketplacesOk: "Sim (enquanto ativo)",
    fotosOficiais: "Verificar por post",
    url: "https://www.patreon.com/zou3d/membership",
    observacao: "Animais articulados print-in-place para kits multicolor; opcional.",
  },
  "Chichi.stl": {
    id: "Chichi.stl",
    plataforma: "Patreon (Comercial)",
    precoOriginal: "US$ 8,50/mês",
    custoBrl: Number((8.5 * FX.usdBrl).toFixed(2)),
    noComboPrincipal: false,
    marketplacesOk: "Sim (somente modelos sem PI)",
    fotosOficiais: "Verificar por post",
    url: "https://www.patreon.com/chichistl/membership",
    observacao: "Clickers kawaii com switch mecânico; filtrar rigorosamente itens sem personagens.",
  },
};

const OPCOES_RAW: OpcaoRaw[] = [
  // 1-10: Setup gamer & mesa (10)
  {
    id: 1,
    modelo: '"Delta" Headphone Stand – Stealth Look',
    tituloPt: "Suporte de Headset Gamer Geométrico Bicolor",
    nicho: "Setup gamer & mesa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-delta-headphone-stand-stealth-look-3749/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 49,90 a R$ 79,90",
    subscores: [23, 18, 13, 14, 15, 10],
    motivoBr: "Suporte de headset tem 523 vendas recentes (típico R$ 49,90) e líderes no ML a R$ 78; visual stealth foge de PI.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 2,
    modelo: "Design Quickprint Headphone Stand – Swing",
    tituloPt: "Suporte de Headset Minimalista Curvo (Bicolor)",
    nicho: "Setup gamer & mesa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-design-quickprint-headphone-stand-swing-5356/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [22, 17, 12, 15, 15, 10],
    motivoBr: "Impressão rápida (quickprint) reduz custo de máquina na U1 mantendo ticket na faixa de R$ 50–70 no ML.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 3,
    modelo: "Modern Minimlist Headphone Holder",
    tituloPt: "Suporte de Fone de Ouvido Home Office Minimalista",
    nicho: "Setup gamer & mesa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-modern-minimlist-headphone-holder-11822/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [21, 17, 11, 14, 15, 10],
    motivoBr: "Atende público de home office e setup clean além do gamer tradicional, com baixa taxa de falha.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 4,
    modelo: "Spellcaster's Stash - Headphone & Controller Holder",
    tituloPt: "Suporte Duplo Headset + Controle Temático Multicolor",
    nicho: "Setup gamer & mesa",
    licenca: "STLFLIX",
    url: "https://www.myminifactory.com/object/3d-print-spellcaster-s-stash-headphone-controller-holder-767798",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 79,90 a R$ 119,90",
    subscores: [20, 19, 15, 11, 15, 10],
    motivoBr: "Combo 2 em 1 (headset + controle) em 4 cores na U1 puxa ticket premium sem infringir franquias.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: true,
  },
  {
    id: 5,
    modelo: "Input Nexus - Controller Holder",
    tituloPt: "Suporte de Controle Gamer Tech Multicolor",
    nicho: "Setup gamer & mesa",
    licenca: "STLFLIX",
    url: "https://cults3d.com/en/3d-model/home/input-nexus-controller-holder",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Peça única / Kit 2 un.",
    faixaTicketBr: "R$ 39,90 a R$ 69,90",
    subscores: [22, 16, 14, 14, 15, 10],
    motivoBr: "Suporte de controle tem demanda contínua (R$ 34,90+ no ML); versão em 2–3 cores ou par eleva margem.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 6,
    modelo: "Control Hub - Controller Holder",
    tituloPt: "Base Organizadora de Controle Gamer (Compacta)",
    nicho: "Setup gamer & mesa",
    licenca: "STLFLIX",
    url: "https://www.myminifactory.com/object/3d-print-control-hub-controller-holder-775689",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Peça única / Kit 2 un.",
    faixaTicketBr: "R$ 39,90 a R$ 64,90",
    subscores: [21, 15, 13, 14, 15, 10],
    motivoBr: "Produção em lote na A1 Mini AMS com fotos oficiais STLFLIX prontas para testar anúncio rápido.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: false,
  },
  {
    id: 7,
    modelo: "Modern remote & more organizer",
    tituloPt: "Porta-Controles Remotos de Mesa Moderno Bicolor",
    nicho: "Setup gamer & mesa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-modern-remote-more-organizer-1367/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Peça única",
    faixaTicketBr: "R$ 39,90 a R$ 54,90",
    subscores: [23, 15, 11, 15, 15, 10],
    motivoBr: "Organizadores de controle remoto registram 329 a 741 vendas/mês no ML; peça rígida e fácil de embalar.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 8,
    modelo: "Ribbed Design Remote Control Holder, Remote Caddy",
    tituloPt: "Organizador Canelado de Controles Remotos (Sala/TV)",
    nicho: "Setup gamer & mesa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-ribbed-design-remote-control-holder-remote-caddy-9987/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Peça única",
    faixaTicketBr: "R$ 39,90 a R$ 54,90",
    subscores: [22, 15, 11, 15, 15, 10],
    motivoBr: "Textura canelada conversa com tendência de decoração minimalista e permite kit combinando com vasos.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: false,
  },
  {
    id: 9,
    modelo: "ORGANIO – Organize Your Space in Style",
    tituloPt: "Organizador de Mesa Orgânico para Home Office",
    nicho: "Setup gamer & mesa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-organio-organize-your-space-in-style-37454/",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Peça única",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [19, 17, 12, 14, 15, 10],
    motivoBr: "Design orgânico de alto valor percebido para mesas de trabalho; fácil de escalar nas duas impressoras.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 10,
    modelo: 'Phone & Smartwatch Holder Set "TechTwist Duo"',
    tituloPt: "Kit Suporte Celular + Smartwatch Bicolor de Mesa",
    nicho: "Setup gamer & mesa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-phone-smartwatch-holder-set-techtwist-duo-23447/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 2 un.",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [19, 16, 12, 14, 15, 10],
    motivoBr: "Kit 2 peças evita guerra de preço dos suportes simples de R$ 15 e cabe em lote na A1 Mini.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },

  // 11-22: Decoração & casa (12)
  {
    id: 11,
    modelo: "LUNEA – Elegant Twisted Ribbed Vase",
    tituloPt: "Kit 3 Vasos Decorativos Torcidos Canelados Bicolor",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-lunea-elegant-twisted-ribbed-vase-37466/",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 49,90 a R$ 79,90",
    subscores: [24, 18, 13, 14, 15, 10],
    motivoBr: "Kits de 3 vasos somam 461 a 941 vendas/mês na Shopee e atingem R$ 59,90 em duas cores no ML.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 12,
    modelo: "FJORA – Scandinavian Design Vase",
    tituloPt: "Kit 3 Vasos Escandinavos Orgânicos Minimalistas",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/model-catalog/",
    urlTipo: "catalogo",
    impressora: "Ambas",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 49,90 a R$ 79,90",
    subscores: [23, 18, 12, 14, 15, 10],
    motivoBr: "Estética escandinava limpa com alta conversão em kits de 3 tamanhos para estantes e aparadores.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: false,
  },
  {
    id: 13,
    modelo: 'Design vase "Half ribbed"',
    tituloPt: "Kit 2 Vasos Meio Canelados Bicolor (Tendência Japandi)",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-design-vase-half-ribbed-27805/",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Kit 2–3 un.",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [22, 17, 13, 14, 15, 10],
    motivoBr: "Divisão lisa/canelada valoriza troca de cor por camada sem gerar desperdício de purga.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 14,
    modelo: "Japandi Design Vase",
    tituloPt: "Vaso Alto Japandi para Flores Secas (22–25 cm)",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-japandi-design-vase-491/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única / Kit 2 un.",
    faixaTicketBr: "R$ 59,90 a R$ 89,90",
    subscores: [21, 18, 11, 13, 15, 10],
    motivoBr: "Altura de 22–25 cm aproveita o volume de 270 mm da U1 para competir em faixa acima dos mini vasos.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 15,
    modelo: '"Sereno" – ribbed planter with base',
    tituloPt: "Kit 2 Cachepôs Canelados com Prato Coletor Bicolor",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-sereno-ribbed-planter-with-base-4866/",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Kit 2–3 un.",
    faixaTicketBr: "R$ 49,90 a R$ 74,90",
    subscores: [24, 17, 13, 14, 15, 10],
    motivoBr: "Cachepô com prato contrastante resolve dor real de quem compra para suculentas e sustenta ticket de kit.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 16,
    modelo: "2-Piece Ribbed Planter Set with a Clever Self-Watering Twist",
    tituloPt: "Kit 2 Vasos Auto-Irrigáveis Canelados Bicolor",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-2-piece-ribbed-planter-set-with-a-clever-self-watering-twist-4722/",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Kit 2 un.",
    faixaTicketBr: "R$ 54,90 a R$ 79,90",
    subscores: [21, 18, 12, 13, 15, 10],
    motivoBr: "Função auto-irrigável agrega utilidade clara sobre cachepôs comuns e justifica preço maior.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 17,
    modelo: "ONDA – Modern Ribbed Planter",
    tituloPt: "Cachepô Canelado Tripla Camada Onda (Kit 2 un.)",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/model-catalog/",
    urlTipo: "catalogo",
    impressora: "Ambas",
    formato: "Kit 2–3 un.",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [21, 17, 12, 14, 15, 10],
    motivoBr: "Silhueta em camadas oferece diferencial visual forte em fotos de catálogo no ML e Shopee.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 18,
    modelo: "360-Degree Rotatable Ribbed Multi-Tray",
    tituloPt: "Bandeja Giratória 360° Canelada para Penteadeira/Mesa",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-360-degree-rotatable-ribbed-multi-tray-18992/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 59,90 a R$ 89,90",
    subscores: [20, 18, 12, 12, 15, 10],
    motivoBr: "Bandeja decorativa + função giratória funciona como peça âncora ou combo com vasos (ML a R$ 69,99).",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 19,
    modelo: "Ribbed Design Candle, Tealight Holder Set",
    tituloPt: "Kit 3 Porta-Velas Canelados para Vela LED",
    nicho: "Decoração & casa",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-ribbed-design-candle-tealight-holder-set-24799/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 44,90 a R$ 64,90",
    subscores: [18, 16, 11, 15, 15, 10],
    motivoBr: "Baixo consumo de PLA e alta percepção de presente; anunciar exclusivamente para vela LED (segurança PLA).",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 20,
    modelo: "Bubble Planter - Vase with Organic Texture",
    tituloPt: "Kit 2 Vasos/Cachepôs Textura Orgânica Bolhas",
    nicho: "Decoração & casa",
    licenca: "BotanyChic",
    url: "https://www.printables.com/model/1633990-bubble-planter-vase-with-organic-texture",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Kit 2–3 un.",
    faixaTicketBr: "R$ 54,90 a R$ 79,90",
    subscores: [21, 17, 12, 14, 10, 10],
    motivoBr: "Textura autoral difícil de achar em anúncios genéricos BR; exige assinatura extra de € 9/mês.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 21,
    modelo: "Interlock Weave Planter / Bowl",
    tituloPt: "Cachepô / Bowl Trançado Interlock Minimalista",
    nicho: "Decoração & casa",
    licenca: "BotanyChic",
    url: "https://3dfinder.io/model/makerworld/1722478-interlock-weave-planter-bowl-botany-chic?lang=en",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Peça única / Kit 2 un.",
    faixaTicketBr: "R$ 49,90 a R$ 74,90",
    subscores: [20, 17, 11, 14, 10, 10],
    motivoBr: "Acabamento de relevo profundo cria aparência de cerâmica usinada; depende de licença extra BotanyChic.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 22,
    modelo: "The Daniela Vase",
    tituloPt: "Vaso Decorativo Escultural Daniela (Kit 2 un.)",
    nicho: "Decoração & casa",
    licenca: "BotanyChic",
    url: "https://makerworld.com/en/models/966509-the-daniela-vase-a-botany-chic-creation-decor",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Kit 2 un.",
    faixaTicketBr: "R$ 59,90 a R$ 89,90",
    subscores: [19, 18, 11, 13, 10, 10],
    motivoBr: "Boa opção para vitrine de marca própria (Instagram/Nuvemshop) se optar pelo Patreon BotanyChic.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },

  // 23-30: Cozinha, café & bar (8)
  {
    id: 23,
    modelo: "Wavy design Nespresso capsule holder – organizer",
    tituloPt: "Organizador Ondulado para Cápsulas (Compatível Nespresso)",
    nicho: "Cozinha, café & bar",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-wavy-design-nespresso-capsule-holder-organizer-7611/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 64,90 a R$ 89,90",
    subscores: [21, 19, 12, 14, 15, 10],
    motivoBr: "Dispenser de cápsulas vende a R$ 69,99+ no BR sem contato direto com alimento; usar 'compatível com' no título.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: true,
  },
  {
    id: 24,
    modelo: "Wavy Holder for Dolche Gusto Capsules",
    tituloPt: "Suporte Ondulado para Cápsulas (Compatível Dolce Gusto)",
    nicho: "Cozinha, café & bar",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-wavy-holder-for-dolche-gusto-capsules-4396/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 69,90 a R$ 94,90",
    subscores: [20, 19, 12, 13, 15, 10],
    motivoBr: "Padrão Dolce Gusto é muito popular no Brasil e amplia o catálogo de cantinho do café na mesma licença.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 25,
    modelo: "Coffee Tower Pod Dispenser",
    tituloPt: "Torre Dispenser Vertical para Cápsulas de Café",
    nicho: "Cozinha, café & bar",
    licenca: "STLFLIX",
    url: "https://platform.stlflix.com/",
    urlTipo: "catalogo",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 69,90 a R$ 99,90",
    subscores: [21, 19, 13, 13, 15, 10],
    motivoBr: "Formato torre vertical economiza espaço na bancada, tem forte apelo em vídeo curto e inclui fotos STLFLIX.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: false,
  },
  {
    id: 26,
    modelo: "Kimono Can Holder",
    tituloPt: "Porta-Lata Térmico Decorativo Kimono (350/473 ml)",
    nicho: "Cozinha, café & bar",
    licenca: "STLFLIX",
    url: "https://platform.stlflix.com/",
    urlTipo: "catalogo",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 59,90 a R$ 84,90",
    subscores: [21, 18, 15, 13, 15, 10],
    motivoBr: "Porta-latas vendidos a R$ 59,90–89,90 no BR; manga externa não toca líquido e brilha em 3–4 cores na U1.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 27,
    modelo: "Beer Brick – The Ultimate Can Caddy",
    tituloPt: "Organizador de Latas Modular para Geladeira/Bar",
    nicho: "Cozinha, café & bar",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-beer-brick-the-ultimate-can-caddy-11460/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 69,90 a R$ 99,90",
    subscores: [18, 18, 11, 13, 15, 10],
    motivoBr: "Presente criativo para área gourmet e churrasco, sem usar marcas de bebida (zero risco de PI).",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 28,
    modelo: "Smart bottle rack",
    tituloPt: "Kit 3 Suportes Empilháveis para Garrafas (Geladeira/Adega)",
    nicho: "Cozinha, café & bar",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-smart-bottle-rack-37409/",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Kit 3 módulos",
    faixaTicketBr: "R$ 59,90 a R$ 89,90",
    subscores: [18, 17, 10, 14, 15, 10],
    motivoBr: "Utilidade doméstica perene em kit empilhável; fácil de imprimir sem suportes e bom ticket em conjunto.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 29,
    modelo: "Dragons of the Coasters",
    tituloPt: "Kit 4 Porta-Copos Dragão em Relevo Multicolor",
    nicho: "Cozinha, café & bar",
    licenca: "STLFLIX",
    url: "https://www.myminifactory.com/object/3d-print-dragons-of-the-coasters-393915",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 4 un.",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [18, 16, 14, 15, 15, 10],
    motivoBr: "Peças planas rápidas na A1 Mini AMS, alto impacto visual em 3–4 cores; avisar uso com bebidas frias/mornas.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 30,
    modelo: "Coaster Designer (Deltaprints)",
    tituloPt: "Kit 6 Porta-Copos Geométricos Bicolor com Base",
    nicho: "Cozinha, café & bar",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/3d-printable-coaster-designer/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 6 un. + base",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [19, 16, 13, 15, 15, 10],
    motivoBr: "Gerador permite criar coleções exclusivas em segundos e vender em kit com suporte para elevar ticket.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },

  // 31-38: Personalizados & kits com nome (8)
  {
    id: 31,
    modelo: "Tagify3D — Chaveiros com Nome em 2 Cores (Kit)",
    tituloPt: "Kit 15 Chaveiros Personalizados com Nome (2 Cores)",
    nicho: "Personalizados & kits",
    licenca: "Tagify3D",
    url: "https://github.com/doccaz/tagify3d",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 10–20 un.",
    faixaTicketBr: "R$ 69,90 a R$ 139,90",
    subscores: [25, 19, 15, 12, 15, 10],
    motivoBr: "Busca alta o ano todo no BR; kits de 10–20 un. vendem de R$ 46 a R$ 139,90 com licença MIT gratuita.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 32,
    modelo: "Tagify3D — Chaveiros de Nicho (Corrida, Crossfit, Profissões)",
    tituloPt: "Kit 5 Chaveiros Personalizados de Nicho (Corrida/Treino)",
    nicho: "Personalizados & kits",
    licenca: "Tagify3D",
    url: "https://github.com/doccaz/tagify3d",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 5–10 un.",
    faixaTicketBr: "R$ 49,90 a R$ 89,90",
    subscores: [24, 17, 15, 12, 15, 10],
    motivoBr: "Chaveiro de corrida tem 392 vendas/mês na Shopee; vender em kit para grupos/assessorias multiplica ticket.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 33,
    modelo: "Tagify3D — Plaquinhas Pet Personalizadas (Kit)",
    tituloPt: "Kit 3 Plaquinhas de Identificação Pet com Nome e Telefone",
    nicho: "Personalizados & kits",
    licenca: "Tagify3D",
    url: "https://github.com/doccaz/tagify3d",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 39,90 a R$ 49,90",
    subscores: [23, 13, 14, 13, 15, 10],
    motivoBr: "Plaquinha pet soma 14,3 mil vendas na Shopee (unitário R$ 19,90); kit com 3 cores/modelos viabiliza margem.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 34,
    modelo: "Tagify3D — Placa de Mesa / Porta com Nome em Relevo",
    tituloPt: "Placa de Mesa Personalizada com Nome e Profissão (2 Cores)",
    nicho: "Personalizados & kits",
    licenca: "Tagify3D",
    url: "https://github.com/doccaz/tagify3d",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 49,90 a R$ 79,90",
    subscores: [19, 18, 15, 13, 15, 10],
    motivoBr: "Presente corporativo e de consultório com alto valor percebido, zero custo de licença e rápido na U1.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 35,
    modelo: "Tagify3D — Kit Tags de Mochila Escolar / Mala de Viagem",
    tituloPt: "Kit 4 Tags de Identificação com Nome (Mochila/Mala)",
    nicho: "Personalizados & kits",
    licenca: "Tagify3D",
    url: "https://github.com/doccaz/tagify3d",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 4 un.",
    faixaTicketBr: "R$ 44,90 a R$ 59,90",
    subscores: [21, 16, 15, 13, 15, 9],
    motivoBr: "Demanda forte em janeiro/fevereiro (volta às aulas 01/02) e férias escolares, em lote na A1 Mini.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: true,
  },
  {
    id: 36,
    modelo: "Keychain Generator by Deltaprints",
    tituloPt: "Kit 20 Chaveiros Corporativos / Lembrancinhas Bicolor",
    nicho: "Personalizados & kits",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/keychain-generator-by-deltaprints/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 10–20 un.",
    faixaTicketBr: "R$ 69,90 a R$ 139,90",
    subscores: [22, 18, 14, 12, 15, 10],
    motivoBr: "Alternativa rápida ao Tagify3D já inclusa na assinatura Deltaprints para pedidos de lembrancinhas.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 37,
    modelo: "Bottle Opener Customizer (Deltaprints)",
    tituloPt: "Kit 4 Abridores de Garrafa Personalizados (Churrasco/Eventos)",
    nicho: "Personalizados & kits",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/bottle-opener-customizer/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 4 un.",
    faixaTicketBr: "A validar (est. R$ 59–89)",
    subscores: [17, 16, 14, 11, 15, 10],
    motivoBr: "Forte apelo de presente e eventos; exige moeda/inserto metálico para durabilidade — validar CMV antes.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 38,
    modelo: "Sanctuary - Key Holder",
    tituloPt: "Porta-Chaves de Parede Decorativo Multicolor",
    nicho: "Personalizados & kits",
    licenca: "STLFLIX",
    url: "https://www.myminifactory.com/object/3d-print-sanctuary-key-holder-798532",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única",
    faixaTicketBr: "R$ 54,90 a R$ 79,90",
    subscores: [18, 17, 13, 13, 15, 10],
    motivoBr: "Presente de casa nova com boa margem na U1 e opção de personalizar cor/nome da família.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },

  // 39-45: Articulados & colecionáveis multicolor (7)
  {
    id: 39,
    modelo: "Crystal Dragon (Cinderwing3D)",
    tituloPt: "Dragão de Cristal Articulado Grande Multicolor (35–45 cm)",
    nicho: "Articulados & colecionáveis",
    licenca: "Cinderwing3D",
    url: "https://www.cinderwing3d.com",
    urlTipo: "catalogo",
    impressora: "Snapmaker U1",
    formato: "Peça única grande",
    faixaTicketBr: "R$ 59,90 a R$ 99,90",
    subscores: [23, 17, 15, 11, 10, 9],
    motivoBr: "Dragão grande (38 cm bicolor) vende a R$ 59,80+ no BR e foge da guerra de R$ 13–25; exige Patreon extra.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: false,
  },
  {
    id: 40,
    modelo: "Gemstone Dragon (Cinderwing3D)",
    tituloPt: "Dragão Gema Articulado Multicolor (Sem Suportes)",
    nicho: "Articulados & colecionáveis",
    licenca: "Cinderwing3D",
    url: "https://cults3d.com/en/3d-model/art/gemstone-dragon",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única grande",
    faixaTicketBr: "R$ 59,90 a R$ 94,90",
    subscores: [21, 17, 15, 12, 10, 9],
    motivoBr: "Escamas mais suaves que o Crystal Dragon reduzem risco de quebra de pontas no frete.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 41,
    modelo: "Cherry Blossom Dragon (Cinderwing3D)",
    tituloPt: "Dragão Flor de Cerejeira Articulado Multicolor",
    nicho: "Articulados & colecionáveis",
    licenca: "Cinderwing3D",
    url: "https://www.myminifactory.com/object/3d-print-cherry-blossom-dragon-360976",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única grande",
    faixaTicketBr: "R$ 64,90 a R$ 99,90",
    subscores: [20, 18, 15, 11, 10, 9],
    motivoBr: "Paleta floral em 3–4 cores na U1 amplia público feminino e de presentes; ótimo para Reels/TikTok.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 42,
    modelo: "Ocean Dragon (Cinderwing3D)",
    tituloPt: "Dragão do Oceano Articulado Print-in-Place",
    nicho: "Articulados & colecionáveis",
    licenca: "Cinderwing3D",
    url: "https://cults3d.com/en/3d-model/art/ocean-dragon-cinderwing3d-articulating-flexible-dragon-print-in-place-no-supports",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única grande",
    faixaTicketBr: "R$ 59,90 a R$ 94,90",
    subscores: [19, 17, 14, 12, 10, 9],
    motivoBr: "Diferenciação temática dentro do mesmo Patreon da Cinderwing3D, sem precisar de nova licença.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 43,
    modelo: "Great Stone Dragon (Cinderwing3D)",
    tituloPt: "Dragão de Pedra Articulado em Pé (Colecionável)",
    nicho: "Articulados & colecionáveis",
    licenca: "Cinderwing3D",
    url: "https://cults3d.com/en/3d-model/art/great-stone-dragon-standing-dragon-flexi-print-in-place-articulated-cinderwin",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única grande",
    faixaTicketBr: "R$ 69,90 a R$ 109,90",
    subscores: [18, 18, 14, 11, 10, 9],
    motivoBr: "Formato em pé vira peça de estante/setup com ticket superior aos flexis deitados comuns.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 44,
    modelo: "Zou Octopus – Articulated Octopus",
    tituloPt: "Kit 3 Polvos Articulados Multicolor (Coleção Mesa)",
    nicho: "Articulados & colecionáveis",
    licenca: "ZOU3D",
    url: "https://cults3d.com/en/3d-model/art/zou-octopus-articulated-octopus",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 44,90 a R$ 59,90",
    subscores: [20, 14, 14, 13, 10, 9],
    motivoBr: "Animais articulados vendem em volume, mas exigem formato kit para escapar de R$ 15; licença extra US$ 10.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 45,
    modelo: "Zou Snake – Print in Place",
    tituloPt: "Kit 2 Cobras Articuladas Multicolor Print-in-Place",
    nicho: "Articulados & colecionáveis",
    licenca: "ZOU3D",
    url: "https://cults3d.com/en/3d-model/art/zou-snake-print-in-place",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Kit 2 un.",
    faixaTicketBr: "R$ 44,90 a R$ 64,90",
    subscores: [18, 14, 13, 13, 10, 9],
    motivoBr: "Boa opção secundária se assinar ZOU3D; demanda menor que dragões e exige cuidado na embalagem.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },

  // 46-50: Fidgets & sazonais 2027 (5)
  {
    id: 46,
    modelo: "Fidget Clicker Collection (STLFLIX)",
    tituloPt: "Kit 3 Clickers Fidget Mecânicos Multicolor (Chaveiro)",
    nicho: "Fidgets & sazonais 2027",
    licenca: "STLFLIX",
    url: "https://platform.stlflix.com/",
    urlTipo: "catalogo",
    impressora: "A1 Mini + AMS",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 39,90 a R$ 49,90",
    subscores: [14, 13, 14, 12, 15, 9],
    motivoBr: "Aposta pequena (20% trend): no BR ainda tem volume modesto (kit 3 a R$ 44,90 no ML), mas zero custo extra na STLFLIX.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: false,
  },
  {
    id: 47,
    modelo: "Chichi Aries Tamagotchi – Clicker Keychain (Linha Signos)",
    tituloPt: "Kit 3 Clickers Chaveiro Signos Kawaii (Com Switch)",
    nicho: "Fidgets & sazonais 2027",
    licenca: "Chichi.stl",
    url: "https://cults3d.com/en/3d-model/art/chichi-aries-tamagotchi-clicker-keychain",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 44,90 a R$ 59,90",
    subscores: [14, 14, 14, 11, 10, 9],
    motivoBr: "Tema signos evita PI (diferente de personagens), mas requer switch mecânico e Patreon extra de US$ 8,50.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 48,
    modelo: "Easter Bunny Baskets - Curious Bunny",
    tituloPt: "Cesta Coelhinho de Páscoa Decorativa Multicolor (Páscoa 28/03)",
    nicho: "Fidgets & sazonais 2027",
    licenca: "STLFLIX",
    url: "https://www.myminifactory.com/object/3d-print-easter-bunny-baskets-curious-bunny-282299",
    urlTipo: "direto",
    impressora: "Snapmaker U1",
    formato: "Peça única / Kit 2 un.",
    faixaTicketBr: "R$ 49,90 a R$ 79,90",
    subscores: [19, 17, 14, 13, 15, 6],
    motivoBr: "Páscoa 2027 (28/03) é a grande janela sazonal após volta às aulas; entrar no ar 3 semanas antes.",
    jaNoPilotoAnterior: true,
    noTop12Sugerido: true,
  },
  {
    id: 49,
    modelo: "Modern Ribbed Easter Bunny Set",
    tituloPt: "Kit 3 Coelhos Canelados Minimalistas (Páscoa 2027)",
    nicho: "Fidgets & sazonais 2027",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-modern-ribbed-easter-bunny-set-16338/",
    urlTipo: "direto",
    impressora: "Ambas",
    formato: "Kit 3 un.",
    faixaTicketBr: "R$ 49,90 a R$ 69,90",
    subscores: [18, 16, 12, 15, 15, 6],
    motivoBr: "Estética canelada conversa com o restante da linha Relevart e imprime rápido sem suportes.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
  {
    id: 50,
    modelo: "Modern Slim Ribbed Pencil Holder, Office Organizer",
    tituloPt: "Kit 2 Porta-Lápis Canelados Bicolor (Volta às Aulas 01/02)",
    nicho: "Fidgets & sazonais 2027",
    licenca: "Deltaprints",
    url: "https://deltaprints.de/commercial-3d-print-models-modern-slim-ribbed-pencil-holder-office-organizer-11249/",
    urlTipo: "direto",
    impressora: "A1 Mini + AMS",
    formato: "Kit 2 un.",
    faixaTicketBr: "R$ 39,90 a R$ 54,90",
    subscores: [20, 15, 12, 15, 15, 9],
    motivoBr: "Captura pico imediato de volta às aulas (01/02/2027) e segue vendendo o ano todo como item de escritório.",
    jaNoPilotoAnterior: false,
    noTop12Sugerido: false,
  },
];

const OPCOES: Opcao[] = OPCOES_RAW.map((o) => ({
  ...o,
  score: o.subscores.reduce((acc, v) => acc + v, 0),
}));

const TOP_12_IDS: number[] = OPCOES.filter((o) => o.noTop12Sugerido).map((o) => o.id);

const NICHOS_ORDEM: Nicho[] = [
  "Setup gamer & mesa",
  "Decoração & casa",
  "Cozinha, café & bar",
  "Personalizados & kits",
  "Articulados & colecionáveis",
  "Fidgets & sazonais 2027",
];

const LICENCAS_ORDEM: LicencaId[] = [
  "Deltaprints",
  "STLFLIX",
  "Tagify3D",
  "Cinderwing3D",
  "BotanyChic",
  "ZOU3D",
  "Chichi.stl",
];

function formatBrl(v: number): string {
  return "R$ " + v.toFixed(2).replace(".", ",");
}

const COMBO_PRINCIPAL_BRL =
  LICENCAS.Deltaprints.custoBrl + LICENCAS.STLFLIX.custoBrl + LICENCAS.Tagify3D.custoBrl;

const BARS_NICHO = NICHOS_ORDEM.map((n) => {
  const count = OPCOES.filter((o) => o.nicho === n).length;
  return { label: n, value: count, display: count + " opções" };
}).sort((a, b) => b.value - a.value);

const BARS_LICENCA = LICENCAS_ORDEM.map((l) => {
  const count = OPCOES.filter((o) => o.licenca === l).length;
  return {
    label: l + (LICENCAS[l].noComboPrincipal ? " (Combo)" : " (Extra)"),
    value: count,
    display: count + " opções",
  };
}).sort((a, b) => b.value - a.value);

const FONTES_LINKS = [
  { title: "Deltaprints — Catálogo oficial de modelos comerciais", site: "deltaprints.de", date: "23/12/2026", href: "https://deltaprints.de/model-catalog/" },
  { title: "Deltaprints — Assinatura All-Access (Patreon)", site: "patreon.com", date: "23/12/2026", href: "https://www.patreon.com/cw/deltaprints/membership" },
  { title: "STLFLIX — Planos, preços e licença comercial (atualizado 09/12/2026)", site: "help.stlflix.com", date: "23/12/2026", href: "https://help.stlflix.com/pt-BR/articles/17338035-planos-e-beneficios-da-stlflix-e-da-stlai" },
  { title: "STLFLIX — Plataforma do catálogo", site: "platform.stlflix.com", date: "23/12/2026", href: "https://platform.stlflix.com/" },
  { title: "Tagify3D — Gerador paramétrico de chaveiros e placas (MIT)", site: "github.com", date: "23/12/2026", href: "https://github.com/doccaz/tagify3d" },
  { title: "Cinderwing3D — Assinatura comercial (Patreon)", site: "patreon.com", date: "23/12/2026", href: "https://www.patreon.com/cinderwing3d/membership" },
  { title: "BotanyChic — Assinatura comercial (Patreon)", site: "patreon.com", date: "23/12/2026", href: "https://www.patreon.com/cw/BotanyChic/membership" },
  { title: "ZOU3D — Assinatura comercial (Patreon)", site: "patreon.com", date: "23/12/2026", href: "https://www.patreon.com/zou3d/membership" },
  { title: "Chichi.stl — Assinatura comercial (Patreon)", site: "patreon.com", date: "23/12/2026", href: "https://www.patreon.com/chichistl/membership" },
];

export default function App() {
  const theme = useGrokTheme();
  const [nichoFiltro, setNichoFiltro] = useState<string>("Todos");
  const [licencaFiltro, setLicencaFiltro] = useState<string>("Todas");
  const [impressoraFiltro, setImpressoraFiltro] = useState<string>("Todas");
  const [apenasCombo, setApenasCombo] = useState<boolean>(false);
  const [busca, setBusca] = useState<string>("");
  const [ordem, setOrdem] = useState<Ordenacao>("score");
  const [selecionados, setSelecionados] = useState<number[]>([]);
  const [copiado, setCopiado] = useState<string>("");

  const opcoesFiltradas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    const list = OPCOES.filter((o) => {
      if (nichoFiltro !== "Todos" && o.nicho !== nichoFiltro) return false;
      if (licencaFiltro !== "Todas" && o.licenca !== licencaFiltro) return false;
      if (impressoraFiltro !== "Todas" && o.impressora !== impressoraFiltro) return false;
      if (apenasCombo && !LICENCAS[o.licenca].noComboPrincipal) return false;
      if (q) {
        const hay = (o.modelo + " " + o.tituloPt + " " + o.nicho + " " + o.licenca + " " + o.motivoBr).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (ordem === "score") return b.score - a.score || a.id - b.id;
      if (ordem === "nicho") return a.nicho.localeCompare(b.nicho) || b.score - a.score;
      return a.licenca.localeCompare(b.licenca) || b.score - a.score;
    });
  }, [nichoFiltro, licencaFiltro, impressoraFiltro, apenasCombo, busca, ordem]);

  const itensSelecionados = useMemo(
    () => selecionados.map((id) => OPCOES.find((o) => o.id === id)).filter((x): x is Opcao => Boolean(x)),
    [selecionados]
  );

  const licencasNecessarias = useMemo(() => {
    const set = new Set<LicencaId>();
    for (const item of itensSelecionados) set.add(item.licenca);
    return Array.from(set).map((id) => LICENCAS[id]);
  }, [itensSelecionados]);

  const custoMensalSelecao = useMemo(
    () => licencasNecessarias.reduce((acc, l) => acc + l.custoBrl, 0),
    [licencasNecessarias]
  );

  const textoWhatsapp = useMemo(() => {
    if (itensSelecionados.length === 0) return "";
    const linhas = [
      "Relevart — Minha seleção dos " + itensSelecionados.length + " pilotos:",
      "",
      ...itensSelecionados.map(
        (o, idx) =>
          (idx + 1) +
          ". [#" +
          o.id +
          "] " +
          o.tituloPt +
          " (" +
          o.modelo +
          ") — " +
          o.nicho +
          " | " +
          o.licenca +
          " | " +
          o.impressora +
          " | Nota " +
          o.score +
          "/100"
      ),
      "",
      "Licenças necessárias (" + licencasNecessarias.length + "): " + licencasNecessarias.map((l) => l.id + " (" + formatBrl(l.custoBrl) + ")").join(", "),
      "Custo mensal estimado de licenças: " + formatBrl(custoMensalSelecao) + "/mês (câmbio 23/12/2026)",
    ];
    return linhas.join("\n");
  }, [itensSelecionados, licencasNecessarias, custoMensalSelecao]);

  const toggleSelecao = (id: number) => {
    setCopiado("");
    setSelecionados((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const carregarTop12 = () => {
    setCopiado("");
    setSelecionados(TOP_12_IDS);
  };

  const limparSelecao = () => {
    setCopiado("");
    setSelecionados([]);
  };

  const copiarSelecao = () => {
    if (!textoWhatsapp) return;
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(textoWhatsapp)
        .then(() => setCopiado("Lista copiada. Agora é só colar no WhatsApp."))
        .catch(() => setCopiado("Selecione e copie o texto no quadro abaixo."));
    } else {
      setCopiado("Selecione e copie o texto no quadro abaixo.");
    }
  };

  const top12Itens = useMemo(
    () => OPCOES.filter((o) => o.noTop12Sugerido).sort((a, b) => b.score - a.score),
    []
  );

  return (
    <Page
      width="wide"
      title="Relevart — 50 opções para escolha dos 12 pilotos"
      summary="Curadoria de 50 modelos reais com licença comercial verificada, pontuados por aderência ao que vende no Brasil (Mercado Livre e Shopee), para a Gabi escolher os 12 SKUs iniciais da Snapmaker U1 e da Bambu Lab A1 Mini com AMS Lite."
    >
      <TableOfContents
        items={[
          { label: "Resumo e como escolher", id: "resumo" },
          { label: "Critérios de aderência (0–100)", id: "criterios" },
          { label: "Comparativo de licenças", id: "licencas" },
          { label: "Catálogo interativo (50 opções)", id: "catalogo" },
          { label: "Sugestão Top 12 pelo score", id: "top12" },
          { label: "Fontes e premissas", id: "fontes" },
        ]}
      />

      <Section heading="Resumo e como escolher" id="resumo">
        <Text>
          Esta curadoria reúne 50 produtos reais e sem risco de propriedade intelectual, pensados para fugir da guerra de preço abaixo de R$ 30 na Shopee e capturar tickets de R$ 49 a R$ 139 em kits, multicolor e personalização com nome. Clique em "Selecionar" nas 12 opções preferidas, confira o custo automático das licenças no painel de seleção e copie a lista pronta para enviar no WhatsApp.
        </Text>
        <Metrics
          metrics={[
            { value: OPCOES.length, label: "Opções verificadas", detail: "6 nichos, zero franquias/PI" },
            { value: "12 SKUs", label: "Meta do piloto", detail: "Equilibrados entre U1 e A1 Mini" },
            { value: LICENCAS_ORDEM.length, label: "Licenças mapeadas", detail: "3 no combo principal + 4 opcionais" },
            { value: formatBrl(COMBO_PRINCIPAL_BRL), label: "Combo principal / mês", detail: "Cobre 39 das 50 opções (meta ~R$ 200)" },
          ]}
        />
        <Callout tone="info" lead="Atenção ao fechar a página.">
          As marcações feitas aqui ficam apenas na sua sessão atual do navegador e não são salvas ao fechar a aba. Ao terminar de escolher as 12 opções, clique em "Copiar minha seleção (WhatsApp)" para mandar a lista final.
        </Callout>
      </Section>

      <Section
        heading="Critérios de aderência ao que está sendo vendido (nota 0–100)"
        id="criterios"
        caption="Cada uma das 50 opções foi pontuada nos 6 critérios abaixo com base no Benchmark de Nichos 3D (dez/2026) e nas restrições da operação (PLA, 6h/dia)."
      >
        <Table
          columns={["Critério", "Peso máximo", "Como pontua"]}
          align={["start", "end", "start"]}
          rows={CRITERIOS.map((c) => [c.nome, c.peso + " pts", c.regra])}
        />
        <Grid columns={2}>
          <Section heading="Distribuição das 50 opções por nicho">
            <Bars bars={BARS_NICHO} emphasis={0} />
          </Section>
          <Section heading="Cobertura por licença comercial">
            <Bars bars={BARS_LICENCA} emphasis={0} />
          </Section>
        </Grid>
      </Section>

      <Section
        heading="Comparativo de licenças comerciais"
        id="licencas"
        caption={"Conversão em reais feita com câmbio de " + FX.data + " (" + FX.fonte + "): USD/BRL = R$ " + FX.usdBrl.toFixed(2).replace(".", ",") + " e EUR/BRL = R$ " + FX.eurBrl.toFixed(2).replace(".", ",") + ". Valores em moeda estrangeira variam com o câmbio e IOF do cartão."}
      >
        <Table
          columns={["Criador / Plataforma", "Valor original", "Estimativa / mês", "Opções cobertas", "Marketplaces BR", "Fotos oficiais", "Papel no piloto"]}
          align={["start", "start", "end", "end", "start", "start", "start"]}
          rows={LICENCAS_ORDEM.map((id) => {
            const l = LICENCAS[id];
            const qtd = OPCOES.filter((o) => o.licenca === id).length;
            return [
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: theme.text.primary, textDecoration: "underline" }}
              >
                {l.id} ({l.plataforma})
              </a>,
              l.precoOriginal,
              formatBrl(l.custoBrl),
              String(qtd),
              l.marketplacesOk,
              l.fotosOficiais,
              l.noComboPrincipal
                ? { text: "Combo principal", tone: "success" }
                : "Opcional (se escolher item)",
            ];
          })}
        />
        <Text>
          O combo principal (Deltaprints All-Access + STLFLIX Mensal + Tagify3D gratuito) soma {formatBrl(COMBO_PRINCIPAL_BRL)}/mês, fica abaixo do teto de R$ 200/mês e já cobre 39 das 50 opções. Assinaturas extras (Cinderwing3D, BotanyChic, ZOU3D, Chichi.stl) só entram se a Gabi escolher algum produto específico delas.
        </Text>
      </Section>

      <Section
        heading="Catálogo interativo das 50 opções"
        id="catalogo"
        caption="Filtre por nicho, licença, impressora ou palavra-chave. Selecione até 12 opções para ver o custo automático de licenças."
        actions={
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Button label="Carregar Top 12 sugerido" onClick={carregarTop12} variant="quiet" />
            <Button label="Limpar seleção" onClick={limparSelecao} variant="quiet" disabled={selecionados.length === 0} />
          </div>
        }
      >
        <Grid columns={4}>
          <Select<string>
            label="Nicho"
            value={nichoFiltro}
            onChange={(v: string) => setNichoFiltro(v)}
            options={["Todos", ...NICHOS_ORDEM]}
          />
          <Select<string>
            label="Licença"
            value={licencaFiltro}
            onChange={(v: string) => setLicencaFiltro(v)}
            options={["Todas", ...LICENCAS_ORDEM]}
          />
          <Select<string>
            label="Impressora"
            value={impressoraFiltro}
            onChange={(v: string) => setImpressoraFiltro(v)}
            options={["Todas", "Snapmaker U1", "A1 Mini + AMS", "Ambas"]}
          />
          <Input
            label="Buscar modelo ou palavra-chave"
            value={busca}
            onChange={(v: string) => setBusca(v)}
            placeholder="Ex.: vaso, headset, café, nome..."
          />
        </Grid>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginTop: 8, marginBottom: 8 }}>
          <Segmented<Ordenacao>
            value={ordem}
            onChange={(v: Ordenacao) => setOrdem(v)}
            options={[
              { value: "score", label: "Maior score" },
              { value: "nicho", label: "Por nicho" },
              { value: "licenca", label: "Por licença" },
            ]}
          />
          <Toggle
            label={"Apenas combo principal (" + formatBrl(COMBO_PRINCIPAL_BRL) + "/mês)"}
            value={apenasCombo}
            onChange={(v: boolean) => setApenasCombo(v)}
          />
        </div>

        <Callout
          tone={selecionados.length > 12 ? "warning" : selecionados.length === 12 ? "success" : "info"}
          lead={
            "Selecionados: " +
            selecionados.length +
            " / 12" +
            (selecionados.length > 12
              ? " — você marcou mais de 12 itens; remova " + (selecionados.length - 12) + " para fechar o piloto."
              : selecionados.length === 12
              ? " — lista completa! Confira o resumo de licenças abaixo e copie para o WhatsApp."
              : " — mostrando " + opcoesFiltradas.length + " de " + OPCOES.length + " opções.")
          }
        >
          {itensSelecionados.length === 0 ? (
            "Nenhum produto selecionado ainda. Use o botão Selecionar na tabela abaixo ou clique em Carregar Top 12 sugerido para começar com uma base pronta."
          ) : (
            <div>
              <div style={{ marginBottom: 8 }}>
                <strong>Licenças exigidas pela sua seleção ({licencasNecessarias.length}):</strong>{" "}
                {licencasNecessarias.map((l) => l.id + " (" + formatBrl(l.custoBrl) + ")").join(" · ")} —{" "}
                <strong>Total estimado: {formatBrl(custoMensalSelecao)}/mês</strong>
                {custoMensalSelecao > 200 ? " (acima da meta de R$ 200/mês)" : " (dentro da meta de R$ 200/mês)"}.
              </div>
              <div style={{ marginBottom: 8, color: theme.text.secondary }}>
                {itensSelecionados.map((o) => "#" + o.id + " " + o.tituloPt).join(" · ")}
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 8 }}>
                <Button label="Copiar minha seleção (WhatsApp)" onClick={copiarSelecao} variant="primary" />
                {copiado ? <span style={{ color: theme.text.secondary }}>{copiado}</span> : null}
              </div>
              <textarea
                readOnly
                value={textoWhatsapp}
                rows={Math.min(10, itensSelecionados.length + 4)}
                onFocus={(e) => e.currentTarget.select()}
                style={{
                  width: "100%",
                  fontFamily: theme.font.mono,
                  fontSize: "12px",
                  lineHeight: "1.45",
                  padding: "8px 10px",
                  borderRadius: theme.radius.md,
                  border: "1px solid " + theme.border.default,
                  background: theme.bg.base,
                  color: theme.text.primary,
                  resize: "vertical",
                }}
              />
            </div>
          )}
        </Callout>

        <Table
          columns={["#", "Produto / Modelo verificado", "Nicho", "Licença", "Impressora & formato", "Ticket BR ref.", "Score", "Ação"]}
          align={["end", "start", "start", "start", "start", "start", "end", "end"]}
          rows={opcoesFiltradas.map((o) => {
            const ativo = selecionados.includes(o.id);
            const isExtra = !LICENCAS[o.licenca].noComboPrincipal;
            return [
              String(o.id),
              <div key={"m-" + o.id}>
                <div style={{ fontWeight: theme.weight.semibold, color: theme.text.primary }}>
                  {o.tituloPt}
                  {o.jaNoPilotoAnterior ? " (piloto 21/12)" : ""}
                </div>
                <div style={{ fontSize: "12px", color: theme.text.secondary, marginTop: 2 }}>
                  Modelo:{" "}
                  <a
                    href={o.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: theme.text.secondary, textDecoration: "underline" }}
                  >
                    {o.modelo}
                  </a>
                  {o.urlTipo === "catalogo" ? " [catálogo por assinatura]" : ""}
                </div>
                <div style={{ fontSize: "12px", color: theme.text.tertiary, marginTop: 2 }}>
                  {o.motivoBr}
                </div>
              </div>,
              o.nicho,
              isExtra ? o.licenca + " (extra)" : o.licenca,
              o.impressora + " · " + o.formato,
              o.faixaTicketBr,
              {
                text: o.score + "/100",
                tone: o.score >= 88 ? "success" : o.score < 76 ? "warning" : undefined,
              },
              <Button
                key={"b-" + o.id}
                label={ativo ? "Selecionado" : "Selecionar"}
                variant={ativo ? "primary" : "quiet"}
                onClick={() => toggleSelecao(o.id)}
              />,
            ];
          })}
        />
      </Section>

      <Section
        heading="Sugestão de Top 12 equilibrado pelo score"
        id="top12"
        caption={"Combinação sugerida de 12 SKUs que maximiza aderência ao mercado BR, equilibra a fila entre Snapmaker U1 e A1 Mini AMS e cabe integralmente no combo principal de " + formatBrl(COMBO_PRINCIPAL_BRL) + "/mês."}
        actions={<Button label="Carregar Top 12 na minha seleção" onClick={carregarTop12} variant="primary" />}
      >
        <Table
          columns={["#", "Produto sugerido", "Nicho", "Licença", "Impressora", "Formato", "Ticket BR ref.", "Score"]}
          align={["end", "start", "start", "start", "start", "start", "start", "end"]}
          rows={top12Itens.map((o) => [
            String(o.id),
            o.tituloPt + " (" + o.modelo + ")",
            o.nicho,
            o.licenca,
            o.impressora,
            o.formato,
            o.faixaTicketBr,
            { text: o.score + "/100", tone: "success" },
          ])}
        />
        <Rows
          rows={[
            {
              title: "Equilíbrio de nichos no Top 12",
              detail: "4 Setup gamer & mesa · 2 Decoração & casa (kits) · 2 Cozinha, café & bar · 3 Personalizados & kits com nome · 1 Sazonal tático (Páscoa 2027).",
              meta: "92% perene / 8% sazonal",
            },
            {
              title: "Equilíbrio de frota",
              detail: "5 itens na Snapmaker U1 (peças altas/multicolor), 5 na A1 Mini + AMS (lotes, controles e kits de nome) e 2 flexíveis em ambas (vasos e cachepôs).",
              meta: "U1 + A1 Mini",
            },
            {
              title: "Custo de licenças do Top 12",
              detail: "Usa apenas Deltaprints (US$ 16), STLFLIX Mensal (R$ 89) e Tagify3D (grátis MIT). Se quiser incluir um Dragão Cinderwing3D no lugar de um item, soma US$ 10/mês (~R$ 56,59).",
              meta: formatBrl(COMBO_PRINCIPAL_BRL) + "/mês",
            },
          ]}
        />
      </Section>

      <Divider />

      <Section heading="Fontes e premissas" id="fontes">
        <Text>
          Todos os modelos e URLs foram conferidos em 23/12/2026 diretamente nos catálogos oficiais ou páginas públicas dos criadores. Itens marcados com "[catálogo por assinatura]" exigem login ativo na plataforma para baixar o arquivo STL individual. As faixas de ticket no Brasil derivam do Benchmark de Nichos 3D (dez/2026) em Mercado Livre e Shopee; itens marcados como "A validar" precisam de fatiamento, cálculo exato de CMV (filamento, energia, tempo de máquina, embalagem e taxas) e teste de anúncio antes de virar estoque.
        </Text>
        <LinkCards links={FONTES_LINKS} numbered />
      </Section>
    </Page>
  );
}


