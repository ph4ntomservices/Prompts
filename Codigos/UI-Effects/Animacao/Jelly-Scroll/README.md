# Jelly Scroll

## Uso direto

```html
<div data-jelly-scroll><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Jelly-Scroll.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Jelly Scroll](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Conteúdo deforma suavemente em função da velocidade da rolagem.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Jelly-Scroll.js](./Jelly-Scroll.js) ou copie o [prompt completo](./Jelly-Scroll.txt).
3. Solicite: "Implemente Jelly Scroll no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Estime scroll velocity em RAF, filtre e aplique skew/scale leve a wrappers decorativos, faça retorno amortecido; não altere rolagem nativa.

## Verificação
Teste scroll rápido, toque e ausência de enjoo.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
