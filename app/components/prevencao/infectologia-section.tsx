import { DocumentButton } from "../dialogs/dialog-triggers";
import { MapSearchLink } from "../map-search-link";
import { Icon } from "../ui/material-icon";
import { PrevencaoHeading } from "./section-heading";

const SPECIALTIES = [
  { title: "Infectologia Clínica", text: "Consultas médicas continuadas para pacientes em terapia antirretroviral." },
  { title: "Testagem Rápida & CTA", text: "Testes para HIV, Sífilis e Hepatites B e C com laudo sigiloso em 30 min." },
  { title: "Profilaxias PrEP e PEP", text: "Dispensação e acompanhamento preventivo Pré e Pós-Exposição de risco." },
  { title: "Apoio Psicossocial", text: "Equipe composta por psicólogos, assistentes sociais e enfermeiros." },
];

const STEPS = [
  { title: "Chegada Espontânea", text: "Não é necessário encaminhamento prévio pela regulação para testes rápidos ou consulta inicial de IST." },
  { title: "Acolhimento & Pré-Aconselhamento", text: "Você é recebido em sala privativa por um profissional de enfermagem para tirar dúvidas." },
  { title: "Coleta e Resultado Imediato", text: "Uma gota de sangue na ponta do dedo. Em 30 minutos o resultado é entregue com orientações completas." },
];

/** Bloco "Centro de Infectologia" */
export function InfectologiaSection() {
  return (
    <section className="flex flex-col gap-space-lg scroll-mt-64" id="bloco-1-3">
      <PrevencaoHeading
        eyebrow="Atenção Especializada Ambulatorial"
        title="Centro de Infectologia e Testagem Rápida de Camaçari"
        text="Unidade polo de acolhimento humanizado, diagnóstico precoce e tratamento multidisciplinar para ISTs, HIV/Aids, Hepatites Virais, Tuberculose e Hanseníase."
      >
        <span className="bg-status-success-bg text-status-success font-label-sm text-label-sm px-3 py-1.5 rounded-full font-bold flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-status-success" /> Demanda Espontânea (Sem Fila de Regulação)
        </span>
      </PrevencaoHeading>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <div className="lg:col-span-7 bg-surface-card rounded-2xl p-space-md sm:p-space-lg md:p-space-xl shadow-xs flex flex-col justify-between">
          <div className="flex flex-col gap-space-md">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-brand-purple-soft text-brand-purple-deep font-label-sm text-label-sm font-bold px-3 py-1 rounded-lg">CTA / SAE Municipal Camaçari</span>
              <span className="bg-surface-canvas text-on-surface-variant font-label-sm text-label-sm font-medium px-3 py-1 rounded-lg">Código CNES: 2528194</span>
            </div>
            <UnitAddress />
            <div>
              <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep font-bold mb-3 flex items-center gap-2">
                <Icon name="medical_services" className="text-primary text-[22px]" /> Especialidades e Serviços Disponíveis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                {SPECIALTIES.map((item) => (
                  <div key={item.title} className="p-3 bg-surface-container-low rounded-xl">
                    <span className="font-label-md text-label-md text-brand-purple-deep font-bold block">{item.title}</span>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-space-md mt-space-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm bg-brand-purple-soft p-4 rounded-xl">
            <div className="flex items-center gap-2">
              <Icon name="lock" className="text-primary text-[24px]" />
              <span className="font-label-sm text-label-sm text-brand-purple-deep font-semibold">Atendimento 100% Sigiloso e Ético. Sua privacidade é garantida por lei.</span>
            </div>
            <DocumentButton
              document="guia-cta"
              className="px-4 py-2 max-lg:min-h-11 rounded-lg bg-primary hover:bg-brand-purple-dark text-text-on-purple font-label-sm text-label-sm font-bold transition-all shrink-0"
            >
              Ver Guia do CTA
            </DocumentButton>
          </div>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <HowItWorks />
          <UnitLocation />
        </div>
      </div>
    </section>
  );
}

function UnitAddress() {
  return (
    <div className="p-space-md bg-surface-canvas rounded-xl flex flex-col gap-2">
      <div className="flex items-start gap-3">
        <Icon name="location_on" className="text-primary text-[24px] mt-0.5" />
        <div>
          <span className="font-headline-sm text-headline-sm text-brand-purple-deep block">Endereço da Unidade</span>
          <p className="font-body-md text-body-md text-on-surface-variant">Rua Francisco Drumond, s/n - Centro (ao lado do Centro de Saúde da Mulher), Camaçari - BA. CEP 42800-050.</p>
          <p className="font-label-sm text-label-sm text-text-muted mt-1">Ponto de referência: Próximo à Praça Abrantes e à Biblioteca Municipal.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-2 mt-2 bg-surface-card p-3 rounded-lg">
        <div className="flex items-center gap-2">
          <Icon name="phone_in_talk" className="text-primary text-[20px]" />
          <div>
            <span className="font-label-sm text-label-sm text-text-muted block">Telefone Direto</span>
            <span className="font-label-md text-label-md text-on-surface font-semibold">(71) 3622-7722</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="schedule" className="text-primary text-[20px]" />
          <div>
            <span className="font-label-sm text-label-sm text-text-muted block">Horário de Acolhimento</span>
            <span className="font-label-md text-label-md text-on-surface font-semibold">Segunda a Sexta: 07h às 16h</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowItWorks() {
  return (
    <div className="bg-surface-card rounded-2xl p-space-lg shadow-xs">
      <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep font-bold mb-space-sm flex items-center gap-2">
        <Icon name="directions_walk" className="text-secondary text-[24px]" /> Como Funciona o Acolhimento sem Fila
      </h3>
      <div className="space-y-space-md">
        {STEPS.map((step, index) => (
          <div key={step.title} className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-brand-purple-soft text-brand-purple-deep flex items-center justify-center font-bold text-label-sm shrink-0">{index + 1}</span>
            <div>
              <span className="font-label-md text-label-md text-on-surface font-bold block">{step.title}</span>
              <p className="font-label-sm text-label-sm text-text-muted mt-0.5">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-space-md p-3 bg-status-emergency-bg rounded-xl flex items-start gap-2">
        <Icon name="emergency" className="text-status-emergency text-[22px] shrink-0 mt-0.5" />
        <div className="text-label-sm font-label-sm">
          <span className="font-bold text-status-emergency block">Teve exposição de risco nas últimas 72 horas?</span>
          <span className="text-on-surface-variant">Procure imediatamente a PEP no Centro de Infectologia ou na UPA 24h Camaçari fora do horário comercial.</span>
        </div>
      </div>
    </div>
  );
}

function UnitLocation() {
  return (
    <div className="bg-surface-card rounded-2xl p-space-sm shadow-xs overflow-hidden flex flex-col">
      <div className="p-3 rounded-xl bg-surface-canvas font-label-sm text-label-sm text-brand-purple-deep font-bold flex items-center gap-1.5">
        <Icon name="place" className="text-secondary text-[18px]" /> Centro de Infectologia Camaçari
      </div>
      <div className="p-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-label-sm text-label-sm text-text-muted">Acessível via linhas municipais de ônibus</span>
        <MapSearchLink
          place="Centro de Infectologia"
          className="max-lg:min-h-11 font-label-sm text-label-sm text-primary font-bold hover:underline flex items-center gap-1"
          iconClassName="text-[16px]"
        />
      </div>
    </div>
  );
}
