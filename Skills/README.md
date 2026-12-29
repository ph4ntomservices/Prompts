# Agent Skills da SYNTEX

A pasta [syntex-ui](syntex-ui/SKILL.md) contém uma skill independente. Ela inclui o [catálogo pesquisável](syntex-ui/references/catalogo.md), JavaScript executável e orientações para HTML, CSS, JS, frameworks, Lua e NUI. Funciona offline. A ferramenta de busca usa Python 3.9+ sem dependências externas.

## Instalação no Codex

Copie a pasta inteira `syntex-ui` para `.agents/skills/` na raiz do projeto de destino ou para `~/.agents/skills/` para uso pessoal. Se já houver uma versão instalada, compare os arquivos antes de atualizar. O caminho final deve terminar em `syntex-ui/SKILL.md`. Reinicie o Codex se a skill não aparecer.

Em outros agentes compatíveis com Agent Skills, use a pasta de skills reconhecida pelo agente. Não é necessário carregar os 89 scripts na interface.

## Exemplos de pedido

- `$syntex-ui Crie uma seção de projetos com revelação ao rolar e preserve o tema atual.`
- `$syntex-ui Integre Circuit Flow aos cards do painel e teste em celular.`
- `$syntex-ui Adapte Elastic Toggle ao meu menu em Lua usando a API existente.`

## Atualização no repositório

Edite os efeitos em Codigos e seus registros em catalog.json. Na raiz do Prompts, execute os comandos abaixo e revise as mudanças antes de publicar. A sincronização substitui as cópias geradas em assets e references/catalogo.md.

```sh
python3 Skills/sincronizar.py
python3 Skills/sincronizar.py --check
python3 Skills/syntex-ui/scripts/efeitos.py buscar cursor
```

A instalação é uma cópia local. Para receber novos efeitos, atualize a pasta instalada.
