# Elastic Toggle

## Uso direto

```html
<button type="button" data-elastic-toggle aria-label="Alternar"></button>
<script defer src="./Elastic-Toggle.js"></script>
```

**Categoria:** Componentes

## Prévia visual

![Demonstração animada de Elastic Toggle](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Interruptor com deformação elástica e retorno de mola.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Elastic-Toggle.js](./Elastic-Toggle.js) ou copie o [prompt completo](./Elastic-Toggle.txt).
3. Solicite: "Implemente Elastic Toggle no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Anime o thumb com spring ou keyframes de squash/stretch, confirme o estado por click/Space; mantenha aria-checked e interrompa a animação anterior.

## Verificação
Acione rapidamente e verifique que o estado final e o foco permanecem corretos.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
