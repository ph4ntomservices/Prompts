# Microinteractions

## Uso direto

```html
<div data-microinteractions><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Microinteractions.js"></script>
```

**Categoria:** Interação

## Prévia visual

![Demonstração animada de Microinteractions](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Fornecer respostas pequenas e úteis a ações reais da interface.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Microinteractions.js](./Microinteractions.js) ou copie o [prompt completo](./Microinteractions.txt).
3. Solicite: "Implemente Microinteractions no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Defina estados idle, hover, focus, pressed, loading, success e error; use 100–220 ms, feedback textual quando necessário e transições interrompíveis.

## Verificação
Teste ações repetidas, erros, leitores de tela e teclado.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
