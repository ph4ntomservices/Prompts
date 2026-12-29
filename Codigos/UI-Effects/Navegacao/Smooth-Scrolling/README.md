# Smooth Scrolling

## Uso direto

```html
<html data-smooth-scrolling>
<script defer src="./Smooth-Scrolling.js"></script>
```

**Categoria:** Navegação

## Prévia visual

![Demonstração animada de Smooth Scrolling](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Suavizar navegação por âncoras sem sequestrar rolagem nativa.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Smooth-Scrolling.js](./Smooth-Scrolling.js) ou copie o [prompt completo](./Smooth-Scrolling.txt).
3. Solicite: "Implemente Smooth Scrolling no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use scroll-behavior:smooth e scroll-margin-top; só adote biblioteca de scroll em experiência específica; desligue em reduced motion e preserve wheel/touch.

## Verificação
Teste âncoras, teclado, scroll de containers e restauração do histórico.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
