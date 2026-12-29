# Integração por tecnologia

## HTML e CSS

Depois de copiar Scroll-Reveal.js para a pasta efeitos junto ao HTML, use este exemplo.

```html
<section data-scroll-reveal><h2>Projetos</h2></section>
<script defer src="./efeitos/Scroll-Reveal.js"></script>
```

O conteúdo deve permanecer visível com JavaScript desativado. Para outros efeitos, confira o exemplo no início do arquivo. Substitua imagens de exemplo por recursos reais. Aplique cores, espaçamentos e dimensões do projeto. Mantenha controles interativos fora de camadas decorativas.

## React, Vue e outras interfaces dinâmicas

Os scripts individuais geralmente fazem uma busca no DOM ao carregar. Em componentes remontáveis, extraia a inicialização para uma função que receba a referência do elemento. Execute no cliente em useEffect ou onMounted. No descarte, desconecte observadores, remova listeners, cancele timers e animações e retire os nós criados. Verifique o comportamento ao voltar para a rota. Evite executar o script no servidor ou confiar em um segundo import do mesmo módulo.

## Lua e NUI

Em FiveM com NUI, registre o JS na lista files do fxmanifest.lua, carregue no HTML da ui_page e comunique o estado por SendNUIMessage. Valide o tipo da mensagem e use textContent para dados de texto. Mantenha a regra de negócio no recurso Lua. Teste abertura, fechamento e devolução do foco.

Para Lua sem navegador, procure a API de desenho ou interpolação já usada no projeto. Traduza a curva, duração, valor inicial e valor final do JS. Por exemplo, em Luau com Roblox, uma revelação de painel pode usar um CanvasGroup com TweenService.

```lua
local TweenService = game:GetService("TweenService")
local function reveal(group, reduceMotion)
    group.Visible = true
    group.GroupTransparency = reduceMotion and 0 or 1
    if reduceMotion then return end
    local tween = TweenService:Create(group,
        TweenInfo.new(0.54, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
        {GroupTransparency = 0})
    tween:Play()
    return tween
end
```

Cancele a animação anterior antes de repetir. Esse exemplo adapta a opacidade. Para aproximar Scroll Reveal, anime também a posição se o layout permitir.

## Cursor Swarm

O JS original inicia sozinho e foi criado para uma extensão. Confira a disponibilidade da captura de mídia no ambiente. Em uma página comum, carregue sob demanda com uma ação do usuário. Antes de carregar, respeite prefers-reduced-motion. Para encerrar, use `window.__swarmRebuild?.stop(false)`. Para repetir, use `window.__swarmRebuild?.start()`. Evite carregar o arquivo duas vezes, pois a segunda execução alterna o estado. Confirme que a página original volta a responder.

## Ações assíncronas

Skeleton Sweep e Button Morph Progress observam aria-busy. Atualize o atributo no início e no fim da operação, inclusive em caso de erro. Em Icon Send Feedback, dispare `botao.dispatchEvent(new Event("complete"))` somente quando o envio terminar com sucesso. Exiba erros de maneira independente.
