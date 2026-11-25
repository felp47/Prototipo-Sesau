import type { Metadata } from "next";
import { PrevencaoView } from "../../components/prevencao/prevencao-view";

export const metadata: Metadata = { title: "Boletins e Monitoramento" };

export default function BoletinsMonitoramentoPage() {
  return <PrevencaoView blocks={["boletins"]} />;
}
