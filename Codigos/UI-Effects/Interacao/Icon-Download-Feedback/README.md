# Icon Download Feedback

## Uso direto

```html
<button type="button" data-icon-download-feedback aria-label="Icon Download Feedback"></button>
<script defer src="./Icon-Download-Feedback.js"></script>
```

Após a operação real concluir com sucesso, use elemento.dispatchEvent(new Event('complete')).

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Download Feedback](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Seta de download desce e vira sinal de conclusão.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Download-Feedback.js](./Icon-Download-Feedback.js) ou copie o [prompt completo](./Icon-Download-Feedback.txt).
3. Solicite: "Implemente Icon Download Feedback no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Anime a seta para a bandeja e o check após conclusão verificável; para downloads nativos sem confirmação, rotule como iniciado e não como concluído.

## Verificação
Teste download iniciado, falha de rede, cancelamento e downloads grandes.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
