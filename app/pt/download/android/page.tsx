import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Github, ShieldCheck } from "lucide-react";

import {
  content,
  githubLatestReleaseUrl,
  latestAndroidApkUrl,
  latestAndroidMetadataUrl,
} from "../../../ui/content";
import { OffAirLogo } from "../../../ui/OffAirLogo";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  title: "OffAir APK Android",
  description: "Baixe o APK Android mais recente do MVP OffAir pela release pública do GitHub.",
  alternates: {
    canonical: "/pt/download/android",
    languages: {
      en: "/download/android",
      "pt-BR": "/pt/download/android",
    },
  },
};

export default function AndroidDownloadPage() {
  const copy = content.pt.download;

  return (
    <main className="site-shell min-h-screen section-grid">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-5 py-20 sm:px-8">
        <Link className="focus-ring mb-10 inline-flex w-fit items-center gap-2 text-sm text-[var(--muted)] hover:text-white" href="/pt">
          <ArrowLeft size={16} />
          <OffAirLogo className="h-10 w-24" />
        </Link>
        <section className="border border-[rgba(184,243,90,0.35)] bg-[#0d120b]/92 p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 border border-[rgba(184,243,90,0.32)] bg-[rgba(184,243,90,0.08)] px-3 py-2 text-sm text-[var(--lime)]">
            <ShieldCheck size={15} />
            {copy.eyebrow}
          </div>
          <h1 className="mt-7 text-balance text-4xl font-semibold text-white sm:text-6xl">{copy.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">{copy.body}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 bg-[var(--lime)] px-5 font-semibold text-[#080a07] transition hover:bg-white"
              href={latestAndroidApkUrl}
            >
              <Download size={18} />
              {copy.apk}
            </a>
            <a
              className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
              href={githubLatestReleaseUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} />
              {copy.githubRelease}
            </a>
            <a
              className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
              href={latestAndroidMetadataUrl}
            >
              {copy.checksum}
            </a>
          </div>
          <p className="mt-8 border-t border-white/10 pt-5 text-sm leading-6 text-[var(--muted)]">{copy.note}</p>
        </section>
      </div>
    </main>
  );
}
