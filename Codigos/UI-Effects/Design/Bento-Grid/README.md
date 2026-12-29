# Bento Grid

## Uso direto

```html
<div data-bento-grid><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Bento-Grid.js"></script>
```

**Categoria:** Design

## Prévia visual

![Demonstração animada de Bento Grid](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Organizar conteúdo real em grade modular responsiva.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Bento-Grid.js](./Bento-Grid.js) ou copie o [prompt completo](./Bento-Grid.txt).
3. Solicite: "Implemente Bento Grid no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use CSS Grid com áreas proporcionais ao conteúdo, ordem DOM semântica, breakpoints e alturas flexíveis. Não crie cards sem função para preencher espaço.

## Verificação
Teste 320 px, 768 px, 1440 px, zoom e textos extensos.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
