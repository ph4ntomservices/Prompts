# Icon Copy Feedback

## Uso direto

```html
<button type="button" data-icon-copy-feedback aria-label="Icon Copy Feedback"></button>
<script defer src="./Icon-Copy-Feedback.js"></script>
```

Use data-copy com o texto a copiar em contexto seguro ou sinalize o sucesso pelo evento complete.

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Copy Feedback](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Ícone de copiar vira um check após copiar ao clipboard.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Copy-Feedback.js](./Icon-Copy-Feedback.js) ou copie o [prompt completo](./Icon-Copy-Feedback.txt).
3. Solicite: "Implemente Icon Copy Feedback no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Use duas formas de documentos, desloque a sobreposta e anime o check com stroke-dashoffset após a Promise de navigator.clipboard.writeText resolver; trate erro ou indisponibilidade.

## Verificação
Teste clipboard negado, cópia repetida e retorno ao estado inicial.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
