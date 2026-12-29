# Icon Mute Toggle

## Uso direto

```html
<button type="button" data-icon-mute-toggle aria-label="Icon Mute Toggle"></button>
<script defer src="./Icon-Mute-Toggle.js"></script>
```

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Mute Toggle](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Microfone ganha traço diagonal animado ao silenciar.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Mute-Toggle.js](./Icon-Mute-Toggle.js) ou copie o [prompt completo](./Icon-Mute-Toggle.txt).
3. Solicite: "Implemente Icon Mute Toggle no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Desenhe ícone original em SVG e anime stroke-dashoffset no traço de mute; sincronize com muted/track.enabled real, sem acionar microfone sem consentimento.

## Verificação
Teste sem permissão, alternância e mudança externa do status.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
