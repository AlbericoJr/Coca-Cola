# Landing Page Coca-Cola

![Logo](./assets/Coca-Cola.svg)

Landing page de estudo criada com HTML, CSS e JavaScript, a partir de um
layout feito no Figma. O hero traz o script da marca ao fundo, a lata em
destaque e alternância entre tema claro e escuro, com a preferência salva
no navegador.

## Movimento e lata 3D

- Entrada coreografada com GSAP (timeline) e slogan letra a letra com
  SplitText, respeitando `prefers-reduced-motion`.
- Lata modelada em 3D com Three.js, com fundo transparente: arrastar gira
  com inércia, o mouse no hero inclina a lata e ela gira devagar sozinha
  quando fica parada. Sem WebGL, volta a imagem original da lata.
- Parallax do mouse e bolhas subindo atrás da lata.

- Site: https://landing-page-coca-cola-swart.vercel.app/
- Figma: https://www.figma.com/file/Kn5bUNs5z8BHErHDKqxyWB/Landing-Page---Coca-Cola

<img src="./assets/landing_page/landing_page_dark_mode.png" alt="Landing page da Coca-Cola com tema escuro" width="500">
<img src="./assets/landing_page/landing_page_light_mode.jpg" alt="Landing page da Coca-Cola com tema claro" width="500">
<img src="./assets/landing_page/mobile_dark_mode.jpg" alt="Versão mobile com tema escuro" height="400">
<img src="./assets/landing_page/mobile_light_mode.jpg" alt="Versão mobile com tema claro" height="400">

## Como rodar

É um site estático, sem build: abra o `index.html` no navegador ou sirva a
pasta com qualquer servidor estático, por exemplo `npx serve .`.

## Autor

- [@AlbericoJr](https://www.github.com/AlbericoJr)

## Licença

[MIT](./LICENSE). Projeto de estudo, sem uso comercial; Coca-Cola e o
script da marca pertencem aos seus respectivos donos.
