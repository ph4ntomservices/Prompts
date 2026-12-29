# Magnetic Buttons

## Uso direto

```html
<div data-magnetic-buttons><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Magnetic-Buttons.js"></script>
```

**Categoria:** Componente

## Prévia visual

![Demonstração animada de Magnetic Buttons](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar atração sutil de botões ao ponteiro local, preservando clique.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Magnetic-Buttons.js](./Magnetic-Buttons.js) ou copie o [prompt completo](./Magnetic-Buttons.txt).
3. Solicite: "Implemente Magnetic Buttons no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use pointermove em região fixa e transform no filho interno de até 6–12 px; restaure no pointerleave; desative para toque e reduced motion.

## Verificação
Teste clique nas bordas, Tab, Enter e toques múltiplos.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
