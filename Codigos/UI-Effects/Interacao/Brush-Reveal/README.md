# Brush Reveal

## Uso direto

```html
<button data-brush-reveal><img src="foto.jpg" alt="Foto"></button>
<script defer src="./Brush-Reveal.js"></script>
```

**Categoria:** Interação

## Prévia visual

![Demonstração animada de Brush Reveal](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Pincel revela imagem sob camada de planta ou desenho.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Brush-Reveal.js](./Brush-Reveal.js) ou copie o [prompt completo](./Brush-Reveal.txt).
3. Solicite: "Implemente Brush Reveal no projeto atual, respeitando os requisitos do arquivo anexado."
4. Revise as alterações e teste a intensidade.

## Abordagem técnica
Sobreponha duas imagens originais alinhadas e use máscara Canvas com destination-out para abrir trilha no ponteiro; suporte toque e botão revelar tudo.

## Verificação
Teste toque, bordas e reset.

## Compatibilidade
O JS é uma especificação de implementação para a IA, não um motor visual. A integração depende da stack do projeto; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
