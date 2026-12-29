# Elastic Dots

## Uso direto

```html
<div data-elastic-dots role="status" aria-label="Carregando"></div>
<script defer src="./Elastic-Dots.js"></script>
```

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Elastic Dots](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Pontos de carregamento com saltos e elasticidade.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Elastic-Dots.js](./Elastic-Dots.js) ou copie o [prompt completo](./Elastic-Dots.txt).
3. Solicite: "Implemente Elastic Dots no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Anime pontos com translateY e scale alternados, damping e atraso por índice; mantenha aria-hidden nos pontos.

## Verificação
Teste em tamanho pequeno sem sobreposição.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
