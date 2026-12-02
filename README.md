# CR Bike Shop · site (página única)

Site de página única da CR Bike Shop (bicicletaria no ABC Paulista: conserto, venda de bikes, acessórios e peças). Feito com [Astro](https://astro.build), gera HTML estático e é publicado na Vercel.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| WhatsApp/telefone, nome, horário, endereço, marcas, GTM | `src/data/site.ts` |
| Domínio | `src/data/url.mjs` (e `public/robots.txt`) |
| Consertos, bikes, acessórios e peças | `src/data/servicos.ts` |
| Cidades | `src/data/bairros.ts` |
| Textos da página e perguntas frequentes | `src/pages/index.astro` |
