# Animated Loader

## Uso direto

```html
<div data-animated-loader role="status">Carregando </div>
<script defer src="./Animated-Loader.js"></script>
```

**Categoria:** Componente

## Prévia visual

![Demonstração animada de Animated Loader](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Comunicar carregamento real com animação curta e leve.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Animated-Loader.js](./Animated-Loader.js) ou copie o [prompt completo](./Animated-Loader.txt).
3. Solicite: "Implemente Animated Loader no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use spinner CSS ou skeleton sem simular progresso; relacione estado à operação real, aria-busy e status, substitua por conteúdo ou erro.

## Verificação
Teste resposta rápida, timeout, cancelamento e falha.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
