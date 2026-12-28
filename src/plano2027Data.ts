export const RACIONAL = [
  "Na impressão 3D o gargalo é tempo de máquina. A métrica que decide o que imprimir passa a ser LUCRO POR HORA DE MÁQUINA = lucro por peça × peças na mesa ÷ horas da mesa cheia (referência: vídeo \"Eu Só Venderia Isso em 2027\", de Luan Alves, canal Luan Alves | Impressão 3D, 19/12/2026).",
  "Nos nossos testes, encher a mesa quase não muda o tempo por peça nas Bambu: no P07, 4 porta-copos juntos levaram 3h09m37s contra 4 × 47m49s avulsos (menos de 1% de ganho). O ganho está em escolher peças rápidas e montar kits com preço dentro da faixa dos concorrentes.",
  "Kit multiplica o lucro: a taxa fixa do marketplace é paga uma vez por pedido. No exemplo do vídeo, as mesmas 6 peças rendem R$ 23,12 em 2 kits de 3 contra R$ 13,44 vendidas uma a uma. O kit só ajuda quando o preço cabe na faixa dos concorrentes (hoje: P68 e P67). Ex.: o conjunto de 4 porta-copos a R$ 44,90 derruba o P07 para R$ 2,92/h.",
  "Datas comemorativas concentram vendas, mas exigem anunciar 2 a 3 meses antes e ter estoque pronto ~3 semanas antes. Produto 100% de data que sobra fica parado até o ano seguinte.",
  "Por isso a produção se divide em dois blocos: CATÁLOGO FIXO (vende o ano todo, paga as contas, dá reputação/avaliações nos marketplaces) e PRODUTOS DE DATA (picos sazonais).",
];

export const DIVISAO = [
  "Fora de temporada: ~70% das horas no catálogo fixo / ~30% em data.",
  "Nas 6–8 semanas antes de uma data forte (Páscoa, Dia das Mães, Dia das Crianças, Black Friday + Natal): 50% / 50%.",
  "Depois da data: volta imediatamente para o fixo.",
  "Catálogo fixo começa pelos campeões de lucro por hora: P68, P07 e P67. Produtos 100% de data com lucro/hora baixo (ex.: P30 coelho de Páscoa) entram só com estoque mínimo, na U1.",
];

export const NOTA_PERCENTUAIS =
  "Esses percentuais são uma proposta inicial, sem dado de venda ainda; serão ajustados com as vendas reais.";

export const MAQUINAS = [
  "A1 Mini + AMS Lite (180 mm): sempre catálogo fixo, peças pequenas com mesa cheia salva. Nunca para.",
  "A1 (256 mm, chega 28/12): máquina flexível. Fixo no dia a dia; entra em data quando a temporada aperta.",
  "Snapmaker U1 (270 mm, 4 cabeças, chega 05/01/2027): peças de data mais multicoloridas e maiores, onde troca de cor pesaria nas outras.",
];

export const REGRAS_PLANO = [
  "Preferir \"fixo com cara de data\": o mesmo produto base ganha cores, tag ou embalagem temática (ex.: chaveiro com nome vira kit escolar em jan, lembrancinha de Páscoa em mar, Dia das Crianças em out; porta-lápis e ORGANIO ganham cores/tag da data). Se sobrar, continua vendendo.",
  "Produto 100% de data (ex.: coelho canelado P30 na Páscoa) só com estoque mínimo; acima disso, sob pedido.",
  "O ranking de lucro por hora decide: campeões de lucro/hora com venda o ano todo ficam no fixo; um produto de data só entra se o lucro/hora dele superar o do fixo que ele tira da máquina.",
  "Mesma cor em série, impressões longas à noite e no fim de semana, mesa cheia salva por produto.",
];

export const RESUMO_8_SEMANAS = [
  "Volta às aulas (rede municipal do Rio, 11/02/2027): começar já o lote do kit escolar (P67 chaveiros com nome, P25 porta-lápis, P01 ORGANIO, tags de mochila P69); estoque mínimo até 21/01/2027.",
  "Páscoa (28/03/2027): anunciar entre 28/12/2026 e 28/01/2027; produção do P30 a partir de 04/01/2027 (U1); estoque mínimo até 07/03/2027.",
  "Anúncios prontos (título, fotos, descrição, variações) antes da abertura das lojas PJ, para publicar no dia em que elas abrirem.",
  "Carnaval (08–09/02/2027): prioridade baixa, nenhum piloto é de Carnaval.",
];

export const URGENTE = [
  {
    lead: "11/02",
    title: "Volta às aulas: a janela de anúncio já fechou",
    detail:
      "A rede municipal do Rio começa as aulas em 11/02/2027. Pela regra de 2 a 3 meses, o anúncio deveria ter saído entre 11/11 e 11/12/2026. O estoque mínimo precisa estar pronto até 21/01/2027. Produtos: P67 kit 5 chaveiros com nome, P25 porta-lápis TrypoBall e P01 organizador ORGANIO, mais as P69 tags de mochila do catálogo.",
    status: "Atrasado",
  },
  {
    lead: "08–09/02",
    title: "Carnaval: janela fechada e encaixe fraco com o catálogo",
    detail:
      "Segunda 08/02 e terça 09/02/2027. Nenhum dos 15 pilotos é de Carnaval. No máximo, uma variação de cor ou nome do P67 como lembrancinha de bloco, sem tirar máquina da volta às aulas e da Páscoa.",
    status: "Prioridade baixa",
  },
  {
    lead: "28/03",
    title: "Páscoa: a janela de anúncio abre amanhã",
    detail:
      "Domingo 28/03/2027. Anunciar entre 28/12/2026 e 28/01/2027, produzir a partir de 04/01/2027 e ter o estoque mínimo até 07/03/2027. Produto: P30 coelho canelado de Páscoa, com o P02 par de coelhos canelados como complemento do catálogo.",
    status: "Começar já",
  },
];

export const COMO_LER = [
  "Anunciar: abrir a janela 3 meses antes da data e estar no ar até 2 meses antes.",
  "Produção: começar 1 semana depois de abrir a janela de anúncio, com tempo para protótipo, fotos e ficha do anúncio. Quando essa data já passou, a produção começa agora.",
  "Estoque mínimo pronto: 3 semanas antes da data, para sobrar prazo de envio. A quantidade desse estoque sai do recálculo dos pilotos por lucro por hora de máquina e das primeiras vendas.",
  "Personalizados com nome (P67, P68): o estoque é de argolas, embalagem e filamento nas cores fechadas. A peça com nome sai depois do pedido.",
  "Enquanto as lojas PJ não abrem, “anunciar” quer dizer deixar o anúncio pronto (título, fotos, descrição, variações) para publicar quando a loja abrir.",
];

export const TOTAL_DIAS = 396;
export const HOJE_DIA = 26;
export const MESES = [
  { label: "dez/26", ini: 0 },
  { label: "jan", ini: 31 },
  { label: "fev", ini: 62 },
  { label: "mar", ini: 90 },
  { label: "abr", ini: 121 },
  { label: "mai", ini: 151 },
  { label: "jun", ini: 182 },
  { label: "jul", ini: 212 },
  { label: "ago", ini: 243 },
  { label: "set", ini: 274 },
  { label: "out", ini: 304 },
  { label: "nov", ini: 335 },
  { label: "dez", ini: 365 },
];

export type LinhaTempo = {
  nome: string;
  a3: number;
  a2: number;
  prod: number;
  est: number;
  data: number;
  fim?: number;
  etiqueta?: string;
  soProducao?: boolean;
};

export const LINHAS_TEMPO: LinhaTempo[] = [
  { nome: "Volta às aulas (11/02)", a3: -20, a2: 10, prod: -13, est: 51, data: 72 },
  { nome: "Carnaval (08–09/02)", a3: -22, a2: 8, prod: -15, est: 49, data: 70 },
  { nome: "Dia da Mulher (08/03)", a3: 7, a2: 38, prod: 14, est: 76, data: 97 },
  { nome: "Dia do Consumidor (15/03)", a3: 14, a2: 45, prod: 21, est: 83, data: 104 },
  { nome: "Páscoa (28/03)", a3: 27, a2: 58, prod: 34, est: 96, data: 117 },
  {
    nome: "Páscoa (28/03)",
    a3: 61,
    a2: 61,
    prod: 61,
    est: 117,
    data: 117,
    etiqueta: "teste religioso",
    soProducao: true,
  },
  { nome: "Dia das Mães (09/05)", a3: 70, a2: 98, prod: 77, est: 138, data: 159 },
  { nome: "Namorados (12/06)", a3: 101, a2: 132, prod: 108, est: 172, data: 193 },
  { nome: "Juninas + Copa Feminina (24/06)", a3: 113, a2: 144, prod: 120, est: 184, data: 205, fim: 236 },
  { nome: "Dia dos Avós (26/07)", a3: 146, a2: 176, prod: 153, est: 216, data: 237 },
  { nome: "Dia dos Pais (08/08)", a3: 158, a2: 189, prod: 165, est: 229, data: 250 },
  { nome: "Dia do Cliente (15/09)", a3: 196, a2: 226, prod: 203, est: 267, data: 288 },
  { nome: "Crianças (12/10) + Professor (15/10)", a3: 223, a2: 254, prod: 230, est: 294, data: 315 },
  {
    nome: "Nossa Senhora Aparecida (12/10)",
    a3: 259,
    a2: 259,
    prod: 259,
    est: 315,
    data: 315,
    etiqueta: "teste religioso",
    soProducao: true,
  },
  { nome: "Halloween (31/10)", a3: 242, a2: 273, prod: 249, est: 313, data: 334 },
  { nome: "Black Friday (26/11)", a3: 268, a2: 299, prod: 275, est: 339, data: 360 },
  { nome: "Natal (25/12)", a3: 298, a2: 328, prod: 305, est: 368, data: 389 },
];

export type DataLinha = {
  data: string;
  quando: string;
  anunciar: string;
  producao: string;
  estoque: string;
  produtos: string;
  cuidados: string;
  etiqueta?: string;
};

export const DATAS: DataLinha[] = [
  {
    data: "Volta às aulas",
    quando: "11/02/2027 (rede municipal do Rio)",
    anunciar: "11/11 a 11/12/2026 (já passou)",
    producao: "Agora",
    estoque: "21/01/2027",
    produtos:
      "P67 kit 5 chaveiros com nome; P69 tags de mochila; P25 porta-lápis TrypoBall; P01 ORGANIO. Kit escolar: chaveiro + tag de mochila com o mesmo nome.",
    cuidados: "Sem personagens, escudos ou marcas no nome pedido pelo cliente. Tagify3D é MIT (uso comercial livre).",
  },
  {
    data: "Carnaval",
    quando: "08 e 09/02/2027",
    anunciar: "09/11 a 09/12/2026 (já passou)",
    producao: "Só se sobrar capacidade",
    estoque: "19/01/2027",
    produtos: "Sem piloto próprio. Variação do P67 (chaveiro com nome ou apelido) como lembrancinha.",
    cuidados: "Sem marcas de blocos, escolas de samba ou bebidas.",
  },
  {
    data: "Dia Internacional da Mulher",
    quando: "08/03/2027",
    anunciar: "08/12/2026 a 08/01/2027",
    producao: "Agora",
    estoque: "15/02/2027",
    produtos: "Kit presente com P65 saboneteiras Japandi, P10 porta-vela LED e P24 bandeja porta-chaves.",
    cuidados: "Porta-vela anunciado só para vela LED.",
  },
  {
    data: "Dia do Consumidor",
    quando: "15/03/2027",
    anunciar: "15/12/2026 a 15/01/2027",
    producao: "22/12/2026",
    estoque: "22/02/2027",
    produtos: "Campanha de kits dos perenes: P07 porta-copos, P03 TechTwist Duo, P04 Sereno, P35 vaso espiral.",
    cuidados: "Qualquer desconto só depois de conferir a margem por hora de máquina.",
  },
  {
    data: "Páscoa",
    quando: "28/03/2027 (Sexta-feira Santa 26/03)",
    anunciar: "28/12/2026 a 28/01/2027",
    producao: "04/01/2027",
    estoque: "07/03/2027",
    produtos: "P30 coelho canelado de Páscoa; P02 par de coelhos canelados (catálogo). Cores pastel.",
    cuidados: "Conferir em qual máquina o P30 cabe (o catálogo indica a U1). P02: licença Deltaprints.",
  },
  {
    data: "Páscoa",
    quando: "28/03/2027",
    anunciar: "Janela de teste. Não entra no catálogo fixo.",
    producao: "Nas 6–8 semanas anteriores.",
    estoque: "Ainda sem quantidade: o teste depende do fatiamento.",
    produtos: "Crucifixo de parede fino em 2 cores, placa com frase cristã e kit de 10 chaveiros religiosos. Estimativas, ainda sem fatiamento.",
    cuidados: "Só com licença comercial conferida de cada arquivo. Fatiar crucifixo e placa antes de fechar os números reais.",
    etiqueta: "teste religioso",
  },
  {
    data: "Dia das Mães",
    quando: "09/05/2027",
    anunciar: "09/02 a 09/03/2027",
    producao: "16/02/2027",
    estoque: "18/04/2027",
    produtos:
      "P04 Sereno, P35 vaso espiral, P10 porta-vela LED, P24 bandeja porta-chaves, P65 saboneteiras, P18 porta-escovas. Kit vaso + porta-vela.",
    cuidados: "Presente personalizado com nome pelo P67 só se o prazo de produção couber.",
  },
  {
    data: "Dia dos Namorados",
    quando: "12/06/2027",
    anunciar: "12/03 a 12/04/2027",
    producao: "19/03/2027",
    estoque: "22/05/2027",
    produtos:
      "P24 bandeja porta-chaves, P10 porta-vela LED, P67 chaveiro com nome do casal. Do catálogo: P08 casal sob a árvore e P41 prateleira de coração.",
    cuidados: "P08 e P41 não estão nos 15 pilotos: validar antes.",
  },
  {
    data: "Festas juninas",
    quando: "13/06, 24/06 e 29/06/2027",
    anunciar: "24/03 a 24/04/2027",
    producao: "31/03/2027",
    estoque: "03/06/2027",
    produtos: "P07 porta-copos e P10 porta-vela em cores juninas; P67 chaveiro de lembrancinha de festa.",
    cuidados: "Sem marcas de bebidas.",
  },
  {
    data: "Copa do Mundo Feminina",
    quando: "24/06 a 25/07/2027, no Brasil",
    anunciar: "24/03 a 24/04/2027",
    producao: "31/03/2027",
    estoque: "03/06/2027",
    produtos: "P07 porta-copos e P67 chaveiros em verde e amarelo.",
    cuidados: "Sem escudos, mascote, logo ou nome oficial da Copa e da FIFA.",
  },
  {
    data: "Dia dos Avós",
    quando: "26/07/2027",
    anunciar: "26/04 a 26/05/2027",
    producao: "03/05/2027",
    estoque: "05/07/2027",
    produtos: "P23 escultura low poly pastor-alemão, P04 Sereno, P07 porta-copos, P24 bandeja.",
    cuidados: "Data menor: usar como extensão do Dia dos Pais.",
  },
  {
    data: "Dia dos Pais",
    quando: "08/08/2027",
    anunciar: "08/05 a 08/06/2027",
    producao: "15/05/2027",
    estoque: "18/07/2027",
    produtos: "P03 TechTwist Duo (o catálogo aponta pico no Dia dos Pais), P01 ORGANIO, P07 porta-copos, P39 luminária Bubble, P23 escultura.",
    cuidados: "P39 é indicado para a U1.",
  },
  {
    data: "Dia do Cliente",
    quando: "15/09/2027",
    anunciar: "15/06 a 15/07/2027",
    producao: "22/06/2027",
    estoque: "25/08/2027",
    produtos: "Campanha de kits e recompra dos perenes que tiverem melhor lucro por hora.",
    cuidados: "Desconto só com margem conferida.",
  },
  {
    data: "Dia das Crianças",
    quando: "12/10/2027 (feriado de N. Sra. Aparecida)",
    anunciar: "12/07 a 12/08/2027",
    producao: "19/07/2027",
    estoque: "21/09/2027",
    produtos: "P25 porta-lápis, P67 chaveiros com nome. Articulados: P75 Crystal Dragon (catálogo, Cinderwing3D).",
    cuidados: "P75 só com o Patreon comercial da Cinderwing3D ativo. Mesmo dia de N. Sra. Aparecida: ver oportunidades religiosas.",
  },
  {
    data: "Nossa Senhora Aparecida",
    quando: "12/10/2027",
    anunciar: "Janela de teste. Não entra no catálogo fixo.",
    producao: "Nas 6–8 semanas anteriores.",
    estoque: "Ainda sem quantidade: o teste depende do fatiamento.",
    produtos: "Crucifixo de parede fino em 2 cores, placa com frase cristã e kit de 10 chaveiros religiosos. Estimativas, ainda sem fatiamento.",
    cuidados: "Só com licença comercial conferida de cada arquivo. Fatiar crucifixo e placa antes de fechar os números reais.",
    etiqueta: "teste religioso",
  },
  {
    data: "Dia do Professor",
    quando: "15/10/2027",
    anunciar: "15/07 a 15/08/2027",
    producao: "22/07/2027",
    estoque: "24/09/2027",
    produtos: "P01 ORGANIO, P25 porta-lápis, P67 chaveiros em kit para turmas.",
    cuidados: "Kit para turma é pedido personalizado: fechar prazo de entrega antes.",
  },
  {
    data: "Halloween / Dia do Saci",
    quando: "31/10/2027",
    anunciar: "31/07 a 31/08/2027",
    producao: "07/08/2027",
    estoque: "10/10/2027",
    produtos: "Sem piloto próprio. No máximo, P10 porta-vela LED em cores escuras.",
    cuidados: "Sem personagens de filmes ou franquias.",
  },
  {
    data: "Black Friday",
    quando: "26/11/2027",
    anunciar: "26/08 a 26/09/2027",
    producao: "02/09/2027",
    estoque: "05/11/2027",
    produtos: "Kits e combos dos pilotos com melhor lucro por hora de máquina.",
    cuidados: "Montar kits para pagar a taxa fixa do marketplace uma vez só.",
  },
  {
    data: "Natal",
    quando: "25/12/2027",
    anunciar: "25/09 a 25/10/2027",
    producao: "02/10/2027",
    estoque: "04/12/2027",
    produtos:
      "P10 porta-vela LED, P04 Sereno, P35 vaso espiral, P39 luminária, P23 escultura, P67 chaveiros de lembrancinha, P68 plaquinhas pet.",
    cuidados: "Porta-vela só para vela LED. Presentes pet: P68.",
  },
];

export const MESES_TEXTO = [
  { lead: "Dez/26", title: "Preparar sem loja", detail: "Abrir a preparação da Páscoa (28/12). Produzir o lote de volta às aulas. Montar fotos e fichas de anúncio. Comprar argolas e embalagem." },
  { lead: "Jan/27", title: "Abertura das lojas", detail: "Publicar volta às aulas, Carnaval, Dia da Mulher e Dia do Consumidor assim que as lojas abrirem. Estoque mínimo de Carnaval (19/01) e volta às aulas (21/01). Começar a produção da Páscoa (04/01). Anunciar a Páscoa até 28/01." },
  { lead: "Fev/27", title: "Volta às aulas, Carnaval e preparação das Mães", detail: "Vender volta às aulas até 11/02 e Carnaval até 09/02. Estoque do Dia da Mulher até 15/02 e do Dia do Consumidor até 22/02. Abrir a janela do Dia das Mães (09/02) e produzir a partir de 16/02." },
  { lead: "Mar/27", title: "Mulher, Consumidor e Páscoa", detail: "Estoque da Páscoa até 07/03. Vender Dia da Mulher (08/03), Consumidor (15/03) e Páscoa (28/03). Anunciar o Dia das Mães até 09/03. Abrir Namorados (12/03), juninas e Copa (24/03)." },
  { lead: "Abr/27", title: "Mães em produção", detail: "Estoque mínimo do Dia das Mães até 18/04. Anunciar Namorados até 12/04 e juninas/Copa até 24/04. Abrir o Dia dos Avós (26/04)." },
  { lead: "Mai/27", title: "Dia das Mães e preparação de junho", detail: "Vender o Dia das Mães até 09/05. Abrir o Dia dos Pais (08/05). Estoque de Namorados até 22/05. Anunciar Avós até 26/05." },
  { lead: "Jun/27", title: "Namorados, juninas e Copa", detail: "Estoque de juninas e Copa até 03/06. Vender Namorados (12/06), juninas (13 a 29/06) e acompanhar a Copa (a partir de 24/06). Anunciar o Dia dos Pais até 08/06. Abrir o Dia do Cliente (15/06)." },
  { lead: "Jul/27", title: "Copa, Avós e preparação dos Pais", detail: "Estoque dos Avós até 05/07 e dos Pais até 18/07. Final da Copa em 25/07 e Dia dos Avós em 26/07. Abrir Crianças (12/07), Professor (15/07) e Halloween (31/07). Anunciar o Dia do Cliente até 15/07." },
  { lead: "Ago/27", title: "Dia dos Pais e preparação de outubro", detail: "Vender o Dia dos Pais até 08/08. Anunciar Crianças até 12/08, Professor até 15/08 e Halloween até 31/08. Abrir a Black Friday (26/08). Estoque do Dia do Cliente até 25/08." },
  { lead: "Set/27", title: "Dia do Cliente e estoque de outubro", detail: "Vender o Dia do Cliente (15/09). Estoque de Crianças até 21/09 e do Professor até 24/09. Abrir o Natal (25/09). Anunciar a Black Friday até 26/09." },
  { lead: "Out/27", title: "Crianças, Professor, Halloween e produção de Natal", detail: "Vender Crianças (12/10), Professor (15/10) e Halloween (31/10). Produzir Natal a partir de 02/10 e estoque da Black Friday até 05/11. Anunciar o Natal até 25/10." },
  { lead: "Nov/27", title: "Black Friday", detail: "Vender a Black Friday (26/11) com kits. Seguir a produção de Natal." },
  { lead: "Dez/27", title: "Natal", detail: "Estoque de Natal até 04/12. Vender até 25/12. Planejar a volta às aulas de 2028, cuja janela de anúncio abre em novembro." },
];

export const OPORTUNIDADES = [
  {
    nome: "Nicho religioso: batizado, primeira comunhão, crisma, Páscoa, Natal",
    datas: "Páscoa (28/03), Dia das Crianças / N. Sra. Aparecida (12/10), Natal (25/12); batizados e comunhões ao longo do ano",
    video: "Mini Nossa Senhora Aparecida sentada: cerca de 2.000 pedidos/mês a R$ 14. Kit de 10 lembrancinhas de batizado: R$ 75,90, 147 pedidos/mês.",
    validar: "Achar modelo com licença comercial explícita, medir tempo de mesa cheia e conferir margem depois das taxas.",
  },
  {
    nome: "Chaveiro com nome em kit escolar",
    datas: "Volta às aulas (11/02), Dia do Professor (15/10)",
    video: "Kit escolar de chaveiros: 208 pedidos/mês.",
    validar: "Já coberto pelo P67 (Tagify3D, MIT). Testar a versão kit escolar com tag de mochila (P69).",
  },
  {
    nome: "Brincos",
    datas: "Dia da Mulher (08/03), Dia das Mães (09/05), Namorados (12/06), Natal (25/12)",
    video: "Brinco de estrela: cerca de 607 pedidos/mês.",
    validar: "Precisa de modelo licenciado e dos pinos/tarraxas. Validar custo dos insumos antes.",
  },
  {
    nome: "Estatuetas temáticas",
    datas: "Dia dos Avós, Dia dos Pais, Natal",
    video: "Sem número citado.",
    validar: "O P23 (escultura low poly pastor-alemão) já é uma estatueta do piloto. Medir lucro por hora.",
  },
  {
    nome: "Articulados",
    datas: "Dia das Crianças (12/10), Natal (25/12)",
    video: "Sem número citado.",
    validar: "P75 Crystal Dragon está no catálogo, fora dos 15. Só com o Patreon comercial da Cinderwing3D ativo.",
  },
];

export const SEMANAS = [
  { title: "28/12 a 03/01 · Volta às aulas e Páscoa", detail: "Definir o kit escolar (P67 + P69) e as cores. Pedir ao Impressão 3D o tempo de mesa cheia do P67, P69, P25, P01 e P30. Começar o lote de volta às aulas na A1 Mini." },
  { title: "04/01 a 10/01 · Produção da Páscoa", detail: "Com a U1 prevista para 05/01, confirmar onde o P30 sai melhor. Imprimir protótipo do P30 e do P02, fotografar e montar a ficha do anúncio de Páscoa." },
  { title: "11/01 a 17/01 · Anúncios prontos", detail: "Deixar prontos os anúncios de volta às aulas, Páscoa, Dia da Mulher e Dia do Consumidor. Se as lojas PJ já puderem abrir, publicar a volta às aulas primeiro." },
  { title: "18/01 a 24/01 · Estoques mínimos", detail: "Estoque mínimo de Carnaval até 19/01 e de volta às aulas até 21/01. Conferir argolas, embalagens e filamento das cores fechadas." },
  { title: "25/01 a 31/01 · Páscoa no ar", detail: "Anúncio de Páscoa publicado até 28/01, se a loja estiver aberta. Se não estiver, manter tudo pronto e publicar no dia da abertura." },
  { title: "01/02 a 07/02 · Venda e Mães", detail: "Acompanhar vendas da volta às aulas. Abrir a preparação do Dia das Mães (09/02): escolher kits de vaso, porta-vela e bandeja." },
  { title: "08/02 a 14/02 · Fechamento das primeiras datas", detail: "Carnaval (08–09/02) e início das aulas (11/02). Estoque do Dia da Mulher até 15/02. Começar a produção do Dia das Mães (16/02)." },
  { title: "15/02 a 21/02 · Consumidor e revisão", detail: "Estoque do Dia do Consumidor até 22/02. Revisar o que vendeu por lucro por hora de máquina e ajustar os kits das próximas datas." },
];

export const CUIDADOS = [
  "Sem escudos de times, personagens, mascotes ou marcas de terceiros, nem no produto nem no nome ou logo que o cliente pedir.",
  "Na Copa Feminina, nada de logo, nome oficial, mascote ou escudos.",
  "Só vender modelo com licença comercial válida: Deltaprints (All-Access Print Seller + Photo), Tagify3D (MIT), STLFLIX e Cinderwing3D enquanto a assinatura estiver ativa.",
  "Porta-velas anunciados só para vela LED.",
  "Datas religiosas (batizado, comunhão, crisma, Aparecida) só com modelo de licença comercial conferida.",
  "As quantidades de estoque mínimo não estão definidas aqui: dependem do recálculo por lucro por hora de máquina e das primeiras vendas.",
];

export type RankingLinha = {
  posicao: number;
  id: string;
  piloto: string;
  shopee: string;
  mercadoLivre: string;
};

export const RANKING_TEMPOS_REAIS: RankingLinha[] = [
  { posicao: 1, id: "P68", piloto: "P68 · Kit 2 plaquinhas pet (kit 2 a R$ 79,80)", shopee: "39,87", mercadoLivre: "37,55" },
  { posicao: 2, id: "P07", piloto: "P07 · Porta-copos celta (avulso)", shopee: "13,58", mercadoLivre: "14,05" },
  { posicao: 3, id: "P67", piloto: "P67 · Kit 5 chaveiros com nome (kit 2 a R$ 79,80)", shopee: "8,42", mercadoLivre: "7,86" },
  { posicao: 4, id: "P10", piloto: "P10 · Porta-vela tealight (avulso)", shopee: "6,87", mercadoLivre: "7,13" },
  { posicao: 5, id: "P35", piloto: "P35 · Vaso espiral (avulso)", shopee: "5,17", mercadoLivre: "5,44" },
];

export const RANKING_NOTA =
  "Valores da A1 Mini, com mesa cheia fatiada no Bambu Studio. O top 5 manteve a ordem do ranking estimado. O P68 subiu de R$ 35,11 para R$ 39,87/h na Shopee, porque couberam 4 kits por mesa na Mini, e não 3. Na A1, o 5º lugar é do P39 (cúpula), que não cabe na Mini.";

export const TESTE_RELIGIOSO = {
  aviso: "Mudança aguardando aprovação da Gabi.",
  estimativa: "Os números desta seção são estimativas, ainda sem fatiamento.",
  decisao:
    "Decisão (Rafael, 27/12/2026): entrar no nicho religioso só como TESTE, dentro dos 30% das horas de máquina reservadas para datas (nos 50/50 das 6–8 semanas antes das datas fortes), nunca no catálogo fixo (70%). Nenhum candidato chega perto do P68 (~R$ 35/h) nem do P07 (R$ 13,58/h) na A1 Mini.",
  skus: [
    "Crucifixo de parede fino em 2 cores: R$ 6,68–10,35/h na Shopee (no Mercado Livre os de PLA aparecem de R$ 29 a R$ 52,90). Modelos na STLFLIX (assinatura com licença comercial a conferir por modelo).",
    "Placa com frase cristã (ex.: \"Ore e Confie\"): ~R$ 9,95/h na Shopee (faixa R$ 6,03–13,88/h). Atende católicos e evangélicos.",
    "Kit de 10 chaveiros religiosos para lembrancinha: R$ 2–7/h na Shopee. Demanda o ano todo (batizado, primeira comunhão, crisma).",
  ],
  fora: "Fora do teste: porta-terço, imagens de Nossa Senhora e mini santos (abaixo de R$ 5/h); presépio só no Natal (R$ 4,61–6,65/h).",
  janelas:
    "Janelas de teste no calendário 2027: Páscoa (28/03/2027) e Nossa Senhora Aparecida (12/10/2027). Produzir nas 6–8 semanas anteriores. Os dois marcos estão na linha do tempo e no calendário com a etiqueta \"teste religioso\".",
  condicoes: [
    "Só com licença comercial conferida de cada arquivo.",
    "Fatiar crucifixo e placa no Impressão 3D antes para fechar os números reais.",
    "Manter o kit de chaveiros como opção de baixo esforço.",
  ],
};

export const FONTES = [
  "Datas: calendario-feriados.com (datas comemorativas e Páscoa 2027), velabrasil.com (Carnaval 2027), Prefeitura do Rio via n4news.com.br (calendário escolar 2027), gov.br/esporte (Copa do Mundo Feminina 2027)",
  "Produtos: catálogo da rodada 2 dos pilotos (app Relevart Pilotos), Plano Mestre e Brand Book da Relevart",
  "Categorias e números citados do vídeo: Luan Alves, “Eu Só Venderia Isso em 2027” (números do vídeo, não conferidos)",
];
