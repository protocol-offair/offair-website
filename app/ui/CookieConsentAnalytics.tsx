"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const googleAnalyticsId = "G-LVHWWK5JRM";
const storageKey = "offair.analytics.consent.v1";
const cookieName = "offair_analytics_consent";
const consentMaxAge = 60 * 60 * 24 * 365;

type AnalyticsConsent = "accepted" | "rejected";

const copy = {
  en: {
    title: "Analytics cookies",
    body: "We use analytics cookies only to understand visits and improve this product site. Google Analytics stays blocked until you consent.",
    accept: "Accept analytics",
    reject: "Reject",
  },
  pt: {
    title: "Cookies de analytics",
    body: "Usamos cookies de analytics apenas para entender visitas e melhorar este site de produto. O Google Analytics fica bloqueado até você aceitar.",
    accept: "Aceitar analytics",
    reject: "Recusar",
  },
};

function readCookieConsent(): AnalyticsConsent | null {
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${cookieName}=`));
  const value = match?.split("=")[1];
  return value === "accepted" || value === "rejected" ? value : null;
}

function writeConsent(value: AnalyticsConsent) {
  window.localStorage.setItem(storageKey, value);
  document.cookie = `${cookieName}=${value}; Max-Age=${consentMaxAge}; Path=/; SameSite=Lax`;
}

function isPortuguesePath() {
  return window.location.pathname === "/pt" || window.location.pathname.startsWith("/pt/");
}

export function CookieConsentAnalytics() {
  const [consent, setConsent] = useState<AnalyticsConsent | null>(null);
  const [resolved, setResolved] = useState(false);
  const [locale, setLocale] = useState<"en" | "pt">("en");

  useEffect(() => {
    setLocale(isPortuguesePath() ? "pt" : "en");
    const stored = window.localStorage.getItem(storageKey);
    const parsedStored = stored === "accepted" || stored === "rejected" ? stored : null;
    setConsent(parsedStored ?? readCookieConsent());
    setResolved(true);
  }, []);

  function chooseConsent(value: AnalyticsConsent) {
    writeConsent(value);
    setConsent(value);
  }

  return (
    <>
      {consent === "accepted" ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${googleAnalyticsId}');
            `}
          </Script>
        </>
      ) : null}

      {resolved && consent === null ? (
        <section
          aria-label={copy[locale].title}
          className="fixed inset-x-4 bottom-4 z-[120] mx-auto max-w-4xl rounded-[8px] border border-white/15 bg-[#10150f]/95 p-4 shadow-[0_18px_70px_rgba(0,0,0,0.38)] backdrop-blur md:bottom-6 md:flex md:items-center md:gap-5 md:p-5"
        >
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-white">{copy[locale].title}</h2>
            <p className="mt-1 text-sm leading-6 text-[#aeb8a8]">{copy[locale].body}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 md:mt-0 md:justify-end">
            <button
              className="focus-ring rounded-[8px] border border-[#b8f35a]/50 bg-[#b8f35a] px-4 py-2 text-sm font-semibold text-[#071006] transition hover:bg-[#d7ff7e]"
              type="button"
              onClick={() => chooseConsent("accepted")}
            >
              {copy[locale].accept}
            </button>
            <button
              className="focus-ring rounded-[8px] border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/28 hover:bg-white/10"
              type="button"
              onClick={() => chooseConsent("rejected")}
            >
              {copy[locale].reject}
            </button>
          </div>
        </section>
      ) : null}
    </>
  );
}
