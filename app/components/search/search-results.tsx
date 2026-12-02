"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { filterResults, isSearchKind, searchAll, SEARCH_AREAS, SEARCH_KINDS, type SearchKind, type SearchResult } from "../../lib/search";
import { categories } from "../../lib/site-map";
import { ButtonLink, buttonClass } from "../ui/button";
import { Icon } from "../ui/material-icon";
import { SearchBox } from "./search-box";

/* Mesmas sugestões "Mais buscados" da Home */
const SUGESTOES = ["Vacina", "Remédios", "Consulta", "Posto de Saúde", "Castramóvel", "Boletim"];

const CHIP = "px-3 py-1 max-lg:py-2.5 rounded-full font-label-sm text-label-sm font-semibold transition-colors";
const KIND_INFO = Object.fromEntries(SEARCH_KINDS.map((kind) => [kind.id, kind])) as Record<SearchKind, (typeof SEARCH_KINDS)[number]>;
const KIND_BADGE: Record<SearchKind, string> = {
  pagina: "bg-brand-purple-soft text-brand-purple-deep",
  posto: "bg-status-success-bg text-secondary",
  remedio: "bg-status-warning-bg text-status-warning",
};

function plural(total: number, one: string, many: string) {
  return `${total} ${total === 1 ? one : many}`;
}

export function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = (params.get("q") ?? "").trim();
  const kindParam = params.get("tipo");
  const kind: SearchKind | "" = isSearchKind(kindParam) ? kindParam : "";
  const areaParam = params.get("area") ?? "";
  const area = SEARCH_AREAS.includes(areaParam) ? areaParam : "";

  const all = useMemo(() => searchAll(query), [query]);
  const inArea = useMemo(() => filterResults(all, { area }), [all, area]);
  const results = useMemo(() => filterResults(inArea, { kind }), [inArea, kind]);
  const filtered = kind !== "" || area !== "";

  /** Endereço da busca com os filtros trocados (mantém a palavra digitada) */
  function hrefWith(changes: { tipo?: string; area?: string }) {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    const tipo = changes.tipo ?? kind;
    const nextArea = changes.area ?? area;
    if (tipo) next.set("tipo", tipo);
    if (nextArea) next.set("area", nextArea);
    return `${pathname}?${next.toString()}`;
  }

  return (
    <div className="flex flex-col gap-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-start gap-2 max-w-3xl">
        <SearchBox
          key={query}
          defaultValue={query}
          suggestions={false}
          label="Nova busca"
          className="relative w-full"
          placeholder="Busque um serviço, posto de saúde ou remédio"
        />
        {query && (
          <ButtonLink href="/busca" variant="secondary" icon="close" className="shrink-0">
            Limpar busca
          </ButtonLink>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-label-sm text-label-sm text-text-muted">Mais buscados:</span>
        {SUGESTOES.map((sugestao) => (
          <Link
            key={sugestao}
            href={`/busca?q=${encodeURIComponent(sugestao)}`}
            className={`${CHIP} bg-brand-purple-soft text-brand-purple-deep hover:bg-brand-purple-base hover:text-text-on-purple`}
          >
            {sugestao}
          </Link>
        ))}
      </div>

      {query === "" ? (
        <p className="font-body-md text-body-md text-text-muted">Digite o que você procura. A busca encontra páginas e serviços, postos de saúde e remédios.</p>
      ) : all.length === 0 ? (
        <NoResults query={query} />
      ) : (
        <div className="flex flex-col gap-space-md">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-space-sm">
            <nav aria-label="Filtrar por tipo" className="flex flex-wrap gap-2">
              <FilterLink href={hrefWith({ tipo: "" })} active={kind === ""} label="Tudo" icon="apps" total={inArea.length} />
              {SEARCH_KINDS.map((option) => (
                <FilterLink
                  key={option.id}
                  href={hrefWith({ tipo: option.id })}
                  active={kind === option.id}
                  label={option.label}
                  icon={option.icon}
                  total={inArea.filter((result) => result.kind === option.id).length}
                />
              ))}
            </nav>
            <label className="flex flex-col gap-1 font-label-sm text-label-sm text-brand-purple-deep font-semibold">
              Área do portal
              <select
                value={area}
                onChange={(event) => router.replace(hrefWith({ area: event.target.value }), { scroll: false })}
                className="h-11 min-w-56 px-3 rounded-lg bg-surface-card border border-border-strong font-label-md text-label-md text-on-surface focus:outline-none focus:border-brand-purple-base"
              >
                <option value="">Todas as áreas</option>
                {SEARCH_AREAS.map((option) => (
                  <option key={option} value={option}>
                    {option === "Portal" ? "Páginas gerais" : option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p role="status" className="font-label-md text-label-md text-text-muted">
            {plural(results.length, "resultado", "resultados")} para &ldquo;{query}&rdquo;
            {filtered && results.length !== all.length && ` (de ${all.length} no total)`}
          </p>

          {results.length === 0 ? (
            <div className="bg-surface-card rounded-2xl p-6 shadow-sm flex flex-col items-center text-center gap-3">
              <Icon name="filter_alt_off" className="text-brand-purple-base text-[36px]" />
              <p className="font-body-md text-body-md text-on-surface-variant">Nenhum resultado com esses filtros.</p>
              <ButtonLink href={`/busca?q=${encodeURIComponent(query)}`} variant="soft" icon="filter_alt_off">
                Ver todos os resultados
              </ButtonLink>
            </div>
          ) : (
            <ul className="flex flex-col gap-space-sm">
              {results.map((result) => (
                <ResultItem key={`${result.kind}-${result.title}-${result.href}`} result={result} />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function FilterLink({ href, active, label, icon, total }: { href: string; active: boolean; label: string; icon: string; total: number }) {
  return (
    <Link
      href={href}
      scroll={false}
      replace
      aria-current={active ? "true" : undefined}
      className={buttonClass({ variant: active ? "primary" : "secondary", size: "sm" })}
    >
      <Icon name={icon} className="text-[16px]" />
      {label}
      <span className={`px-1.5 rounded-full text-(length:--text-caption) ${active ? "bg-white/20" : "bg-brand-purple-soft"}`}>{total}</span>
    </Link>
  );
}

function ResultItem({ result }: { result: SearchResult }) {
  const info = KIND_INFO[result.kind];
  return (
    <li>
      <Link href={result.href} className="group bg-surface-card rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4">
        <div className="min-w-0 flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold ${KIND_BADGE[result.kind]}`}>
              <Icon name={info.icon} className="text-[14px]" />
              {info.single}
            </span>
            <span className="font-label-sm text-label-sm text-text-muted">{result.context}</span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-brand-purple-base transition-colors break-words">{result.title}</h2>
          <p className="font-body-md text-body-md text-text-muted">{result.description}</p>
          {result.note && (
            <p className="font-label-sm text-label-sm text-status-warning flex items-center gap-1">
              <Icon name="info" className="text-[16px]" />
              {result.note}
            </p>
          )}
        </div>
        <Icon name="arrow_forward" className="text-brand-purple-base text-[22px] shrink-0 transform group-hover:translate-x-1 transition-transform" />
      </Link>
    </li>
  );
}

function NoResults({ query }: { query: string }) {
  return (
    <div role="status" className="bg-surface-card rounded-2xl p-8 shadow-sm flex flex-col items-center text-center gap-3">
      <Icon name="search_off" className="text-brand-purple-base text-[40px]" />
      <h2 className="font-headline-sm text-headline-sm text-brand-purple-deep">Nenhum resultado para &ldquo;{query}&rdquo;</h2>
      <p className="font-body-md text-body-md text-text-muted max-w-xl">
        Confira se a palavra está certa ou tente outra mais simples. Você também pode ir direto para uma área:
      </p>
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {categories.map((category) => (
          <ButtonLink key={category.href} href={category.href} variant="secondary" size="sm">
            {category.title}
          </ButtonLink>
        ))}
      </div>
    </div>
  );
}
