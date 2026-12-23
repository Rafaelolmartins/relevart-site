# Relevart · escolha dos 12 pilotos

App público, sem login, para escolher 12 produtos piloto entre 50 opções curadas.

## Rodar

```bash
npm install
npm run dev
```

## Fotos

As 45 miniaturas verificadas ficam em `public/images/<id>.jpg` e são servidas pelo próprio app. Os IDs 25, 26, 37, 44 e 46 não têm foto pública e usam o fallback `Foto restrita no catálogo`.

## Seleção

- `localStorage` guarda os IDs escolhidos.
- `?selecao=1,4,12` recarrega ou compartilha a mesma lista.
