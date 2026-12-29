# Glassmorphism

## Uso direto

```html
<div data-glassmorphism><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Glassmorphism.js"></script>
```

**Categoria:** Design

## Prévia visual

![Demonstração animada de Glassmorphism](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar superfícies translúcidas com profundidade e legibilidade.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Glassmorphism.js](./Glassmorphism.js) ou copie o [prompt completo](./Glassmorphism.txt).
3. Solicite: "Implemente Glassmorphism no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use backdrop-filter blur(12px) com fundo semitransparente, borda sutil e fallback opaco via @supports. Limite áreas borradas e mantenha contraste em fundos variados.

## Verificação
Teste navegadores sem blur e fundos claros/escuros.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
