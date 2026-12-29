# Icon Menu to Close

## Uso direto

```html
<button type="button" data-icon-menu-close aria-label="Icon Menu to Close"></button>
<script defer src="./Icon-Menu-Close.js"></script>
```

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Menu to Close](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Ícone de menu de três linhas que se transforma em X quando aberto.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Menu-Close.js](./Icon-Menu-Close.js) ou copie o [prompt completo](./Icon-Menu-Close.txt).
3. Solicite: "Implemente Icon Menu to Close no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Use três traços SVG com transform-origin central; gire os externos em ±45°, desloque-os ao centro e reduza a opacidade do central. Sincronize aria-expanded com o menu real.

## Verificação
Abra e feche rapidamente, por teclado e toque; confira foco e estado.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
