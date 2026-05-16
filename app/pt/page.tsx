import type { Metadata } from "next";
import { WebsitePage } from "../ui/WebsitePage";
import { content } from "../ui/content";

export const metadata: Metadata = {
  title: "OffAir - Protocolo de pagamentos offline com risco controlado",
  description:
    "OffAir é um MVP devnet para promessas offline limitadas, capacidade lastreada em reserva, journals verificáveis e clearing posterior na Solana.",
  alternates: {
    canonical: "/pt",
    languages: {
      en: "/",
      "pt-BR": "/pt",
    },
  },
};

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <WebsitePage locale="pt" copy={content.pt} />;
}
