# Motion Blur Transition

## Uso direto

```html
<div data-motion-blur-transition><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Motion-Blur-Transition.js"></script>
```

Para repetir, use elemento.dispatchEvent(new Event('transition-in')).

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Motion Blur Transition](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Simular desfoque direcional breve em transições de mídia ou componentes.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Motion-Blur-Transition.js](./Motion-Blur-Transition.js) ou copie o [prompt completo](./Motion-Blur-Transition.txt).
3. Solicite: "Implemente Motion Blur Transition no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Combine translate e filtro blur discreto por 120–200 ms somente em camada visual; não aplique sobre texto ou controles legíveis durante interação.

## Verificação
Teste GPU modesta, interrupção e reduced motion.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
