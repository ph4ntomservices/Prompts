# Skeleton Sweep

## Uso direto

```html
<div data-skeleton-sweep aria-busy="true">Conteúdo</div>
<script defer src="./Skeleton-Sweep.js"></script>
```

Mude aria-busy para false quando os dados chegarem.

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Skeleton Sweep](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Esqueleto de carregamento com varredura luminosa e revelação do conteúdo real.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Skeleton-Sweep.js](./Skeleton-Sweep.js) ou copie o [prompt completo](./Skeleton-Sweep.txt).
3. Solicite: "Implemente Skeleton Sweep no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Reserve dimensões, use gradiente com background-position animado, substitua pelo conteúdo após dados reais e fade curto; aria-busy.

## Verificação
Teste carregamento, erro, dados vazios e ausência de layout shift.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
