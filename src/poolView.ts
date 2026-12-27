import { POOL, type PoolItem } from "./pool.generated";

export const CRITERIOS_RODADA_2 = [
  "Licença comercial verificável.",
  "Cabe na máquina a 100%, sem quebrar a função.",
  "Peso e tempo do autor, ou fatiados, com +10% de folga.",
  "Margem pela fórmula do plano: pisos de 35% na entrada e 40% no intermediário antes de Ads; depois de Ads, R$ 8 e 20% do preço.",
  "Teto de cerca de 125 g para R$ 59–69 e de cerca de 170 g para R$ 78–79.",
  "Vendabilidade comprovada.",
  "Encaixe na marca e na paleta.",
  "No máximo 4 cores.",
  "Baixo risco operacional.",
  "Diversidade de categorias.",
] as const;

const PESO_ESTIMADO = new Set(["P20", "P67", "P69"]);

export function passouTodos(item: PoolItem): boolean {
  const flag = item.passa_todos_criterios_v2 || item.passa_todos_criterios;
  return flag === "SIM";
}

export function motivosFalha(item: PoolItem): string {
  return (item.motivos_falha_v2 || item.motivos_falha || "").trim();
}

export function pesoEstimado(item: PoolItem): boolean {
  return PESO_ESTIMADO.has(item.pool_id);
}

export function familiaMaquina(valor: string): string {
  const v = valor.trim();
  if (v.startsWith("A1 Mini")) return "A1 Mini";
  if (v === "A1" || v.startsWith("A1 ")) return "A1";
  if (v.startsWith("U1")) return "U1";
  return v;
}

export function texto(valor: string | undefined): string {
  return (valor ?? "").trim();
}

export function precoBrl(valor: string | undefined): string {
  const raw = texto(valor);
  if (!raw) return "";
  if (raw.startsWith("R$")) return raw;
  const n = Number(raw);
  if (!Number.isFinite(n)) return raw;
  return "R$ " + n.toFixed(2).replace(".", ",");
}

export function categoriasPool(): string[] {
  return Array.from(new Set(POOL.map((item) => item.categoria).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

export function fontesPool(): string[] {
  return Array.from(new Set(POOL.map((item) => item.fonte).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

export const SELECAO_ANTERIOR = [
  "P01",
  "P10",
  "P18",
  "P23",
  "P25",
  "P30",
  "P35",
  "P37",
  "P38",
  "P39",
  "P65",
  "P67",
] as const;

/** P37 (~5,0 h) entra no lugar de P35 (~4,9 h): o motivo fala em acima de 5 h. */
export const SUGESTAO_TROCA = new Set(["P37", "P38"]);

export const MOTIVO_TROCA = "mesma linha decorativa e acima de 5 h na A1 Mini";

export const OPCOES_ENTRADA = ["P06", "P07", "P68", "P08", "P69", "P12", "P20", "P19", "P21", "P22"] as const;

export const OPCOES_CARAS = [
  "P49",
  "P45",
  "P42",
  "P40",
  "P36",
  "P04",
  "P34",
  "P03",
  "P32",
  "P28",
  "P66",
  "P02",
] as const;

export function itemPorId(id: string): PoolItem | undefined {
  return POOL.find((item) => item.pool_id === id);
}

export const SELECAO_FINAL_TESTE = [
  "P01",
  "P10",
  "P18",
  "P23",
  "P25",
  "P30",
  "P35",
  "P39",
  "P65",
  "P67",
  "P07",
  "P03",
  "P68",
  "P24",
  "P04",
] as const;

export const ESCOLHA_GABI = new Set(SELECAO_FINAL_TESTE.slice(0, 12));
export const ADICIONADOS_RAFAEL = new Set(["P68", "P24", "P04"]);
export type OfertaFatiada = {
  rotulo: string;
  tempo: string;
  peso: string;
  custo: string;
  shopee: string;
  ml: string;
  sugerido: string;
  tamanho?: string;
  cores?: string;
  nota?: string;
};

export const OFERTA_P07_KIT: OfertaFatiada = {
  rotulo: "Kit de 4",
  tempo: "3h09m37s",
  peso: "72,42 g",
  custo: "R$ 10,03",
  shopee: "R$ 43,40",
  ml: "R$ 41,00",
  sugerido: "R$ 44,90",
};

export const OFERTA_P07_UNIDADE: OfertaFatiada = {
  rotulo: "1 unidade",
  tempo: "47m49s",
  peso: "18,17 g",
  custo: "R$ 3,42",
  shopee: "R$ 32,60",
  ml: "R$ 32,40",
  sugerido: "R$ 39,90",
};

export const OFERTA_P03: OfertaFatiada = {
  rotulo: "Fatiado na A1 Mini",
  tempo: "4h58m57s",
  peso: "120,36 g (75,33 g do suporte de celular e 45,12 g do de relógio)",
  custo: "R$ 15,85",
  shopee: "R$ 60,80",
  ml: "R$ 58,10",
  sugerido: "R$ 64,90",
};

export const OFERTA_P24: OfertaFatiada = {
  rotulo: "Fatiado na A1 Mini",
  tamanho: "145,6 × 143,6 × 121,4 mm (escala 100%)",
  tempo: "3h12m02s",
  peso: "88,68 g",
  cores: "1 cor",
  custo: "R$ 11,94",
  shopee: "R$ 49,10",
  ml: "R$ 45,60",
  sugerido: "R$ 49,90",
};

export const OFERTA_P68: OfertaFatiada = {
  rotulo: "Fatiado na A1 Mini",
  tempo: "21m41s",
  peso: "9,03 g (7,54 g de base + 1,49 g de texto)",
  cores: "2 cores com troca por camada, 1 kit por placa",
  custo: "R$ 2,30",
  shopee: "R$ 31,10",
  ml: "R$ 31,00",
  sugerido: "R$ 39,90",
  nota: "Com nomes longos: 11,92 g e 28m29s.",
};

export const OFERTA_P04: OfertaFatiada = {
  rotulo: "Fatiado na A1 Mini",
  tamanho: "109,9 × 109,9 × 126 mm",
  tempo: "5h03m49s",
  peso: "126,45 g",
  custo: "R$ 16,57",
  shopee: "R$ 62,90",
  ml: "R$ 59,90",
  sugerido: "R$ 64,90",
};

export function ofertaPrincipal(id: string): OfertaFatiada | null {
  if (id === "P07") return OFERTA_P07_KIT;
  if (id === "P03") return OFERTA_P03;
  if (id === "P24") return OFERTA_P24;
  if (id === "P68") return OFERTA_P68;
  if (id === "P04") return OFERTA_P04;
  return null;
}
