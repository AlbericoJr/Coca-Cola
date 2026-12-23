# Coca-Cola

![Logo](./assets/Coca-Cola.svg)

Site de estudo com HTML, CSS e JavaScript puro, a partir de um layout
feito no Figma. Nasceu em 2023 como uma landing page e foi revisado em
2026: ganhou lata 3D giratória, páginas completas e movimento
coreografado, sem nenhum framework e sem build.

**Site no ar:** https://landing-page-coca-cola-swart.vercel.app/

## Páginas

- **Home** — hero com o script da marca ao fundo, lata 3D em destaque,
  marquee e os três sabores.
- **Produtos** — seletor de sabores (Original, Zero Açúcar e Baunilha)
  que troca a roupa da lata 3D com um giro completo.
- **Sobre** — linha do tempo de 1886 até este projeto, com reveals no
  scroll.
- **Contato** — bolhas 3D ao fundo e formulário com validação na tela,
  sem backend.

## Movimento e lata 3D

- Entrada coreografada com **GSAP** (timeline) e slogan letra a letra
  com **SplitText**.
- Reveals de rolagem com **ScrollTrigger** e marquee lento com máscara
  nas bordas.
- Lata modelada em 3D com **Three.js** e fundo transparente: arrastar
  gira com inércia, o mouse no hero inclina, as setas do teclado também
  giram e ela roda devagar sozinha quando fica parada.
- Parallax do mouse, bolhas subindo e tema claro/escuro com a
  preferência salva no navegador.
- `prefers-reduced-motion` desliga o movimento; sem WebGL, volta a
  imagem original da lata.

## Acessibilidade e responsivo

- Foco visível, link para pular ao conteúdo, rótulos nos ícones e
  menu mobile com `aria-expanded` e fechamento por Esc.
- Ícones e títulos numa escala única do celular ao computador; no
  celular, os ícones sociais descem para o rodapé.

## Como rodar

É um site estático, sem build: abra o `index.html` no navegador ou
sirva a pasta com qualquer servidor estático, por exemplo `npx serve .`.

## Estrutura

```
index.html      Home
produtos.html   Sabores e lata 3D
sobre.html      Linha do tempo
contato.html    Formulário e bolhas 3D
404.html        Página não encontrada
style.css       Tokens, layout e responsivo
script.js       Menu, tema, GSAP e Three.js
assets/         Logo, script da marca e imagens
```

- Figma original: https://www.figma.com/file/Kn5bUNs5z8BHErHDKqxyWB/Landing-Page---Coca-Cola

## Autor

[@AlbericoJr](https://www.github.com/AlbericoJr)

Projeto de estudo, sem fins comerciais. Coca-Cola é marca de seus
respectivos donos. Licença MIT.
