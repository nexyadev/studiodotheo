# Site do Theo Studio

Página de vendas do curso Sua Série 3D com IA. É um site estático: não precisa instalar nem compilar nada.

## Ver no computador

As animações da abertura só rodam por um servidor, não abrindo o arquivo com dois cliques:

```
python3 -m http.server 8000
```

Depois abra http://localhost:8000

## Colocar no ar

Aponte qualquer hospedagem de site estático (Vercel, Netlify, GitHub Pages, Cloudflare Pages) para a raiz deste repositório, sem comando de build.

## Onde mudar

- **Links dos extras e preços dos extras:** topo de `site.js`
- **Links do Básico e do Completo:** `CAKTO`, no topo de `site.js`, e nos botões de `index.html`
- **Preços dos planos e textos:** `index.html`
- **Cores e tamanhos:** `site.css`
- **Imagens e vídeos:** pasta `img`
