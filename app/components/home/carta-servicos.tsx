import Link from "next/link";
import { CARTA_DE_SERVICOS_URL, OUVIDORIA_HREF } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";

const TOPICS = [
  { icon: "verified_user", label: "Direitos do Paciente SUS" },
  { icon: "history_edu", label: "Portarias & Diário Oficial" },
  { icon: "contact_support", label: "Ouvidoria Geral 136" },
];

/**
 * Carta de Serviços: exibida na Home (largura total) e em Transparência e Ouvidoria
 * (coluna estreita); por isso o layout segue a largura do bloco, não a da tela.
 */
export function CartaServicos() {
  return (
    <section id="carta-servicos" className="@container bg-brand-purple-soft/60 w-full">
      <div className="max-w-7xl mx-auto py-12 @min-[1024px]:py-16 px-margin @min-[768px]:px-margin-tablet @min-[1024px]:px-margin-desktop">
        <div className="bg-surface-card rounded-3xl p-5 @min-[400px]:p-8 @min-[1024px]:p-12 shadow-xs flex flex-col @min-[1024px]:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple-soft text-brand-purple-deep font-label-sm text-label-sm font-bold mb-3">
              <Icon name="menu_book" className="text-[18px]" />
              <span>Transparência Pública e Direitos do Usuário</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-brand-purple-deep tracking-tight">Carta de Serviços ao Cidadão de Camaçari</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-2xl">
              Acesse as normas de atendimento, prazos de marcação, lista de documentos obrigatórios para o Cartão SUS e canais diretos da Ouvidoria Municipal da Saúde.
            </p>
            <div className="grid grid-cols-1 @min-[640px]:grid-cols-3 gap-4 mt-6">
              {TOPICS.map((topic) => (
                <div key={topic.label} className="flex items-center gap-3">
                  <Icon name={topic.icon} className="text-brand-purple-base text-[24px]" />
                  <span className="font-label-md text-label-md text-on-surface">{topic.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col @min-[640px]:flex-row @min-[1024px]:flex-col gap-3 w-full @min-[1024px]:w-auto shrink-0">
            <a
              className="min-h-12 py-2 px-6 rounded-lg bg-brand-purple-base hover:bg-brand-purple-dark text-white font-label-md text-label-md flex items-center justify-center gap-2 transition-colors shadow-xs"
              href={CARTA_DE_SERVICOS_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Icon name="download" className="text-[20px]" />
              <span>Baixar Carta de Serviços (PDF)</span>
            </a>
            <Link
              className="min-h-12 py-2 px-6 rounded-lg bg-surface-canvas hover:bg-brand-purple-soft text-brand-purple-deep font-label-md text-label-md flex items-center justify-center gap-2 transition-colors"
              href={OUVIDORIA_HREF}
            >
              <Icon name="record_voice_over" className="text-[20px]" />
              <span>Registrar Elogio ou Denúncia</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
