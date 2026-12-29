# 3D Web Animation

## Uso direto

```html
<div data-3d-web-animation><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./3D-Web-Animation.js"></script>
```

**Categoria:** 3D

## Prévia visual

![Demonstração animada de 3D Web Animation](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Exibir objeto tridimensional original e animado em uma seção de destaque.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [3D-Web-Animation.js](./3D-Web-Animation.js) ou copie o [prompt completo](./3D-Web-Animation.txt).
3. Solicite: "Implemente 3D Web Animation no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use Three.js/WebGL com câmera, iluminação e geometria ou modelo autorizado. Carregue GLB sob demanda; limite resolução e use fallback estático em falha de contexto; dispose de geometrias e materiais.

## Verificação
Teste ausência de WebGL, falha do modelo, toque e desmontagem da cena.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
