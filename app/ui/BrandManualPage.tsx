import Link from "next/link";
import {
  ArrowLeft,
  Blocks,
  CheckCircle2,
  CircuitBoard,
  Github,
  Handshake,
  Languages,
  Layers3,
  Palette,
  ShieldCheck,
  Users,
  WalletCards,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import { githubUrl } from "./content";

export type BrandLocale = "en" | "pt";

interface Principle {
  title: string;
  body: string;
  icon: LucideIcon;
}

interface Swatch {
  name: string;
  hex: string;
  usage: string;
}

interface CommunityPlay {
  title: string;
  body: string;
}

interface BrandCopy {
  homeLabel: string;
  languageLabel: string;
  kicker: string;
  title: string;
  body: string;
  principlesLabel: string;
  principles: Principle[];
  visualLabel: string;
  visualTitle: string;
  visualBody: string;
  swatches: Swatch[];
  allowedLabel: string;
  avoidedLabel: string;
  allowedWords: string[];
  avoidedWords: string[];
  uxKicker: string;
  uxTitle: string;
  uxBody: string;
  uxRules: string[];
  communityKicker: string;
  communityTitle: string;
  communityPlays: CommunityPlay[];
}

const brandCopy: Record<BrandLocale, BrandCopy> = {
  en: {
    homeLabel: "AirPay",
    languageLabel: "Português",
    kicker: "Brand manual",
    title: "Mature fintech UX, open-protocol language.",
    body:
      "AirPay should feel simple, reliable, and fast like a modern financial app, while always communicating that it is a self-custody wallet and an offline-promise protocol with deferred clearing.",
    principlesLabel: "Principles",
    principles: [
      {
        title: "Familiar like fintech",
        body:
          "Use clear cards, fast actions, readable status, activity feeds, and strong visual hierarchy to reduce friction.",
        icon: WalletCards,
      },
      {
        title: "Defensible as protocol",
        body:
          "The interface must explain signed promises, reserve capacity, and later clearing without suggesting a financial account.",
        icon: ShieldCheck,
      },
      {
        title: "Open as ecosystem",
        body:
          "The brand should invite builders, local operators, Solana developers, and communities to reproduce, audit, and extend the protocol.",
        icon: Users,
      },
    ],
    visualLabel: "Visual system",
    visualTitle: "Clean surfaces, strong accent, explicit risk signals.",
    visualBody:
      "The UI may use familiar financial-app patterns: white cards, a strong CTA, summary areas, and visible states. The meaning, however, stays anchored to the protocol.",
    swatches: [
      { name: "Protocol green", hex: "#0E6F3B", usage: "primary action, ready state, brand" },
      { name: "Continuity lime", hex: "#B8F35A", usage: "energy, highlight, CTA" },
      { name: "Audit cyan", hex: "#0E9FA5", usage: "sync, claim, technical trail" },
      { name: "Reserve amber", hex: "#B77905", usage: "capacity, caution, reserve" },
      { name: "Risk coral", hex: "#D94A3A", usage: "block, quarantine, risk" },
      { name: "Shell white", hex: "#F8FAF5", usage: "clean background, reading area" },
    ],
    allowedLabel: "Use",
    avoidedLabel: "Avoid",
    allowedWords: [
      "self-custody wallet",
      "local profile",
      "reserve capacity",
      "offline promise",
      "deferred clearing",
      "user signing",
      "audit trail",
      "open ecosystem",
    ],
    avoidedWords: [
      "bank",
      "bank account",
      "deposit",
      "withdrawal",
      "guaranteed balance",
      "offline money",
      "guaranteed redemption",
      "mainnet live",
    ],
    uxKicker: "UX rules",
    uxTitle: "Make it feel easy. Do not make it sound like a bank.",
    uxBody:
      "The visual layer can reduce anxiety with known patterns; the semantic layer must keep every action inside the domain of wallet, signature, promise, reserve, and sync.",
    uxRules: [
      "Show confirmed SOL as an on-chain asset, not as a bank balance.",
      "Show OffAir as promise capacity, not as available money.",
      "Use actions such as add capacity, release capacity, and create commitment.",
      "Use timeline and feed for receipts, claims, and sync instead of bank statement framing.",
      "Show risk and readiness before the action, not only after an error.",
      "Keep community language visible: protocol, operators, builders, devices, and peers.",
    ],
    communityKicker: "Community and ecosystem",
    communityTitle: "The brand should invite contribution, not only conversion.",
    communityPlays: [
      {
        title: "Builder-ready",
        body:
          "Documentation, demos, and public code should let another person run the MVP and understand the promise lifecycle.",
      },
      {
        title: "Local operators",
        body:
          "Communication should speak to people operating in events, field work, markets, campuses, and unstable connectivity.",
      },
      {
        title: "Protocol contributors",
        body:
          "The brand should make contribution areas clear: wallet, local transport, trust policy, journals, and Solana contracts.",
      },
    ],
  },
  pt: {
    homeLabel: "AirPay",
    languageLabel: "English",
    kicker: "Manual de marca",
    title: "UX de fintech madura, linguagem de protocolo aberto.",
    body:
      "AirPay deve parecer simples, confiável e rápido como um app financeiro moderno, mas comunicar sempre que é uma wallet self-custody e um protocolo de promessas offline com clearing posterior.",
    principlesLabel: "Princípios",
    principles: [
      {
        title: "Familiar como fintech",
        body:
          "Use cards claros, ações rápidas, status legíveis, feed de atividade e hierarquia visual forte para reduzir fricção.",
        icon: WalletCards,
      },
      {
        title: "Defensável como protocolo",
        body:
          "A interface deve explicar promessas assinadas, capacidade de reserva e clearing posterior, sem sugerir conta financeira.",
        icon: ShieldCheck,
      },
      {
        title: "Aberto como ecossistema",
        body:
          "A marca deve convidar builders, operadores locais, devs Solana e comunidades a reproduzir, auditar e estender o protocolo.",
        icon: Users,
      },
    ],
    visualLabel: "Sistema visual",
    visualTitle: "Superfícies claras, acento forte e sinais explícitos de risco.",
    visualBody:
      "A UI pode usar códigos familiares de apps financeiros: cards brancos, CTA forte, área de resumo e estados visíveis. O significado, porém, fica preso ao protocolo.",
    swatches: [
      { name: "Protocol green", hex: "#0E6F3B", usage: "ação primária, estado pronto, marca" },
      { name: "Continuity lime", hex: "#B8F35A", usage: "energia, destaque, CTA" },
      { name: "Audit cyan", hex: "#0E9FA5", usage: "sync, claim, trilha técnica" },
      { name: "Reserve amber", hex: "#B77905", usage: "capacidade, cautela, reserva" },
      { name: "Risk coral", hex: "#D94A3A", usage: "bloqueio, quarentena, risco" },
      { name: "Shell white", hex: "#F8FAF5", usage: "fundo limpo, área de leitura" },
    ],
    allowedLabel: "Use",
    avoidedLabel: "Evite",
    allowedWords: [
      "wallet self-custody",
      "perfil local",
      "capacidade de reserva",
      "promessa offline",
      "clearing posterior",
      "assinatura do usuário",
      "trilha de auditoria",
      "ecossistema aberto",
    ],
    avoidedWords: [
      "banco",
      "conta bancária",
      "depósito",
      "saque",
      "saldo garantido",
      "dinheiro offline",
      "resgate garantido",
      "mainnet live",
    ],
    uxKicker: "Regras de UX",
    uxTitle: "Faça parecer fácil. Não faça parecer banco.",
    uxBody:
      "A camada visual pode reduzir ansiedade com padrões conhecidos; a camada semântica deve manter cada ação no domínio de wallet, assinatura, promessa, reserva e sync.",
    uxRules: [
      "Mostre SOL confirmado como ativo on-chain, não como saldo bancário.",
      "Mostre OffAir como capacidade de promessa, não como dinheiro disponível.",
      "Use ações como adicionar capacidade, liberar capacidade e criar compromisso.",
      "Use timeline e feed para recibos, claims e sync em vez de extrato bancário.",
      "Mostre risco e readiness antes da ação, não apenas depois do erro.",
      "Mantenha linguagem de comunidade: protocolo, operadores, builders, dispositivos e peers.",
    ],
    communityKicker: "Comunidade e ecossistema",
    communityTitle: "A marca deve convidar contribuição, não apenas conversão.",
    communityPlays: [
      {
        title: "Builder-ready",
        body:
          "Documentação, demos e código público devem permitir que outra pessoa rode o MVP e entenda o lifecycle de promessa.",
      },
      {
        title: "Operadores locais",
        body:
          "A comunicação deve falar com quem precisa operar em eventos, campo, feiras, campus e conectividade instável.",
      },
      {
        title: "Contribuidores de protocolo",
        body:
          "A marca deve deixar claro onde contribuir: wallet, transporte local, trust policy, journals e contratos Solana.",
      },
    ],
  },
};

const communityIcons = [Layers3, Handshake, CircuitBoard] as const;

export function BrandManualPage({ locale }: { locale: BrandLocale }) {
  const copy = brandCopy[locale];
  const homeHref = locale === "en" ? "/" : "/pt";
  const languageHref = locale === "en" ? "/pt/brand" : "/brand";

  return (
    <main className="site-shell min-h-screen bg-[#f8faf5] text-[#111a14]">
      <section className="border-b border-black/10 bg-[#0b130e] px-5 py-8 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link className="focus-ring inline-flex items-center gap-2 text-sm text-white/72 hover:text-white" href={homeHref}>
            <ArrowLeft size={16} />
            {copy.homeLabel}
          </Link>
          <div className="flex items-center gap-2">
            <Link
              className="focus-ring inline-flex h-10 items-center gap-2 border border-white/15 px-3 text-sm text-white/72 hover:border-[#b8f35a] hover:text-white"
              href={languageHref}
            >
              <Languages size={16} />
              {copy.languageLabel}
            </Link>
            <a
              className="focus-ring inline-flex h-10 items-center gap-2 bg-[#b8f35a] px-3 text-sm font-semibold text-[#052e16]"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#0b130e] px-5 pb-20 pt-10 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 border border-[#b8f35a]/40 bg-[#b8f35a]/10 px-3 py-2 text-sm font-semibold uppercase tracking-normal text-[#b8f35a]">
            <Palette size={16} />
            {copy.kicker}
          </div>
          <h1 className="mt-7 max-w-5xl text-balance text-5xl font-semibold leading-none sm:text-7xl">
            {copy.title}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/72">{copy.body}</p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#0e6f3b]">{copy.principlesLabel}</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {copy.principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <article key={principle.title} className="border border-black/10 bg-white p-6 shadow-sm">
                  <Icon className="text-[#0e6f3b]" size={28} />
                  <h2 className="mt-8 text-2xl font-semibold">{principle.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#536056]">{principle.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#ecf2e8] px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-[#0e6f3b]">{copy.visualLabel}</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">{copy.visualTitle}</h2>
            <p className="mt-5 text-base leading-8 text-[#536056]">{copy.visualBody}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {copy.swatches.map((swatch) => (
              <article key={swatch.hex} className="border border-black/10 bg-white p-4">
                <div className="h-16 border border-black/10" style={{ backgroundColor: swatch.hex }} />
                <h3 className="mt-4 text-lg font-semibold">{swatch.name}</h3>
                <p className="mt-1 font-mono text-sm text-[#536056]">{swatch.hex}</p>
                <p className="mt-3 text-sm leading-6 text-[#536056]">{swatch.usage}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="border border-[#0e6f3b]/20 bg-white p-6">
              <div className="flex items-center gap-3 text-[#0e6f3b]">
                <CheckCircle2 size={24} />
                <h2 className="text-2xl font-semibold text-[#111a14]">{copy.allowedLabel}</h2>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {copy.allowedWords.map((word) => (
                  <span key={word} className="border border-[#0e6f3b]/18 bg-[#dff7e8] px-3 py-2 text-sm font-semibold">
                    {word}
                  </span>
                ))}
              </div>
            </article>
            <article className="border border-[#d94a3a]/20 bg-white p-6">
              <div className="flex items-center gap-3 text-[#d94a3a]">
                <XCircle size={24} />
                <h2 className="text-2xl font-semibold text-[#111a14]">{copy.avoidedLabel}</h2>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {copy.avoidedWords.map((word) => (
                  <span key={word} className="border border-[#d94a3a]/18 bg-[#fff1ef] px-3 py-2 text-sm font-semibold">
                    {word}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#0b130e] px-5 py-20 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="inline-flex items-center gap-2 border border-[#b8f35a]/40 bg-[#b8f35a]/10 px-3 py-2 text-sm font-semibold uppercase tracking-normal text-[#b8f35a]">
              <CircuitBoard size={16} />
              {copy.uxKicker}
            </div>
            <h2 className="mt-5 text-4xl font-semibold leading-tight">{copy.uxTitle}</h2>
            <p className="mt-5 text-base leading-8 text-white/72">{copy.uxBody}</p>
          </div>
          <div className="grid gap-3">
            {copy.uxRules.map((rule) => (
              <div key={rule} className="flex gap-4 border border-white/12 bg-white/[0.04] p-4">
                <Blocks className="mt-1 shrink-0 text-[#b8f35a]" size={18} />
                <p className="text-sm leading-7 text-white/78">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#0e6f3b]">{copy.communityKicker}</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight">{copy.communityTitle}</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {copy.communityPlays.map((play, index) => {
              const Icon = communityIcons[index] ?? Layers3;
              return (
                <article key={play.title} className="border border-black/10 bg-white p-6">
                  <Icon className={index === 0 ? "text-[#0e6f3b]" : index === 1 ? "text-[#0e9fa5]" : "text-[#b77905]"} size={28} />
                  <h3 className="mt-8 text-2xl font-semibold">{play.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#536056]">{play.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
