#!/usr/bin/env node
/**
 * Gera src/pool.generated.ts a partir de data/pool-candidatos.csv
 * e baixa as fotos de url_imagem para public/images/r2/.
 *
 * Para atualizar o catálogo: substitua o CSV e rode `npm run data`.
 * Colunas extras (ex.: maquina_indicada) entram no JSON gerado.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = path.join(root, "data", "pool-candidatos.csv");
const outPath = path.join(root, "src", "pool.generated.ts");
const imgDir = path.join(root, "public", "images", "r2");
const tmpDir = path.join(root, "node_modules", ".cache", "r2-images");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        field += c;
      }
      continue;
    }
    if (c === '"') {
      quoted = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (c !== "\r") {
      field += c;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  const header = rows.shift();
  if (!header) throw new Error("CSV vazio");
  return rows
    .filter((r) => r.some((cell) => cell.trim() !== ""))
    .map((r) => {
      const obj = {};
      header.forEach((key, idx) => {
        obj[key] = (r[idx] ?? "").trim();
      });
      return obj;
    });
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

function probeSize(file) {
  const result = spawnSync(
    "ffprobe",
    ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", file],
    { encoding: "utf8" },
  );
  if (result.status === 0) {
    const [w, h] = result.stdout.trim().split(",").map(Number);
    if (w && h) return { width: w, height: h };
  }
  return null;
}

/** URL do CSV do P72 veio truncada; a capa real está na página do mesmo modelo. */
const URL_FOTO_CORRIGIDA = {
  P72: "https://media.printables.com/media/prints/849952/images/6539406_4121addd-cd75-4807-a1bf-0b8ecd83527b_dfca0f63-7957-4e5a-9809-4bc731d1771c/thumbs/cover/1200x630/jpg/pxl_20240419_221449607.jpg",
};

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "user-agent": "RelevartPilotos/2.0 (catalog thumbnail fetch)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 500) throw new Error("arquivo pequeno demais");
  await writeFile(dest, buf);
}

function resizeToJpeg(input, output) {
  const result = spawnSync(
    "ffmpeg",
    ["-y", "-i", input, "-vf", "scale='min(480,iw)':-2", "-q:v", "4", output],
    { encoding: "utf8" },
  );
  if (result.status !== 0) {
    throw new Error(result.stderr?.slice(-400) || "ffmpeg falhou");
  }
}

const refresh = process.argv.includes("--refresh");
const csv = await readFile(csvPath, "utf8");
const rows = parseCsv(csv);
if (rows.length === 0) throw new Error("Nenhuma linha no CSV");

await mkdir(imgDir, { recursive: true });
await mkdir(tmpDir, { recursive: true });

const items = [];
const failures = [];

for (const row of rows) {
  const id = row.pool_id;
  if (!id) throw new Error("Linha sem pool_id");
  const imageUrl = URL_FOTO_CORRIGIDA[id] || row.url_imagem || "";
  const dest = path.join(imgDir, `${id}.jpg`);
  let hasImage = false;
  let wide = false;

  if (imageUrl) {
    const hash = createHash("sha1").update(imageUrl).digest("hex").slice(0, 10);
    const raw = path.join(tmpDir, `${id}-${hash}`);
    try {
      if (refresh || !(await exists(dest))) {
        await download(imageUrl, raw);
        resizeToJpeg(raw, dest);
      }
      if (!(await exists(dest))) throw new Error("imagem ausente");
      const size = probeSize(dest);
      hasImage = true;
      wide = size ? size.width / size.height >= 1.8 : false;
    } catch (err) {
      failures.push(`${id}: ${err instanceof Error ? err.message : String(err)}`);
      hasImage = false;
    }
  }

  items.push({
    ...row,
    foto: hasImage ? `/images/r2/${id}.jpg` : null,
    wide,
  });
}

const passKey = rows[0].passa_todos_criterios_v2 !== undefined ? "passa_todos_criterios_v2" : "passa_todos_criterios";
const passCount = items.filter((item) => item[passKey] === "SIM").length;
const banner = `/* Gerado por scripts/build-pool.mjs a partir de data/pool-candidatos.csv. Não editar. */\n`;
const body =
  banner +
  `export const POOL_TOTAL = ${items.length};\n` +
  `export const POOL_APROVADOS = ${passCount};\n` +
  `export type PoolItem = {\n` +
  `  pool_id: string;\n` +
  `  nome: string;\n` +
  `  categoria: string;\n` +
  `  fonte: string;\n` +
  `  licenca: string;\n` +
  `  assinatura_necessaria: string;\n` +
  `  url_modelo: string;\n` +
  `  url_imagem: string;\n` +
  `  dimensoes: string;\n` +
  `  max_dim_mm: string;\n` +
  `  cabe_a1_mini: string;\n` +
  `  impressora_ref: string;\n` +
  `  peso_base_g: string;\n` +
  `  margem_seguranca_peso: string;\n` +
  `  peso_calculo_g: string;\n` +
  `  tempo_ref: string;\n` +
  `  fonte_peso_tempo: string;\n` +
  `  suportes: string;\n` +
  `  custo_producao_brl: string;\n` +
  `  preco_min_shopee_brl: string;\n` +
  `  preco_min_ml_brl: string;\n` +
  `  preco_min_amazon_brl: string;\n` +
  `  preco_min_nuvemshop_brl: string;\n` +
  `  preco_concorrentes_br: string;\n` +
  `  concorrencia: string;\n` +
  `  vendabilidade: string;\n` +
  `  sazonalidade: string;\n` +
  `  popularidade_fonte: string;\n` +
  `  evidencia_vendas_br: string;\n` +
  `  links_concorrentes: string;\n` +
  `  passa_licenca: string;\n` +
  `  passa_tamanho_mini: string;\n` +
  `  passa_peso_conhecido: string;\n` +
  `  passa_peso_teto: string;\n` +
  `  passa_preco_vs_mercado: string;\n` +
  `  passa_vendabilidade: string;\n` +
  `  passa_todos_criterios: string;\n` +
  `  motivos_falha: string;\n` +
  `  maquina_indicada?: string;\n` +
  `  nota_tamanho?: string;\n` +
  `  passa_todos_criterios_v2?: string;\n` +
  `  motivos_falha_v2?: string;\n` +
  `  foto: string | null;\n` +
  `  wide: boolean;\n` +
  `  [key: string]: string | boolean | null | undefined;\n` +
  `};\n` +
  `export const POOL: PoolItem[] = ${JSON.stringify(items, null, 2)};\n`;

await writeFile(outPath, body);
console.log(`pool: ${items.length} itens, ${passCount} aprovados, fotos ok ${items.filter((i) => i.foto).length}`);
if (failures.length) {
  console.error("falhas de foto (o card usa o fallback):");
  for (const line of failures) console.error(" -", line);
}
