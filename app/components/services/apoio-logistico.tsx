"use client";

import { STATUS_EDITAVEIS, useTfd, useVoluntarios } from "../../lib/data-hooks";
import type { SolicitacaoTfd, Voluntario } from "../../lib/mock-data";
import { formatDate, maskCns } from "../../lib/validators";
import { RecordManager } from "../records/record-manager";

const CIDADES_TFD = ["Salvador - BA", "Feira de Santana - BA", "Aracaju - SE", "Recife - PE", "São Paulo - SP", "Barretos - SP"];
const ESPECIALIDADES_TFD = ["Câncer (oncologia)", "Coração (cardiologia)", "Cirurgia no cérebro ou na coluna (neurocirurgia)", "Rins e hemodiálise (nefrologia)", "Transplantes", "Olhos (oftalmologia)", "Ossos e articulações (ortopedia)"];
const AREAS_VOLUNTARIADO = ["Campanhas de vacinação", "Mutirões de combate à dengue", "Acolhimento nas unidades", "Apoio administrativo", "Eventos de educação em saúde"];
const DISPONIBILIDADES = ["Segunda a sexta, de manhã", "Segunda a sexta, à tarde", "Sábados", "Domingos e feriados", "Qualquer horário"];

export function TfdManager() {
  const collection = useTfd();
  return (
    <RecordManager<SolicitacaoTfd>
      id="tfd-logistica"
      title="Pedir transporte para tratamento (TFD)"
      description="Para quem precisa se tratar em outra cidade. Peça transporte e ajuda de custo com o laudo do médico do SUS."
      icon="airport_shuttle"
      singular="Solicitação de TFD"
      collection={collection}
      createActions={[{ label: "Fazer pedido", icon: "add_road" }]}
      fields={[
        { name: "paciente", label: "Nome do paciente", kind: "text", required: true, prefill: (p) => p.nome },
        { name: "cns", label: "Cartão SUS do paciente", kind: "cns", required: true, prefill: (p) => p.cns },
        { name: "cidadeDestino", label: "Cidade de destino", kind: "select", required: true, options: CIDADES_TFD.map((c) => ({ value: c, label: c })) },
        { name: "especialidade", label: "Tipo de tratamento", kind: "select", required: true, options: ESPECIALIDADES_TFD.map((e) => ({ value: e, label: e })) },
        { name: "dataConsulta", label: "Data do atendimento na outra cidade", kind: "date", required: true, min: "today", help: "Faça o pedido pelo menos 10 dias antes." },
        { name: "acompanhante", label: "Precisa de acompanhante?", kind: "select", required: true, options: [{ value: "Sim", label: "Sim (com justificativa do médico)" }, { value: "Não", label: "Não" }] },
        { name: "observacoes", label: "Observações", kind: "textarea", maxLength: 500, placeholder: "Ex.: uso de cadeira de rodas, horário do exame..." },
      ]}
      summary={(r) => ({ title: `${r.especialidade} — ${r.cidadeDestino}`, subtitle: `${r.paciente} · atendimento em ${formatDate(r.dataConsulta)}` })}
      details={(r) => [
        ["Paciente", r.paciente],
        ["Cartão SUS", maskCns(r.cns)],
        ["Destino", r.cidadeDestino],
        ["Especialidade", r.especialidade],
        ["Data do atendimento", formatDate(r.dataConsulta)],
        ["Acompanhante", r.acompanhante],
        ["Observações", r.observacoes],
        ["Próximo passo", "Em até 5 dias úteis, leve o laudo do médico (com o CID) e seus documentos à Central de TFD, no Centro Administrativo."],
      ]}
      statusOptions={["Em análise", "Aprovada", "Viagem agendada", "Cancelada"]}
      editableStatuses={STATUS_EDITAVEIS.tfd}
      deleteLabel="Cancelar"
      successMessage={(r) => `Solicitação de TFD enviada. Protocolo ${r.protocolo}.`}
      emptyMessage="Você ainda não fez nenhum pedido de transporte."
    />
  );
}

export function VoluntariosManager() {
  const collection = useVoluntarios();
  return (
    <RecordManager<Voluntario>
      id="inscricao-de-voluntarios"
      title="Inscrição de voluntário"
      description="Ajude nas campanhas e mutirões de saúde da cidade (Edital nº 02/2025)."
      icon="volunteer_activism"
      singular="Inscrição"
      collection={collection}
      createActions={[{ label: "Quero ser voluntário", icon: "person_add" }]}
      fields={[
        { name: "nome", label: "Nome completo", kind: "text", required: true, prefill: (p) => p.nome },
        { name: "cpf", label: "CPF", kind: "cpf", required: true, prefill: (p) => p.cpf },
        { name: "email", label: "E-mail", kind: "email", required: true, prefill: (p) => p.email },
        { name: "telefone", label: "Telefone (WhatsApp)", kind: "tel", required: true, prefill: (p) => p.telefone },
        { name: "area", label: "Área de interesse", kind: "select", required: true, options: AREAS_VOLUNTARIADO.map((a) => ({ value: a, label: a })) },
        { name: "disponibilidade", label: "Disponibilidade", kind: "select", required: true, options: DISPONIBILIDADES.map((d) => ({ value: d, label: d })) },
        { name: "observacoes", label: "Experiência ou observações", kind: "textarea", maxLength: 500, placeholder: "Ex.: sou estudante de enfermagem, já trabalhei com atendimento ao público..." },
      ]}
      summary={(r) => ({ title: `${r.nome} — ${r.area}`, subtitle: r.disponibilidade })}
      details={(r) => [
        ["Nome", r.nome],
        ["CPF", r.cpf],
        ["E-mail", r.email],
        ["Telefone", r.telefone],
        ["Área de interesse", r.area],
        ["Disponibilidade", r.disponibilidade],
        ["Observações", r.observacoes],
      ]}
      statusOptions={["Inscrição recebida", "Inscrição aprovada", "Cancelada"]}
      editableStatuses={STATUS_EDITAVEIS.voluntarios}
      deleteLabel="Cancelar"
      successMessage={(r) => `Inscrição recebida! Protocolo ${r.protocolo}. A equipe entrará em contato.`}
      emptyMessage="Você ainda não se inscreveu."
    />
  );
}
