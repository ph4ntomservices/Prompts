# Icon Refresh Spin

## Uso direto

```html
<button type="button" data-icon-refresh-spin aria-label="Icon Refresh Spin"></button>
<script defer src="./Icon-Refresh-Spin.js"></script>
```

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Refresh Spin](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Setas circulares giram durante uma atualização.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Refresh-Spin.js](./Icon-Refresh-Spin.js) ou copie o [prompt completo](./Icon-Refresh-Spin.txt).
3. Solicite: "Implemente Icon Refresh Spin no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Use glyph de duas setas e transform rotate no contêiner. Inicie loop enquanto a requisição está pendente, encerre no finally; preserve rótulo e status acessível.

## Verificação
Teste resposta lenta, erro, cancelamento e clique repetido.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
