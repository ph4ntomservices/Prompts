# Diagonal Reveal

## Uso direto

```html
<div data-diagonal-reveal><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Diagonal-Reveal.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Diagonal Reveal](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Revelar conteúdo com máscara ou faixa diagonal cinematográfica.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Diagonal-Reveal.js](./Diagonal-Reveal.js) ou copie o [prompt completo](./Diagonal-Reveal.txt).
3. Solicite: "Implemente Diagonal Reveal no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use clip-path polygon animado com pontos compatíveis ou faixa transform skew/translate; não cubra controles nem esconda conteúdo de forma persistente.

## Verificação
Teste proporções variadas, scroll rápido e fallback sem clip-path.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
