# Image Comparison Slider

## Uso direto

```html
<div data-image-comparison><img src="antes.jpg" alt="Antes"><img src="depois.jpg" alt="Depois"></div>
<script defer src="./Image-Comparison.js"></script>
```

**Categoria:** Componente

## Prévia visual

![Demonstração animada de Image Comparison Slider](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Comparar visualmente duas imagens ou temas no mesmo enquadramento.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Image-Comparison.js](./Image-Comparison.js) ou copie o [prompt completo](./Image-Comparison.txt).
3. Solicite: "Implemente Image Comparison Slider no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Sobreponha duas imagens alinhadas e revele uma com clip-path inset; use input range com label e valor acessível, suporte teclado e toque.

## Verificação
Teste extremos 0 e 100, imagens de tamanhos diferentes e teclado.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
