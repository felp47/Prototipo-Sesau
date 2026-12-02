"use client";

import Script from "next/script";

/**
 * Widget oficial VLibras (gov.br), tradutor de português para Libras.
 * Documentação: https://vlibras.gov.br/doc/widget/installation/webpageintegration.html
 * O script cria sozinho o botão flutuante e expõe window.VLibrasWidget.open().
 * O texto que a pessoa escolhe traduzir é processado pelo serviço do gov.br. Dados de formulários e da conta não são enviados.
 */
export const VLIBRAS_SCRIPT = "https://vlibras.gov.br/app/vlibras-plugin.js";

type VLibrasGlobal = { open?: () => void };

let status: "loading" | "ready" | "error" = "loading";

/** Abre o tradutor e informa se ele abriu, ainda está carregando ou não carregou. */
export function openVLibras(): "opened" | "loading" | "error" {
  const widget = (window as unknown as { VLibrasWidget?: VLibrasGlobal }).VLibrasWidget;
  if (typeof widget?.open === "function") {
    widget.open();
    return "opened";
  }
  return status === "error" ? "error" : "loading";
}

export function VLibras() {
  return (
    <Script
      src={VLIBRAS_SCRIPT}
      strategy="afterInteractive"
      onReady={() => {
        status = "ready";
      }}
      onError={() => {
        status = "error";
      }}
    />
  );
}
