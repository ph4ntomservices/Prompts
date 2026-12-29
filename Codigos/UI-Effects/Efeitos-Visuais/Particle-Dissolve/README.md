# Particle Dissolve

## Uso direto

```html
<button data-particle-dissolve><span>SYNTEX</span></button>
<script defer src="./Particle-Dissolve.js"></script>
```

**Categoria:** Efeitos visuais

## Prévia visual

![Demonstração animada de Particle Dissolve](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Imagem ou forma se dissolve em partículas e se recompõe.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Particle-Dissolve.js](./Particle-Dissolve.js) ou copie o [prompt completo](./Particle-Dissolve.txt).
3. Solicite: "Implemente Particle Dissolve no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Amostre pixels de imagem autorizada em canvas, interpole partículas para posições alvo com seed; preserve imagem sem canvas e limite DPR.

## Verificação
Teste resize, CORS de imagens próprias e baixa potência.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
