# Layered Composition

## Uso direto

```html
<div data-layered-composition><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Layered-Composition.js"></script>
```

**Categoria:** Design

## Prévia visual

![Demonstração animada de Layered Composition](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar profundidade visual com camadas de imagens, textos e formas.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Layered-Composition.js](./Layered-Composition.js) ou copie o [prompt completo](./Layered-Composition.txt).
3. Solicite: "Implemente Layered Composition no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use grid ou posicionamento relativo com z-index controlado, preserve fluxo e hierarquia; anime apenas camadas decorativas e use mídia responsiva.

## Verificação
Teste sobreposição, zoom, contraste e dimensões pequenas.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
