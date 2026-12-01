import type { Metadata } from "next";
import { SectionRoute } from "../../components/category-page";

export const metadata: Metadata = { title: "Consultas, exames e cirurgias" };

/** Índice da seção: cada item do menu tem a sua própria página */
export default function RegulacaoAgendamentosPage() {
  return <SectionRoute href="/servicos-clinicos/regulacao-agendamentos" />;
}
