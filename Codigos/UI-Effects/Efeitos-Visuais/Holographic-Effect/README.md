# Holographic Effect

## Uso direto

```html
<div data-holographic-effect><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Holographic-Effect.js"></script>
```

**Categoria:** Efeito visual

## Prévia visual

![Demonstração animada de Holographic Effect](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Simular iridescência suave em cards, superfícies ou selos.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Holographic-Effect.js](./Holographic-Effect.js) ou copie o [prompt completo](./Holographic-Effect.txt).
3. Solicite: "Implemente Holographic Effect no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use conic-gradient ou linear-gradient multicolorido em pseudo-elemento de baixa opacidade, modulado por posição local do ponteiro; não cubra texto nem dependa de hover.

## Verificação
Teste teclado, toque, contraste e retorno do brilho ao estado neutro.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
