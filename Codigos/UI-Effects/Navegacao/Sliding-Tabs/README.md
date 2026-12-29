# Sliding Tabs

## Uso direto

```html
<div data-sliding-tabs><button>A</button><button>B</button></div>
<script defer src="./Sliding-Tabs.js"></script>
```

**Categoria:** Navegação

## Prévia visual

![Demonstração animada de Sliding Tabs](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Indicador que desliza entre abas com transição de largura.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Sliding-Tabs.js](./Sliding-Tabs.js) ou copie o [prompt completo](./Sliding-Tabs.txt).
3. Solicite: "Implemente Sliding Tabs no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Meça o retângulo da aba ativa e anime translateX e width; recalcule no resize, mantenha role=tablist e setas.

## Verificação
Mude abas de tamanhos diferentes, por toque e teclado.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
