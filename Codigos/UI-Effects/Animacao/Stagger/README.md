# Stagger

## Uso direto

```html
<div data-stagger><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Stagger.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Stagger](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Revelar elementos de um grupo em sequência, com ritmo visual organizado.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Stagger.js](./Stagger.js) ou copie o [prompt completo](./Stagger.txt).
3. Solicite: "Implemente Stagger no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Anime cards irmãos com atrasos de 40–80 ms limitados a 350 ms; use WAAPI ou CSS delay com índice. Não atrase conteúdo crítico.

## Verificação
Teste uma lista com 1, 10 e 100 elementos; novos itens não devem reanimar todos.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
