import type { Metadata } from "next";

import { InstitutionalPage } from "../../ui/InstitutionalPage";

export const metadata: Metadata = {
  title: "Tecnologias e Fluxos - OffAir",
  description: "Mapa técnico do OffAir: wallet mobile, transporte NFC/BLE, sync FastAPI, regras TypeScript e programa Solana nativo.",
  alternates: {
    canonical: "/pt/tecnologias-fluxos",
    languages: {
      en: "/technology-flows",
      "pt-BR": "/pt/tecnologias-fluxos",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <InstitutionalPage locale="pt" page="technology" />;
}
