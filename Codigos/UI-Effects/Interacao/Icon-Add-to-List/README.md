# Icon Add to List

## Uso direto

```html
<button type="button" data-icon-add-to-list aria-label="Icon Add to List"></button>
<script defer src="./Icon-Add-to-List.js"></script>
```

Após a operação real concluir com sucesso, use elemento.dispatchEvent(new Event('complete')).

**Categoria:** Interação — microinterações de ícones

## Prévia visual

![Demonstração animada de Icon Add to List](./preview.gif)

*GIF ilustrativo original do comportamento esperado, não uma implementação web executável.*

## O que faz
Ícone de mais se transforma em confirmação de item adicionado.

## Como utilizar com uma IA
1. Abra seu projeto no agente de programação.
2. Anexe [Icon-Add-to-List.js](./Icon-Add-to-List.js) ou copie o [prompt completo](./Icon-Add-to-List.txt).
3. Solicite: "Implemente Icon Add to List no projeto atual, respeitando o arquivo anexado."
4. Revise as alterações e teste os estados reais.

## Abordagem técnica
Anime os dois traços do + para um check e aplique breve realce após inclusão bem-sucedida; use aria-pressed somente se a ação for reversível.

## Verificação
Teste inclusão, remoção e falha sem exibir sucesso falso.

## Compatibilidade
O JS é uma especificação de implementação para IA, não um motor visual. A integração depende da stack existente; nenhuma dependência é instalada automaticamente.

[Voltar ao catálogo](../README.md)
