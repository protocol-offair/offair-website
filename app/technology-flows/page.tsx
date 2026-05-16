import type { Metadata } from "next";

import { InstitutionalPage } from "../ui/InstitutionalPage";

export const metadata: Metadata = {
  title: "OffAir Technologies and Flows",
  description: "The OffAir system map: mobile wallet, NFC/BLE transport, FastAPI sync, shared TypeScript protocol rules, and a native Solana program.",
  alternates: {
    canonical: "/technology-flows",
    languages: {
      en: "/technology-flows",
      "pt-BR": "/pt/tecnologias-fluxos",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <InstitutionalPage locale="en" page="technology" />;
}
