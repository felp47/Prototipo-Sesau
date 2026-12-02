import type { Metadata } from "next";
import { RemediosView } from "../../../components/farmacia/remedios-view";

export const metadata: Metadata = { title: "Onde tem o remédio" };

/** Tela "Remédios nos Postos": onde retirar cada medicamento. */
export default function FornecimentoEEstoquePage() {
  return <RemediosView />;
}
