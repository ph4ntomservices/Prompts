# Animated Mesh Gradients

## Uso direto

```html
<div data-mesh-gradients><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Mesh-Gradients.js"></script>
```

**Categoria:** Design

## Prévia visual

![Demonstração animada de Animated Mesh Gradients](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar fundo com manchas de cor orgânicas e movimento discreto.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Mesh-Gradients.js](./Mesh-Gradients.js) ou copie o [prompt completo](./Mesh-Gradients.txt).
3. Solicite: "Implemente Animated Mesh Gradients no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Combine radial-gradients e camadas pseudo-elemento, anime transform/opacity lentamente, limite blur e mantenha fundo estático quando oculto.

## Verificação
Teste contraste, modo claro/escuro e consumo de recursos.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
