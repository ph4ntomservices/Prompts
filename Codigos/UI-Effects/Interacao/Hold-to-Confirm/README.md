# Hold to Confirm

**Categoria:** Interação

## Prévia visual

![Demonstração animada de Hold to Confirm](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Confirmação por pressão contínua com progresso visual.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Hold-to-Confirm.js](./Hold-to-Confirm.js) ou copie o [prompt completo](./Hold-to-Confirm.txt).
3. Solicite: "Implemente Hold to Confirm no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Use pointerdown/up/cancel e um timer monotônico, desenhe progresso durante 800–1200 ms; liberação antecipada cancela. Ofereça alternativa por diálogo e teclado.

## Verificação
Solte cedo, saia do alvo ou cancele; nenhuma confirmação indevida.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
