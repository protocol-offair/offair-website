import type { Metadata } from "next";

import { InstitutionalPage } from "../ui/InstitutionalPage";

export const metadata: Metadata = {
  title: "About OffAir",
  description: "Who OffAir is for: builders, local operators, wallet developers, and communities building resilient local payment rails.",
  alternates: {
    canonical: "/about",
    languages: {
      en: "/about",
      "pt-BR": "/pt/quem-somos",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <InstitutionalPage locale="en" page="about" />;
}
