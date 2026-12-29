# Scroll Road Journey

## Uso direto

```html
<div data-scroll-road-journey><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Scroll-Road-Journey.js"></script>
```

**Categoria:** 3D

## Prévia visual

![Demonstração animada de Scroll Road Journey](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Página em perspectiva vira percurso visual que avança por rolagem.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Scroll-Road-Journey.js](./Scroll-Road-Journey.js) ou copie o [prompt completo](./Scroll-Road-Journey.txt).
3. Solicite: "Implemente Scroll Road Journey no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Mapeie scroll normalizado a câmera ou translateZ de segmentos de estrada original; mantenha texto acessível fora de canvas.

## Verificação
Teste progressão reversível, resize e fallback plano.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
