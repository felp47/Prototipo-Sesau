"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { BOLETINS, DOCUMENTOS_AVULSOS, type Documento } from "../../lib/mock-data";
import { normalize } from "../../lib/site-map";
import { enderecoCompleto, origemResumida, TIPO_LABEL, unidadePorNome, type Unidade } from "../../lib/unidades";
import { onlyDigits } from "../../lib/validators";
import { DocumentList, DocumentViewer } from "../documents/document-list";
import { MapSearchLink } from "../map-search-link";
import { Button, Modal } from "../ui/modal";
import { PendingValue } from "../ui/pending-value";

type DialogsContextValue = {
  openDocument: (idOrTitle: string) => void;
  openRepository: (year?: string) => void;
  openUnit: (name: string) => void;
};

const DialogsContext = createContext<DialogsContextValue | null>(null);

function findDocument(idOrTitle: string): Documento | undefined {
  const key = normalize(idOrTitle);
  return DOCUMENTOS_AVULSOS[idOrTitle] ?? [...BOLETINS, ...Object.values(DOCUMENTOS_AVULSOS)].find((doc) => doc.id === idOrTitle || normalize(doc.titulo) === key);
}

export function DialogsProvider({ children }: { children: ReactNode }) {
  const [doc, setDoc] = useState<Documento | null>(null);
  const [repository, setRepository] = useState<{ year: string } | null>(null);
  const [unit, setUnit] = useState<{ name: string; data?: Unidade } | null>(null);

  const openDocument = useCallback((idOrTitle: string) => setDoc(findDocument(idOrTitle) ?? null), []);
  const openRepository = useCallback((year = "") => setRepository({ year }), []);
  const openUnit = useCallback((name: string) => setUnit({ name, data: unidadePorNome(name) }), []);
  const value = useMemo(() => ({ openDocument, openRepository, openUnit }), [openDocument, openRepository, openUnit]);

  return (
    <DialogsContext.Provider value={value}>
      {children}
      <DocumentViewer doc={doc} onClose={() => setDoc(null)} />
      <Modal
        open={repository !== null}
        onClose={() => setRepository(null)}
        title="Repositório de Boletins Epidemiológicos"
        description={`${BOLETINS.length} boletins publicados de 2020 a 2025`}
        icon="folder_open"
        size="lg"
      >
        {repository && <DocumentList documents={BOLETINS} initialYear={repository.year} pageSize={6} searchPlaceholder="Buscar boletim, tema ou período..." />}
      </Modal>
      <Modal
        open={unit !== null}
        onClose={() => setUnit(null)}
        title={unit?.data?.nome ?? unit?.name ?? ""}
        description={unit?.data && `${TIPO_LABEL[unit.data.tipo]} · CNES ${unit.data.cnes}`}
        icon="local_hospital"
        footer={
          unit && (
            <>
              {unit.data?.telefone && (
                <a
                  href={`tel:${onlyDigits(unit.data.telefone)}`}
                  className="h-11 px-space-md rounded-lg bg-surface-card text-brand-purple-deep border border-border-subtle hover:bg-brand-purple-soft font-label-md text-label-md inline-flex items-center gap-2"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">call</span>
                  Ligar
                </a>
              )}
              <MapSearchLink
                place={unit.data?.nome ?? unit.name}
                className="h-11 px-space-md rounded-lg bg-brand-purple-base text-text-on-purple hover:bg-brand-purple-dark font-label-md text-label-md inline-flex items-center gap-2"
                iconClassName="text-[18px]"
              />
              <Button variant="secondary" onClick={() => setUnit(null)}>
                Fechar
              </Button>
            </>
          )
        }
      >
        {unit?.data ? (
          <dl className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-x-4 gap-y-2">
            {unit.data.outroNome && (
              <>
                <dt className="font-label-sm text-label-sm text-text-muted">Também cadastrada como</dt>
                <dd className="font-body-md text-body-md">{unit.data.outroNome}</dd>
              </>
            )}
            <dt className="font-label-sm text-label-sm text-text-muted">Endereço</dt>
            <dd className="font-body-md text-body-md">
              {enderecoCompleto(unit.data)} ({unit.data.regiao})
            </dd>
            <dt className="font-label-sm text-label-sm text-text-muted">Telefone</dt>
            <dd className="font-body-md text-body-md">
              <PendingValue value={unit.data.telefone} label="Telefone" />
            </dd>
            <dt className="font-label-sm text-label-sm text-text-muted">Funcionamento</dt>
            <dd className="font-body-md text-body-md">
              <PendingValue value={unit.data.horario} label="Horário" />
            </dd>
            <dt className="font-label-sm text-label-sm text-text-muted">Serviços</dt>
            <dd className="flex flex-wrap gap-1.5">
              {unit.data.servicos.map((s) => (
                <span key={s} className="px-2 py-0.5 rounded-full bg-brand-purple-soft text-brand-purple-deep font-label-sm text-label-sm font-semibold">
                  {s}
                </span>
              ))}
            </dd>
            <dt className="font-label-sm text-label-sm text-text-muted">Origem</dt>
            <dd className="font-label-sm text-label-sm text-text-muted">{origemResumida(unit.data)}</dd>
          </dl>
        ) : (
          <p className="font-body-md text-body-md text-on-surface-variant">Dados detalhados desta unidade não estão disponíveis. Use “Pesquisar no Google Maps” para procurá-la pelo nome.</p>
        )}
      </Modal>
    </DialogsContext.Provider>
  );
}

export function useDialogs(): DialogsContextValue {
  const context = useContext(DialogsContext);
  if (!context) throw new Error("useDialogs deve ser usado dentro de <DialogsProvider>");
  return context;
}
