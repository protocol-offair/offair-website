import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CookieConsentAnalytics } from "./ui/CookieConsentAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://offair.digital-directive.com"),
  title: {
    default: "OffAir - Risk-Controlled Offline Payment Protocol",
    template: "%s | OffAir",
  },
  description:
    "OffAir is a devnet MVP for bounded offline promises, reserve-backed capacity, tamper-evident journals, and deferred Solana clearing.",
  openGraph: {
    title: "OffAir - Risk-Controlled Offline Payment Protocol",
    description:
      "A trust-aware offline promise protocol with backend risk policy, OffAir reserves, and Solana audit trails.",
    url: "https://offair.digital-directive.com",
    siteName: "OffAir",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "pt-BR": "/pt",
    },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#060806",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CookieConsentAnalytics />
        {children}
      </body>
    </html>
  );
}
