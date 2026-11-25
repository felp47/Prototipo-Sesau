import { Icon } from "../ui/material-icon";

const PROGRAMS = [
  {
    tag: "Setor de Nutrição SESAU",
    icon: "nutrition",
    title: "Fórmulas Alimentares Especiais",
    text: "Destinado a crianças com alergia à proteína do leite de vaca (APLV), prematuros com indicação pediátrica estrita e pacientes oncológicos ou idosos em nutrição enteral.",
    items: ["Fórmulas extensamente hidrolisadas e aminoácidos livres", "Dietas enterais hipercalóricas e hiperproteicas"],
    cta: { label: "Ver Fluxo de Solicitação", icon: "arrow_forward", className: "bg-secondary text-on-secondary hover:bg-secondary/90" },
  },
  {
    tag: "Apoio a Pacientes Acamados",
    icon: "healing",
    title: "Materiais Higiênicos & Bolsas de Ostomia",
    text: "Programa municipal de distribuição de fraldas geriátricas para idosos acamados, sondas, curativos especiais para úlceras e kits para ostomizados cadastrados na SESAU.",
    items: ["Fraldas descartáveis geriátricas (P, M, G e GG)", "Placas hidrocolóides, fitas microporosas e bolsas coletoras"],
    cta: { label: "Cadastrar Paciente", icon: "person_add", className: "bg-brand-purple-base text-text-on-purple hover:bg-brand-purple-dark" },
  },
];

const STEPS = [
  { icon: "assignment", title: "Laudo Clínico", text: "Relatório emitido por médico ou nutricionista da rede SUS detalhando CID-10 e prescrição." },
  { icon: "manage_accounts", title: "Triagem Social", text: "Entrevista com assistente social na sede da SESAU ou relatório de visita domiciliar da USF local." },
  { icon: "task_alt", title: "Homologação", text: "Comissão técnica valida a quantidade mensal e gera o cartão de retirada programada." },
  { icon: "local_shipping", title: "Retirada / Entrega", text: "Retirada na Farmácia Central ou envio para USF polo da Orla nas datas agendadas no protocolo." },
];

const DOCUMENTS = [
  "Prescrição e laudo nutricional com data inferior a 60 dias",
  "Comprovante de endereço de Camaçari em nome do paciente ou responsável",
  "Cartão Nacional de Saúde (SUS) e RG/CPF autenticados",
  "Em caso de acamados: termo de representação com RG do responsável legal",
];

/** Bloco "Insumos e Nutrição Especial" */
export function InsumosSection() {
  return (
    <div className="scroll-mt-48 flex flex-col gap-space-lg pt-6" id="bloco-insumos">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline-lg text-headline-lg text-brand-purple-deep">Insumos e Nutrição Especial</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Conheça os programas de suplementação alimentar clínica, fórmulas infantis e fornecimento continuado de materiais de apoio e higiene.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        {PROGRAMS.map((program) => (
          <div key={program.title} className="bg-surface-card rounded-xl shadow-md p-space-lg flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-brand-purple-soft text-brand-purple-deep font-label-sm text-label-sm font-bold">{program.tag}</span>
                <Icon name={program.icon} className="text-brand-purple-vivid text-[28px]" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep font-bold">{program.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{program.text}</p>
              <div className="p-3 bg-surface-canvas rounded-lg space-y-1">
                <span className="font-label-sm text-label-sm font-bold text-brand-purple-deep block">Itens Contemplados:</span>
                {program.items.map((item) => (
                  <p key={item} className="text-label-sm font-label-sm text-text-muted">
                    • {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="pt-6">
              <a
                className={`w-full min-h-12 py-2 px-2 rounded-lg font-label-md text-label-md font-semibold flex items-center justify-center gap-2 transition-all ${program.cta.className}`}
                href="#fluxo-triagem"
              >
                <span>{program.cta.label}</span>
                <Icon name={program.cta.icon} className="text-[18px]" />
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-surface-card rounded-xl shadow-md p-space-lg flex flex-col gap-6" id="fluxo-triagem">
        <div>
          <span className="font-label-sm text-label-sm uppercase font-bold text-brand-purple-base tracking-wider">Etapas de Acesso</span>
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep mt-1">Fluxo de Triagem no Serviço Social e Nutrição SESAU</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">Para solicitar dietas e insumos continuados, siga as quatro etapas regulamentadas pelo município:</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step, index) => (
            <div key={step.title} className="p-4 rounded-xl bg-surface-canvas flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-brand-purple-deep text-white font-bold text-label-md flex items-center justify-center">{index + 1}</span>
                <Icon name={step.icon} className="text-brand-purple-vivid text-[22px]" />
              </div>
              <div>
                <h4 className="font-label-lg text-label-lg font-bold text-brand-purple-deep">{step.title}</h4>
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-brand-purple-soft/50 flex flex-col gap-2">
          <span className="font-label-md text-label-md font-bold text-brand-purple-deep flex items-center gap-2">
            <Icon name="folder_shared" className="text-[20px]" /> Documentos necessários para abertura do processo administrativo de Insumos:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-label-sm font-label-sm text-on-surface-variant pt-1">
            {DOCUMENTS.map((item) => (
              <div key={item}>✓ {item}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
