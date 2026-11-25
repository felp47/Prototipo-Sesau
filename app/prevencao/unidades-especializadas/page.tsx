import type { Metadata } from "next";
import { PrevencaoView } from "../../components/prevencao/prevencao-view";

export const metadata: Metadata = { title: "Unidades Especializadas" };

export default function UnidadesEspecializadasPage() {
  return <PrevencaoView blocks={["infectologia"]} />;
}
