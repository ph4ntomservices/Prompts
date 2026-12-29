# Floating Elements

## Uso direto

```html
<div data-floating-elements><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Floating-Elements.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Floating Elements](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar leve flutuação em objetos e ilustrações decorativas.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Floating-Elements.js](./Floating-Elements.js) ou copie o [prompt completo](./Floating-Elements.txt).
3. Solicite: "Implemente Floating Elements no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use transform translateY com amplitude 4–10 px e período 3–6 s, fases variadas e pausa fora da viewport; não anime botões essenciais continuamente.

## Verificação
Teste composição, links, reduced motion e performance.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
