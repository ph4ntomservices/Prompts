# Icon Bookmark Toggle

## Uso direto

```html
<button type="button" data-icon-bookmark-toggle aria-label="Icon Bookmark Toggle"></button>
<script defer src="./Icon-Bookmark-Toggle.js"></script>
```

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Bookmark Toggle](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Marcador de favoritos muda de contorno a preenchido com pulso breve.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Bookmark-Toggle.js](./Icon-Bookmark-Toggle.js) ou copie o [prompt completo](./Icon-Bookmark-Toggle.txt).
3. Solicite: "Implemente Icon Bookmark Toggle no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Anime preenchimento/stroke de bookmark SVG e escala 1→1,08→1; partículas decorativas opcionais com limite. Sincronize aria-pressed com favoritos reais.

## Verificação
Teste salvar/remover, erros e movimento reduzido.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
