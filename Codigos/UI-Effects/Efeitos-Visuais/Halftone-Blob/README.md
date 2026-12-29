# Halftone Blob

## Uso direto

```html
<div data-halftone-blob role="status" aria-label="Carregando"></div>
<script defer src="./Halftone-Blob.js"></script>
```

**Categoria:** Efeitos visuais

## Prévia visual

![Demonstração animada de Halftone Blob](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Forma orgânica animada formada por pontos de retícula.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Halftone-Blob.js](./Halftone-Blob.js) ou copie o [prompt completo](./Halftone-Blob.txt).
3. Solicite: "Implemente Halftone Blob no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Use Canvas 2D ou máscara radial SVG; varie raios de pontos pela distância a um blob interpolado, limite densidade.

## Verificação
Teste resize e carga em celular.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
