# Text Reveal

## Uso direto

```html
<div data-text-reveal><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Text-Reveal.js"></script>
```

**Categoria:** Tipografia

## Prévia visual

![Demonstração animada de Text Reveal](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Revelar texto por máscara suave, sem mudar seu conteúdo.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Text-Reveal.js](./Text-Reveal.js) ou copie o [prompt completo](./Text-Reveal.txt).
3. Solicite: "Implemente Text Reveal no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use wrapper com overflow:hidden e translateY(100% → 0), ou clip-path inset; mantenha o texto real no DOM; aplique duração 350–700 ms.

## Verificação
Teste seleção, cópia, layout responsivo e redução de movimento.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
