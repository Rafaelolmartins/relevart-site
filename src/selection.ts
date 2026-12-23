const STORAGE_KEY = "relevart-pilotos-selecao";
const VALID_IDS = new Set(Array.from({ length: 50 }, (_, i) => i + 1));

export function parseSelecao(raw: string | null | undefined): number[] {
  if (!raw) return [];
  const seen = new Set<number>();
  const ids: number[] = [];
  for (const part of raw.split(",")) {
    const id = Number.parseInt(part.trim(), 10);
    if (!VALID_IDS.has(id) || seen.has(id)) continue;
    seen.add(id);
    ids.push(id);
  }
  return ids;
}

export function serializeSelecao(ids: number[]): string {
  return ids.join(",");
}

export function readStoredSelecao(): number[] {
  try {
    return parseSelecao(localStorage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

export function writeStoredSelecao(ids: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, serializeSelecao(ids));
  } catch {
    // Ignore quota or private-mode failures; URL still carries the selection.
  }
}

export function readUrlSelecao(): number[] | null {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("selecao")) return null;
  return parseSelecao(params.get("selecao"));
}

export function writeUrlSelecao(ids: number[]): void {
  const url = new URL(window.location.href);
  if (ids.length === 0) url.searchParams.delete("selecao");
  else url.searchParams.set("selecao", serializeSelecao(ids));
  const next = url.pathname + url.search + url.hash;
  window.history.replaceState(null, "", next);
}

export function shareUrl(ids: number[]): string {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  if (ids.length > 0) url.searchParams.set("selecao", serializeSelecao(ids));
  return url.toString();
}
