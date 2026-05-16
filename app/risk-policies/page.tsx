import type { Metadata } from "next";

import { RiskPolicyPage } from "../ui/RiskPolicyPage";

export const metadata: Metadata = {
  title: "Risk System and Policies - AirPay",
  description:
    "How AirPay uses score, local trust, identity continuity, wallet lineage, blocklists, quarantine, and policy tiers to reduce fraud risk in offline payment promises.",
  alternates: {
    canonical: "/risk-policies",
    languages: {
      en: "/risk-policies",
      "pt-BR": "/pt/risco-policies",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <RiskPolicyPage locale="en" />;
}
