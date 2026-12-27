import { useEffect, useMemo, useState, type ReactNode } from "react";
import { POOL, POOL_APROVADOS, POOL_TOTAL, type PoolItem } from "./pool.generated";
import {
  CRITERIOS_RODADA_2,
  categoriasPool,
  familiaMaquina,
  fontesPool,
  ADICIONADOS_RAFAEL,
  ESCOLHA_GABI,
  MOTIVO_TROCA,
  OFERTA_P07_UNIDADE,
  OPCOES_CARAS,
  OPCOES_ENTRADA,
  SELECAO_ANTERIOR,
  SELECAO_FINAL_TESTE,
  SUGESTAO_TROCA,
  itemPorId,
  motivosFalha,
  ofertaPrincipal,
  passouTodos,
  pesoEstimado,
  precoBrl,
  texto,
  type OfertaFatiada,
} from "./poolView";
import { Round2Thumb } from "./Round2Thumb";
import {
  readStoredSelecaoR2,
  readUrlSelecaoR2,
  shareUrlR2,
  writeStoredSelecaoR2,
  writeUrlSelecaoR2,
} from "./selectionRound2";

type Vista = "cards" | "tabela";

const VALID_IDS = new Set(POOL.map((item) => item.pool_id));
const CATEGORIAS = categoriasPool();
const FONTES = fontesPool();
const MAQUINAS = ["A1 Mini", "A1", "U1"] as const;

function loadInitialSelecao(): string[] {
  const fromUrl = readUrlSelecaoR2(VALID_IDS);
  if (fromUrl !== null) return fromUrl;
  return readStoredSelecaoR2(VALID_IDS);
}

function Linha({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <p className="mt-1 text-sm leading-relaxed text-muted">
      <span className="font-medium text-ink">{label}: </span>
      {value}
    </p>
  );
}

function produtoPedidoNaUrl(): string | null {
  if (typeof window === "undefined") return null;
  const id = new URLSearchParams(window.location.search).get("produto")?.toUpperCase();
  return id && POOL.some((item) => item.pool_id === id) ? id : null;
}

export default function Round2App() {
  const [somenteAprovados, setSomenteAprovados] = useState(() => {
    const id = produtoPedidoNaUrl();
    const item = id ? POOL.find((entry) => entry.pool_id === id) : undefined;
    return !(item && !passouTodos(item));
  });
  const [categoria, setCategoria] = useState("Todas");
  const [fonte, setFonte] = useState("Todas");
  const [maquina, setMaquina] = useState("Todas");
  const [busca, setBusca] = useState("");
  const [vista, setVista] = useState<Vista>("cards");
  const [selecionados, setSelecionados] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : loadInitialSelecao(),
  );
  const [toast, setToast] = useState("");
  const [lightbox, setLightbox] = useState<PoolItem | null>(null);

  useEffect(() => {
    writeStoredSelecaoR2(selecionados);
    writeUrlSelecaoR2(selecionados);
  }, [selecionados]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const visiveis = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return POOL.filter((item) => {
      if (somenteAprovados && !passouTodos(item)) return false;
      if (categoria !== "Todas" && item.categoria !== categoria) return false;
      if (fonte !== "Todas" && item.fonte !== fonte) return false;
      if (maquina !== "Todas" && familiaMaquina(item.maquina_indicada || "") !== maquina) return false;
      if (q) {
        const hay = [item.pool_id, item.nome, item.categoria, item.fonte, item.licenca, item.maquina_indicada]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [somenteAprovados, categoria, fonte, maquina, busca]);

  useEffect(() => {
    const id = produtoPedidoNaUrl();
    if (!id) return;
    const node = document.getElementById(id);
    if (!node) return;
    node.scrollIntoView({ block: "start" });
  }, [somenteAprovados, vista, visiveis]);

  const itensSelecionados = useMemo(
    () => selecionados.map((id) => POOL.find((item) => item.pool_id === id)).filter((item): item is PoolItem => Boolean(item)),
    [selecionados],
  );

  const listaCompleta = itensSelecionados.length === 12 || itensSelecionados.length === 15;

  const resumo = useMemo(() => {
    if (!listaCompleta) return "";
    const titulo =
      itensSelecionados.length === 15
        ? "Relevart — seleção final do teste (15 produtos)"
        : "Relevart — seleção dos 12 pilotos (rodada 2)";
    const linhas = [
      titulo,
      "",
      ...itensSelecionados.map(
        (item, idx) =>
          `${idx + 1}. ${item.pool_id} · ${item.nome} · ${item.categoria} · ${item.fonte} · ${item.maquina_indicada || item.impressora_ref}`,
      ),
      "",
      "Link: " + shareUrlR2(selecionados),
    ];
    return linhas.join("\n");
  }, [itensSelecionados, listaCompleta, selecionados]);

  const toggle = (id: string) => {
    setSelecionados((atual) => {
      if (atual.includes(id)) return atual.filter((item) => item !== id);
      if (atual.length >= 15) {
        setToast("A lista já tem 15. Tire um para trocar.");
        return atual;
      }
      return [...atual, id];
    });
  };

  const copiarResumo = async () => {
    if (!resumo) {
      setToast("Selecione 12 ou os 15 do teste para copiar.");
      return;
    }
    try {
      await navigator.clipboard.writeText(resumo);
      setToast("Resumo copiado");
    } catch {
      setToast("Não foi possível copiar. Selecione o texto do resumo.");
    }
  };

  return (
    <div className="min-h-dvh bg-page text-ink">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 py-5">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">Relevart</p>
            <p className="mt-1 text-sm text-muted">@relevartstudio · Design em relevo.</p>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <a href="/plano-2027" className="rounded-full border border-line px-3 py-2 text-sm font-medium text-ink">
              Plano 2027
            </a>
            <a href="/rodada-1" className="rounded-full border border-line px-3 py-2 text-sm font-medium text-ink">
              Rodada 1
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-40 pt-6">
        <section className="rounded-2xl border border-line bg-card p-4 sm:p-6">
          <h2 className="font-display text-xl font-semibold">Seleção final do teste (15 produtos)</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Os 12 escolhidos pela Gabi e os 3 adicionados pelo Rafael.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3">
            {SELECAO_FINAL_TESTE.map((id) => {
              const item = itemPorId(id);
              if (!item) return null;
              const badge = ESCOLHA_GABI.has(id)
                ? "escolha da Gabi"
                : ADICIONADOS_RAFAEL.has(id)
                  ? "adicionados pelo Rafael"
                  : "";
              return (
                <CompactCard
                  key={id}
                  item={item}
                  ativo={selecionados.includes(id)}
                  badge={badge}
                  onToggle={() => toggle(id)}
                  onOpen={() => setLightbox(item)}
                />
              );
            })}
          </div>
        </section>

        <details open className="mt-4 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <summary className="cursor-pointer font-display text-xl font-semibold">Recomendações de troca</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            11 dos 12 são Deltaprints com a mesma estética, 10 rodam na A1 Mini e quase nada é multicolor de verdade. A
            sugestão é manter 8 e trocar 3 ou 4.
          </p>
          <button
            type="button"
            onClick={() => setSelecionados([...SELECAO_ANTERIOR])}
            className="mt-4 min-h-12 w-full rounded-full bg-ink px-4 text-sm font-semibold text-white"
          >
            Começar com os 12 anteriores
          </button>

          <h3 className="mt-5 font-display text-base font-semibold">Seus 12 da seleção anterior</h3>
          <div className="mt-3 grid grid-cols-1 gap-3">
            {SELECAO_ANTERIOR.map((id) => {
              const item = itemPorId(id);
              if (!item) return null;
              const trocar = SUGESTAO_TROCA.has(id);
              return (
                <CompactCard
                  key={id}
                  item={item}
                  ativo={selecionados.includes(id)}
                  badge={trocar ? "Sugestão: trocar" : "Manter"}
                  motivo={trocar ? MOTIVO_TROCA : ""}
                  onToggle={() => toggle(id)}
                  onOpen={() => setLightbox(item)}
                />
              );
            })}
          </div>

          <h3 className="mt-6 font-display text-base font-semibold">Opções de entrada (mínimo no ML de R$ 31 a R$ 45)</h3>
          <div className="mt-3 grid grid-cols-1 gap-3">
            {OPCOES_ENTRADA.map((id) => {
              const item = itemPorId(id);
              if (!item) return null;
              return (
                <CompactCard
                  key={id}
                  item={item}
                  ativo={selecionados.includes(id)}
                  onToggle={() => toggle(id)}
                  onOpen={() => setLightbox(item)}
                />
              );
            })}
          </div>

          <h3 className="mt-6 font-display text-base font-semibold">Opções mais caras (mínimo no ML de R$ 56 a R$ 71)</h3>
          <div className="mt-3 grid grid-cols-1 gap-3">
            {OPCOES_CARAS.map((id) => {
              const item = itemPorId(id);
              if (!item) return null;
              return (
                <CompactCard
                  key={id}
                  item={item}
                  ativo={selecionados.includes(id)}
                  onToggle={() => toggle(id)}
                  onOpen={() => setLightbox(item)}
                />
              );
            })}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            Nenhum dos 38 que passam tem mínimo no Mercado Livre de R$ 90 ou mais. Um item multicolor caro para a U1
            depende de pesquisar modelos novos.
          </p>
        </details>

        <section className="mt-4 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <p className="text-sm font-medium text-accent">Rodada 2</p>
          <h1 className="mt-1 font-display text-[1.65rem] font-semibold leading-tight tracking-tight sm:text-3xl">
            Escolha 12 pilotos
          </h1>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">
            <p>
              Dos 12 pilotos da rodada 1, só o #9 ORGANIO (95%) fechou a margem do plano. #49, #10, #1 e #15 (a 70%)
              só funcionam com preço mais alto. #7, #15 a 100%, #16, #23 e #28 não são viáveis. #5, #32 e #39 estão
              pendentes, sem arquivo.
            </p>
            <p>
              Hoje {POOL_APROVADOS} de {POOL_TOTAL} candidatos passam em todos os critérios: 32 na A1 Mini, 4 na A1 e 2
              na U1. A lista abre só com esses {POOL_APROVADOS}. O botão abaixo mostra os {POOL_TOTAL}.
            </p>
            <p>
              A partir de 05/01/2027 são 3 impressoras: A1 Mini (180 mm), A1 (256 mm) e U1 (270 mm).
            </p>
            <p>Cada SKU escolhido será baixado e fatiado de novo antes de imprimir.</p>
            <p>
              O peso dos itens Tagify3D P67 e P69 e do Vegvisir em escala é estimado. Ainda não foi fatiado.
              Esses cards estão marcados como peso estimado.
            </p>
            <p>
              A evidência de vendas é por categoria, não pelo anúncio de cada SKU. Muitas vezes ela não traz quantidade
              vendida.
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric value={String(POOL_TOTAL)} label="Candidatos" detail="Pool da rodada 2" />
            <Metric value={String(POOL_APROVADOS)} label="Passam em tudo" detail="32 Mini · 4 A1 · 2 U1" />
            <Metric value="12" label="Meta" detail="Seleção desta rodada" />
            <Metric value="3" label="Impressoras" detail="A partir de 05/01/2027" />
          </div>
        </section>

        <details className="mt-4 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <summary className="cursor-pointer font-display text-lg font-semibold">Os 10 critérios</summary>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {CRITERIOS_RODADA_2.map((criterio) => (
              <li key={criterio}>{criterio}</li>
            ))}
          </ol>
        </details>

        <section id="catalogo" className="mt-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold">Catálogo</h2>
              <p className="mt-1 text-sm text-muted">
                {visiveis.length} {visiveis.length === 1 ? "opção visível" : "opções visíveis"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelecionados([])}
              disabled={selecionados.length === 0}
              className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-medium disabled:opacity-40"
            >
              Limpar
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Field label="Categoria">
              <select
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              >
                {["Todas", ...CATEGORIAS].map((nome) => (
                  <option key={nome}>{nome}</option>
                ))}
              </select>
            </Field>
            <Field label="Fonte">
              <select
                value={fonte}
                onChange={(e) => setFonte(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              >
                {["Todas", ...FONTES].map((nome) => (
                  <option key={nome}>{nome}</option>
                ))}
              </select>
            </Field>
            <Field label="Máquina">
              <select
                value={maquina}
                onChange={(e) => setMaquina(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              >
                {["Todas", ...MAQUINAS].map((nome) => (
                  <option key={nome}>{nome}</option>
                ))}
              </select>
            </Field>
            <Field label="Buscar">
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="nome, P01, vaso..."
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              />
            </Field>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setSomenteAprovados((v) => !v)}
              className={`min-h-11 rounded-full px-4 text-sm font-medium ${
                somenteAprovados ? "bg-ink text-white" : "border border-line bg-card"
              }`}
            >
              {somenteAprovados ? `Só os ${POOL_APROVADOS} que passam` : `Mostrando os ${POOL_TOTAL}`}
            </button>
            <div className="flex rounded-full border border-line bg-card p-1">
              <button
                type="button"
                onClick={() => setVista("cards")}
                className={`min-h-10 rounded-full px-4 text-sm font-medium ${vista === "cards" ? "bg-ink text-white" : ""}`}
              >
                Cards
              </button>
              <button
                type="button"
                onClick={() => setVista("tabela")}
                className={`min-h-10 rounded-full px-4 text-sm font-medium ${vista === "tabela" ? "bg-ink text-white" : ""}`}
              >
                Tabela
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-line bg-card p-4">
            <p className="text-sm font-semibold">
              {selecionados.length > 12
                ? `Selecionados: ${selecionados.length}`
                : `Selecionados: ${selecionados.length} / 12`}
            </p>
            {itensSelecionados.length === 0 ? (
              <p className="mt-2 text-sm text-muted">Nenhum produto selecionado. Toque em Selecionar.</p>
            ) : (
              <>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {itensSelecionados.map((item) => item.pool_id + " " + item.nome).join(" · ")}
                </p>
                {listaCompleta ? (
                  <textarea
                    readOnly
                    value={resumo}
                    rows={16}
                    onFocus={(e) => e.currentTarget.select()}
                    className="mt-3 w-full rounded-xl border border-line bg-page p-3 font-mono text-xs leading-relaxed"
                  />
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    {selecionados.length < 12
                      ? `Faltam ${12 - selecionados.length} para copiar a lista de 12.`
                      : "A cópia fica disponível com 12 ou com os 15 do teste."}
                  </p>
                )}
              </>
            )}
          </div>

          {vista === "cards" ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visiveis.map((item) => (
                <ProductCard
                  key={item.pool_id}
                  item={item}
                  ativo={selecionados.includes(item.pool_id)}
                  onToggle={() => toggle(item.pool_id)}
                  onOpen={() => setLightbox(item)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-card">
              <table className="w-full table-fixed border-collapse text-left text-sm">
                <thead className="hidden bg-page text-xs uppercase tracking-wide text-muted md:table-header-group">
                  <tr>
                    <th className="w-[148px] px-3 py-3 font-medium">Foto</th>
                    <th className="px-3 py-3 font-medium">Produto</th>
                    <th className="w-28 px-3 py-3 font-medium">Máquina</th>
                    <th className="w-32 px-3 py-3 font-medium">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {visiveis.map((item) => {
                    const ativo = selecionados.includes(item.pool_id);
                    return (
                      <tr id={item.pool_id} key={item.pool_id} className="scroll-mt-4 border-t border-line align-top max-md:flex max-md:flex-wrap max-md:gap-3 max-md:p-3">
                        <td className="px-3 py-3 max-md:p-0">
                          <Round2Thumb item={item} size="table" onOpen={() => setLightbox(item)} />
                        </td>
                        <td className="min-w-0 px-3 py-3 max-md:flex-1 max-md:p-0">
                          <p className="font-medium leading-snug">
                            {item.pool_id} · {item.nome}
                          </p>
                          <CardFacts item={item} />
                        </td>
                        <td className="hidden px-3 py-3 md:table-cell">{texto(item.maquina_indicada)}</td>
                        <td className="px-3 py-3 max-md:w-full max-md:p-0">
                          <SelectButton ativo={ativo} onClick={() => toggle(item.pool_id)} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-2">
          <p className="text-sm font-semibold">
            {selecionados.length > 12
              ? `${selecionados.length} selecionados`
              : `${selecionados.length} / 12 selecionados`}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                if (!resumo) {
                  setToast("Selecione 12 ou os 15 do teste para enviar.");
                  return;
                }
                window.open("https://wa.me/?text=" + encodeURIComponent(resumo), "_blank", "noopener,noreferrer");
              }}
              disabled={!listaCompleta}
              className="min-h-12 rounded-full bg-accent px-3 text-sm font-semibold text-white disabled:opacity-40"
            >
              Enviar escolha no WhatsApp
            </button>
            <button
              type="button"
              onClick={copiarResumo}
              disabled={!listaCompleta}
              className="min-h-12 rounded-full border border-line bg-page px-3 text-sm font-semibold disabled:opacity-40"
            >
              Copiar resumo
            </button>
          </div>
        </div>
      </div>

      {toast ? (
        <div className="fixed bottom-28 left-1/2 z-40 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      ) : null}

      {lightbox ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-4 sm:items-center"
          onClick={() => setLightbox(null)}
        >
          <div className="w-full max-w-lg rounded-2xl bg-card p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted">{lightbox.pool_id}</p>
                <h3 className="font-display text-lg font-semibold leading-snug">{lightbox.nome}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="min-h-11 rounded-full border border-line px-3 text-sm"
              >
                Fechar
              </button>
            </div>
            <Round2Thumb item={lightbox} size="lightbox" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function CardFacts({ item }: { item: PoolItem }) {
  const falhou = !passouTodos(item);
  const oferta = ofertaPrincipal(item.pool_id);
  const peso = texto(item.peso_calculo_g);
  const tempo = texto(item.tempo_ref);
  const pesoTempo = [peso ? peso + " g" : "", tempo].filter(Boolean).join(" · ");
  const impressoraFit = [texto(item.impressora_ref), texto(item.cabe_a1_mini)].filter(Boolean).join(" · ");
  return (
    <div className="mt-1">
      <div className="flex flex-wrap gap-2">
        {pesoEstimado(item) ? (
          <span className="rounded-full bg-page px-2 py-1 text-xs font-medium text-accent">peso estimado</span>
        ) : null}
        {falhou ? (
          <span className="rounded-full bg-page px-2 py-1 text-xs font-medium text-muted">não passa</span>
        ) : null}
      </div>
      <Linha label="Categoria" value={texto(item.categoria)} />
      <Linha label="Fonte" value={[texto(item.fonte), texto(item.licenca)].filter(Boolean).join(" · ")} />
      <Linha label="Máquina indicada" value={texto(item.maquina_indicada)} />
      <Linha label="Impressora e encaixe" value={impressoraFit} />
      {oferta ? (
        <OfertaLinhas oferta={oferta} principal />
      ) : (
        <>
          <Linha label="Peso e tempo" value={pesoTempo} />
          <Linha label="Mínimo Mercado Livre" value={precoBrl(item.preco_min_ml_brl)} />
          <Linha label="Mínimo Shopee" value={precoBrl(item.preco_min_shopee_brl)} />
        </>
      )}
      {item.pool_id === "P07" ? <OfertaLinhas oferta={OFERTA_P07_UNIDADE} /> : null}
      <Linha label="Concorrentes" value={texto(item.preco_concorrentes_br)} />
      <Linha label="Vendabilidade" value={texto(item.vendabilidade)} />
      {falhou && motivosFalha(item) ? <Linha label="Por que não passa" value={motivosFalha(item)} /> : null}
      {item.url_modelo ? (
        <p className="mt-2 text-sm">
          <a href={item.url_modelo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            Página do modelo
          </a>
        </p>
      ) : null}
    </div>
  );
}

function ProductCard({
  item,
  ativo,
  onToggle,
  onOpen,
}: {
  item: PoolItem;
  ativo: boolean;
  onToggle: () => void;
  onOpen: () => void;
}) {
  return (
    <article id={item.pool_id} className={`scroll-mt-4 overflow-hidden rounded-2xl border bg-card ${ativo ? "border-accent" : "border-line"}`}>
      <div className="p-3 pb-0">
        <Round2Thumb item={item} size="card" onOpen={onOpen} />
      </div>
      <div className="p-3">
        <p className="text-xs text-muted">{item.pool_id}</p>
        <h3 className="mt-1 font-display text-base font-semibold leading-snug">{item.nome}</h3>
        <CardFacts item={item} />
        <div className="mt-3">
          <SelectButton ativo={ativo} onClick={onToggle} />
        </div>
      </div>
    </article>
  );
}

function Metric({ value, label, detail }: { value: string; label: string; detail: string }) {
  return (
    <div className="rounded-xl border border-line bg-page p-3">
      <p className="font-display text-lg font-semibold">{value}</p>
      <p className="text-sm font-medium">{label}</p>
      <p className="mt-1 text-xs text-muted">{detail}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}

function CompactCard({
  item,
  ativo,
  badge,
  motivo,
  onToggle,
  onOpen,
}: {
  item: PoolItem;
  ativo: boolean;
  badge?: string;
  motivo?: string;
  onToggle: () => void;
  onOpen: () => void;
}) {
  const oferta = ofertaPrincipal(item.pool_id);
  const tempo = texto(item.tempo_ref);
  const ml = precoBrl(item.preco_min_ml_brl);
  return (
    <article className={`rounded-2xl border bg-page p-3 ${ativo ? "border-accent" : "border-line"}`}>
      <div className="flex gap-3">
        <Round2Thumb item={item} size="table" onOpen={onOpen} />
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted">{item.pool_id}</p>
          <h4 className="mt-0.5 font-display text-sm font-semibold leading-snug">{item.nome}</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {badge ? (
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${
                  badge === "Manter" ? "bg-card text-ink" : "bg-card text-accent"
                }`}
              >
                {badge}
              </span>
            ) : null}
            {pesoEstimado(item) ? (
              <span className="rounded-full bg-card px-2 py-1 text-xs font-medium text-accent">peso estimado</span>
            ) : null}
          </div>
          {motivo ? <p className="mt-2 text-sm leading-relaxed text-muted">{motivo}</p> : null}
          <Linha label="Máquina indicada" value={texto(item.maquina_indicada)} />
          {oferta ? (
            <OfertaLinhas oferta={oferta} principal />
          ) : (
            <>
              <Linha label="Tempo" value={tempo} />
              <Linha label="Mínimo Mercado Livre" value={ml} />
            </>
          )}
          {item.pool_id === "P07" ? <OfertaLinhas oferta={OFERTA_P07_UNIDADE} /> : null}
        </div>
      </div>
      <div className="mt-3">
        <SelectButton ativo={ativo} onClick={onToggle} />
      </div>
    </article>
  );
}

function OfertaLinhas({ oferta, principal = false }: { oferta: OfertaFatiada; principal?: boolean }) {
  return (
    <div className="mt-2">
      <p className="text-sm font-medium text-ink">
        {principal && oferta.rotulo === "Kit de 4" ? `Oferta principal: ${oferta.rotulo}` : oferta.rotulo}
      </p>
      <Linha label="Tamanho" value={oferta.tamanho ?? ""} />
      <Linha label="Tempo" value={oferta.tempo} />
      <Linha label="Peso" value={oferta.peso} />
      <Linha label="Cores" value={oferta.cores ?? ""} />
      {oferta.nota ? <p className="mt-1 text-sm leading-relaxed text-muted">{oferta.nota}</p> : null}
      <Linha label="Custo" value={oferta.custo} />
      <Linha label="Mínimo Shopee" value={oferta.shopee} />
      <Linha label="Mínimo Mercado Livre" value={oferta.ml} />
      <Linha label="Sugerido" value={oferta.sugerido} />
    </div>
  );
}

function SelectButton({ ativo, onClick }: { ativo: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 w-full rounded-full px-3 text-sm font-semibold ${
        ativo ? "bg-accent text-white" : "border border-line bg-page text-ink"
      }`}
    >
      {ativo ? "Selecionado" : "Selecionar"}
    </button>
  );
}
