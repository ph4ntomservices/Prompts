# Grid Ripple

## Uso direto

```html
<div data-grid-ripple role="status" aria-label="Carregando"></div>
<script defer src="./Grid-Ripple.js"></script>
```

**Categoria:** Efeitos visuais

## Prévia visual

![Demonstração animada de Grid Ripple](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Ondas de pulso em grade de pontos ou células.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Grid-Ripple.js](./Grid-Ripple.js) ou copie o [prompt completo](./Grid-Ripple.txt).
3. Solicite: "Implemente Grid Ripple no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Calcule atraso por distância radial ao centro, anime escala/opacidade e limite número de células.

## Verificação
Teste grade responsiva e pausa fora da tela.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
