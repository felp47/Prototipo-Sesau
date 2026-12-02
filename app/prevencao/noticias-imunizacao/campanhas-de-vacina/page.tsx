import type { Metadata } from "next";
import { PrevencaoView } from "../../../components/prevencao/prevencao-view";

export const metadata: Metadata = { title: "Campanhas de vacinação" };

/** O que levar para se vacinar (tela 1.0 Prevenção). */
export default function CampanhasDeVacinaPage() {
  return <PrevencaoView blocks={["requisitos"]} />;
}
