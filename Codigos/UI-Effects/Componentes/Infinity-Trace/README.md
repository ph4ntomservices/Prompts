# Infinity Trace

## Uso direto

```html
<div data-infinity-trace role="status" aria-label="Carregando"></div>
<script defer src="./Infinity-Trace.js"></script>
```

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Infinity Trace](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Traço luminoso percorre símbolo de infinito.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Infinity-Trace.js](./Infinity-Trace.js) ou copie o [prompt completo](./Infinity-Trace.txt).
3. Solicite: "Implemente Infinity Trace no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Use path SVG em oito e stroke-dasharray/dashoffset contínuos; preserve espessura consistente.

## Verificação
Teste fechamento do path e tamanho reduzido.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
