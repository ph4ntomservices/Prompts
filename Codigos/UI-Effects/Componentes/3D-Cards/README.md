# 3D Cards

## Uso direto

```html
<div data-3d-cards><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./3D-Cards.js"></script>
```

**Categoria:** Componente

## Prévia visual

![Demonstração animada de 3D Cards](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar cartões com inclinação e profundidade local.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [3D-Cards.js](./3D-Cards.js) ou copie o [prompt completo](./3D-Cards.txt).
3. Solicite: "Implemente 3D Cards no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use perspective no container, rotateX/rotateY suave até 5–8 graus e translateZ em detalhes. Mantenha hitbox fixa e desative em touch/reduced motion.

## Verificação
Teste foco, cliques, listas grandes e bordas da tela.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
