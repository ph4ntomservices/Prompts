# Volumetric Clouds

## Uso direto

```html
<div data-volumetric-clouds><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Volumetric-Clouds.js"></script>
```

**Categoria:** 3D

## Prévia visual

![Demonstração animada de Volumetric Clouds](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Simular nuvens ou névoa tridimensional suave como cenário.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Volumetric-Clouds.js](./Volumetric-Clouds.js) ou copie o [prompt completo](./Volumetric-Clouds.txt).
3. Solicite: "Implemente Volumetric Clouds no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Priorize sprites planos em camadas ou textura leve; ray marching apenas quando orçamento permitir; limite resolução e passos, pause fora da área visível.

## Verificação
Teste tempo de render, fallback estático e mobile.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
