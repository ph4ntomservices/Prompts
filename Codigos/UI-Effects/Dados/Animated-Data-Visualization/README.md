# Animated Data Visualization

## Uso direto

```html
<div data-animated-data-visualization><span data-value="65">65%</span><span data-value="90">90%</span></div>
<script defer src="./Animated-Data-Visualization.js"></script>
```

**Categoria:** Dados

## Prévia visual

![Demonstração animada de Animated Data Visualization](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Animar gráficos e valores verdadeiros com visualização clara.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Animated-Data-Visualization.js](./Animated-Data-Visualization.js) ou copie o [prompt completo](./Animated-Data-Visualization.txt).
3. Solicite: "Implemente Animated Data Visualization no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Preserve fonte, unidades e escala dos dados; anime altura/transform de barras a partir de zero sem alterar valores; exponha tabela ou texto equivalente e use biblioteca existente.

## Verificação
Teste valores zero, negativos, vazios, extremos e leitor de tela.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
