# Neon Glow

## Uso direto

```html
<div data-neon-glow><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Neon-Glow.js"></script>
```

**Categoria:** Efeito visual

## Prévia visual

![Demonstração animada de Neon Glow](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Adicionar halo luminoso discreto em bordas e objetos de destaque.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Neon-Glow.js](./Neon-Glow.js) ou copie o [prompt completo](./Neon-Glow.txt).
3. Solicite: "Implemente Neon Glow no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use box-shadow/text-shadow ou pseudo-elemento com radial-gradient, preserve contraste e evite filtro blur gigante; anime opacity em vez de sombras continuamente.

## Verificação
Teste modo claro/escuro, contraste do texto e foco visível.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
