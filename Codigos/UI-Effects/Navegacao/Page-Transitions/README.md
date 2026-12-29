# Page Transitions

## Uso direto

```html
<div data-page-transitions><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Page-Transitions.js"></script>
```

Para repetir, use elemento.dispatchEvent(new Event('transition-in')).

**Categoria:** Navegação

## Prévia visual

![Demonstração animada de Page Transitions](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar passagem suave entre rotas reais e estados de tela.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Page-Transitions.js](./Page-Transitions.js) ou copie o [prompt completo](./Page-Transitions.txt).
3. Solicite: "Implemente Page Transitions no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use View Transition API com detecção de suporte ou fade/slide do framework; não atrase navegação, preserve histórico, foco no novo conteúdo e cancelamento.

## Verificação
Teste voltar/avançar, links externos, rota lenta e navegação rápida.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
