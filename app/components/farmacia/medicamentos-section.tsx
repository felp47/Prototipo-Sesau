import type { ReactNode } from "react";
import { Icon } from "../ui/material-icon";
import { MedicineTable } from "./medicine-table";

const DOCUMENTS: { icon: string; title: string; content: ReactNode }[] = [
  {
    icon: "prescriptions",
    title: "Receita Médica SUS Original",
    content: "Emitida por profissional da rede pública ou conveniada com assinatura física ou digital validável, sem rasuras.",
  },
  {
    icon: "badge",
    title: "Cartão SUS e Documento Oficial",
    content: "RG ou CNH física/digital do paciente e comprovante de residência em Camaçari atualizado.",
  },
  {
    icon: "history_toggle_off",
    title: "Prazos de Validade da Receita",
    content: (
      <ul className="font-body-md text-body-md text-on-surface-variant list-disc list-inside space-y-1">
        <li>
          <strong>Antibióticos:</strong> até 10 dias.
        </li>
        <li>
          <strong>Controlados:</strong> até 30 dias.
        </li>
        <li>
          <strong>Uso Contínuo:</strong> até 180 dias.
        </li>
      </ul>
    ),
  },
];

/** Bloco "Consulta de Medicamentos Padronizados (REMUME)" */
export function MedicamentosSection() {
  return (
    <div className="scroll-mt-48 flex flex-col gap-space-lg" id="bloco-medicamentos">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline-lg text-headline-lg text-brand-purple-deep">Consulta de Medicamentos Padronizados (REMUME)</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Filtre por nome comercial, princípio ativo da fórmula e polo de dispensação distrital.</p>
      </div>
      <MedicineTable />
      <div className="bg-surface-card p-space-lg rounded-xl shadow-md flex flex-col gap-4" id="documentacao-necessaria">
        <div className="flex items-center gap-2 pb-2">
          <Icon name="verified_user" className="text-brand-purple-vivid text-[24px]" />
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep">Documentação Obrigatória para Retirada no SUS</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          {DOCUMENTS.map((item) => (
            <div key={item.title} className="p-4 bg-surface-canvas rounded-lg flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-brand-purple-soft text-brand-purple-deep flex items-center justify-center font-bold">
                <Icon name={item.icon} className="text-[20px]" />
              </div>
              <h4 className="font-label-lg text-label-lg font-bold text-brand-purple-deep">{item.title}</h4>
              {typeof item.content === "string" ? <p className="font-body-md text-body-md text-on-surface-variant">{item.content}</p> : item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
