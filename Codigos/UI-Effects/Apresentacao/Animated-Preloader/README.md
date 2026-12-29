# Animated Preloader

## Uso direto

```html
<div data-animated-preloader>SYNTEX</div>
<script defer src="./Animated-Preloader.js"></script>
```

**Categoria:** Apresentação

## Prévia visual

![Demonstração animada de Animated Preloader](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Apresentar a marca enquanto o conteúdo essencial realmente carrega.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Animated-Preloader.js](./Animated-Preloader.js) ou copie o [prompt completo](./Animated-Preloader.txt).
3. Solicite: "Implemente Animated Preloader no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Faça overlay curto com logo existente, progresso real quando mensurável; defina timeout máximo 1,5–2 s e remova a sobreposição no finally. Não simule porcentagens nem bloqueie navegação.

## Verificação
Teste rede lenta, erro de carregamento e retorno pelo histórico.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
