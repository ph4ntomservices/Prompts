# Button Morph Progress

## Uso direto

```html
<button data-button-morph-progress aria-busy="true">Enviar</button>
<script defer src="./Button-Morph-Progress.js"></script>
```

Mude aria-busy para false ao concluir.

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Button Morph Progress](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Botão muda de formato e vira indicador de progresso.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Button-Morph-Progress.js](./Button-Morph-Progress.js) ou copie o [prompt completo](./Button-Morph-Progress.txt).
3. Solicite: "Implemente Button Morph Progress no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Modele idle→pending→success/error, anime o botão para barra, mostre progresso real quando disponível e indeterminado caso contrário; mantenha foco.

## Verificação
Simule falha, clique duplo e conclusão; restaure o botão.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
