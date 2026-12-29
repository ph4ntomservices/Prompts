# Check Morph

## Uso direto

```html
<div data-check-morph role="status" aria-label="Carregando"></div>
<script defer src="./Check-Morph.js"></script>
```

Após a operação real concluir com sucesso, use elemento.dispatchEvent(new Event('complete')).

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Check Morph](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Indicador circular transforma-se em sinal de confirmação.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Check-Morph.js](./Check-Morph.js) ou copie o [prompt completo](./Check-Morph.txt).
3. Solicite: "Implemente Check Morph no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Anime anel SVG e stroke-dashoffset do check somente após sucesso real; caso erro, exiba estado distinto.

## Verificação
Teste sucesso, erro e reexecução.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
