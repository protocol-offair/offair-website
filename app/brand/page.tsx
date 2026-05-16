import type { Metadata } from "next";

import { BrandManualPage } from "../ui/BrandManualPage";

export const metadata: Metadata = {
  title: "AirPay Brand Manual",
  description:
    "Public brand, UX, and language manual for the AirPay community, protocol, and self-custody wallet.",
  alternates: {
    canonical: "/brand",
    languages: {
      en: "/brand",
      "pt-BR": "/pt/brand",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <BrandManualPage locale="en" />;
}
