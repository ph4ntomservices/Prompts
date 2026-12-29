# Bloom

## Uso direto

```html
<div data-bloom><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Bloom.js"></script>
```

Aplique a uma camada emissiva isolada. Esta versão usa filtros CSS.

**Categoria:** 3D

## Prévia visual

![Demonstração animada de Bloom](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Realçar áreas emissivas de objetos tridimensionais sem estourar toda a imagem.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Bloom.js](./Bloom.js) ou copie o [prompt completo](./Bloom.txt).
3. Solicite: "Implemente Bloom no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use pós-processamento bloom seletivo no renderer 3D, intensidade e threshold ajustáveis; desligue em modo econômico e preserve exposição do texto e UI.

## Verificação
Teste objetos não emissivos, troca de qualidade e fallback sem pós-processamento.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
