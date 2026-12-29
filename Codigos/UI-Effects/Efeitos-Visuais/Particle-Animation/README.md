# Particle Animation

## Uso direto

```html
<div data-particle-animation><div>Alpha</div><div>Beta</div><div>Gamma</div></div>
<script defer src="./Particle-Animation.js"></script>
```

**Categoria:** Efeito visual

## Prévia visual

![Demonstração animada de Particle Animation](./preview.gif)

*GIF ilustrativo do comportamento visual esperado. A aparência final varia de acordo com o projeto; esta prévia não é uma implementação web executável.*

## O que faz
Criar partículas luminosas organizadas em ondas, esferas ou superfícies, sem ocupar o conteúdo principal.

## Como utilizar com uma IA
1. Abra o projeto existente no agente de programação.
2. Anexe [Particle-Animation.js](./Particle-Animation.js) ou copie o [prompt completo](./Particle-Animation.txt).
3. Solicite: "Implemente Particle Animation no projeto atual, respeitando os requisitos do arquivo anexado. Aplique apenas onde faz sentido."
4. Revise os arquivos alterados, teste e ajuste a intensidade de acordo com o projeto.

## Abordagem técnica
Use Canvas 2D ou Three.js apenas se necessário. Limite densidade por área e DPR a 1,5–2, use delta time, pause quando fora da tela, e mantenha clique livre com pointer-events:none.

## Verificação
Teste resize, redução de movimento, aba inativa e dispositivos modestos.

## Compatibilidade
A IA deve selecionar a integração conforme a stack existente. O JS deste diretório é um pacote de instruções estruturadas para a IA, não uma biblioteca visual que inicializa o efeito. Não basta inseri-lo em uma tag script. Nenhuma dependência é instalada pelo arquivo de referência.

[Voltar ao catálogo](../README.md)
