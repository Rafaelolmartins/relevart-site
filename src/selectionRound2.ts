const STORAGE_KEY = "relevart-pilotos-r2-selecao";
const VALID = /^P\d{2}$/;

export function parseSelecaoR2(raw: string | null | undefined, validIds: Set<string>): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const part of raw.split(",")) {
    const id = part.trim().toUpperCase();
    if (!VALID.test(id) || !validIds.has(id) || seen.has(id)) continue;
    seen.add(id);
    ids.push(id);
  }
  return ids;
}

export function serializeSelecaoR2(ids: string[]): string {
  return ids.join(",");
}

export function readStoredSelecaoR2(validIds: Set<string>): string[] {
  try {
    return parseSelecaoR2(localStorage.getItem(STORAGE_KEY), validIds);
  } catch {
    return [];
  }
}

export function writeStoredSelecaoR2(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, serializeSelecaoR2(ids));
  } catch {
    // URL still carries the selection.
  }
}

export function readUrlSelecaoR2(validIds: Set<string>): string[] | null {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("selecao")) return null;
  return parseSelecaoR2(params.get("selecao"), validIds);
}

export function writeUrlSelecaoR2(ids: string[]): void {
  const url = new URL(window.location.href);
  if (ids.length === 0) url.searchParams.delete("selecao");
  else url.searchParams.set("selecao", serializeSelecaoR2(ids));
  const search = url.searchParams.toString().replaceAll("%2C", ",");
  window.history.replaceState(null, "", url.pathname + (search ? "?" + search : "") + url.hash);
}

export function shareUrlR2(ids: string[]): string {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  if (ids.length > 0) url.searchParams.set("selecao", serializeSelecaoR2(ids));
  return url.toString().replaceAll("%2C", ",");
}

export function selecaoRodada1NaHome(): boolean {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("selecao");
  if (!raw) return false;
  const parts = raw.split(",").map((part) => part.trim()).filter(Boolean);
  return parts.length > 0 && parts.every((part) => /^\d+$/.test(part));
}
