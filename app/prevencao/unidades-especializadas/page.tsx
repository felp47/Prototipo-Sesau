import type { Metadata } from "next";
import { PrevencaoView } from "../../components/prevencao/prevencao-view";

export const metadata: Metadata = { title: "Centro de Infectologia" };

export default function UnidadesEspecializadasPage() {
  return <PrevencaoView blocks={["infectologia"]} />;
}
