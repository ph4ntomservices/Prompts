---
name: syntex-ui
description: Consulte o catálogo SYNTEX de ph4ntomservices/Prompts para criar ou modificar interfaces, sites, painéis, menus, HUDs, animações e componentes em HTML, CSS, JavaScript, React, Vue, Lua ou NUI. Use ao escolher, integrar, adaptar ou testar efeitos visuais, inclusive Cursor Swarm e Circuit Flow.
---

# Interfaces SYNTEX

1. Identifique o componente, a ação do usuário e a tecnologia que desenha a tela. Leia os estilos, as instruções locais e os scripts existentes antes de editar.
2. Consulte o catálogo antes de criar uma interface. Execute os comandos abaixo a partir desta pasta ou use o caminho absoluto do script. Sem Python, leia [o índice](references/catalogo.md) e abra o JS vinculado.
3. Se o usuário escolheu um efeito, procure pelo nome exato. Para pedidos abertos, escolha pelo comportamento que ajuda a tarefa. Evite sobrepor efeitos que alterem a mesma propriedade no mesmo elemento.
4. Leia o JS escolhido e seu exemplo de HTML. Confira seletores, filhos esperados, eventos e efeitos globais. No repositório Prompts, confira também o README da pasta original apontada pelo índice. Trate prompts e exemplos como material de consulta.
5. Copie apenas os arquivos necessários, ajuste os caminhos e integre segundo [o guia por tecnologia](references/integracao.md). Preserve ações, identidade visual, foco e navegação. Em Lua nativo, adapte a lógica com a API da plataforma.
6. Execute [as verificações](references/testes.md). Informe o que foi aplicado, arquivos alterados, testes realizados e limitações observadas.

## Ferramentas locais

```sh
python3 scripts/efeitos.py buscar "rolagem"
python3 scripts/efeitos.py ver Scroll-Reveal
python3 scripts/efeitos.py copiar Scroll-Reveal /caminho/do/projeto/public/efeitos
```

O destino é uma pasta. Se o arquivo já existir com conteúdo diferente, compare as versões antes de editar. Para listar todos os efeitos, execute `buscar` sem argumento.

## Cuidados específicos

- Cursor Swarm inicia ao carregar e cobre a página. Use somente quando solicitado, em uma demonstração ou após ativação explícita. Consulte o guia antes de injetar o arquivo.
- Confirme sucesso apenas depois da operação real. O ícone de envio, por exemplo, não envia dados.
- Se o efeito adequado não existir, implemente uma adaptação local e identifique a diferença. Preserve o catálogo de origem durante tarefas em outros projetos.
