# Syntex Websites Effects — Catálogo

Repositório de efeitos e referências para interfaces web da SYNTEX SYSTEMS. O conteúdo é independente da hospedagem do site: esta coleção serve como fonte de dados para o catálogo web e para agentes de programação.

## Coleção
- [Agent Skills — instalação e uso da SYNTEX UI](./Skills/README.md)

- [Efeitos organizados por categoria](./Codigos/UI-Effects/README.md)
- [Circuit Flow](./Codigos/Circuit-Flow/README.md)
- [Cursor Swarm](./Codigos/Cursor-Swarm/README.md)
- [Catálogo JSON](./catalog.json) — metadados dos efeitos.
- [Pacote JS universal](./Codigos/UI-Effects/SYNTEX-UI-Effects.js)
- [Prompt mestre](./Codigos/UI-Effects/PROMPT-MESTRE.txt)

## Executar um efeito

```html
<section data-scroll-reveal>Conteúdo</section>
<script defer src="./Codigos/UI-Effects/Animacao/Scroll-Reveal/Scroll-Reveal.js"></script>
```

Copie o exemplo do README do efeito e ajuste o caminho do script. Para usar vários, carregue apenas `Codigos/UI-Effects/SYNTEX-UI-Effects.js` com `defer` e mantenha os atributos dos exemplos. Os scripts procuram os elementos presentes na inicialização. Para conteúdo inserido depois, carregue o script individual após montar os elementos.

O [Cursor Swarm](./Codigos/Cursor-Swarm/README.md) individual inicia sozinho e cobre a página. No pacote universal, ele exige `data-cursor-swarm` no body.

Os demais efeitos são implementações iniciais independentes em JavaScript para navegador. Os prompts e GIFs descrevem objetivos de design e podem incluir recursos adicionais. Os efeitos 3D usam CSS e elementos HTML. Ações de negócio como envio e exclusão ficam a cargo da aplicação.

## Projeto independente

Sugestões, feedback e contribuições são bem-vindos.

- [Guia de contribuição](./CONTRIBUTING.md)
- [Issues](https://github.com/ph4ntomservices/Prompts/issues)
- [Pull requests](https://github.com/ph4ntomservices/Prompts/pulls)

Os arquivos de hospedagem do site são gerenciados separadamente; este repositório mantém apenas o catálogo e seus recursos.
