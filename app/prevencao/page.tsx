import type { Metadata } from "next";
import { PrevencaoView } from "../components/prevencao/prevencao-view";

export const metadata: Metadata = { title: "Prevenção e Imunização" };

export default function PrevencaoPage() {
  return <PrevencaoView />;
}
