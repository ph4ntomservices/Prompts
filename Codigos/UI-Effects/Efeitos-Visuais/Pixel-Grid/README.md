# Pixel Grid

## Uso direto

```html
<div data-pixel-grid><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Pixel-Grid.js"></script>
```

**Categoria:** Efeito visual

## Prévia visual

![Demonstração animada de Pixel Grid](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Construir padrões geométricos com pequenos quadrados iluminados.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Pixel-Grid.js](./Pixel-Grid.js) ou copie o [prompt completo](./Pixel-Grid.txt).
3. Solicite: "Implemente Pixel Grid no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Gere uma grade Canvas 2D ou CSS grid limitada; use mapa de intensidade por distância e atualize somente células visíveis; permita padrão estático.

## Verificação
Teste densidade em telas largas, tamanhos pequenos e reduced motion.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
