# Path Animation

## Uso direto

```html
<div data-path-animation><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Path-Animation.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Path Animation](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Mover elementos ao longo de uma trajetória, como veículo em estrada ilustrada.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Path-Animation.js](./Path-Animation.js) ou copie o [prompt completo](./Path-Animation.txt).
3. Solicite: "Implemente Path Animation no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use CSS offset-path ou trajetória calculada; ajuste velocidade e ponto inicial, preserve elementos decorativos fora da árvore acessível; se necessário use progressão por scroll.

## Verificação
Teste resize, orientação e suporte a offset-path.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
