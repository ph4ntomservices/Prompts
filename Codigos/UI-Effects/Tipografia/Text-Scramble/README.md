# Text Scramble

## Uso direto

```html
<h2 data-text-scramble>SYNTEX</h2>
<script defer src="./Text-Scramble.js"></script>
```

**Categoria:** Tipografia

## Prévia visual

![Demonstração animada de Text Scramble](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Mostrar breve rearranjo de caracteres antes de revelar o título final.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Text-Scramble.js](./Text-Scramble.js) ou copie o [prompt completo](./Text-Scramble.txt).
3. Solicite: "Implemente Text Scramble no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Mantenha texto acessível estável; anime cópia visual aria-hidden por 300–650 ms usando graphemes, respeite espaços e acentos; restaure texto final e cancele RAF.

## Verificação
Teste acentos, emojis, troca de rota e reduced motion.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
