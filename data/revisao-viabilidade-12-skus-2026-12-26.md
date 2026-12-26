# Revisão de Viabilidade Financeira — 12 SKUs Piloto Relevart (26/12/2026)

**Autor:** Auditoria técnica e financeira feita sobre arquivos oficiais fatiados no Bambu Studio CLI (`02.09.02.65`) e fórmulas oficiais do plano (`/workspace/relevart-plano/calc.ts`).  
**Regra aplicada:** Zero número inventado. Todo peso e tempo abaixo vem de fatiamento real em Generic PLA (`1,24 g/cm³`, bico `0,4 mm`) com o perfil oficial do criador, de dado publicado explicitamente marcado como tal, ou fica marcado como **desconhecido**.

---

## 1. Método, Premissas e Pisos de Margem (confirmados em `calc.ts`)

- **Filamento (PLA):** `R$ 108,90/kg` (mediana de referência) + **8% de perdas/falhas** (`R$ 117,61/kg` efetivo).
- **Energia:** `R$ 1,23/kWh` (Light RJ com impostos). Potência: **80 W** na Bambu Lab A1 Mini; **127,4 W** na Snapmaker U1.
- **Embalagem:** `R$ 1,20` por pedido/kit.
- **Impostos e devoluções:** Simples Nacional **4,5%** (Anexo II, 1ª faixa) + provisão de devoluções/estornos **2,0%** = **6,5%** sobre o preço de venda.
- **Taxas por canal:**
  - **Shopee:** até R$ 79,99 = `20% + R$ 4,50`; de R$ 80,00 a R$ 99,99 = `14% + R$ 16,00`; a partir de R$ 100,00 = `14% + R$ 20,00`.
  - **Mercado Livre:** `12%` + frete vendedor (tabela 2026, pacote 0,3–0,5 kg): `R$ 6,95` (R$ 19–48,99), `R$ 8,25` (R$ 49–78,99), `R$ 13,85` (R$ 79–99,99), `R$ 16,15` (R$ 100–119,99), `R$ 18,15` (R$ 120–149,99), `R$ 20,45` (R$ 150–199,99), `R$ 23,25` (≥ R$ 200). *(Atenção: pacotes >500 g embalados pagam frete ainda maior no ML).*
  - **Amazon:** `12%` (Casa e Cozinha; **não inclui frete de envio próprio**).
  - **Nuvemshop (loja própria):** mix 50% Pix (0,99%) + 50% cartão (4,69% + R$ 0,35) = `2,84% + R$ 0,175` (frete pago pelo cliente; margem **pré-CAC**).
- **Regra de Ads (Ano 1) e Pisos de Margem:**
  - `Margem de contribuição pré-Ads (MC)` = Preço − Taxas do canal − Custo de produção − 6,5% (Simples + Devoluções).
  - No Ano 1, **50% da MC vai para Ads** (`MC pós-Ads = MC / 2`).
  - **Pisos exigidos pelo plano:** MC pré-Ads **≥ 35%** (entrada) / **≥ 40%** (intermediário/destaque) **E** MC pós-Ads **≥ R$ 8,00** **E** **≥ 20% do preço**.
  - *Nota matemática importante:* exigir `MC pós-Ads ≥ 20%` com 50% de Ads implica automaticamente `MC pré-Ads ≥ 40%` (e `MC pós-Ads ≥ R$ 8,00` implica `MC pré-Ads ≥ R$ 16,00`). Por isso, todos os preços mínimos viáveis abaixo cumprem simultaneamente **todos** os pisos (pré e pós-Ads).
- **Armadilha de degrau (ML R$ 79 e Shopee R$ 80):** no ML, cruzar de R$ 78,90 para R$ 79,00 sobe o frete em R$ 5,60 de uma vez (R$ 8,25 → R$ 13,85). Na Shopee, cruzar de R$ 79,99 para R$ 80,00 altera a taxa fixa de R$ 4,50 para R$ 16,00. Isso cria "zonas mortas" onde subir o preço reduz a margem.

---

## 2. Tabela-Resumo Executiva (12 SKUs + Escalas/Variantes)

| SKU | Variante | Peso (g) | Tempo | Custo Prod. | Faixa Planejada | Mín. Shopee | Mín. ML | Cabe na A1 Mini (100%)? | Veredito |
|---|---|---:|---:|---:|---|---:|---:|---|---|
| **#1** Delta Headphone Stand – Stealth Look | 100% (U1) | 170,7 g | 4h03m | R$ 21,91 | R$ 49,90 – R$ 79,90 | R$ 78,90 | R$ 72,70 | Não (242,8 mm > 180 mm) | Viável com ajuste de piso (>= R$ 78,90 em ML/Shopee; teto fecha) |
| **#1** Delta Headphone Stand (escala 74%) | 74% (A1 Mini) | 87,3 g | 2h33m | R$ 11,71 | R$ 49,90 – R$ 79,90 | R$ 48,40 | R$ 45,00 | Só em 74% | Viável em escala reduzida (74% (A1 Mini)) no plano |
| **#5** Input Nexus - Controller Holder | 100% (sem arquivo) | Desconhecido | 2h29 / 3h13* | Desconhecido | R$ 39,90 – R$ 69,90 | — | — | Indefinido (sem STL) | Pendente de fatiamento (sem arquivo/STL) |
| **#7** Modern remote & more organizer | 100% (U1) | 222,1 g | 5h46m | R$ 28,23 | R$ 39,90 – R$ 54,90 | R$ 122,10 | R$ 107,00 | Não (248,1 mm > 180 mm) | Inviável na faixa planejada (exige >= R$ 122,10 em ML/Shopee) |
| **#7** Modern remote organizer (escala 72,5%) | 72,5% (A1 Mini) | 113,0 g | 3h18m | R$ 14,81 | R$ 39,90 – R$ 54,90 | R$ 57,70 | R$ 55,60 | Só em 72,5% | Viável só com reprecificação acima do teto (>= R$ 57,70 em ML/Shopee) |
| **#9** ORGANIO – Organize Your Space in Style | 100% (U1) | 105,4 g | 3h59m | R$ 14,22 | R$ 49,90 – R$ 69,90 | R$ 55,90 | R$ 54,20 | Não (189,0 mm > 180 mm; 189,4 mm na diagonal) | Viável com ajuste de piso (>= R$ 55,90 em ML/Shopee; teto fecha) |
| **#9** ORGANIO (escala 95% — A1 Mini) | 95% (A1 Mini) | 87,6 g | 2h44m | R$ 11,77 | R$ 49,90 – R$ 69,90 | R$ 48,60 | R$ 45,20 | Sim em 95% (reto na mesa) | Viável em escala reduzida (95% (A1 Mini)) no plano |
| **#10** Phone & Smartwatch Holder Set "TechTwist Duo" | 100% (A1 Mini) | 120,3 g | 5h14m | R$ 15,87 | R$ 49,90 – R$ 69,90 | R$ 60,80 | R$ 58,20 | Sim (1 kit/placa; cabem até 2 kits/placa) | Viável com ajuste de piso (>= R$ 60,80 em ML/Shopee; teto fecha) |
| **#15** "Sereno" – ribbed planter with base (1 un. 18 cm) | 100% 1 un. (A1 Mini) | 280,8 g | 9h18m | R$ 35,14 | R$ 49,90 – R$ 74,90 | R$ 139,60 | R$ 128,40 | Sim (1 vaso/placa) | Inviável na faixa planejada (exige >= R$ 139,60 em ML/Shopee) |
| **#15** "Sereno" – vaso reduzido 70% (1 un. 12,6 cm) | 70% 1 un. (A1 Mini) | 126,5 g | 5h04m | R$ 16,57 | R$ 49,90 – R$ 74,90 | R$ 62,90 | R$ 59,90 | Sim em 70% | Viável em escala reduzida (70% 1 un. (A1 Mini)) com ajuste de piso (>= R$ 62,90) |
| **#16** 2-Piece Ribbed Planter Self-Watering (1 vaso = base + pote) | 100% 1 vaso / 2 peças (A1 Mini) | 276,2 g | 9h47m | R$ 34,64 | R$ 54,90 – R$ 79,90 | R$ 138,40 | R$ 127,30 | Sim (2 placas separadas: 140×140 e 138×138 mm) | Inviável na faixa planejada (exige >= R$ 138,40 em ML/Shopee) |
| **#23** Wavy design Nespresso capsule holder | 100% (U1) | 238,3 g | 5h39m | R$ 30,12 | R$ 64,90 – R$ 89,90 | R$ 126,90 | R$ 111,50 | Não (210×248 mm; NÃO escalável — cápsula fixa) | Inviável na faixa planejada (exige >= R$ 126,90 em ML/Shopee) |
| **#28** Smart bottle rack (Kit 3 módulos — plano) | 100% Kit 3 mód. (U1) | 904,1 g | 22h32m | R$ 111,06 | R$ 59,90 – R$ 89,90 | R$ 331,90 | R$ 323,70 | Não (230 mm; NÃO escalável — garrafa fixa) | Inviável na faixa planejada (exige >= R$ 331,90 em ML/Shopee) |
| **#28** Smart bottle rack (1 módulo avulso) | 100% 1 mód. (U1) | 301,4 g | 7h31m | R$ 37,82 | R$ 59,90 – R$ 89,90 | R$ 146,40 | R$ 134,90 | Não (230 mm; NÃO escalável) | Inviável na faixa planejada (exige >= R$ 146,40 em ML/Shopee) |
| **#32** Tagify3D — Chaveiros de Nicho (Kit 5 un.) | Kit 5 un. (sem STL) | Desconhecido | Desconhecido | Desconhecido | R$ 49,90 – R$ 89,90 | — | — | Sim (cabem 5–10 chaveiros na placa) | Pendente de fatiamento (sem arquivo/STL) |
| **#39** Crystal Dragon (Cinderwing3D) | 100% (sem arquivo) | Desconhecido | Desconhecido | Desconhecido | R$ 59,90 – R$ 99,90 | — | — | Não (35–45 cm; aguarda U1) | Pendente de fatiamento (sem arquivo/STL) |
| **#49** Modern Ribbed Easter Bunny Set (mãe + filhote) | 100% Set 2 un. (A1 Mini) | 114,8 g | 4h01m | R$ 15,10 | R$ 49,90 – R$ 69,90 | R$ 58,50 | R$ 56,30 | Sim (ambos juntos em 1 placa da A1 Mini) | Viável com ajuste de piso (>= R$ 58,50 em ML/Shopee; teto fecha) |

**#5 Input Nexus: tempos publicados pelo autor citados no dossiê (2h29 mono / 3h13 multipeça); peso (g) desconhecido por falta do arquivo STL.*

---

## 3. Análise Detalhada por SKU

### SKU #1 — Delta Headphone Stand – Stealth Look (100% (U1))
- **Licença:** Deltaprints | **Formato plano:** Peça única | **Formato real:** Peça única (123 × 242,8 × 80 mm)
- **Cabe na A1 Mini (100%)?** Não (242,8 mm > 180 mm)
- **Fonte de peso/tempo:** Fatiado CLI (DeltaHeadphone-BambuStudio.3mf, A1, 0,20mm, 3p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Plano cita 'Bicolor'. Na U1 (toolchanger), purga desprezível (~0–3 g). Em 1 cor na A1/U1, 0 purga.
- **Peso e tempo reais:** **170,71 g** | **4h03m** (potência de referência: 127,4 W — U1).
- **Custo de produção:** **R$ 21,91** (filamento R$ 18,59 + perdas 8% R$ 1,49 + energia R$ 0,63 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 79,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 79,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 10,27 (20,6%) | R$ 5,13 (10,3%) | R$ 32,32 (40,4%) | R$ 16,16 (20,2%) | **R$ 78,90** |
| Mercado Livre | R$ 10,51 (21,1%) | R$ 5,25 (10,5%) | R$ 29,36 (36,7%) | R$ 14,68 (18,4%) | **R$ 72,70** |
| Amazon | R$ 18,76 (37,6%) | R$ 9,38 (18,8%) | R$ 43,21 (54,1%) | R$ 21,60 (27,0%) | **R$ 52,80** |
| Nuvemshop | R$ 23,15 (46,4%) | R$ 11,58 (23,2%) | R$ 50,35 (63,0%) | R$ 25,18 (31,5%) | **R$ 43,60** |

- **Observação:** Fatiado em 100% no perfil A1 (referência de peso/tempo para U1). Aguarda Snapmaker U1 (~05/01/2027).
- **Nota do degrau do ML (R$ 79,00):** a R$ 78,90 o ML entrega pós-Ads de R$ 17,07 (21,6% — PASSA); a R$ 79,90 o frete sobe de R$ 8,25 para R$ 13,85 e o pós-Ads cai para R$ 14,68 (18,4% — REPROVA!). Ou seja, no ML ou vende a R$ 78,90 ou acima de R$ 93,90.
- **Veredito:** **Viável com ajuste de piso (>= R$ 78,90 em ML/Shopee; teto fecha)**

### SKU #1 — Delta Headphone Stand (escala 74%) (74% (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Peça única | **Formato real:** Peça única reduzida (91 × 179,6 × 59 mm)
- **Cabe na A1 Mini (100%)?** Só em 74%
- **Fonte de peso/tempo:** Fatiado CLI (DeltaHeadphone.stl @ 74%, A1 Mini, 0,20mm, 3p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Se feito bicolor na A1 Mini AMS por camada inteira, somar purga (+~31 g = +R$ 3,66).
- **Peso e tempo reais:** **87,25 g** | **2h33m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 11,71** (filamento R$ 9,50 + perdas 8% R$ 0,76 + energia R$ 0,25 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 79,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 79,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 20,46 (41,0%) | R$ 10,23 (20,5%) | R$ 42,51 (53,2%) | R$ 21,26 (26,6%) | **R$ 48,40** |
| Mercado Livre | R$ 20,71 (41,5%) | R$ 10,35 (20,7%) | R$ 39,56 (49,5%) | R$ 19,78 (24,8%) | **R$ 45,00** |
| Amazon | R$ 28,96 (58,0%) | R$ 14,48 (29,0%) | R$ 53,41 (66,8%) | R$ 26,70 (33,4%) | **R$ 34,10** |
| Nuvemshop | R$ 33,35 (66,8%) | R$ 16,68 (33,4%) | R$ 60,55 (75,8%) | R$ 30,27 (37,9%) | **R$ 30,80** |

- **Observação:** ALERTA FUNCIONAL: 179,6 mm de altura útil pode ficar baixo para headsets over-ear adultos (almofadas encostam na mesa). Testar fisicamente antes de vender.
- **Veredito:** **Viável em escala reduzida (74% (A1 Mini)) no plano**

### SKU #5 — Input Nexus - Controller Holder (100% (sem arquivo))
- **Licença:** STLFLIX | **Formato plano:** Peça única / Kit 2 un. | **Formato real:** Sem arquivo no box (requer assinatura STLFLIX)
- **Cabe na A1 Mini (100%)?** Indefinido (sem STL)
- **Fonte de peso/tempo:** Dados publicados citados no dossiê: 2h29 (mono) / 3h13 (multipeça); peso (g) desconhecido
- **Multicor / Purga:** Versão multipeça (3h13) evita purga de troca de cor na A1 Mini.
- **Peso / Tempo / Custo:** **Desconhecido** (sem arquivo fatiável no box).
- **Faixa planejada:** R$ 39,90 a R$ 69,90.
- **Observação:** Pendente assinar STLFLIX (R$ 89/mês) e baixar STL para fatiar peso real.
- **Veredito:** **Pendente de fatiamento (sem arquivo/STL)**

### SKU #7 — Modern remote & more organizer (100% (U1))
- **Licença:** Deltaprints | **Formato plano:** Peça única | **Formato real:** Peça única (88 × 248,1 × 103,1 mm)
- **Cabe na A1 Mini (100%)?** Não (248,1 mm > 180 mm)
- **Fonte de peso/tempo:** Fatiado CLI (Remote26-BambuStudio.3mf, H2S, 0,20mm, 2p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Plano cita 'Bicolor'. Na U1, purga desprezível. Em 1 cor, 0 purga.
- **Peso e tempo reais:** **222,11 g** | **5h46m** (potência de referência: 127,4 W — U1).
- **Custo de produção:** **R$ 28,23** (filamento R$ 24,19 + perdas 8% R$ 1,94 + energia R$ 0,90 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 39,90 (piso) a R$ 54,90 (teto).

| Canal | Piso (R$ 39,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 54,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ -3,40 (-8,5%) | R$ -1,70 (-4,3%) | R$ 7,63 (13,9%) | R$ 3,81 (6,9%) | **R$ 122,10** |
| Mercado Livre | R$ -2,66 (-6,7%) | R$ -1,33 (-3,3%) | R$ 8,27 (15,1%) | R$ 4,13 (7,5%) | **R$ 107,00** |
| Amazon | R$ 4,29 (10,8%) | R$ 2,15 (5,4%) | R$ 16,52 (30,1%) | R$ 8,26 (15,0%) | **R$ 68,10** |
| Nuvemshop | R$ 7,77 (19,5%) | R$ 3,89 (9,7%) | R$ 21,37 (38,9%) | R$ 10,69 (19,5%) | **R$ 56,10** |

- **Observação:** Peso real (222 g) inviabiliza completamente a faixa R$ 39,90–54,90. Exige U1 e reprecificação acima de R$ 94.
- **Veredito:** **Inviável na faixa planejada (exige >= R$ 122,10 em ML/Shopee)**

### SKU #7 — Modern remote organizer (escala 72,5%) (72,5% (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Peça única | **Formato real:** Peça única reduzida (63,8 × 179,9 × 74,7 mm)
- **Cabe na A1 Mini (100%)?** Só em 72,5%
- **Fonte de peso/tempo:** Fatiado CLI (Remote26.stl @ 72,5%, A1 Mini, 0,20mm, 2p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Se bicolor na A1 Mini AMS, somar purga (+~31 g = +R$ 3,66).
- **Peso e tempo reais:** **112,95 g** | **3h18m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 14,81** (filamento R$ 12,30 + perdas 8% R$ 0,98 + energia R$ 0,32 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 39,90 (piso) a R$ 54,90 (teto).

| Canal | Piso (R$ 39,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 54,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 10,02 (25,1%) | R$ 5,01 (12,6%) | R$ 21,04 (38,3%) | R$ 10,52 (19,2%) | **R$ 57,70** |
| Mercado Livre | R$ 10,76 (27,0%) | R$ 5,38 (13,5%) | R$ 21,68 (39,5%) | R$ 10,84 (19,7%) | **R$ 55,60** |
| Amazon | R$ 17,71 (44,4%) | R$ 8,85 (22,2%) | R$ 29,93 (54,5%) | R$ 14,97 (27,3%) | **R$ 37,90** |
| Nuvemshop | R$ 21,19 (53,1%) | R$ 10,59 (26,6%) | R$ 34,79 (63,4%) | R$ 17,39 (31,7%) | **R$ 34,20** |

- **Observação:** ALERTA FUNCIONAL: em 72,5% a largura cai para 63,8 mm externos (nichos internos ~55 mm), podendo não caber controles largos de TV/ar. E mesmo em 72,5% não fecha em R$ 54,90 na Shopee/ML.
- **Veredito:** **Viável só com reprecificação acima do teto (>= R$ 57,70 em ML/Shopee)**

### SKU #9 — ORGANIO – Organize Your Space in Style (100% (U1))
- **Licença:** Deltaprints | **Formato plano:** Peça única | **Formato real:** Peça única (189,0 × 78,8 × 74,2 mm)
- **Cabe na A1 Mini (100%)?** Não (189,0 mm > 180 mm; 189,4 mm na diagonal)
- **Fonte de peso/tempo:** Fatiado CLI (PH11_26-BambuStudio.3mf, A1, 0,20mm, 2p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Modelo monocor no .3mf oficial (0 purga).
- **Peso e tempo reais:** **105,39 g** | **3h59m** (potência de referência: 127,4 W — U1).
- **Custo de produção:** **R$ 14,22** (filamento R$ 11,48 + perdas 8% R$ 0,92 + energia R$ 0,63 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 69,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 69,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 17,96 (36,0%) | R$ 8,98 (18,0%) | R$ 32,66 (46,7%) | R$ 16,33 (23,4%) | **R$ 55,90** |
| Mercado Livre | R$ 18,20 (36,5%) | R$ 9,10 (18,2%) | R$ 34,50 (49,4%) | R$ 17,25 (24,7%) | **R$ 54,20** |
| Amazon | R$ 26,45 (53,0%) | R$ 13,22 (26,5%) | R$ 42,75 (61,2%) | R$ 21,37 (30,6%) | **R$ 37,10** |
| Nuvemshop | R$ 30,84 (61,8%) | R$ 15,42 (30,9%) | R$ 48,98 (70,1%) | R$ 24,49 (35,0%) | **R$ 33,60** |

- **Observação:** Fica de fora da Mini por apenas 9 mm; em 95% cabe reto na A1 Mini sem perda prática.
- **Veredito:** **Viável com ajuste de piso (>= R$ 55,90 em ML/Shopee; teto fecha)**

### SKU #9 — ORGANIO (escala 95% — A1 Mini) (95% (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Peça única | **Formato real:** Peça única (179,5 × 74,9 × 70,5 mm)
- **Cabe na A1 Mini (100%)?** Sim em 95% (reto na mesa)
- **Fonte de peso/tempo:** Fatiado CLI (PH11_26.stl @ 95%, A1 Mini, 0,20mm, 2p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Monocor (0 purga).
- **Peso e tempo reais:** **87,57 g** | **2h44m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 11,77** (filamento R$ 9,54 + perdas 8% R$ 0,76 + energia R$ 0,27 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 69,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 69,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 20,41 (40,9%) | R$ 10,20 (20,4%) | R$ 35,11 (50,2%) | R$ 17,55 (25,1%) | **R$ 48,60** |
| Mercado Livre | R$ 20,65 (41,4%) | R$ 10,33 (20,7%) | R$ 36,95 (52,9%) | R$ 18,48 (26,4%) | **R$ 45,20** |
| Amazon | R$ 28,90 (57,9%) | R$ 14,45 (29,0%) | R$ 45,20 (64,7%) | R$ 22,60 (32,3%) | **R$ 34,10** |
| Nuvemshop | R$ 33,30 (66,7%) | R$ 16,65 (33,4%) | R$ 51,43 (73,6%) | R$ 25,71 (36,8%) | **R$ 30,90** |

- **Observação:** EXCELENTE CANDIDATO A1 MINI: 87,6 g em 2h43m! Fecha em todos os canais a partir de R$ 48,70 (cabe inclusive no piso de R$ 49,90!).
- **Veredito:** **Viável em escala reduzida (95% (A1 Mini)) no plano**

### SKU #10 — Phone & Smartwatch Holder Set "TechTwist Duo" (100% (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Kit 2 un. | **Formato real:** Kit 2 peças (celular 75,3 g + relógio 45,1 g)
- **Cabe na A1 Mini (100%)?** Sim (1 kit/placa; cabem até 2 kits/placa)
- **Fonte de peso/tempo:** Fatiado CLI (PH003.stl + PH003-2.stl, A1 Mini, 0,20mm, 2p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Bicolor sem purga se imprimir celular em 1 placa (cor A) e relógio em outra (cor B).
- **Peso e tempo reais:** **120,33 g** | **5h14m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 15,87** (filamento R$ 13,10 + perdas 8% R$ 1,05 + energia R$ 0,51 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 69,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 69,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 16,31 (32,7%) | R$ 8,15 (16,3%) | R$ 31,01 (44,4%) | R$ 15,50 (22,2%) | **R$ 60,80** |
| Mercado Livre | R$ 16,55 (33,2%) | R$ 8,28 (16,6%) | R$ 32,85 (47,0%) | R$ 16,43 (23,5%) | **R$ 58,20** |
| Amazon | R$ 24,80 (49,7%) | R$ 12,40 (24,9%) | R$ 41,10 (58,8%) | R$ 20,55 (29,4%) | **R$ 39,20** |
| Nuvemshop | R$ 29,20 (58,5%) | R$ 14,60 (29,3%) | R$ 47,33 (67,7%) | R$ 23,66 (33,9%) | **R$ 35,40** |

- **Observação:** Não fecha no piso (R$ 49,90) em Shopee/ML; fecha com folga entre R$ 60,90 e R$ 69,90 (dentro do teto da faixa).
- **Veredito:** **Viável com ajuste de piso (>= R$ 60,80 em ML/Shopee; teto fecha)**

### SKU #15 — "Sereno" – ribbed planter with base (1 un. 18 cm) (100% 1 un. (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Kit 2–3 un. (ERRO DO PLANO) | **Formato real:** 1 vaso único 18 cm (sem prato separado)
- **Cabe na A1 Mini (100%)?** Sim (1 vaso/placa)
- **Fonte de peso/tempo:** Fatiado CLI (PL26_07, A1 Mini, 0,20mm, 2p, 10% grid, Generic PLA 1,24; em PLA Lite preto deu 316,98 g / 8h39m)
- **Multicor / Purga:** 1 sólido único sem prato separado (monocor, 0 purga).
- **Peso e tempo reais:** **280,76 g** | **9h18m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 35,14** (filamento R$ 30,57 + perdas 8% R$ 2,45 + energia R$ 0,91 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 74,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 74,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ -2,96 (-5,9%) | R$ -1,48 (-3,0%) | R$ 15,42 (20,6%) | R$ 7,71 (10,3%) | **R$ 139,60** |
| Mercado Livre | R$ -2,72 (-5,4%) | R$ -1,36 (-2,7%) | R$ 17,66 (23,6%) | R$ 8,83 (11,8%) | **R$ 128,40** |
| Amazon | R$ 5,53 (11,1%) | R$ 2,77 (5,5%) | R$ 25,91 (34,6%) | R$ 12,95 (17,3%) | **R$ 84,70** |
| Nuvemshop | R$ 9,93 (19,9%) | R$ 4,96 (9,9%) | R$ 32,59 (43,5%) | R$ 16,30 (21,8%) | **R$ 69,80** |

- **Observação:** INVIÁVEL NA FAIXA: 1 único vaso de 18 cm custa R$ 35,14 de produção (precisa de R$ 117+ na Shopee/ML). Em Kit 2 un. custaria R$ 69+ só para produzir.
- **Veredito:** **Inviável na faixa planejada (exige >= R$ 139,60 em ML/Shopee)**

### SKU #15 — "Sereno" – vaso reduzido 70% (1 un. 12,6 cm) (70% 1 un. (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Kit 2–3 un. | **Formato real:** 1 vaso reduzido 12,6 cm
- **Cabe na A1 Mini (100%)?** Sim em 70%
- **Fonte de peso/tempo:** Fatiado CLI (PL26_07.stl @ 70%, A1 Mini, perfil autor 0,20mm, 2p, 10% grid, PLA 1,24)
- **Multicor / Purga:** Monocor (0 purga). Nota: peso real fatiado (126,45 g) ficou 31% acima da estimativa anterior por escala cúbica (~96 g).
- **Peso e tempo reais:** **126,45 g** | **5h04m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 16,57** (filamento R$ 13,77 + perdas 8% R$ 1,10 + energia R$ 0,50 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 74,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 74,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 15,61 (31,3%) | R$ 7,80 (15,6%) | R$ 33,98 (45,4%) | R$ 16,99 (22,7%) | **R$ 62,90** |
| Mercado Livre | R$ 15,85 (31,8%) | R$ 7,92 (15,9%) | R$ 36,22 (48,4%) | R$ 18,11 (24,2%) | **R$ 59,90** |
| Amazon | R$ 24,10 (48,3%) | R$ 12,05 (24,1%) | R$ 44,47 (59,4%) | R$ 22,24 (29,7%) | **R$ 40,00** |
| Nuvemshop | R$ 28,49 (57,1%) | R$ 14,25 (28,6%) | R$ 51,16 (68,3%) | R$ 25,58 (34,2%) | **R$ 36,20** |

- **Observação:** Para 1 unidade a 70%, fecha no teto da faixa (R$ 63,30+ na Shopee / R$ 60,00+ no ML). Ainda inviável como Kit 2 un. nessa faixa.
- **Veredito:** **Viável em escala reduzida (70% 1 un. (A1 Mini)) com ajuste de piso (>= R$ 62,90)**

### SKU #16 — 2-Piece Ribbed Planter Self-Watering (1 vaso = base + pote) (100% 1 vaso / 2 peças (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Kit 2 un. (atenção: '2-Piece' = 1 vaso em 2 peças) | **Formato real:** 1 vaso completo (Base 99,3 g + Pote 176,9 g, 140×140 mm)
- **Cabe na A1 Mini (100%)?** Sim (2 placas separadas: 140×140 e 138×138 mm)
- **Fonte de peso/tempo:** Fatiado CLI (SWP25_01-BambuStudio.3mf, A1, 2 placas, 0,20mm, 2p, 5% zig-zag, PLA 1,24)
- **Multicor / Purga:** Bicolor SEM purga (Base numa cor, Pote noutra, em placas separadas).
- **Peso e tempo reais:** **276,17 g** | **9h47m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 34,64** (filamento R$ 30,07 + perdas 8% R$ 2,41 + energia R$ 0,96 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 54,90 (piso) a R$ 79,90 (teto).

| Canal | Piso (R$ 54,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 79,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 1,21 (2,2%) | R$ 0,60 (1,1%) | R$ 19,58 (24,5%) | R$ 9,79 (12,3%) | **R$ 138,40** |
| Mercado Livre | R$ 1,85 (3,4%) | R$ 0,92 (1,7%) | R$ 16,62 (20,8%) | R$ 8,31 (10,4%) | **R$ 127,30** |
| Amazon | R$ 10,10 (18,4%) | R$ 5,05 (9,2%) | R$ 30,47 (38,1%) | R$ 15,24 (19,1%) | **R$ 83,50** |
| Nuvemshop | R$ 14,95 (27,2%) | R$ 7,48 (13,6%) | R$ 37,62 (47,1%) | R$ 18,81 (23,5%) | **R$ 68,80** |

- **Observação:** INVIÁVEL NA FAIXA: 1 único vaso completo consome 276,2 g e 9h47m (R$ 34,64 de custo), exigindo R$ 115+ em Shopee/ML.
- **Veredito:** **Inviável na faixa planejada (exige >= R$ 138,40 em ML/Shopee)**

### SKU #23 — Wavy design Nespresso capsule holder (100% (U1))
- **Licença:** Deltaprints | **Formato plano:** Peça única | **Formato real:** Peça única (210 × 90 × 248 mm)
- **Cabe na A1 Mini (100%)?** Não (210×248 mm; NÃO escalável — cápsula fixa)
- **Fonte de peso/tempo:** Fatiado CLI (Capsule-Holder-BambuStudio.3mf, A1, 0,24mm Draft, 2p, 7% gyroid, PLA 1,24)
- **Multicor / Purga:** Monocor no .3mf oficial (0 purga).
- **Peso e tempo reais:** **238,35 g** | **5h39m** (potência de referência: 127,4 W — U1).
- **Custo de produção:** **R$ 30,12** (filamento R$ 25,96 + perdas 8% R$ 2,08 + energia R$ 0,89 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 64,90 (piso) a R$ 89,90 (teto).

| Canal | Piso (R$ 64,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 89,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 13,08 (20,2%) | R$ 6,54 (10,1%) | R$ 25,35 (28,2%) | R$ 12,68 (14,1%) | **R$ 126,90** |
| Mercado Livre | R$ 14,53 (22,4%) | R$ 7,26 (11,2%) | R$ 29,30 (32,6%) | R$ 14,65 (16,3%) | **R$ 111,50** |
| Amazon | R$ 22,78 (35,1%) | R$ 11,39 (17,5%) | R$ 43,15 (48,0%) | R$ 21,58 (24,0%) | **R$ 72,60** |
| Nuvemshop | R$ 28,55 (44,0%) | R$ 14,27 (22,0%) | R$ 51,21 (57,0%) | R$ 25,61 (28,5%) | **R$ 59,80** |

- **Observação:** INVIÁVEL NA FAIXA: 238,4 g (R$ 30,12 de custo) exige R$ 104+ na Shopee/ML. Acima do teto R$ 89,90 (e mercado BR vende similares por R$ 69,99).
- **Veredito:** **Inviável na faixa planejada (exige >= R$ 126,90 em ML/Shopee)**

### SKU #28 — Smart bottle rack (Kit 3 módulos — plano) (100% Kit 3 mód. (U1))
- **Licença:** Deltaprints | **Formato plano:** Kit 3 módulos | **Formato real:** 3 módulos (cada módulo 90 × 230 × 160 mm = 301,4 g / 7h30m)
- **Cabe na A1 Mini (100%)?** Não (230 mm; NÃO escalável — garrafa fixa)
- **Fonte de peso/tempo:** Fatiado CLI (BottleShelf-BambuStudio.3mf, A1, 0,20mm, 3p, 10% grid, PLA 1,24) × 3 módulos
- **Multicor / Purga:** Monocor (0 purga). ALERTA ML: pacote pesa >1 kg embalado (frete ML real será ainda maior que a tabela 0,3–0,5 kg).
- **Peso e tempo reais:** **904,11 g** | **22h32m** (potência de referência: 127,4 W — U1).
- **Custo de produção:** **R$ 111,06** (filamento R$ 98,46 + perdas 8% R$ 7,88 + energia R$ 3,53 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 59,90 (piso) a R$ 89,90 (teto).

| Canal | Piso (R$ 59,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 89,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ -71,54 (-119,4%) | R$ -35,77 (-59,7%) | R$ -55,59 (-61,8%) | R$ -27,80 (-30,9%) | **R$ 331,90** |
| Mercado Livre | R$ -70,50 (-117,7%) | R$ -35,25 (-58,8%) | R$ -51,65 (-57,4%) | R$ -25,82 (-28,7%) | **R$ 323,70** |
| Amazon | R$ -62,25 (-103,9%) | R$ -31,12 (-52,0%) | R$ -37,80 (-42,0%) | R$ -18,90 (-21,0%) | **R$ 267,70** |
| Nuvemshop | R$ -56,93 (-95,0%) | R$ -28,47 (-47,5%) | R$ -29,74 (-33,1%) | R$ -14,87 (-16,5%) | **R$ 219,60** |

- **Observação:** ALTAMENTE INVIÁVEL: só filamento+perda dos 3 módulos custa R$ 106,33 — MAIS CARO que o preço máximo de venda (R$ 89,90)!
- **Veredito:** **Inviável na faixa planejada (exige >= R$ 331,90 em ML/Shopee)**

### SKU #28 — Smart bottle rack (1 módulo avulso) (100% 1 mód. (U1))
- **Licença:** Deltaprints | **Formato plano:** Kit 3 módulos | **Formato real:** 1 módulo (90 × 230 × 160 mm)
- **Cabe na A1 Mini (100%)?** Não (230 mm; NÃO escalável)
- **Fonte de peso/tempo:** Fatiado CLI (BottleShelf-BambuStudio.3mf, A1, 0,20mm, 3p, 10% grid, PLA 1,24)
- **Multicor / Purga:** Monocor (0 purga).
- **Peso e tempo reais:** **301,37 g** | **7h31m** (potência de referência: 127,4 W — U1).
- **Custo de produção:** **R$ 37,82** (filamento R$ 32,82 + perdas 8% R$ 2,63 + energia R$ 1,18 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 59,90 (piso) a R$ 89,90 (teto).

| Canal | Piso (R$ 59,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 89,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 1,70 (2,8%) | R$ 0,85 (1,4%) | R$ 17,65 (19,6%) | R$ 8,82 (9,8%) | **R$ 146,40** |
| Mercado Livre | R$ 2,75 (4,6%) | R$ 1,37 (2,3%) | R$ 21,60 (24,0%) | R$ 10,80 (12,0%) | **R$ 134,90** |
| Amazon | R$ 11,00 (18,4%) | R$ 5,50 (9,2%) | R$ 35,45 (39,4%) | R$ 17,72 (19,7%) | **R$ 91,20** |
| Nuvemshop | R$ 16,31 (27,2%) | R$ 8,15 (13,6%) | R$ 43,51 (48,4%) | R$ 21,75 (24,2%) | **R$ 75,10** |

- **Observação:** Mesmo vendendo 1 único módulo, 301,4 g (R$ 37,82) exige R$ 125+ na Shopee/ML — completamente fora da faixa.
- **Veredito:** **Inviável na faixa planejada (exige >= R$ 146,40 em ML/Shopee)**

### SKU #32 — Tagify3D — Chaveiros de Nicho (Kit 5 un.) (Kit 5 un. (sem STL))
- **Licença:** Tagify3D (MIT) | **Formato plano:** Kit 5–10 un. | **Formato real:** Sem STL gerado no box (gerador web nameplate-generator.html)
- **Cabe na A1 Mini (100%)?** Sim (cabem 5–10 chaveiros na placa)
- **Fonte de peso/tempo:** Desconhecido — sem STL gerado no box (faltam 5 textos, fonte, tamanho e cores)
- **Multicor / Purga:** Chaveiro em relevo (Emboss) usa só 1 troca de cor por altura de camada (purga mínima ~1–3 g para o lote inteiro na placa).
- **Peso / Tempo / Custo:** **Desconhecido** (sem arquivo fatiável no box).
- **Faixa planejada:** R$ 49,90 a R$ 89,90.
- **Observação:** Pendente definir 5 textos/tamanho no Tagify3D, exportar STL e fatiar. Forte candidato a melhor margem da A1 Mini assim que fatiado.
- **Veredito:** **Pendente de fatiamento (sem arquivo/STL)**

### SKU #39 — Crystal Dragon (Cinderwing3D) (100% (sem arquivo))
- **Licença:** Cinderwing3D (Patreon não assinado) | **Formato plano:** Peça única grande (35–45 cm) | **Formato real:** Sem arquivo comercial no box
- **Cabe na A1 Mini (100%)?** Não (35–45 cm; aguarda U1)
- **Fonte de peso/tempo:** Desconhecido — sem assinatura comercial Cinderwing3D (US$ 10/mês)
- **Multicor / Purga:** Na U1 (toolchanger), bicolor/tricolor sem purga relevante.
- **Peso / Tempo / Custo:** **Desconhecido** (sem arquivo fatiável no box).
- **Faixa planejada:** R$ 59,90 a R$ 99,90.
- **Observação:** Pendente assinar Cinderwing3D e fatiar antes de aprovar. Atenção: exige fotos próprias (não pode usar fotos da criadora).
- **Veredito:** **Pendente de fatiamento (sem arquivo/STL)**

### SKU #49 — Modern Ribbed Easter Bunny Set (mãe + filhote) (100% Set 2 un. (A1 Mini))
- **Licença:** Deltaprints | **Formato plano:** Kit 3 un. (arquivo oficial traz 2 coelhos) | **Formato real:** Par oficial: Bunny1 (144,6 mm) + Bunny2 (95,4 mm)
- **Cabe na A1 Mini (100%)?** Sim (ambos juntos em 1 placa da A1 Mini)
- **Fonte de peso/tempo:** Fatiado CLI (Bunny1.stl + Bunny2.stl, A1 Mini, 0,20mm, 2p, 15% grid, PLA 1,24)
- **Multicor / Purga:** Monocor na mesma placa (0 purga), ou 2 cores sem purga imprimindo mãe e filhote em placas separadas.
- **Peso e tempo reais:** **114,79 g** | **4h01m** (potência de referência: 80 W — A1 Mini).
- **Custo de produção:** **R$ 15,10** (filamento R$ 12,50 + perdas 8% R$ 1,00 + energia R$ 0,39 + embalagem R$ 1,20).
- **Faixa planejada:** R$ 49,90 (piso) a R$ 69,90 (teto).

| Canal | Piso (R$ 49,90) Pré-Ads | Piso Pós-Ads | Teto (R$ 69,90) Pré-Ads | Teto Pós-Ads | Preço Mín. Viável |
|---|---:|---:|---:|---:|---:|
| Shopee | R$ 17,08 (34,2%) | R$ 8,54 (17,1%) | R$ 31,78 (45,5%) | R$ 15,89 (22,7%) | **R$ 58,50** |
| Mercado Livre | R$ 17,32 (34,7%) | R$ 8,66 (17,4%) | R$ 33,62 (48,1%) | R$ 16,81 (24,1%) | **R$ 56,30** |
| Amazon | R$ 25,57 (51,2%) | R$ 12,79 (25,6%) | R$ 41,87 (59,9%) | R$ 20,94 (30,0%) | **R$ 38,20** |
| Nuvemshop | R$ 29,97 (60,1%) | R$ 14,98 (30,0%) | R$ 48,10 (68,8%) | R$ 24,05 (34,4%) | **R$ 34,50** |

- **Observação:** VIÁVEL DENTRO DA FAIXA (a partir de R$ 58,40 Shopee / R$ 56,10 ML, abaixo do teto R$ 69,90). Se quiser 3 coelhos (ex: 1 grande + 2 pequenos), o custo sobe ~R$ 4.
- **Veredito:** **Viável com ajuste de piso (>= R$ 58,50 em ML/Shopee; teto fecha)**

---

## 4. Ranking Final — O que Imprimir Primeiro na A1 Mini

Critérios: (1) cabe na A1 Mini hoje, (2) fecha todos os pisos de margem em Shopee + ML dentro da faixa planejada, (3) menor tempo de mesa e maior retorno por hora de impressora.

1. **#9 ORGANIO (escala 95% na A1 Mini — 179,5 × 74,9 × 70,5 mm):** **1º lugar disparado.** 87,6 g em apenas **2h44m** (custo R$ 11,77). É o **único** SKU fatiado que fecha no piso original de **R$ 49,90** em todos os 4 canais (mínimo R$ 48,60 Shopee / R$ 45,20 ML). A R$ 59,90, gera ~R$ 13,90 pós-Ads na Shopee (~R$ 5,09/h de máquina) e ~R$ 15,00 no ML. Redução de apenas 5% não compromete o uso como organizador de mesa.
2. **#49 Modern Ribbed Easter Bunny Set (100% na A1 Mini — par mãe + filhote):** **2º lugar.** 114,8 g em **4h01m** (custo R$ 15,10). Cabe em 1 placa a 100%, monocor ou bicolor sem purga (2 placas). Fecha em todos os canais a partir de **R$ 58,50** (Shopee) / **R$ 56,30** (ML), com folga até o teto de R$ 69,90. Atenção: ajustar o anúncio para **Kit 2 coelhos** (o arquivo oficial tem 2, não 3) e planejar janela sazonal da Páscoa (28/03/2027).
3. **#10 TechTwist Duo (100% na A1 Mini — kit celular + smartwatch):** **3º lugar.** 120,3 g em **5h14m** (custo R$ 15,87), já conferido e fatiado. Fecha em todos os canais a partir de **R$ 60,80** (Shopee) / **R$ 58,20** (ML), dentro do teto de R$ 69,90. Bicolor sem purga imprimindo celular numa cor e relógio noutra. Produto perene (não depende de sazonalidade).
4. **#15 Sereno reduzido para 70% (12,6 cm, 1 unidade na A1 Mini):** **4º lugar (condicional).** 126,5 g em **5h04m** (custo R$ 16,57). Fecha a partir de **R$ 62,90** (Shopee) / **R$ 59,90** (ML) para **1 vaso** (não kit 2–3 un.). Só vale se o mercado aceitar 1 vaso de 12,6 cm sem prato por R$ 64,90–74,90. Em 100% (18 cm, 280,8 g), está **DESCARTADO** nessa faixa.
5. **#32 Tagify3D Chaveiros (Kit 5 un.):** **A destravar com urgência.** Ainda sem STL no box, mas tem tudo para disputar o 1º lugar na A1 Mini (alta demanda validada, lote rápido na mesa, custo de licença R$ 0). Gerar 1 STL típico e fatiar antes de aprovar.

### SKUs para segurar / descartar na faixa atual
- **Aguardar Snapmaker U1 (~05/01/2027) com preço ajustado:** **#1 Delta Headphone Stand** (100%, 170,7 g — vender a R$ 78,90 no ML e ≥ R$ 78,90 na Shopee; evitar R$ 79,90 no ML por causa do degrau de frete).
- **Descartar ou reprecificar radicalmente (inviáveis na faixa):**
  - **#28 Smart bottle rack:** 904 g no Kit 3 (custo R$ 111,06 vs teto R$ 89,90). Mesmo 1 módulo (301 g) exige R$ 146+. **Descartar.**
  - **#15 Sereno 100% (18 cm):** 280,8 g (branco) / 317 g (preto), exige R$ 139,60+. Só sobrevive em 70% (1 un.) ou reposicionado como peça premium > R$ 140.
  - **#16 Self-Watering Planter 100%:** 276,2 g (9h47m), exige R$ 138,40+. Só sobreviveria testando escala reduzida (~70–75%) ou reposicionamento premium.
  - **#23 Wavy Nespresso (não escalável):** 238,4 g, exige R$ 126,90 na Shopee / R$ 111,50 no ML (muito acima do benchmark de R$ 69,99 no BR). **Descartar ou substituir por modelo mais leve.**
  - **#7 Modern remote organizer:** 222,1 g em 100% (exige R$ 122+ vs teto R$ 54,90). Em 72,5% (113 g) ainda exige R$ 57,70 e arrisca não caber controles largos. **Descartar ou substituir.**

---

## 5. Buracos que Ainda Faltam Preencher

1. **#32 Tagify3D (Chaveiros Kit 5 un.):** definir os 5 textos/nichos, fonte, tamanho e cores, gerar o STL no `nameplate-generator.html` e fatiar na A1 Mini (incluindo a 1 troca de cor por camada).
2. **#5 Input Nexus (STLFLIX):** exige assinatura STLFLIX (R$ 89/mês) para baixar o STL e fatiar o peso real (hoje só há tempo publicado: 2h29 mono / 3h13 multipeça).
3. **#39 Crystal Dragon (Cinderwing3D):** exige assinatura Patreon (US$ 10/mês) ou Thangs para baixar e fatiar na U1; hoje peso e tempo são desconhecidos.
4. **Validação física de escala reduzida (antes de vender):** testar **#9 ORGANIO a 95%** (muito provável que funcione perfeitamente) e, se houver interesse, verificar **#1 Delta a 74%** com um headset real (alto risco de ficar baixo demais).
5. **Revisão da meta de preço/posicionamento:** o plano original assumiu peças de 50 g / 90 g / 130 g (`PRODS` em `calc.ts`), mas 5 dos 9 modelos Deltaprints escolhidos pesam **entre 222 g e 904 g**. Antes de baixar qualquer novo modelo no catálogo, aplicar o filtro de peso máximo (~125 g para faixa R$ 59–69; ~170 g para faixa R$ 78–79).