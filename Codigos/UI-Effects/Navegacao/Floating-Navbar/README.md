# Floating Glass Navbar

## Uso direto

```html
<div data-floating-navbar><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Floating-Navbar.js"></script>
```

**Categoria:** Navegação

## Prévia visual

![Demonstração animada de Floating Glass Navbar](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar navegação flutuante legível sem cobrir conteúdo.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Floating-Navbar.js](./Floating-Navbar.js) ou copie o [prompt completo](./Floating-Navbar.txt).
3. Solicite: "Implemente Floating Glass Navbar no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use sticky ou fixed com safe-area e espaçamento compensatório; aplique blur com fallback; preserve links reais, menu mobile e foco; destaque rota ativa.

## Verificação
Teste âncoras, rolagem, celular, Escape e navegação por teclado.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
