# Liquid Fill

## Uso direto

```html
<div data-liquid-fill role="status" aria-label="Carregando"></div>
<script defer src="./Liquid-Fill.js"></script>
```

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Liquid Fill](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Preenchimento ondulado dentro de recipiente ou forma.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Liquid-Fill.js](./Liquid-Fill.js) ou copie o [prompt completo](./Liquid-Fill.txt).
3. Solicite: "Implemente Liquid Fill no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Recorte duas ondas em máscara CSS/SVG; associe altura a progresso real ou mantenha movimento indeterminado sem porcentagem fictícia.

## Verificação
Teste 0%, 100% e progressão sem vazamento.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
