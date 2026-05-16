import type { Metadata } from "next";

import { InstitutionalPage } from "../ui/InstitutionalPage";

export const metadata: Metadata = {
  title: "OffAir Backlog",
  description: "Public OffAir backlog: devnet MVP polish, controlled Mainnet Beta preparation, and later ecosystem integrations.",
  alternates: {
    canonical: "/backlog",
    languages: {
      en: "/backlog",
      "pt-BR": "/pt/backlog",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <InstitutionalPage locale="en" page="backlog" />;
}
