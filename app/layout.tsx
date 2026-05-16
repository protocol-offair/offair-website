import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://airpay.digital-directive.com"),
  title: {
    default: "AirPay - Risk-Controlled Offline Payment Protocol",
    template: "%s | AirPay",
  },
  description:
    "AirPay is a devnet MVP for bounded offline promises, reserve-backed capacity, tamper-evident journals, and deferred Solana clearing.",
  openGraph: {
    title: "AirPay - Risk-Controlled Offline Payment Protocol",
    description:
      "A trust-aware offline promise protocol with backend risk policy, OffAir reserves, and Solana audit trails.",
    url: "https://airpay.digital-directive.com",
    siteName: "AirPay",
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
      <body>{children}</body>
    </html>
  );
}
