# Code Red feat. Menegate

Página de venda do programa **Code Red feat. Menegate** (treino montado pelo Mr. Saizen). Site estático: HTML, CSS e JS puros, sem etapa de build.

## Publicar

Sirva a pasta inteira em qualquer hospedagem de site estático. O `index.html` fica na raiz e usa só caminhos relativos (`assets/` e `img/`).

Para ver localmente:

```
python -m http.server 8765
```

## Antes de colocar no ar

Estes pontos ainda estão com valor provisório no `index.html`:

- **Link do checkout (Hubla):** atributo `data-checkout-url` da tag `<body>`. Vazio, os botões só rolam até a oferta.
- **Preços:** 12x R$ 9,86, R$ 97 à vista e a âncora de R$ 3.200,00 da consultoria (procure por `R$` no arquivo).
- **Pixel/analytics:** marcado com `TODO` no `<head>`.
- **Política de Privacidade e Termos de Uso:** os links do rodapé apontam para `#`.

## Pastas

- `assets/css/style.css` e `assets/js/main.js`: estilo e script da página.
- `assets/sprites/`: sprites decorativos.
- `img/`: arte oficial do programa (`hero`, `capa`, `atleta`, `mod-NN`) e três assets em pixel art com o rosto do atleta (`retrato.webp`, `sprite.webp`, `mini.webp`).
