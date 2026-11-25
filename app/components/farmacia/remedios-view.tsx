import { CARTA_DE_SERVICOS_URL } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";
import { PendingValue } from "../ui/pending-value";
import { MedicineFinder } from "./medicine-finder";

const WHAT_TO_BRING = ["Receita médica em 2 vias (com CRM legível)", "Cartão SUS de Camaçari atualizado", "Documento de identificação com foto (RG/CNH)"];

const INFO_CARD = "bg-surface-card p-6 rounded-xl border border-border-subtle shadow-xs space-y-3";
const INFO_ICON = "w-10 h-10 rounded-lg flex items-center justify-center";

/** Tela "Remédios nos Postos" (Fornecimento e Estoque) */
export function RemediosView() {
  return (
    <div className="flex flex-col w-full bg-[#fbf7fa] text-slate-800 leading-normal">
      <div className="w-full bg-brand-purple-deep text-text-on-purple py-6 px-4 sm:px-6 lg:px-12 shadow-xs relative overflow-hidden">
        <div className="absolute -right-8 -bottom-10 opacity-10 pointer-events-none select-none text-white">
          <Icon name="medication" className="text-[180px]" />
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-purple-base/40 flex items-center justify-center shrink-0 border border-brand-purple-vivid/30">
              <Icon name="local_pharmacy" className="text-brand-purple-light text-[28px]" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-primary-fixed-dim font-bold">Assistência Farmacêutica Municipal</span>
              <h2 className="font-headline-md text-headline-md text-white">Rede de Abastecimento e Farmácias USF</h2>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs bg-brand-purple-dark/60 backdrop-blur-xs px-4 py-2 rounded-lg border border-brand-purple-base/30 self-start md:self-auto">
            <Icon name="verified" className="text-secondary-fixed text-[18px]" />
            <span>Canal Oficial de Consulta Pública · SUS Camaçari</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-6 space-y-6">
        <div className="bg-surface-card rounded-xl p-6 sm:p-8 shadow-xs border border-border-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple-soft text-brand-purple-dark text-xs font-semibold">
              <Icon name="pill" className="text-[16px]" />
              <span>Acesso Gratuito via SUS</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-brand-purple-deep tracking-tight">Remédios nos Postos</h1>
            <p className="font-body-md text-body-md text-text-muted">
              Consulte orientações sobre medicamentos fornecidos pela rede municipal de saúde de Camaçari, locais autorizados de dispensação e documentação necessária para retirada.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-auto flex flex-col sm:flex-row md:flex-col gap-2">
            <a
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 max-lg:min-h-11 rounded-lg bg-brand-purple-soft hover:bg-brand-purple-base hover:text-white text-brand-purple-dark text-xs font-semibold transition-all"
              href="#ouvidoria-box"
            >
              <Icon name="support_agent" className="text-[18px]" />
              <span>Dúvidas na Farmácia?</span>
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 max-lg:min-h-11 rounded-lg border border-border-strong text-slate-700 hover:border-brand-purple-base hover:text-brand-purple-base text-xs font-semibold transition-all"
              href={CARTA_DE_SERVICOS_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Icon name="description" className="text-[18px]" />
              <span>Ver Carta de Serviços</span>
            </a>
          </div>
        </div>
        <div className="bg-status-warning-bg rounded-xl p-4 sm:p-5 border border-status-warning/30 flex items-start gap-3.5 text-status-warning">
          <div className="p-1 rounded-lg bg-amber-100 shrink-0">
            <Icon name="warning" className="text-[22px] text-status-warning" />
          </div>
          <div className="text-xs sm:text-sm leading-relaxed sm:leading-5">
            <strong className="font-semibold text-amber-900 block sm:inline">Atenção ao comparecer à unidade:</strong>{" "}
            <span className="text-amber-950/80">
              A disponibilidade de itens e apresentações farmacológicas pode variar diariamente conforme remessas reguladas pelo Ministério da Saúde e Governo do Estado. Confirme previamente com sua
              Unidade de Saúde da Família (USF) de referência ou com a central da SESAU.
            </span>
          </div>
        </div>
        <MedicineFinder />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4" id="ouvidoria-box">
          <div className={INFO_CARD}>
            <div className={`${INFO_ICON} bg-brand-purple-soft text-brand-purple-base`}>
              <Icon name="domain" className="text-[24px]" />
            </div>
            <h4 className="font-headline-sm text-headline-sm text-brand-purple-deep">Farmácia Central / Policlínica</h4>
            <p className="font-body-md text-body-md text-text-muted">Medicamentos especiais, judiciais e de alto custo gerenciados diretamente pela central municipal.</p>
            <div className="pt-2 text-xs text-slate-600 space-y-1">
              <p>
                <strong>Local:</strong> Av. Jorge Amado, s/n — Centro
              </p>
              <p>
                <strong>Telefone:</strong> <PendingValue value={null} label="Telefone" />
              </p>
            </div>
          </div>
          <div className={INFO_CARD}>
            <div className={`${INFO_ICON} bg-emerald-50 text-secondary`}>
              <Icon name="assignment_turned_in" className="text-[24px]" />
            </div>
            <h4 className="font-headline-sm text-headline-sm text-brand-purple-deep">O que levar ao Posto</h4>
            <ul className="text-xs text-text-muted space-y-1.5">
              {WHAT_TO_BRING.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Icon name="check" className="text-[14px] text-secondary" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={INFO_CARD}>
            <div className={`${INFO_ICON} bg-amber-50 text-amber-700`}>
              <Icon name="record_voice_over" className="text-[24px]" />
            </div>
            <h4 className="font-headline-sm text-headline-sm text-brand-purple-deep">Ouvidoria SUS</h4>
            <p className="font-body-md text-body-md text-text-muted">Não encontrou seu remédio de uso contínuo ou necessita de orientação individual da fiscalização?</p>
            <div className="pt-2 text-xs">
              <a className="text-brand-purple-base font-semibold hover:underline block wrap-anywhere max-lg:py-2" href="mailto:ouvidoria.sus@camacari.ba.gov.br">
                ouvidoria.sus@camacari.ba.gov.br
              </a>
              <span className="text-text-muted">Atendimento de 2ª a 6ª, das 08h às 17h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
