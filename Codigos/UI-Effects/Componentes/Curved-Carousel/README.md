# Curved Carousel

## Uso direto

```html
<div data-curved-carousel><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Curved-Carousel.js"></script>
```

**Categoria:** Componente

## Prévia visual

![Demonstração animada de Curved Carousel](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Apresentar galeria horizontal com sensação de arco e profundidade.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Curved-Carousel.js](./Curved-Carousel.js) ou copie o [prompt completo](./Curved-Carousel.txt).
3. Solicite: "Implemente Curved Carousel no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use scroll-snap com cards e aplique transform perspective/rotateY/translateY calculados pela distância ao centro; ofereça botões anterior/próximo, navegação por teclado e toque.

## Verificação
Teste primeiro/último slide, resize, foco, swipe e conteúdo sem JavaScript.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
