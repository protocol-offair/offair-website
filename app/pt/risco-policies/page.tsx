import type { Metadata } from "next";

import { RiskPolicyPage } from "../../ui/RiskPolicyPage";

export const metadata: Metadata = {
  title: "Sistema de Risco e Policies - OffAir",
  description:
    "Como o OffAir usa score, trust local, continuidade de identidade, lineage de wallets, blocklists, quarentena e tiers de policy para reduzir risco de fraude em promessas de pagamento offline.",
  alternates: {
    canonical: "/pt/risco-policies",
    languages: {
      en: "/risk-policies",
      "pt-BR": "/pt/risco-policies",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <RiskPolicyPage locale="pt" />;
}
