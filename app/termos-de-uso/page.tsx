import type { Metadata } from "next";
import { LegalPage } from "../components/legal-page";

export const metadata: Metadata = { title: "Termos de Uso" };

export default function TermosDeUsoPage() {
  return (
    <LegalPage
      icon="gavel"
      title="Termos de Uso"
      description="Regras para usar o Portal da Saúde de Camaçari."
      sections={[
        {
          heading: "1. Para que serve o portal",
          body: <p>O portal reúne informações sobre os serviços do SUS em Camaçari. Nele você pode fazer pedidos, reclamações e agendamentos.</p>,
        },
        {
          heading: "2. Versão de teste",
          body: (
            <p>
              Nesta versão, os pedidos não chegam à Secretaria. Eles ficam salvos só no seu navegador. Protocolos, situações e respostas são de exemplo. Para
              atendimento oficial, ligue para a Central SESAU, (71) 3621-6824, ou para a Ouvidoria, 136.
            </p>
          ),
        },
        {
          heading: "3. Suas responsabilidades",
          body: <p>Informe dados verdadeiros. Não use o portal para ofender ninguém nem para assuntos que não sejam de saúde.</p>,
        },
        {
          heading: "4. Urgências",
          body: <p>Não use o portal em casos de urgência. Em uma emergência, ligue 192 (SAMU) ou vá à UPA 24h mais próxima.</p>,
        },
      ]}
    />
  );
}
