# Chromatic Aberration

## Uso direto

```html
<div data-chromatic-aberration><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Chromatic-Aberration.js"></script>
```

Para repetir, use elemento.dispatchEvent(new Event('transition-in')).

**Categoria:** Efeito visual

## Prévia visual

![Demonstração animada de Chromatic Aberration](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar separação breve de cores em imagens ou elementos decorativos.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Chromatic-Aberration.js](./Chromatic-Aberration.js) ou copie o [prompt completo](./Chromatic-Aberration.txt).
3. Solicite: "Implemente Chromatic Aberration no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use duas cópias visuais com deslocamento pequeno e mistura de cores, aria-hidden; aplique por poucos frames, sem flashes frequentes e sem alterar informação.

## Verificação
Teste contraste, ausência de cintilação e fallback estático.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
