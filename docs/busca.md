# Busca do portal

Atualizado em 01/12/2026 (Etapa 8). Código: [app/lib/search.ts](../app/lib/search.ts), [search-results.tsx](../app/components/search/search-results.tsx) e [search-box.tsx](../app/components/search/search-box.tsx).

## O que a busca encontra

| Tipo | Fonte | Aviso exibido |
|---|---|---|
| Páginas e serviços | Menu do portal ([site-map.ts](../app/lib/site-map.ts)): título, descrição e palavras-chave, inclusive nomes antigos como "TFD" e "Regulação" | — |
| Postos de saúde | [unidades.ts](../app/lib/unidades.ts): nome, bairro, endereço, telefone, CNES e serviços | "Dados do cadastro nacional (CNES), ainda não validados pela SESAU." |
| Remédios | [remedios.ts](../app/lib/remedios.ts): nome, substância, uso e local de retirada | "Lista de exemplo: confirme no posto ou na Farmácia Central." |

## Como funciona

- **Palavras:** a busca ignora acentos e maiúsculas, então "gravata" encontra "USF Gravatá".
  - Palavras com 1 letra são ignoradas.
  - O resultado precisa conter todas as palavras digitadas.
- **Ordem:** palavra no título vale mais que palavra no texto, e o título igual ao que foi digitado vem primeiro.
- **Filtros:** por tipo (Tudo, Páginas e serviços, Postos de saúde, Remédios) e por área do menu.
  - Os filtros ficam no endereço da página (`/busca?q=vacina&tipo=posto&area=Institucional`), então o link pode ser compartilhado já com os filtros. Trocar de filtro não cria um novo passo no botão Voltar do navegador.
  - Cada filtro de tipo mostra quantos resultados tem.
- **Abrir um resultado:**
  - um posto abre a página Postos de saúde já filtrada (`?q=`);
  - um remédio abre a Lista de remédios do SUS já filtrada.
- **Sugestões:** enquanto a pessoa digita no cabeçalho, aparecem até 6 sugestões com o tipo e a origem. As setas escolhem, Enter abre e Esc fecha.
- **Limpar:** o botão "Limpar busca" volta para a busca vazia. Se um filtro não tiver resultado, o botão "Ver todos os resultados" tira os filtros.

## Limitações

- **Sem servidor de busca:** a busca roda no navegador, só com os dados do próprio protótipo.
- **Conteúdo do Diário Oficial e notícias:** não é pesquisado. O texto completo dos documentos não existe no protótipo.
- **Remédios:** a lista tem 6 itens de exemplo e não é a REMUME oficial.
- **Postos:** são 8 postos, com dados públicos ainda sem validação da SESAU.
- **Erros de digitação:** a busca não corrige palavras erradas. Uma palavra encontra os textos que a contêm: "vacina" encontra "vacinas" e "vacinação", mas "vacinas" não encontra "vacinação".
- **Integração futura:** uma busca oficial dependerá da lista validada de unidades e do catálogo oficial de remédios, que ainda não foram fornecidos (ver [pendencias-sesau.md](pendencias-sesau.md)).
