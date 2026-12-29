# Syntex Websites Effects

Catálogo independente da SYNTEX SYSTEMS para desenvolvedores de interfaces web. Explore referências, animações, prompts e arquivos JS de contexto para IA.

## Website

O projeto usa HTML, CSS e JavaScript sem backend, API privada ou dependências de instalação. A interface consulta a árvore do repositório público pelo GitHub, e reconhece novos efeitos organizados por categoria. O catálogo local serve como fallback se a API estiver indisponível.

- [Catálogo de efeitos por categoria](./Codigos/UI-Effects/README.md)
- [Arquivo universal de referência para IA](./Codigos/UI-Effects/SYNTEX-UI-Effects.js)
- [Como contribuir](./CONTRIBUTING.md)

## Executar localmente

Na raiz do repositório, rode:

```bash
python -m http.server 8000
```

Abra http://localhost:8000. Use um servidor HTTP local; abrir o HTML diretamente pelo sistema de arquivos pode bloquear as consultas.

## Publicação

GitHub Pages: em Settings → Pages, selecione Deploy from a branch, branch main, diretório / (root), e salve. A publicação não é ativada por estes arquivos automaticamente.

Netlify: importe este repositório, selecione main, deixe o comando de build vazio e publique o diretório raiz.

## Atualização do catálogo

No carregamento, no botão de atualização e a cada cinco minutos com a aba ativa, a interface consulta a API pública do GitHub. Uma pasta com o prompt TXT nomeado conforme o guia será descoberta automaticamente, sem recompilar o site. Os assets são consultados no GitHub. A API pública tem limites de uso; quando indisponível, o site usa o catálogo já carregado ou o snapshot catalog.json. Atualize catalog.json e os índices Markdown quando publicar novas referências para manter o fallback e documentação em dia.

## Projeto independente

Contribuições voluntárias, sugestões, feedback e melhorias são bem-vindos. Não há cobrança para consultar a coleção.

- [Enviar sugestões ou reportar problemas](https://github.com/ph4ntomservices/Prompts/issues)
- [Contribuir com alterações](https://github.com/ph4ntomservices/Prompts/pulls)

Os GIFs demonstram visualmente os conceitos; os arquivos JS contêm instruções para IA, não implementações web completas.
