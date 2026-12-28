import { useEffect, type ReactNode } from "react";
import { itemPorId } from "./poolView";
import {
  COMO_LER,
  CUIDADOS,
  DATAS,
  DIVISAO,
  FONTES,
  HOJE_DIA,
  LINHAS_TEMPO,
  MAQUINAS,
  MESES,
  MESES_TEXTO,
  NOTA_PERCENTUAIS,
  OPORTUNIDADES,
  RACIONAL,
  RANKING_NOTA,
  RANKING_TEMPOS_REAIS,
  REGRAS_PLANO,
  RESUMO_8_SEMANAS,
  SEMANAS,
  TESTE_RELIGIOSO,
  TOTAL_DIAS,
  URGENTE,
  type LinhaTempo,
} from "./plano2027Data";

const PILOTO = /\bP\d{2}\b/g;

function pct(dia: number): number {
  return (Math.max(0, Math.min(TOTAL_DIAS, dia)) / TOTAL_DIAS) * 100;
}

function Piloto({ id }: { id: string }) {
  const item = itemPorId(id);
  return (
    <a
      href={`/?produto=${id}`}
      className="mx-0.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-line bg-card py-0.5 pl-0.5 pr-2 align-middle text-sm font-medium text-ink"
    >
      {item?.foto ? (
        <img src={item.foto} alt="" className="h-7 w-7 rounded-full object-cover" />
      ) : (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-page text-[9px] text-muted">sem foto</span>
      )}
      {id}
    </a>
  );
}

function Texto({ children }: { children: string }) {
  const partes: ReactNode[] = [];
  let cursor = 0;
  for (const match of children.matchAll(PILOTO)) {
    const idx = match.index ?? 0;
    if (idx > cursor) partes.push(children.slice(cursor, idx));
    partes.push(<Piloto key={`${match[0]}-${idx}`} id={match[0]} />);
    cursor = idx + match[0].length;
  }
  if (cursor < children.length) partes.push(children.slice(cursor));
  return <span className="leading-relaxed">{partes}</span>;
}

function Secao({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4 rounded-2xl border border-line bg-card p-4">
      <h2 className="font-display text-lg font-semibold leading-snug">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] text-muted">{children}</div>
    </section>
  );
}

function Barra({ linha }: { linha: LinhaTempo }) {
  const vendaIni = Math.max(linha.a2, linha.est);
  const vendaFim = linha.fim ?? linha.data;
  return (
    <div className="border-t border-line py-3">
      <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink">
        <span>{linha.nome}</span>
        {linha.etiqueta ? (
          <span className="whitespace-nowrap rounded-full border border-line px-2 py-0.5 text-[11px] font-medium text-accent">
            {linha.etiqueta}
          </span>
        ) : null}
      </p>
      <div className="relative mt-2 h-8 rounded-md bg-page">
        <span
          className="absolute top-1 h-1.5 rounded-sm bg-accent"
          style={{ left: `${pct(linha.prod)}%`, width: `${Math.max(1, pct(linha.est) - pct(linha.prod))}%` }}
        />
        {linha.soProducao ? null : (
          <>
            <span
              className="absolute top-3.5 h-1.5 rounded-sm bg-ink"
              style={{ left: `${pct(linha.a3)}%`, width: `${Math.max(1, pct(linha.a2) - pct(linha.a3))}%` }}
            />
            <span
              className="absolute top-6 h-1.5 rounded-sm bg-muted"
              style={{ left: `${pct(vendaIni)}%`, width: `${Math.max(1, pct(vendaFim) - pct(vendaIni))}%` }}
            />
            <span className="absolute top-0 h-3 w-px bg-ink" style={{ left: `${pct(linha.est)}%` }} />
          </>
        )}
        <span
          className="absolute top-5 h-2 w-2 -translate-x-1/2 rounded-full bg-ink"
          style={{ left: `${pct(linha.data)}%` }}
        />
      </div>
    </div>
  );
}

export default function Plano2027App() {
  useEffect(() => {
    document.title = "Relevart · Plano de produção 2027";
  }, []);

  return (
    <div className="min-h-dvh bg-page text-ink">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-3xl items-end justify-between gap-3 px-4 py-5">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">Relevart</p>
            <p className="mt-1 text-sm text-muted">@relevartstudio · Design em relevo.</p>
          </div>
          <a href="/" className="rounded-full border border-line px-3 py-2 text-sm font-medium text-ink">
            Catálogo
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6">
        <p className="text-sm font-medium text-accent">Proposta para aprovação</p>
        <h1 className="mt-1 font-display text-[1.65rem] font-semibold leading-tight tracking-tight">
          Relevart · Plano de produção 2027
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Catálogo fixo e produtos de data. Divisão em horas de máquina, não em número de produtos.
        </p>

        <Secao title="Por que mudar">
          <ol className="list-decimal space-y-3 pl-5">
            {RACIONAL.map((item) => (
              <li key={item}>
                <Texto>{item}</Texto>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao title="Divisão proposta">
          <ul className="list-disc space-y-2 pl-5">
            {DIVISAO.map((item) => (
              <li key={item}>
                <Texto>{item}</Texto>
              </li>
            ))}
          </ul>
          <p>{NOTA_PERCENTUAIS}</p>
        </Secao>

        <Secao title="Papel de cada máquina">
          <ul className="list-disc space-y-2 pl-5">
            {MAQUINAS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Secao>

        <Secao title="Regras">
          <ol className="list-decimal space-y-3 pl-5">
            {REGRAS_PLANO.map((item) => (
              <li key={item}>
                <Texto>{item}</Texto>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao title="Próximas 8 semanas">
          <ul className="list-disc space-y-2 pl-5">
            {RESUMO_8_SEMANAS.map((item) => (
              <li key={item}>
                <Texto>{item}</Texto>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao title="Urgente agora (fim de dezembro de 2026)">
          <p>
            As lojas PJ do Mercado Livre e da Shopee só abrem em janeiro de 2027. Por isso, até lá o trabalho é deixar
            produto, fotos e anúncios prontos, para publicar no dia em que a loja abrir.
          </p>
          {URGENTE.map((item) => (
            <article key={item.title} className="rounded-xl border border-line bg-page p-3">
              <p className="text-xs font-medium text-accent">
                {item.lead} · {item.status}
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2">
                <Texto>{item.detail}</Texto>
              </p>
            </article>
          ))}
        </Secao>

        <Secao title="Como ler o calendário">
          <p className="text-sm">Regras de planejamento usadas nesta página, não prazos de mercado.</p>
          <ul className="list-disc space-y-2 pl-5">
            {COMO_LER.map((item) => (
              <li key={item}>
                <Texto>{item}</Texto>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao title="Linha do tempo, de dezembro de 2026 a dezembro de 2027">
          <div className="flex justify-between text-[10px] text-muted">
            {MESES.filter((_, i) => i % 2 === 0).map((mes) => (
              <span key={mes.label}>{mes.label}</span>
            ))}
          </div>
          <p className="text-sm">
            Produção do lote sazonal, janela para anunciar e venda com estoque pronto. Traço: estoque mínimo. Ponto: data
            comercial. Marca de hoje: 27/12/2026.
          </p>
          <div className="relative">
            <span
              className="pointer-events-none absolute bottom-0 top-0 w-px border-l border-dashed border-ink"
              style={{ left: `${pct(HOJE_DIA)}%` }}
              aria-hidden="true"
            />
            {LINHAS_TEMPO.map((linha) => (
              <Barra key={`${linha.nome}-${linha.etiqueta ?? "plano"}`} linha={linha} />
            ))}
          </div>
        </Secao>

        <Secao title="Datas, uma a uma">
          <p className="text-sm">Datas de 2027 conferidas nas fontes listadas no fim da página.</p>
          {DATAS.map((item) => (
            <article key={`${item.data}-${item.etiqueta ?? "plano"}`} className="rounded-xl border border-line bg-page p-3">
              <h3 className="flex flex-wrap items-center gap-2 font-display text-base font-semibold text-ink">
                <span>{item.data}</span>
                {item.etiqueta ? (
                  <span className="whitespace-nowrap rounded-full border border-line px-2 py-0.5 text-[11px] font-medium text-accent">
                    {item.etiqueta}
                  </span>
                ) : null}
              </h3>
              <p className="mt-1 text-sm">
                <span className="font-medium text-ink">Quando: </span>
                {item.quando}
              </p>
              <p className="mt-1 text-sm">
                <span className="font-medium text-ink">Anunciar: </span>
                {item.anunciar}
              </p>
              <p className="mt-1 text-sm">
                <span className="font-medium text-ink">Produção começa: </span>
                {item.producao}
              </p>
              <p className="mt-1 text-sm">
                <span className="font-medium text-ink">Estoque mínimo: </span>
                {item.estoque}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-medium text-ink">Produtos e kits: </span>
                <Texto>{item.produtos}</Texto>
              </p>
              <p className="mt-2 text-sm">
                <span className="font-medium text-ink">Cuidados: </span>
                <Texto>{item.cuidados}</Texto>
              </p>
            </article>
          ))}
        </Secao>

        <Secao title="Mês a mês">
          {MESES_TEXTO.map((item) => (
            <article key={item.lead} className="rounded-xl border border-line bg-page p-3">
              <p className="text-xs font-medium text-accent">{item.lead}</p>
              <h3 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm">
                <Texto>{item.detail}</Texto>
              </p>
            </article>
          ))}
        </Secao>

        <Secao title="Oportunidades a validar">
          <p className="text-sm">
            Categorias apontadas no vídeo “Eu Só Venderia Isso em 2027”, de Luan Alves. Ainda não estão nos 15 pilotos e
            precisam de modelo com licença comercial antes de entrar.
          </p>
          {OPORTUNIDADES.map((item) => (
            <article key={item.nome} className="rounded-xl border border-line bg-page p-3">
              <h3 className="font-display text-base font-semibold text-ink">{item.nome}</h3>
              <p className="mt-2 text-sm">
                <span className="font-medium text-ink">Datas: </span>
                {item.datas}
              </p>
              <p className="mt-1 text-sm">
                <span className="font-medium text-ink">O que o vídeo mostra: </span>
                {item.video}
              </p>
              <p className="mt-1 text-sm">
                <span className="font-medium text-ink">Como validar: </span>
                <Texto>{item.validar}</Texto>
              </p>
            </article>
          ))}
        </Secao>

        <Secao title="Próximas 8 semanas (28/12/2026 a 21/02/2027)">
          <ol className="space-y-3">
            {SEMANAS.map((item, idx) => (
              <li key={item.title} className="rounded-xl border border-line bg-page p-3">
                <p className="text-xs font-medium text-accent">{idx + 1}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm">
                  <Texto>{item.detail}</Texto>
                </p>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao title="Cuidados">
          <ul className="list-disc space-y-2 pl-5">
            {CUIDADOS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Os números do vídeo do Luan Alves são os que ele mostra e não foram conferidos. Não há aqui previsão de demanda da Relevart.</p>
        </Secao>

        <Secao title="Fontes">
          <ul className="list-disc space-y-2 pl-5">
            {FONTES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Secao>

        <Secao title="Ranking por lucro por hora de máquina (tempos reais do fatiador)">
          <div className="overflow-hidden rounded-xl border border-line">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-page text-ink">
                  <th className="px-2 py-2 font-medium">#</th>
                  <th className="px-2 py-2 font-medium">Piloto</th>
                  <th className="px-2 py-2 text-right font-medium">Shopee (R$/h)</th>
                  <th className="px-2 py-2 text-right font-medium">Mercado Livre (R$/h)</th>
                </tr>
              </thead>
              <tbody>
                {RANKING_TEMPOS_REAIS.map((item) => {
                  const produto = itemPorId(item.id);
                  return (
                    <tr key={item.id} className="border-t border-line align-top">
                      <td className="px-2 py-2 font-display font-semibold text-ink">{item.posicao}</td>
                      <td className="px-2 py-2">
                        <a href={`/?produto=${item.id}`} className="flex min-w-0 items-start gap-2 text-ink">
                          {produto?.foto ? (
                            <img src={produto.foto} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                          ) : (
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-page text-[9px] text-muted">
                              sem foto
                            </span>
                          )}
                          <span className="min-w-0 font-medium leading-snug">{item.piloto}</span>
                        </a>
                      </td>
                      <td className="whitespace-nowrap px-2 py-2 text-right font-semibold text-ink">{item.shopee}</td>
                      <td className="whitespace-nowrap px-2 py-2 text-right font-semibold text-ink">{item.mercadoLivre}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p>
            <Texto>{RANKING_NOTA}</Texto>
          </p>
        </Secao>

        <Secao title="Teste do nicho religioso">
          <p className="font-medium text-ink">{TESTE_RELIGIOSO.aviso}</p>
          <p>{TESTE_RELIGIOSO.estimativa}</p>
          <p>
            <Texto>{TESTE_RELIGIOSO.decisao}</Texto>
          </p>
          <p className="font-medium text-ink">3 SKUs de teste, lucro/hora estimado na Shopee:</p>
          <ol className="list-decimal space-y-2 pl-5">
            {TESTE_RELIGIOSO.skus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p>{TESTE_RELIGIOSO.fora}</p>
          <p>{TESTE_RELIGIOSO.janelas}</p>
          <p className="font-medium text-ink">Condições:</p>
          <ul className="list-disc space-y-2 pl-5">
            {TESTE_RELIGIOSO.condicoes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Secao>

        <Secao title="O que a Gabi precisa aprovar">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Divisão 70/30 e 50/50 por horas de máquina.</li>
            <li>Papel de cada máquina.</li>
            <li>
              <Texto>{"Catálogo fixo inicial P68, P07, P67."}</Texto>
            </li>
            <li>Prioridades das próximas 8 semanas: kit volta às aulas e Páscoa.</li>
            <li>Teste do nicho religioso, só como teste e fora do catálogo fixo. Mudança aguardando aprovação da Gabi.</li>
          </ol>
        </Secao>
      </main>
    </div>
  );
}
