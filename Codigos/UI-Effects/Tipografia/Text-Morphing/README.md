# Text Morphing

## Uso direto

```html
<div data-text-morphing><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Text-Morphing.js"></script>
```

**Categoria:** Tipografia

## Prévia visual

![Demonstração animada de Text Morphing](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Alternar palavras ou frases com transição fluida.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Text-Morphing.js](./Text-Morphing.js) ou copie o [prompt completo](./Text-Morphing.txt).
3. Solicite: "Implemente Text Morphing no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Reserve largura/altura adequada, faça crossfade e blur leve entre dois spans; atualize texto acessível sem anunciar repetidamente; não modifique informação crítica.

## Verificação
Teste textos de comprimentos diferentes, pausa e quebra responsiva.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
