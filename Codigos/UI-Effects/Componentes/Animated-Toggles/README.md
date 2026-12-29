# Animated Toggles

## Uso direto

```html
<button type="button" data-animated-toggles aria-label="Alternar"></button>
<script defer src="./Animated-Toggles.js"></script>
```

**Categoria:** Componente

## Prévia visual

![Demonstração animada de Animated Toggles](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar um interruptor animado para preferências e temas.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Animated-Toggles.js](./Animated-Toggles.js) ou copie o [prompt completo](./Animated-Toggles.txt).
3. Solicite: "Implemente Animated Toggles no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use input checkbox com label ou button role=switch e aria-checked; deslize knob com transform e atualize a preferência real, persistindo somente se necessário.

## Verificação
Teste Space, toque, recarga e mudanças externas do tema.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
