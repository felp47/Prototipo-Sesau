import { MEDICINES, MEDICINES_NOTE, medicineSearchText } from "./remedios";
import { categories, normalize, POSTOS_HREF, REMUME_HREF, searchIndex } from "./site-map";
import { enderecoCompleto, textoDeBusca, TIPO_LABEL, UNIDADES } from "./unidades";

/*
 * Busca do portal (Etapa 8). Roda no navegador, sobre os dados do próprio
 * protótipo; não há servidor de busca. Fontes:
 *  - páginas e serviços do menu (site-map.ts)
 *  - postos de saúde (unidades.ts, dados do CNES ainda não validados pela SESAU)
 *  - remédios (remedios.ts, lista de exemplo)
 */

export type SearchKind = "pagina" | "posto" | "remedio";

export const SEARCH_KINDS: { id: SearchKind; label: string; single: string; icon: string }[] = [
  { id: "pagina", label: "Páginas e serviços", single: "Página", icon: "article" },
  { id: "posto", label: "Postos de saúde", single: "Posto de saúde", icon: "local_hospital" },
  { id: "remedio", label: "Remédios", single: "Remédio", icon: "medication" },
];

/** Áreas do filtro: as categorias do menu e as páginas gerais */
export const SEARCH_AREAS = [...categories.map((category) => category.title), "Portal"];

export type SearchResult = {
  kind: SearchKind;
  title: string;
  href: string;
  /** Onde o conteúdo está no portal (ex.: "Farmácia › Remédios") */
  context: string;
  description: string;
  area: string;
  /** Aviso sobre a origem do dado (exemplo ou sem validação) */
  note?: string;
  haystack: string;
};

const POSTOS_AREA = categories.find((category) => category.href === "/institucional")?.title ?? "Institucional";
const FARMACIA_AREA = categories.find((category) => category.href === "/farmacia")?.title ?? "Farmácia";

const INDEX: SearchResult[] = [
  ...searchIndex.map((entry) => ({ kind: "pagina" as const, ...entry })),
  ...UNIDADES.map((unidade) => ({
    kind: "posto" as const,
    title: unidade.nome,
    href: `${POSTOS_HREF}?q=${encodeURIComponent(unidade.nome)}`,
    context: `${POSTOS_AREA} › Postos de saúde`,
    description: `${TIPO_LABEL[unidade.tipo]} · ${enderecoCompleto(unidade)}`,
    area: POSTOS_AREA,
    note: "Dados do cadastro nacional (CNES), ainda não validados pela SESAU.",
    haystack: `${textoDeBusca(unidade)} posto postos posto de saude unidade de saude`,
  })),
  ...MEDICINES.map((medicine) => ({
    kind: "remedio" as const,
    title: medicine.name,
    href: `${REMUME_HREF}?q=${encodeURIComponent(medicine.name)}#bloco-medicamentos`,
    context: `${FARMACIA_AREA} › Lista de remédios do SUS`,
    description: `${medicine.category} · ${medicine.place}`,
    area: FARMACIA_AREA,
    note: MEDICINES_NOTE,
    haystack: medicineSearchText(medicine),
  })),
];

/** Palavras com 2 letras ou mais; a busca ignora acentos e maiúsculas */
export function searchTerms(query: string): string[] {
  return normalize(query)
    .split(" ")
    .filter((term) => term.length > 1);
}

/**
 * Todos os resultados que contêm todas as palavras digitadas, do mais ao
 * menos relevante. Palavra no título vale mais que palavra no texto.
 */
export function searchAll(query: string): SearchResult[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return [];
  const whole = normalize(query);
  const scored: { result: SearchResult; score: number }[] = [];
  for (const result of INDEX) {
    const title = normalize(result.title);
    let score = 0;
    let matchedAll = true;
    for (const term of terms) {
      if (title.includes(term)) score += 6;
      else if (result.haystack.includes(term)) score += 2;
      else {
        matchedAll = false;
        break;
      }
    }
    if (!matchedAll) continue;
    if (title === whole) score += 10;
    else if (title.startsWith(whole)) score += 4;
    // páginas inteiras antes de atalhos que apontam para um bloco (#)
    if (result.kind === "pagina" && !result.href.includes("#")) score += 1;
    scored.push({ result, score });
  }
  scored.sort((a, b) => b.score - a.score);
  const seen = new Set<string>();
  return scored
    .map(({ result }) => result)
    .filter((result) => {
      const key = `${result.title}|${result.href}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export type SearchFilters = { kind?: SearchKind | ""; area?: string };

/** Aplica os filtros de tipo e de área aos resultados */
export function filterResults(results: SearchResult[], { kind = "", area = "" }: SearchFilters): SearchResult[] {
  return results.filter((result) => (!kind || result.kind === kind) && (!area || result.area === area));
}

export function isSearchKind(value: string | null): value is SearchKind {
  return SEARCH_KINDS.some((kind) => kind.id === value);
}
