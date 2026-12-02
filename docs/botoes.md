# Padrão de botões

Atualizado em 01/12/2026 (Etapa 7). Componente único: [app/components/ui/button.tsx](../app/components/ui/button.tsx).

## Qual peça usar

| Peça | Quando usar | Exemplo |
|---|---|---|
| `Button` | Ação na própria página: enviar, buscar, limpar, abrir janela, apagar | `<Button type="submit" icon="search">Buscar</Button>` |
| `ButtonLink` | Ir para outra página, ligar, enviar e-mail ou abrir outro site | `<ButtonLink href="/farmacia" icon="pill">Ver remédios</ButtonLink>` |
| `buttonClass()` | Componente que já cria o próprio botão (`DocumentButton`, `UnitButton`, `MapSearchLink`) | `className={buttonClass({ size: "sm" })}` |

Se o link for para outro site, o `ButtonLink` abre em nova aba e avisa isso ao leitor de tela.

## Cores (variant)

| Variante | Uso |
|---|---|
| `primary` (padrão) | Ação principal da área. De preferência, uma por bloco |
| `secondary` | Ação ao lado da principal: Limpar, Fechar, Cancelar, Ligar |
| `soft` | Atalho leve em roxo-claro, como "Fale com a Ouvidoria" ou "Baixar PDF" |
| `tonal` | Chamada no rodapé de um cartão branco |
| `accent` | Verde institucional, só onde o layout original já usava verde |
| `onDark` | Botão sobre faixa roxo-escura |
| `ghost` | Ação discreta, sem fundo, como "Limpar filtros" |
| `danger` | Emergência ou confirmação de exclusão, como "Ligar 192" |
| `dangerGhost` | Botão discreto que apaga dados: Excluir, Cancelar |

## Tamanhos (size)

| Tamanho | Altura | Texto | Uso |
|---|---|---|---|
| `sm` | 36px no computador e 44px no celular e tablet | 13px | Dentro de tabelas e cartões compactos |
| `md` (padrão) | 44px | 15px | Formulários, janelas e cartões |
| `lg` | 48px | 15px | Chamadas principais de seção |

Regras comuns a todos:
- Cantos `rounded-lg`, espaço de 8px entre o ícone e o texto, e peso semibold.
- O foco do teclado usa o contorno global (ver [acessibilidade.md](acessibilidade.md)).
- Botões ocupam a largura toda com `block` ou com `className="w-full"`.

## Estados

- **Desabilitado:** `disabled`, que fica com 60% de opacidade e cursor bloqueado. Nos botões A+ e A− do topo, use `aria-disabled` para que eles continuem recebendo o foco.
- **Carregando:** `loading`. O botão mostra um ícone girando, fica indisponível e o leitor de tela recebe `aria-busy`. Se fizer sentido, troque também o texto (exemplo: "Buscando...").
- **Ícone depois do texto:** `iconPosition="end"`, como em "Próxima" e "Como pedir".

## Textos

O texto diz a ação: verbo e, quando precisar, o objeto.
- **Use:** "Buscar remédio", "Ver detalhes", "Consultar protocolo", "Ligar para (71) 3621-6824", "Enviar e-mail para a Ouvidoria", "Voltar ao início".
- **Evite:** "Detalhes", "Clique aqui", "Saiba mais" sozinho.
- **Botões repetidos numa lista** ("Ver detalhes", "Editar", "Excluir"): acrescente o nome do item em texto oculto (`sr-only`), para o leitor de tela saber de qual item se trata.

## O que não é botão

Estes elementos têm aparência própria e ficaram fora do padrão de botões:
- **Navegação:** menus, menu lateral, abas de seção, cartões inteiros clicáveis e o link "Outras áreas".
- **Atalhos em pílula:** "Mais buscados" e filtros rápidos, com cantos arredondados (`rounded-full`).
- **Botões do topo:** A+, A−, Contraste, Libras, Menu e Minha Conta, que seguem o padrão do cabeçalho.
- **Seletores de opção:** Sede/Orla e Próximas paradas/Todas.
- **Links de texto dentro de frases.**
- **`/home-roxo`:** página mantida sem alterações.
