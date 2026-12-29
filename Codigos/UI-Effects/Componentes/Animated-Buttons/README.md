# Animated Buttons

## Uso direto

```html
<button data-animated-buttons>Salvar</button>
<script defer src="./Animated-Buttons.js"></script>
```

**Categoria:** Componente

## Prévia visual

![Demonstração animada de Animated Buttons](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Adicionar feedback de hover, press, loading e conclusão a botões reais.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Animated-Buttons.js](./Animated-Buttons.js) ou copie o [prompt completo](./Animated-Buttons.txt).
3. Solicite: "Implemente Animated Buttons no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use :hover, :active, :focus-visible e estado loading; mantenha hitbox estável, feedback de requisição real, bloqueie envio duplicado e permita recuperação de erro.

## Verificação
Teste clique rápido, falha de rede, teclado e disabled.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
