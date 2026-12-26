# Relevart · escolha dos 12 pilotos

App público, sem login. A página inicial é a rodada 2. A rodada 1 continua em `/rodada-1`.

## Rodar

```bash
npm install
npm run dev
```

## Atualizar o pool

Substitua `data/pool-candidatos.csv` e rode `npm run data` (o `build` também gera os dados). O script lê as colunas do CSV, inclusive `maquina_indicada`, e baixa `url_imagem` para `public/images/r2/`.

## Seleção

- Rodada 2: `?selecao=P01,P05` e `localStorage` próprio.
- Rodada 1: `/rodada-1?selecao=1,4,12`. Links antigos em `/?selecao=1,4,12` redirecionam para a rodada 1.
