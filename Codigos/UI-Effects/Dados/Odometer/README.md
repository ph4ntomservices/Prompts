# Odometer

## Uso direto

```html
<strong data-odometer>1234</strong>
<script defer src="./Odometer.js"></script>
```

**Categoria:** Dados

## Prévia visual

![Demonstração animada de Odometer](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Dígitos que rolam como contador mecânico.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Odometer.js](./Odometer.js) ou copie o [prompt completo](./Odometer.txt).
3. Solicite: "Implemente Odometer no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Use colunas de dígitos com overflow hidden e translateY, sincronize valor real e aria-label estável; trate mudança de casas.

## Verificação
Teste 9→10, 99→100, negativos e redução de movimento.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
