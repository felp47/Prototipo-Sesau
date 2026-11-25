import type { Metadata } from "next";
import { RemediosView } from "../../../components/farmacia/remedios-view";

export const metadata: Metadata = { title: "Fornecimento e Estoque" };

/** Tela "Remédios nos Postos": onde retirar cada medicamento. */
export default function FornecimentoEEstoquePage() {
  return <RemediosView />;
}
