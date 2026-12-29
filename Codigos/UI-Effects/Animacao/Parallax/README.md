# Parallax

## Uso direto

```html
<div data-parallax><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Parallax.js"></script>
```

**Categoria:** Animação

## Prévia visual

![Demonstração animada de Parallax](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar profundidade por camadas que se deslocam em velocidades diferentes.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Parallax.js](./Parallax.js) ou copie o [prompt completo](./Parallax.txt).
3. Solicite: "Implemente Parallax no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Atualize transform translate3d em requestAnimationFrame apenas quando houver scroll; limite o deslocamento a 24–80 px; evite background-attachment fixed no mobile.

## Verificação
Teste rolagem em celular, zoom 200% e ausência de deslocamento horizontal.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
