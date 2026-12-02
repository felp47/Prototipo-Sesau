import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../components/legal-page";

export const metadata: Metadata = { title: "Privacidade e LGPD" };

export default function PrivacidadePage() {
  return (
    <LegalPage
      icon="shield_person"
      title="Privacidade e LGPD"
      description="Como o portal usa os seus dados, de acordo com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018)."
      sections={[
        {
          heading: "Quais dados são coletados",
          body: <p>Nome, CPF, Cartão SUS, data de nascimento, telefone, e-mail e endereço que você informa em “Minha Conta”, e os dados que você preenche nos formulários.</p>,
        },
        {
          heading: "Onde os dados ficam guardados",
          body: (
            <p>
              Nesta versão de teste, todos os dados ficam guardados só no seu navegador. Nada é enviado à Prefeitura nem a outras empresas.
            </p>
          ),
        },
        {
          heading: "Como apagar seus dados",
          body: (
            <p>
              Em <Link href="/minha-conta" className="font-bold text-brand-purple-base hover:text-brand-purple-dark">Minha Conta</Link> use “Voltar aos dados de teste” ou apague os dados deste site no seu navegador.
            </p>
          ),
        },
        {
          heading: "Preferências de acessibilidade",
          body: <p>O tamanho do texto e o alto contraste que você escolher também ficam salvos só neste navegador.</p>,
        },
      ]}
    />
  );
}
