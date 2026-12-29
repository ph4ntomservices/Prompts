# Icon Send Feedback

## Uso direto

```html
<button type="button" data-icon-send-feedback aria-label="Icon Send Feedback"></button>
<script defer src="./Icon-Send-Feedback.js"></script>
```

Após a operação real concluir com sucesso, use elemento.dispatchEvent(new Event('complete')).

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Send Feedback](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Ícone de avião de papel sai do botão e dá lugar a uma confirmação.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Send-Feedback.js](./Icon-Send-Feedback.js) ou copie o [prompt completo](./Icon-Send-Feedback.txt).
3. Solicite: "Implemente Icon Send Feedback no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Anime translate/rotate/opacity do avião SVG; use estado pending e check somente após envio confirmado pelo backend, com erro e retry acessíveis.

## Verificação
Teste envio lento, falha, clique duplicado e sucesso.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
