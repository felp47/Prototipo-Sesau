"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { searchHref } from "../search/search-box";
import { Icon } from "../ui/material-icon";

const SUGGESTIONS = ["consulta", "vacina", "remédio", "posto de saúde", "UPA 24h"];

/** Busca da Home alternativa (tema roxo) */
export function RoxoSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim().length < 2) {
      setError(true);
      inputRef.current?.focus();
      return;
    }
    setError(false);
    router.push(searchHref(query));
  }

  return (
    <>
      <form className="relative max-w-3xl mx-auto" role="search" noValidate onSubmit={submit}>
        <div className="flex items-center shadow-xs rounded-xl border-2 border-purple-200 bg-white focus-within:border-brand-purple-base focus-within:ring-2 focus-within:ring-purple-100 transition-all">
          <div aria-hidden="true" className="pl-4 pr-2 text-slate-400">
            <Icon name="search" className="text-[24px]" />
          </div>
          <input
            ref={inputRef}
            id="busca-servicos"
            aria-label="Campo de busca de serviços de saúde"
            aria-invalid={error || undefined}
            aria-describedby={error ? "busca-servicos-erro" : undefined}
            className="w-full py-4 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-hidden"
            placeholder="O que você precisa hoje?"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="p-2">
            <button
              className="bg-brand-purple-base hover:bg-[#5c225e] text-white font-semibold text-base px-7 py-3 rounded-lg transition-colors flex items-center space-x-2 focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple-base shadow-xs"
              type="submit"
            >
              <span>Buscar</span>
            </button>
          </div>
        </div>
        {error && (
          <p id="busca-servicos-erro" role="alert" className="mt-2 flex items-center gap-1 text-sm font-semibold text-error">
            <Icon name="error" className="text-[18px]" /> Digite ao menos 2 caracteres para buscar.
          </p>
        )}
      </form>
      <div className="mt-4 flex items-center justify-center flex-wrap gap-2 text-xs">
        <span className="text-slate-500 font-medium">Sugestões de busca:</span>
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            className="px-3 py-1 bg-brand-purple-light border border-purple-200 rounded-full text-brand-purple-base hover:bg-brand-purple-base hover:text-white transition-colors font-medium"
            onClick={() => router.push(searchHref(suggestion))}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </>
  );
}
