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

const PESO_ESTIMADO = new Set(["P20", "P67", "P68", "P69"]);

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
