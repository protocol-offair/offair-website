import type { Metadata } from "next";

import { InstitutionalPage } from "../../ui/InstitutionalPage";

export const metadata: Metadata = {
  title: "Backlog AirPay",
  description: "Backlog público do AirPay: polish do MVP devnet, preparação para Mainnet Beta controlada e integrações futuras de ecossistema.",
  alternates: {
    canonical: "/pt/backlog",
    languages: {
      en: "/backlog",
      "pt-BR": "/pt/backlog",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <InstitutionalPage locale="pt" page="backlog" />;
}
