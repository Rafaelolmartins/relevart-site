import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  BARS_LICENCA,
  BARS_NICHO,
  COMBO_PRINCIPAL_BRL,
  CRITERIOS,
  FONTES_LINKS,
  FX,
  LICENCAS,
  LICENCAS_ORDEM,
  NICHOS_ORDEM,
  OPCOES,
  TOP_12_IDS,
  formatBrl,
  type LicencaId,
  type Opcao,
  type Ordenacao,
} from "./data";
import { ProductThumb } from "./ProductThumb";
import {
  readStoredSelecao,
  readUrlSelecao,
  shareUrl,
  writeStoredSelecao,
  writeUrlSelecao,
} from "./selection";

type Vista = "cards" | "tabela";

function loadInitialSelecao(): number[] {
  const fromUrl = readUrlSelecao();
  if (fromUrl !== null) return fromUrl;
  return readStoredSelecao();
}

export default function App() {
  const [nichoFiltro, setNichoFiltro] = useState("Todos");
  const [licencaFiltro, setLicencaFiltro] = useState("Todas");
  const [impressoraFiltro, setImpressoraFiltro] = useState("Todas");
  const [apenasCombo, setApenasCombo] = useState(false);
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState<Ordenacao>("score");
  const [vista, setVista] = useState<Vista>("cards");
  const [selecionados, setSelecionados] = useState<number[]>(() =>
    typeof window === "undefined" ? [] : loadInitialSelecao(),
  );
  const [toast, setToast] = useState("");
  const [lightbox, setLightbox] = useState<Opcao | null>(null);

  useEffect(() => {
    writeStoredSelecao(selecionados);
    writeUrlSelecao(selecionados);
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
    [selecionados],
  );

  const licencasNecessarias = useMemo(() => {
    const set = new Set<LicencaId>();
    for (const item of itensSelecionados) set.add(item.licenca);
    return Array.from(set).map((id) => LICENCAS[id]);
  }, [itensSelecionados]);

  const custoMensalSelecao = useMemo(
    () => licencasNecessarias.reduce((acc, l) => acc + l.custoBrl, 0),
    [licencasNecessarias],
  );

  const resumo = useMemo(() => {
    if (itensSelecionados.length === 0) return "";
    const linhas = [
      "Relevart — seleção dos " + itensSelecionados.length + " pilotos:",
      "",
      ...itensSelecionados.map(
        (o, idx) =>
          idx +
          1 +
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
          "/100",
      ),
      "",
      "Licenças necessárias (" +
        licencasNecessarias.length +
        "): " +
        licencasNecessarias.map((l) => l.id + " (" + formatBrl(l.custoBrl) + ")").join(", "),
      "Custo mensal estimado de licenças: " + formatBrl(custoMensalSelecao) + "/mês (câmbio 23/12/2026)",
      "",
      "Link da seleção: " + shareUrl(selecionados),
    ];
    return linhas.join("\n");
  }, [itensSelecionados, licencasNecessarias, custoMensalSelecao, selecionados]);

  const toggleSelecao = (id: number) => {
    setSelecionados((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const carregarTop12 = () => setSelecionados(TOP_12_IDS);
  const limparSelecao = () => setSelecionados([]);

  const copiarResumo = async () => {
    if (!resumo) return;
    try {
      await navigator.clipboard.writeText(resumo);
      setToast("Resumo copiado");
    } catch {
      setToast("Não foi possível copiar. Selecione o texto do resumo.");
    }
  };

  const enviarWhatsapp = () => {
    if (!resumo) return;
    window.open("https://wa.me/?text=" + encodeURIComponent(resumo), "_blank", "noopener,noreferrer");
  };

  const top12Itens = useMemo(
    () => OPCOES.filter((o) => o.noTop12Sugerido).sort((a, b) => b.score - a.score),
    [],
  );

  const maxNicho = Math.max(...BARS_NICHO.map((b) => b.value));
  const maxLicenca = Math.max(...BARS_LICENCA.map((b) => b.value));

  return (
    <div className="min-h-dvh bg-page text-ink">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 py-5">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">Relevart</p>
            <p className="mt-1 text-sm text-muted">@relevartstudio · Design em relevo.</p>
          </div>
          <a
            href="#catalogo"
            className="rounded-full border border-line px-3 py-2 text-sm font-medium text-ink"
          >
            Catálogo
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-40 pt-6">
        <section className="rounded-2xl border border-line bg-card p-4 sm:p-6">
          <h1 className="font-display text-[1.65rem] font-semibold leading-tight tracking-tight sm:text-3xl">
            Escolha 12 pilotos entre 50 opções
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Curadoria com licença comercial verificada, pontuada pelo que vende no Mercado Livre e na
            Shopee. Toque em Selecionar, acompanhe o custo das licenças e envie a lista no WhatsApp.
            A seleção fica salva neste aparelho e no link da página.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric value={String(OPCOES.length)} label="Opções" detail="6 nichos, sem franquia" />
            <Metric value="12" label="Meta do piloto" detail="U1 e A1 Mini" />
            <Metric value={String(LICENCAS_ORDEM.length)} label="Licenças" detail="3 no combo + 4 extras" />
            <Metric
              value={formatBrl(COMBO_PRINCIPAL_BRL)}
              label="Combo / mês"
              detail="Cobre 39 das 50 opções"
            />
          </div>
        </section>

        <section id="catalogo" className="mt-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold">Catálogo</h2>
              <p className="mt-1 text-sm text-muted">
                {opcoesFiltradas.length} de {OPCOES.length} opções visíveis
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={carregarTop12}
                className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-medium"
              >
                Carregar Top 12
              </button>
              <button
                type="button"
                onClick={limparSelecao}
                disabled={selecionados.length === 0}
                className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-medium disabled:opacity-40"
              >
                Limpar
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Field label="Nicho">
              <select
                value={nichoFiltro}
                onChange={(e) => setNichoFiltro(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              >
                {["Todos", ...NICHOS_ORDEM].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </Field>
            <Field label="Licença">
              <select
                value={licencaFiltro}
                onChange={(e) => setLicencaFiltro(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              >
                {["Todas", ...LICENCAS_ORDEM].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </Field>
            <Field label="Impressora">
              <select
                value={impressoraFiltro}
                onChange={(e) => setImpressoraFiltro(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              >
                {["Todas", "Snapmaker U1", "A1 Mini + AMS", "Ambas"].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </Field>
            <Field label="Buscar">
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="vaso, headset, café, nome..."
                className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
              />
            </Field>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["score", "Maior score"],
                  ["nicho", "Por nicho"],
                  ["licenca", "Por licença"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setOrdem(value)}
                  className={`min-h-11 rounded-full px-4 text-sm font-medium ${
                    ordem === value ? "bg-ink text-white" : "border border-line bg-card"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setApenasCombo((v) => !v)}
                className={`min-h-11 rounded-full px-4 text-sm font-medium ${
                  apenasCombo ? "bg-ink text-white" : "border border-line bg-card"
                }`}
              >
                Só combo principal
              </button>
              <div className="flex rounded-full border border-line bg-card p-1">
                <button
                  type="button"
                  onClick={() => setVista("cards")}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium ${
                    vista === "cards" ? "bg-ink text-white" : ""
                  }`}
                >
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setVista("tabela")}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium ${
                    vista === "tabela" ? "bg-ink text-white" : ""
                  }`}
                >
                  Tabela
                </button>
              </div>
            </div>
          </div>

          <SelectionPanel
            selecionados={selecionados}
            itens={itensSelecionados}
            licencas={licencasNecessarias}
            custo={custoMensalSelecao}
            resumo={resumo}
          />

          {vista === "cards" ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {opcoesFiltradas.map((o) => (
                <ProductCard
                  key={o.id}
                  opcao={o}
                  ativo={selecionados.includes(o.id)}
                  onToggle={() => toggleSelecao(o.id)}
                  onOpen={() => setLightbox(o)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-card">
              <table className="w-full table-fixed border-collapse text-left text-sm">
                <thead className="hidden bg-page text-xs uppercase tracking-wide text-muted md:table-header-group">
                  <tr>
                    <th className="w-[148px] px-3 py-3 font-medium">Foto</th>
                    <th className="w-12 px-3 py-3 font-medium">#</th>
                    <th className="px-3 py-3 font-medium">Produto</th>
                    <th className="px-3 py-3 font-medium">Nicho</th>
                    <th className="px-3 py-3 font-medium">Licença</th>
                    <th className="w-20 px-3 py-3 font-medium">Score</th>
                    <th className="w-32 px-3 py-3 font-medium">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {opcoesFiltradas.map((o) => {
                    const ativo = selecionados.includes(o.id);
                    const extra = !LICENCAS[o.licenca].noComboPrincipal;
                    return (
                      <tr key={o.id} className="border-t border-line align-top max-md:flex max-md:flex-wrap max-md:gap-3 max-md:p-3">
                        <td className="px-3 py-3 max-md:p-0">
                          <ProductThumb opcao={o} size="table" onOpen={() => setLightbox(o)} />
                        </td>
                        <td className="hidden px-3 py-3 font-medium md:table-cell">{o.id}</td>
                        <td className="min-w-0 px-3 py-3 max-md:flex-1 max-md:p-0">
                          <p className="font-medium leading-snug">
                            <span className="md:hidden">#{o.id} · </span>
                            {o.tituloPt}
                          </p>
                          <p className="mt-1 break-words text-xs text-muted">
                            <a
                              href={o.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline underline-offset-2"
                            >
                              {o.modelo}
                            </a>
                            {o.urlTipo === "catalogo" ? " · catálogo por assinatura" : ""}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted md:hidden">
                            {o.nicho} · {extra ? o.licenca + " (extra)" : o.licenca} · {o.score}/100
                          </p>
                          <p className="mt-1 hidden text-xs leading-relaxed text-muted md:block">{o.motivoBr}</p>
                        </td>
                        <td className="hidden px-3 py-3 text-muted md:table-cell">{o.nicho}</td>
                        <td className="hidden px-3 py-3 md:table-cell">
                          {extra ? o.licenca + " (extra)" : o.licenca}
                        </td>
                        <td className="hidden px-3 py-3 font-medium md:table-cell">{o.score}/100</td>
                        <td className="px-3 py-3 max-md:w-full max-md:p-0">
                          <SelectButton ativo={ativo} onClick={() => toggleSelecao(o.id)} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section id="criterios" className="mt-8 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <h2 className="font-display text-xl font-semibold">Critérios de aderência (0–100)</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Cada opção foi pontuada nos 6 critérios abaixo com base no Benchmark de Nichos 3D
            (dez/2026) e nas restrições da operação (PLA, 6h/dia).
          </p>
          <div className="mt-4 space-y-3">
            {CRITERIOS.map((c) => (
              <article key={c.nome} className="rounded-xl border border-line bg-page p-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-semibold">{c.nome}</h3>
                  <p className="shrink-0 text-sm text-muted">{c.peso} pts</p>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted">{c.regra}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <BarList title="Distribuição por nicho" bars={BARS_NICHO} max={maxNicho} />
            <BarList title="Cobertura por licença" bars={BARS_LICENCA} max={maxLicenca} />
          </div>
        </section>

        <section id="licencas" className="mt-6 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <h2 className="font-display text-xl font-semibold">Licenças comerciais</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Conversão em reais com câmbio de {FX.data} ({FX.fonte}): USD/BRL = R${" "}
            {FX.usdBrl.toFixed(2).replace(".", ",")} e EUR/BRL = R$ {FX.eurBrl.toFixed(2).replace(".", ",")}.
            Valores em moeda estrangeira variam com o câmbio e IOF do cartão.
          </p>
          <div className="mt-4 space-y-3">
            {LICENCAS_ORDEM.map((id) => {
              const l = LICENCAS[id];
              const qtd = OPCOES.filter((o) => o.licenca === id).length;
              return (
                <article key={id} className="rounded-xl border border-line p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline underline-offset-2"
                    >
                      {l.id}
                    </a>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        l.noComboPrincipal ? "bg-page text-ink" : "bg-page text-muted"
                      }`}
                    >
                      {l.noComboPrincipal ? "Combo principal" : "Opcional"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{l.plataforma}</p>
                  <p className="mt-2 text-sm">
                    {l.precoOriginal} · {formatBrl(l.custoBrl)}/mês · {qtd} opções
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Marketplaces BR: {l.marketplacesOk}. Fotos oficiais: {l.fotosOficiais}.
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{l.observacao}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            O combo principal (Deltaprints All-Access + STLFLIX Mensal + Tagify3D gratuito) soma{" "}
            {formatBrl(COMBO_PRINCIPAL_BRL)}/mês, fica abaixo do teto de R$ 200/mês e já cobre 39 das
            50 opções. Assinaturas extras só entram se a seleção incluir um produto delas.
          </p>
        </section>

        <section id="top12" className="mt-6 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold">Top 12 sugerido pelo score</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Combinação que maximiza aderência ao mercado BR, equilibra a fila entre Snapmaker U1
                e A1 Mini AMS e cabe no combo principal de {formatBrl(COMBO_PRINCIPAL_BRL)}/mês.
              </p>
            </div>
            <button
              type="button"
              onClick={carregarTop12}
              className="min-h-11 rounded-full bg-accent px-4 text-sm font-medium text-white"
            >
              Usar este Top 12
            </button>
          </div>
          <div className="mt-4 space-y-2">
            {top12Itens.map((o) => (
              <div key={o.id} className="flex items-center gap-3 rounded-xl border border-line p-2">
                <ProductThumb opcao={o} size="table" onOpen={() => setLightbox(o)} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    #{o.id} {o.tituloPt}
                  </p>
                  <p className="text-xs text-muted">
                    {o.nicho} · {o.licenca} · {o.score}/100
                  </p>
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            <li>4 Setup gamer & mesa · 2 Decoração & casa · 2 Cozinha, café & bar · 3 Personalizados · 1 sazonal (Páscoa 2027).</li>
            <li>5 itens na Snapmaker U1, 5 na A1 Mini + AMS e 2 flexíveis em ambas.</li>
            <li>
              Usa apenas Deltaprints, STLFLIX Mensal e Tagify3D. Um dragão Cinderwing3D soma cerca de{" "}
              {formatBrl(LICENCAS.Cinderwing3D.custoBrl)}/mês.
            </li>
          </ul>
        </section>

        <section id="fontes" className="mt-6 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <h2 className="font-display text-xl font-semibold">Fontes e premissas</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Modelos e URLs conferidos em 23/12/2026 nos catálogos oficiais ou páginas públicas dos
            criadores. Itens marcados como catálogo por assinatura exigem login na plataforma para
            baixar o STL. As faixas de ticket no Brasil vêm do Benchmark de Nichos 3D (dez/2026).
            Itens marcados como “A validar” precisam de fatiamento e cálculo de CMV antes de virar
            estoque.
          </p>
          <ol className="mt-4 space-y-2">
            {FONTES_LINKS.map((f, i) => (
              <li key={f.href} className="text-sm">
                <a href={f.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {i + 1}. {f.title}
                </a>
                <span className="text-muted"> · {f.site}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">
              {selecionados.length} / 12 selecionados
            </p>
            <p className="text-sm text-muted">
              {itensSelecionados.length === 0
                ? "Licenças: —"
                : formatBrl(custoMensalSelecao) + "/mês"}
            </p>
          </div>
          {selecionados.length > 12 ? (
            <p className="text-xs text-accent">
              Há {selecionados.length - 12} item(ns) a mais. Remova até fechar 12.
            </p>
          ) : null}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={enviarWhatsapp}
              disabled={!resumo}
              className="min-h-12 rounded-full bg-accent px-3 text-sm font-semibold text-white disabled:opacity-40"
            >
              Enviar escolha no WhatsApp
            </button>
            <button
              type="button"
              onClick={copiarResumo}
              disabled={!resumo}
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
          <div
            className="w-full max-w-lg rounded-2xl bg-card p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted">#{lightbox.id}</p>
                <h3 className="font-display text-lg font-semibold leading-snug">{lightbox.tituloPt}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="min-h-11 rounded-full border border-line px-3 text-sm"
              >
                Fechar
              </button>
            </div>
            <ProductThumb opcao={lightbox} size="lightbox" />
          </div>
        </div>
      ) : null}
    </div>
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

function SelectButton({ ativo, onClick }: { ativo: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 w-full rounded-full px-3 text-sm font-semibold md:w-auto md:min-w-[7.5rem] ${
        ativo ? "bg-accent text-white" : "border border-line bg-page text-ink"
      }`}
    >
      {ativo ? "Selecionado" : "Selecionar"}
    </button>
  );
}

function ProductCard({
  opcao,
  ativo,
  onToggle,
  onOpen,
}: {
  opcao: Opcao;
  ativo: boolean;
  onToggle: () => void;
  onOpen: () => void;
}) {
  const extra = !LICENCAS[opcao.licenca].noComboPrincipal;
  return (
    <article className={`overflow-hidden rounded-2xl border bg-card ${ativo ? "border-accent" : "border-line"}`}>
      <div className="p-3 pb-0">
        <ProductThumb opcao={opcao} size="card" onOpen={onOpen} />
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs text-muted">#{opcao.id}</p>
          <p className="text-xs font-semibold">{opcao.score}/100</p>
        </div>
        <h3 className="mt-1 font-display text-base font-semibold leading-snug">{opcao.tituloPt}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          <a href={opcao.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            {opcao.modelo}
          </a>
        </p>
        <p className="mt-2 text-xs text-muted">
          {opcao.nicho} · {extra ? opcao.licenca + " (extra)" : opcao.licenca}
        </p>
        <p className="mt-1 text-xs text-muted">
          {opcao.impressora} · {opcao.formato} · {opcao.faixaTicketBr}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{opcao.motivoBr}</p>
        <div className="mt-3">
          <SelectButton ativo={ativo} onClick={onToggle} />
        </div>
      </div>
    </article>
  );
}

function SelectionPanel({
  selecionados,
  itens,
  licencas,
  custo,
  resumo,
}: {
  selecionados: number[];
  itens: Opcao[];
  licencas: { id: LicencaId; custoBrl: number }[];
  custo: number;
  resumo: string;
}) {
  return (
    <div className="mt-4 rounded-2xl border border-line bg-card p-4">
      <p className="text-sm font-semibold">
        Selecionados: {selecionados.length} / 12
        {selecionados.length === 12
          ? " — lista completa."
          : selecionados.length > 12
            ? " — remova o excedente para fechar o piloto."
            : ""}
      </p>
      {itens.length === 0 ? (
        <p className="mt-2 text-sm text-muted">
          Nenhum produto selecionado. Use Selecionar nos cards ou na tabela, ou carregue o Top 12
          sugerido.
        </p>
      ) : (
        <>
          <p className="mt-2 text-sm leading-relaxed">
            Licenças exigidas ({licencas.length}):{" "}
            {licencas.map((l) => l.id + " (" + formatBrl(l.custoBrl) + ")").join(" · ")} —{" "}
            <strong>Total estimado: {formatBrl(custo)}/mês</strong>
            {custo > 200 ? " (acima da meta de R$ 200/mês)" : " (dentro da meta de R$ 200/mês)"}.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {itens.map((o) => "#" + o.id + " " + o.tituloPt).join(" · ")}
          </p>
          <textarea
            readOnly
            value={resumo}
            rows={Math.min(10, itens.length + 5)}
            onFocus={(e) => e.currentTarget.select()}
            className="mt-3 w-full rounded-xl border border-line bg-page p-3 font-mono text-xs leading-relaxed"
          />
        </>
      )}
    </div>
  );
}

function BarList({
  title,
  bars,
  max,
}: {
  title: string;
  bars: { label: string; value: number; display: string }[];
  max: number;
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-3 space-y-2">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="mb-1 flex justify-between gap-3 text-xs text-muted">
              <span>{b.label}</span>
              <span>{b.display}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-page">
              <div className="h-full rounded-full bg-ink" style={{ width: `${(b.value / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
