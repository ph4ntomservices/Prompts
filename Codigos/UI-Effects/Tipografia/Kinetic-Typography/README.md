# Kinetic Typography

## Uso direto

```html
<div data-kinetic-typography><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Kinetic-Typography.js"></script>
```

**Categoria:** Tipografia

## Prévia visual

![Demonstração animada de Kinetic Typography](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar títulos com movimento expressivo, mantendo sua leitura.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Kinetic-Typography.js](./Kinetic-Typography.js) ou copie o [prompt completo](./Kinetic-Typography.txt).
3. Solicite: "Implemente Kinetic Typography no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Anime grupos de palavras com transform e opacity dentro de overflow controlado; mantenha texto semântico intacto, limite animação a títulos de destaque.

## Verificação
Teste textos longos, idiomas, leitor de tela e quebra de linha.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
