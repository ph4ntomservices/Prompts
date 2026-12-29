# Morphing

## Uso direto

```html
<div data-morphing><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Morphing.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Morphing](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Transformar suavemente formas geométricas e estados visuais.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Morphing.js](./Morphing.js) ou copie o [prompt completo](./Morphing.txt).
3. Solicite: "Implemente Morphing no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Utilize clip-path polygon com igual número de vértices, ou paths compatíveis; preserve proporções com viewBox quando SVG for apropriado; faça crossfade quando a interpolação não for possível.

## Verificação
Teste formas incompatíveis, redimensionamento e reversão da animação.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
