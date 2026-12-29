# Interactive Background

## Uso direto

```html
<div data-interactive-background><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Interactive-Background.js"></script>
```

**Categoria:** Efeito visual

## Prévia visual

![Demonstração animada de Interactive Background](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar reação visual ambiental ao ponteiro ou toque sem interferir na interface.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Interactive-Background.js](./Interactive-Background.js) ou copie o [prompt completo](./Interactive-Background.txt).
3. Solicite: "Implemente Interactive Background no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use variáveis CSS de posição ou Canvas limitado, atualize via RAF, mantenha aria-hidden e pointer-events:none; padrão estático em touch.

## Verificação
Teste cliques, campo de texto, scroll, aba oculta e foco.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
