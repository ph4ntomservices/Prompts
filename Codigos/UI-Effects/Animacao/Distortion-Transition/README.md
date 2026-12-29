# Distortion Transition

## Uso direto

```html
<div data-distortion-transition><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Distortion-Transition.js"></script>
```

Para repetir, use elemento.dispatchEvent(new Event('transition-in')).

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Distortion Transition](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar transição visual com deformação breve de imagens.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Distortion-Transition.js](./Distortion-Transition.js) ou copie o [prompt completo](./Distortion-Transition.txt).
3. Solicite: "Implemente Distortion Transition no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use transform skew/scale pequeno em wrapper de mídia ou shader opcional; preserve proporções no estado final e não deforme texto essencial.

## Verificação
Teste transições interrompidas, fallback sem WebGL e redução de movimento.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
