# Contribua com Syntex Websites Effects

Este projeto independente recebe sugestões de efeitos, correções de documentação, melhorias de acessibilidade e código do site. Abra uma issue ou envie uma pull request.

## Adicionar um efeito

1. Escolha uma categoria existente em Codigos/UI-Effects/ ou crie uma nova pasta com nome descritivo, sem barras internas.
2. Crie uma pasta de efeito usando um identificador com hífens, como Ripple-Effect.
3. Adicione o prompt de texto com o mesmo nome da pasta. Esse TXT é obrigatório para a detecção automática.
4. Opcionalmente, inclua README.md, JS com o mesmo nome da pasta e preview.gif (demonstração original ou autorizada).

Exemplo:

```text
Codigos/UI-Effects/Componentes/Ripple-Effect/
  Ripple-Effect.txt
  Ripple-Effect.js
  README.md
  preview.gif
```

5. Atualize o README da categoria e catalog.json (id, name, category, description, folder, prompt, doc, js, preview) para manter a descrição, a ordem e o fallback offline atualizados. Use null quando um recurso opcional não existir.
6. Se quiser que o novo efeito também conste no contexto universal para IA, atualize SYNTEX-UI-Effects.js e PROMPT-MESTRE.txt.

Depois do commit na branch main, o site consulta a árvore do GitHub no próximo carregamento, a cada cinco minutos com a aba ativa ou ao clicar em atualizar. Os GIFs e prompts são lidos do repositório. A API tem limites e pode exigir que o usuário tente novamente.

## Qualidade

- Não copie recursos protegidos nem introduza credenciais ou dados pessoais.
- Preserve responsividade, acessibilidade e movimento reduzido.
- Descreva honestamente o que foi implementado e o que é apenas referência.
- Use arquivos pequenos e URLs públicas; não adicione links de pagamento sem autorização.
- Teste a interface e explique mudanças na pull request.
