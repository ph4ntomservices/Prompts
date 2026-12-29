# Icon Play to Pause

## Uso direto

```html
<button type="button" data-icon-play-pause aria-label="Icon Play to Pause"></button>
<script defer src="./Icon-Play-Pause.js"></script>
```

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Play to Pause](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Triângulo de reprodução se transforma em duas barras de pausa.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Play-Pause.js](./Icon-Play-Pause.js) ou copie o [prompt completo](./Icon-Play-Pause.txt).
3. Solicite: "Implemente Icon Play to Pause no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Use paths SVG compatíveis ou duas formas com transições de escala, rotação e opacidade; acompanhe eventos play/pause/ended reais da mídia.

## Verificação
Teste autoplay bloqueado, fim de mídia e alternância rápida.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
