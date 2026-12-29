# Exploded View

## Uso direto

```html
<div data-exploded-view><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Exploded-View.js"></script>
```

Use elementos HTML separados para as peças. Esta versão usa transformações CSS 3D.

**Categoria:** 3D

## Prévia visual

![Demonstração animada de Exploded View](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Modelo 3D se desmonta em componentes separados e volta a se montar.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Exploded-View.js](./Exploded-View.js) ou copie o [prompt completo](./Exploded-View.txt).
3. Solicite: "Implemente Exploded View no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Separe meshes nomeadas de modelo autorizado, interpole a posição de repouso por vetores de explosão e controle via slider/scroll; preserve câmera.

## Verificação
Teste montagem exata e modalidade estática.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
