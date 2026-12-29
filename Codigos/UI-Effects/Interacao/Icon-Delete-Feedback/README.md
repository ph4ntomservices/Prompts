# Icon Delete Feedback

## Uso direto

```html
<button type="button" data-icon-delete-feedback aria-label="Icon Delete Feedback"></button>
<script defer src="./Icon-Delete-Feedback.js"></script>
```

Após a operação real concluir com sucesso, use elemento.dispatchEvent(new Event('complete')).

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Delete Feedback](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Tampa de lixeira levanta e o botão recebe feedback de remoção.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Delete-Feedback.js](./Icon-Delete-Feedback.js) ou copie o [prompt completo](./Icon-Delete-Feedback.txt).
3. Solicite: "Implemente Icon Delete Feedback no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Separe tampa e corpo SVG, anime rotação da tampa, e exiba realce de perigo no estado de confirmação. Em ações destrutivas ofereça confirmação ou desfazer, e feedback após resultado real.

## Verificação
Teste cancelamento, erro, desfazer e confirmação por teclado.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
