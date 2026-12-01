# Acessibilidade do portal: como funciona

Este documento descreve o que a Etapa 4 implementou e as regras que novos componentes devem seguir.

## Preferências do cidadão (A+, A− e Contraste)

- As preferências ficam no navegador (`localStorage`, chave `sesau-a11y`). Nada é enviado à SESAU.
- O código fica em [app/lib/a11y-prefs.ts](../app/lib/a11y-prefs.ts):
  - Um script curto no `<head>` ([app/layout.tsx](../app/layout.tsx)) aplica as preferências antes de a página aparecer. Assim ela não "pisca" no tema errado.
  - O [PortalProvider](../app/components/portal-provider.tsx) mantém o estado dos botões e anuncia as mudanças para leitores de tela, por exemplo "Tamanho do texto: 120%".

### A+ e A−

- A escala vai de 90% a 130%, em passos de 10%. Ela é aplicada pela variável `--font-scale` no `<html>`.
- Todos os tamanhos de texto em [app/globals.css](../app/globals.css) dependem dessa variável: os tokens do projeto (`text-label-sm`, `text-body-md` e outros) e a escala padrão do Tailwind (`text-xs` a `text-4xl`).
- **Regra:** não use tamanhos fixos como `text-[13px]` em textos.
  - Use um token existente.
  - Para legendas, use `text-(length:--text-caption)` (12 px) ou `text-(length:--text-caption-xs)` (11 px).
  - Tamanhos fixos só valem para ícones.
- **Cabeçalho:** o texto cresce até 110%. Esse é o limite medido para caber em 320 px e em 1024 px sem rolagem lateral.
  - Com o texto ampliado, a palavra "Plantão" do botão da UPA fica visível só para leitores de tela abaixo de 640 px e entre 1024 e 1279 px.

### Alto contraste

- O botão Contraste adiciona a classe `a11y-contrast` ao `<html>`.
- O tema usa fundo preto, texto branco e links e botões em amarelo. Links ficam sublinhados e botões ganham contorno.
- Itens selecionados (`aria-pressed`, `aria-current`, `aria-selected`) e itens sob o mouse ficam com fundo amarelo e texto preto.
- As cores ficam centralizadas nas variáveis `--hc-*`, no fim de `globals.css`.
- **Regras para componentes novos:**
  - Barras e gráficos feitos com `<div>` colorida: use `data-hc="fill"` na parte preenchida e `data-hc="track"` no trilho. Sem isso, ficam invisíveis no tema escuro.
  - Camadas que cobrem a tela (fundo de diálogo, avisos): use `data-hc="layer"` na camada externa e `data-hc="backdrop"` no fundo escurecido.
  - Não transmita informação só pela cor. Selos de situação precisam de texto (por exemplo, "Controlado" ou "Em validação").

## Foco do teclado

- Todo elemento interativo mostra um contorno de 3 px ao receber foco pelo teclado:
  - roxo (`--color-focus`) sobre fundos claros;
  - rosa-claro (`--color-focus-on-dark`) dentro de áreas com a classe `focus-on-dark`, como a barra de acessibilidade e o rodapé;
  - amarelo no alto contraste.
- A regra fica fora das camadas do Tailwind, para que `outline-none` não a apague.

## Leitores de tela

- **Ícones:** os ícones da fonte Material Symbols são decorativos.
  - Use o componente `Icon` ([app/components/ui/material-icon.tsx](../app/components/ui/material-icon.tsx)) ou `aria-hidden="true"` no `<span>`.
  - Sem isso, o leitor de tela lê o nome interno do ícone, como "medication" ou "expand_more".
  - Botões só com ícone precisam de `aria-label`.
- **Títulos:** cada página tem um único `h1`, e os níveis não pulam (de `h1` para `h3`, por exemplo).
  - Os cartões `NavCard`, `HighlightCard` e `ServiceCard` aceitam `level={2}` quando vêm logo depois do `h1`.
- **Nome dos botões:** o nome lido pelo leitor de tela deve conter o texto visível (critério 2.5.3 da WCAG). Para dar contexto, acrescente texto com `sr-only` em vez de trocar o nome com `aria-label`. Por exemplo, "Ver" + "Portaria nº…" (oculto).
- **Buscas:** cada área de busca da mesma página tem um nome diferente (prop `label` do `SearchBox`).

## Exceção

A página `/home-roxo` não foi alterada, por decisão do responsável pelo projeto até a validação da SESAU. Ela ainda tem 12 textos com contraste insuficiente e não tem `h1`.
