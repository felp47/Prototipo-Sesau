"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { searchHref } from "../search/search-box";
import { Icon } from "../ui/material-icon";

/** Atalhos: "go" pesquisa direto; os demais preenchem o campo e aguardam a confirmação */
const SHORTCUTS: { label: string; query: string; go?: boolean }[] = [
  { label: "Vacina", query: "Vacina", go: true },
  { label: "Remédios", query: "Remédios" },
  { label: "Agendamento de Consulta", query: "Agendamento de Consulta" },
  { label: "Posto de Saúde", query: "Posto de Saúde", go: true },
  { label: "Castramóvel", query: "Castramóvel" },
  { label: "Boletim", query: "Boletim Epidemiológico" },
];

type Feedback = { type: "error" } | { type: "ready"; query: string };

/** Busca de serviços do destaque da Home */
export function HomeSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const invalid = feedback?.type === "error";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim().length < 2) {
      setFeedback({ type: "error" });
      inputRef.current?.focus();
      return;
    }
    router.push(searchHref(query));
  }

  function choose(shortcut: (typeof SHORTCUTS)[number]) {
    if (shortcut.go) {
      router.push(searchHref(shortcut.query));
      return;
    }
    setQuery(shortcut.query);
    setFeedback({ type: "ready", query: shortcut.query });
    inputRef.current?.focus();
  }

  return (
    <>
      <form
        role="search"
        aria-label="Serviços de saúde"
        noValidate
        onSubmit={submit}
        className="mt-2 w-full max-w-2xl bg-surface-card rounded-xl p-2 shadow-xl flex flex-col sm:flex-row items-center gap-2"
      >
        <div className="flex items-center gap-space-sm px-3 flex-1 w-full text-on-surface">
          <Icon name="search" className="text-brand-purple-base text-[24px]" />
          <input
            ref={inputRef}
            id="search-input"
            type="text"
            className="w-full h-11 bg-transparent text-on-surface font-body-md text-body-md placeholder:text-text-muted focus:outline-hidden"
            placeholder="Qual serviço de saúde você está procurando?"
            aria-label="Qual serviço de saúde você está procurando?"
            aria-invalid={invalid || undefined}
            aria-describedby={feedback ? "search-feedback" : undefined}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (invalid) setFeedback(null);
            }}
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto h-11 px-6 rounded-lg bg-brand-purple-base hover:bg-brand-purple-dark text-text-on-purple font-label-md text-label-md flex items-center justify-center gap-space-xs transition-colors shrink-0 shadow-xs"
        >
          <span>Buscar</span>
          <Icon name="arrow_forward" className="text-[18px]" />
        </button>
      </form>
      <div>
        <div className="flex flex-wrap items-center gap-space-xs pt-1">
          <span className="font-label-sm text-label-sm text-primary-fixed-dim mr-1">Mais buscados:</span>
          {SHORTCUTS.map((shortcut) => (
            <button
              key={shortcut.label}
              type="button"
              className="px-3 py-1 max-lg:py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-label-sm text-label-sm transition-colors"
              onClick={() => choose(shortcut)}
            >
              {shortcut.label}
            </button>
          ))}
        </div>
        <div role="status">
          {feedback && (
            <div className="mt-6 p-3 bg-brand-purple-deep/90 rounded-lg text-primary-fixed font-label-sm text-label-sm flex items-center justify-between" id="search-feedback">
              {feedback.type === "error" ? (
                <span className="flex items-center gap-2">
                  <Icon name="error" className="text-[18px]" /> Digite ao menos 2 caracteres para buscar um serviço.
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Icon name="check_circle" className="text-[18px]" />
                  <span>
                    Pronto para pesquisar: <strong>{feedback.query}</strong> na rede municipal de Camaçari.
                  </span>
                </span>
              )}
              <button className="max-lg:min-w-11 max-lg:min-h-11 shrink-0 hover:text-white" type="button" aria-label="Fechar mensagem da busca" onClick={() => setFeedback(null)}>
                ✕
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
