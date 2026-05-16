import type { Metadata } from "next";

import { InstitutionalPage } from "../../ui/InstitutionalPage";

export const metadata: Metadata = {
  title: "Quem Somos - AirPay",
  description: "Quem o AirPay serve: builders, operadores locais, devs de wallet e comunidades criando trilhos locais resilientes.",
  alternates: {
    canonical: "/pt/quem-somos",
    languages: {
      en: "/about",
      "pt-BR": "/pt/quem-somos",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <InstitutionalPage locale="pt" page="about" />;
}
