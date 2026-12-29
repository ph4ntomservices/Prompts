# Scroll Reveal

## Uso direto

```html
<div data-scroll-reveal><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Scroll-Reveal.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Scroll Reveal](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Revelar seções quando entram na área visível, sem esconder conteúdo antes de o JavaScript inicializar.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Scroll-Reveal.js](./Scroll-Reveal.js) ou copie o [prompt completo](./Scroll-Reveal.txt).
3. Solicite: "Implemente Scroll Reveal no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use IntersectionObserver com threshold 0,15, anime opacity e translateY(16px → 0) uma única vez; aplicar classe apenas após inicialização. Desconecte o observer ao desmontar.

## Verificação
Teste scroll rápido, links de âncora, conteúdo acima da dobra e navegação por Tab.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
