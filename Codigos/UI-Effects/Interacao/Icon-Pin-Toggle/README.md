# Icon Pin Toggle

## Uso direto

```html
<button type="button" data-icon-pin-toggle aria-label="Icon Pin Toggle"></button>
<script defer src="./Icon-Pin-Toggle.js"></script>
```

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Pin Toggle](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Alfinete inclinado gira até a posição vertical ao fixar.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Pin-Toggle.js](./Icon-Pin-Toggle.js) ou copie o [prompt completo](./Icon-Pin-Toggle.txt).
3. Solicite: "Implemente Icon Pin Toggle no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Use uma forma de alfinete original e transforme rotação/translação em torno do centro; altere preenchimento e aria-pressed com a persistência real.

## Verificação
Teste fixar/desafixar, falha de persistência e navegação por teclado.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
