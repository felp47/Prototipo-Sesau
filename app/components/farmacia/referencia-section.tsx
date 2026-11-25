import type { ReactNode } from "react";
import { MapSearchLink } from "../map-search-link";
import { Icon } from "../ui/material-icon";
import { PendingValue } from "../ui/pending-value";

const UNITS = [
  {
    tag: "Polo Principal - Sede",
    name: "Farmácia Central Municipal (Policlínica)",
    text: "Unidade central responsável pela distribuição de psicotrópicos, insulinas especiais, fórmulas enterais e processos de judicialização.",
    address: "Av. Jorge Amado, s/n - Ao lado da Policlínica Municipal",
    hours: "Segunda a Sexta: 07h30 às 16h30 (Sem intervalo de almoço)",
    // divergente, em validação pela SESAU (docs/pendencias-sesau.md)
    phone: null,
  },
  {
    tag: "Polo Descentralizado - Orla",
    name: "Farmácia Integrada de Arembepe",
    text: "Polo de apoio farmacêutico para toda a costa marítima de Camaçari, atendendo moradores de Jauá até Itacimirim.",
    address: "Rodovia BA-099, km 25 - Anexo à Unidade de Pronto Atendimento",
    hours: "Segunda a Sexta: 08h00 às 16h00",
    phone: "Telefone: (71) 3624-1189",
  },
];

const FAQ: { question: string; answer: ReactNode }[] = [
  {
    question: "Outra pessoa da família pode retirar os medicamentos em meu nome?",
    answer: (
      <>
        Sim. Para medicamentos comuns da Atenção Básica, o terceiro deve portar a <strong>receita médica original</strong>, o documento de identidade com foto do titular (ou certidão no caso de
        crianças) e o documento pessoal com foto de quem está retirando. Para psicotrópicos (receita controlada retida), a identidade de quem retira é registrada no verso da notificação.
      </>
    ),
  },
  {
    question: "O que fazer quando o medicamento não consta na lista padronizada (REMUME)?",
    answer: (
      <>
        Medicamentos de alto custo ou não-padronizados pelo município pertencem ao <strong>Componente Especializado (CEAF) do Estado da Bahia</strong>. O paciente deve procurar o guichê do CEAF na
        Farmácia Central com laudo LME (Laudo de Solicitação de Medicamento) preenchido pelo médico para abertura de processo estadual.
      </>
    ),
  },
  {
    question: "Qual o prazo para liberação das fórmulas alimentares após o laudo?",
    answer: (
      <>
        A avaliação técnica da equipe de nutrição da SESAU leva em média de <strong>5 a 10 dias úteis</strong>. Casos emergenciais de recém-nascidos e pacientes pós-alta hospitalar contam com fluxo
        prioritário de atendimento em até 48 horas úteis.
      </>
    ),
  },
];

/** Bloco "Unidades de Referência Farmacêutica" e perguntas frequentes */
export function ReferenciaSection() {
  return (
    <div className="scroll-mt-48 flex flex-col gap-space-md pt-4" id="farmacia-central">
      <div className="flex items-center gap-2">
        <Icon name="apartment" className="text-brand-purple-vivid text-[26px]" />
        <h3 className="font-headline-lg text-headline-lg text-brand-purple-deep">Unidades de Referência Farmacêutica</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        {UNITS.map((unit) => (
          <div key={unit.name} className="bg-surface-card rounded-xl shadow-md p-space-md flex flex-col gap-3">
            <span className="font-label-md text-label-md font-bold text-brand-purple-deep">{unit.tag}</span>
            <h4 className="font-headline-sm text-headline-sm text-brand-purple-deep">{unit.name}</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">{unit.text}</p>
            <div className="space-y-1.5 text-label-sm font-label-sm text-on-surface-variant pt-1">
              <UnitLine icon="location_on">{unit.address}</UnitLine>
              <UnitLine icon="schedule">{unit.hours}</UnitLine>
              <UnitLine icon="call">
                <PendingValue value={unit.phone} label="Telefone" />
              </UnitLine>
            </div>
            <div className="pt-2">
              <MapSearchLink
                place={unit.name}
                className="inline-flex items-center gap-1 max-lg:min-h-11 font-label-md text-label-md text-brand-purple-base font-bold hover:underline"
                iconClassName="text-[18px]"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="bg-surface-card rounded-xl shadow-md p-space-lg flex flex-col gap-4 mt-4">
        <h4 className="font-headline-sm text-headline-sm text-brand-purple-deep flex items-center gap-2">
          <Icon name="help_center" className="text-brand-purple-vivid text-[22px]" /> Perguntas Frequentes da Assistência Farmacêutica
        </h4>
        <div className="flex flex-col gap-3">
          {FAQ.map((item) => (
            <details key={item.question} className="group bg-surface-canvas rounded-lg p-4 cursor-pointer transition-all">
              <summary className="flex items-center justify-between font-label-lg text-label-lg font-bold text-brand-purple-deep select-none">
                <span>{item.question}</span>
                <Icon name="expand_more" className="text-[20px] transition-transform group-open:rotate-180" />
              </summary>
              <p className="font-body-md text-body-md text-on-surface-variant pt-3 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

function UnitLine({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-2">
      <Icon name={icon} className="text-brand-purple-base text-[18px]" />
      <span>{children}</span>
    </p>
  );
}
