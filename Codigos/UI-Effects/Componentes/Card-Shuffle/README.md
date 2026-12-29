# Card Shuffle

## Uso direto

```html
<div data-card-shuffle role="status" aria-label="Carregando"></div>
<script defer src="./Card-Shuffle.js"></script>
```

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Card Shuffle](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Cartões alternam de posição em pilha de carregamento.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Card-Shuffle.js](./Card-Shuffle.js) ou copie o [prompt completo](./Card-Shuffle.txt).
3. Solicite: "Implemente Card Shuffle no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Anime transform/opacity de 3 cartões com ordem de profundidade coerente; use apenas elementos decorativos.

## Verificação
Teste loop sem saltos na reordenação.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
