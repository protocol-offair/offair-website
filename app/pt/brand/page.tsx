import type { Metadata } from "next";

import { BrandManualPage } from "../../ui/BrandManualPage";

export const metadata: Metadata = {
  title: "Manual de Marca OffAir",
  description:
    "Manual público de marca, UX e linguagem do OffAir para comunidade, protocolo e wallet self-custody.",
  alternates: {
    canonical: "/pt/brand",
    languages: {
      en: "/brand",
      "pt-BR": "/pt/brand",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <BrandManualPage locale="pt" />;
}
