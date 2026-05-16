import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  CheckCircle2,
  CircuitBoard,
  ClipboardList,
  Download,
  Github,
  Globe2,
  Layers3,
  RadioTower,
  ShieldCheck,
  Users,
  WalletCards,
} from "lucide-react";

import type { Locale } from "./content";
import { androidDownloadPageUrl, githubUrl, youtubePlaylistUrl } from "./content";

export type InstitutionalPageKey = "about" | "backlog" | "technology";

interface PageCard {
  label: string;
  title: string;
  body: string;
}

interface PageSection {
  title: string;
  body: string;
  points: string[];
}

interface PageCopy {
  nav: {
    product: string;
    about: string;
    backlog: string;
    technology: string;
    brand: string;
    github: string;
    language: string;
  };
  back: string;
  kicker: string;
  title: string;
  body: string;
  primary: string;
  secondary: string;
  visualTitle: string;
  visualItems: string[];
  cardsTitle: string;
  cards: PageCard[];
  sectionsTitle: string;
  sections: PageSection[];
  note: string;
}

const routes = {
  en: {
    home: "/",
    about: "/about",
    backlog: "/backlog",
    technology: "/technology-flows",
    brand: "/brand",
    language: {
      about: "/pt/quem-somos",
      backlog: "/pt/backlog",
      technology: "/pt/tecnologias-fluxos",
    },
  },
  pt: {
    home: "/pt",
    about: "/pt/quem-somos",
    backlog: "/pt/backlog",
    technology: "/pt/tecnologias-fluxos",
    brand: "/pt/brand",
    language: {
      about: "/about",
      backlog: "/backlog",
      technology: "/technology-flows",
    },
  },
} as const;

const copy: Record<Locale, Record<InstitutionalPageKey, PageCopy>> = {
  en: {
    about: {
      nav: {
        product: "Product",
        about: "About",
        backlog: "Backlog",
        technology: "Technology",
        brand: "Brand",
        github: "GitHub",
        language: "PT",
      },
      back: "Back to AirPay",
      kicker: "Who we are",
      title: "An open protocol effort for resilient local value exchange.",
      body:
        "AirPay is built around a narrow promise: keep local crypto settlement workflows usable during connectivity failure without pretending offline promises are final money.",
      primary: "Inspect the repository",
      secondary: "See technology",
      visualTitle: "Community surface",
      visualItems: ["Solana builders", "Wallet developers", "Local operators", "Field and event teams"],
      cardsTitle: "Operating principles",
      cards: [
        {
          label: "01",
          title: "Non-custodial by default",
          body: "Users control wallet keys and signatures. AirPay should not be framed as a custody account or stored-value product.",
        },
        {
          label: "02",
          title: "Protocol before app",
          body: "The wallet UI is the front door, but the defensible product is reserve capacity, policy, journals, claims, and settlement evidence.",
        },
        {
          label: "03",
          title: "Community-readable",
          body: "The repository, demos, and docs should help builders reproduce, audit, and extend the protocol.",
        },
      ],
      sectionsTitle: "Who AirPay serves",
      sections: [
        {
          title: "Local operators",
          body: "Events, markets, campuses, rural commerce, and field teams need continuity when mobile networks fail.",
          points: ["Operate through unstable connectivity", "Sync when a device reconnects", "Keep risk visible before handoff"],
        },
        {
          title: "Protocol contributors",
          body: "Builders can improve wallet UX, transport, trust policy, journals, backend recovery, and Solana contracts.",
          points: ["Public monorepo", "Devnet MVP evidence", "Contribution areas mapped by module"],
        },
      ],
      note: "AirPay is a devnet MVP and protocol project. Public copy should stay precise, conservative, and inspectable.",
    },
    backlog: {
      nav: {
        product: "Product",
        about: "About",
        backlog: "Backlog",
        technology: "Technology",
        brand: "Brand",
        github: "GitHub",
        language: "PT",
      },
      back: "Back to AirPay",
      kicker: "Public backlog",
      title: "A transparent roadmap without pretending Mainnet Beta is already live.",
      body:
        "The backlog separates what is working today, what needs controlled validation next, and what belongs to the ecosystem phase.",
      primary: "Open GitHub",
      secondary: "View demos",
      visualTitle: "Now / next / later",
      visualItems: ["Devnet polish", "Controlled Mainnet Beta", "Protocol SDKs", "Risk and reputation expansion"],
      cardsTitle: "Roadmap bands",
      cards: [
        {
          label: "Now",
          title: "Devnet MVP polish",
          body: "Tighten wallet UX, proof videos, reserve policy screens, reconnect sync, and documentation.",
        },
        {
          label: "Next",
          title: "Controlled Mainnet Beta",
          body: "Limited wallets, strict reserves, monitoring, claim audit review, and operational runbooks.",
        },
        {
          label: "Later",
          title: "Ecosystem integrations",
          body: "Merchant APIs, SDKs, distributed sync, reputation modules, and external peer-to-peer assets.",
        },
      ],
      sectionsTitle: "Validation matrix",
      sections: [
        {
          title: "Product readiness",
          body: "The public checklist focuses on user-visible behavior, not launch claims.",
          points: ["Guided onboarding", "Local discovery states", "Readable risk prompts"],
        },
        {
          title: "Protocol readiness",
          body: "Mainnet movement depends on policy, audit, monitoring, and clear operating limits.",
          points: ["Reserve capacity tuning", "Claim lifecycle review", "Solana program audit trail"],
        },
      ],
      note: "The backlog is public direction, not a delivery promise or a mainnet-live claim.",
    },
    technology: {
      nav: {
        product: "Product",
        about: "About",
        backlog: "Backlog",
        technology: "Technology",
        brand: "Brand",
        github: "GitHub",
        language: "PT",
      },
      back: "Back to AirPay",
      kicker: "Technologies and flows",
      title: "The system map behind offline promises and deferred clearing.",
      body:
        "AirPay combines a React Native wallet, local NFC/BLE discovery, shared TypeScript protocol logic, FastAPI sync services, and a native Solana program.",
      primary: "Inspect code",
      secondary: "Download APK",
      visualTitle: "Protocol path",
      visualItems: ["Wallet signs", "Local transport carries", "Backend syncs", "Solana records"],
      cardsTitle: "Architecture layers",
      cards: [
        {
          label: "Wallet",
          title: "React Native Android",
          body: "Local profile, mnemonic wallet, signing, readiness, QR, NFC/BLE state, and guided onboarding.",
        },
        {
          label: "Protocol",
          title: "Shared TypeScript rules",
          body: "Canonical payloads, policy checks, reserve limits, risk snapshots, and journal evidence.",
        },
        {
          label: "Chain",
          title: "Native Solana program",
          body: "Wallet profiles, claims, reserves, metadata, settlement batches, and penalty records through compact native instructions.",
        },
      ],
      sectionsTitle: "Core flows",
      sections: [
        {
          title: "Online path",
          body: "When connectivity exists, the wallet can submit directly and sync operational state.",
          points: ["User-controlled signing", "Backend provisioning", "Solana settlement record"],
        },
        {
          title: "Offline promise path",
          body: "When isolated, the sender creates a bounded signed promise with evidence for later clearing.",
          points: ["Reserve capacity gate", "Local trust policy", "Reconnect claim lifecycle"],
        },
      ],
      note: "The technical page should make settlement assumptions explicit: offline creation is not final offline settlement.",
    },
  },
  pt: {
    about: {
      nav: {
        product: "Produto",
        about: "Quem somos",
        backlog: "Backlog",
        technology: "Tecnologias",
        brand: "Marca",
        github: "GitHub",
        language: "EN",
      },
      back: "Voltar ao AirPay",
      kicker: "Quem somos",
      title: "Um esforço de protocolo aberto para troca local de valor com resiliência.",
      body:
        "AirPay nasce de uma promessa estreita: manter fluxos locais de liquidação cripto utilizáveis durante falhas de conectividade sem fingir que promessas offline são dinheiro final.",
      primary: "Inspecionar repositório",
      secondary: "Ver tecnologia",
      visualTitle: "Superfície de comunidade",
      visualItems: ["Builders Solana", "Devs de wallet", "Operadores locais", "Times de campo e eventos"],
      cardsTitle: "Princípios de operação",
      cards: [
        {
          label: "01",
          title: "Non-custodial por padrão",
          body: "Usuários controlam chaves e assinaturas. AirPay não deve parecer conta de custódia nem produto de valor armazenado.",
        },
        {
          label: "02",
          title: "Protocolo antes do app",
          body: "A wallet é a porta de entrada, mas o produto defensável é capacidade de reserva, policy, journals, claims e evidência de liquidação.",
        },
        {
          label: "03",
          title: "Legível para a comunidade",
          body: "Repositório, demos e documentação devem ajudar builders a reproduzir, auditar e estender o protocolo.",
        },
      ],
      sectionsTitle: "Para quem o AirPay existe",
      sections: [
        {
          title: "Operadores locais",
          body: "Eventos, feiras, campus, comércio rural e equipes em campo precisam continuar operando quando a rede móvel falha.",
          points: ["Operar com conectividade instável", "Sincronizar ao reconectar", "Mostrar risco antes da entrega"],
        },
        {
          title: "Contribuidores de protocolo",
          body: "Builders podem melhorar UX da wallet, transporte local, trust policy, journals, recuperação backend e contratos Solana.",
          points: ["Monorepo público", "Evidência do MVP devnet", "Áreas de contribuição por módulo"],
        },
      ],
      note: "AirPay é um MVP devnet e projeto de protocolo. A comunicação pública deve ser precisa, conservadora e auditável.",
    },
    backlog: {
      nav: {
        product: "Produto",
        about: "Quem somos",
        backlog: "Backlog",
        technology: "Tecnologias",
        brand: "Marca",
        github: "GitHub",
        language: "EN",
      },
      back: "Voltar ao AirPay",
      kicker: "Backlog público",
      title: "Um roadmap transparente sem fingir que a Mainnet Beta já está live.",
      body:
        "O backlog separa o que funciona hoje, o que precisa de validação controlada e o que pertence à fase de ecossistema.",
      primary: "Abrir GitHub",
      secondary: "Ver demos",
      visualTitle: "Agora / próximo / depois",
      visualItems: ["Polish devnet", "Mainnet Beta controlada", "SDKs de protocolo", "Expansão de risco e reputação"],
      cardsTitle: "Bandas do roadmap",
      cards: [
        {
          label: "Agora",
          title: "Polish do MVP devnet",
          body: "Ajustar UX da wallet, vídeos de prova, telas de reserva, sync ao reconectar e documentação.",
        },
        {
          label: "Próximo",
          title: "Mainnet Beta controlada",
          body: "Wallets limitadas, reservas estritas, monitoramento, revisão de claims e runbooks operacionais.",
        },
        {
          label: "Depois",
          title: "Integrações de ecossistema",
          body: "APIs para merchants, SDKs, sync distribuído, reputação e ativos peer-to-peer externos.",
        },
      ],
      sectionsTitle: "Matriz de validação",
      sections: [
        {
          title: "Prontidão de produto",
          body: "A checklist pública foca comportamento visível ao usuário, não claims de lançamento.",
          points: ["Onboarding guiado", "Estados de descoberta local", "Prompts de risco legíveis"],
        },
        {
          title: "Prontidão de protocolo",
          body: "Qualquer passo para mainnet depende de policy, auditoria, monitoramento e limites operacionais claros.",
          points: ["Ajuste de capacidade de reserva", "Revisão do ciclo de claim", "Trilha de auditoria Solana"],
        },
      ],
      note: "O backlog é direção pública, não promessa de entrega nem claim de mainnet live.",
    },
    technology: {
      nav: {
        product: "Produto",
        about: "Quem somos",
        backlog: "Backlog",
        technology: "Tecnologias",
        brand: "Marca",
        github: "GitHub",
        language: "EN",
      },
      back: "Voltar ao AirPay",
      kicker: "Tecnologias e fluxos",
      title: "O mapa do sistema por trás de promessas offline e clearing diferido.",
      body:
        "AirPay combina wallet React Native, descoberta local NFC/BLE, regras compartilhadas em TypeScript, serviços FastAPI de sync e um programa Solana nativo.",
      primary: "Inspecionar código",
      secondary: "Baixar APK",
      visualTitle: "Caminho do protocolo",
      visualItems: ["Wallet assina", "Transporte local carrega", "Backend sincroniza", "Solana registra"],
      cardsTitle: "Camadas de arquitetura",
      cards: [
        {
          label: "Wallet",
          title: "React Native Android",
          body: "Perfil local, wallet mnemônica, assinatura, readiness, QR, estado NFC/BLE e onboarding guiado.",
        },
        {
          label: "Protocolo",
          title: "Regras TypeScript",
          body: "Payloads canônicos, policy checks, limites de reserva, snapshots de risco e evidência em journal.",
        },
        {
          label: "Chain",
          title: "Programa Solana nativo",
          body: "Perfis de wallet, claims, reservas, metadados, lotes de settlement e registros de penalidade por instruções nativas compactas.",
        },
      ],
      sectionsTitle: "Fluxos centrais",
      sections: [
        {
          title: "Rota online",
          body: "Quando há conectividade, a wallet pode submeter diretamente e sincronizar estado operacional.",
          points: ["Assinatura controlada pelo usuário", "Provisionamento backend", "Registro de liquidação Solana"],
        },
        {
          title: "Rota de promessa offline",
          body: "Quando há isolamento, o sender cria uma promessa assinada limitada e com evidência para clearing posterior.",
          points: ["Gate por capacidade de reserva", "Trust policy local", "Ciclo de claim ao reconectar"],
        },
      ],
      note: "A página técnica deve deixar a premissa explícita: criação offline não é liquidação final offline.",
    },
  },
};

const cardIcons = [ShieldCheck, WalletCards, Users] as const;
const sectionIcons = [RadioTower, CircuitBoard] as const;

export function InstitutionalPage({ locale, page }: { locale: Locale; page: InstitutionalPageKey }) {
  const pageCopy = copy[locale][page];
  const pageRoutes = routes[locale];
  const downloadHref = locale === "en" ? androidDownloadPageUrl : "/pt/download/android";
  const secondaryHref = page === "technology" ? downloadHref : page === "backlog" ? youtubePlaylistUrl : pageRoutes.technology;
  const secondaryExternal = page === "backlog";

  return (
    <main className="site-shell min-h-screen bg-[#f8faf5] text-[#111a14]">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f8faf5]/92 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link className="focus-ring inline-flex items-center gap-3" href={pageRoutes.home}>
            <span className="grid size-8 place-items-center bg-[#0e6f3b] text-sm font-semibold text-white">A</span>
            <span className="text-sm font-semibold uppercase tracking-normal">AirPay</span>
          </Link>
          <div className="hidden items-center gap-6 text-sm text-[#536056] lg:flex">
            <Link className="focus-ring hover:text-[#0e6f3b]" href={pageRoutes.home}>{pageCopy.nav.product}</Link>
            <Link className="focus-ring hover:text-[#0e6f3b]" href={pageRoutes.about}>{pageCopy.nav.about}</Link>
            <Link className="focus-ring hover:text-[#0e6f3b]" href={pageRoutes.backlog}>{pageCopy.nav.backlog}</Link>
            <Link className="focus-ring hover:text-[#0e6f3b]" href={pageRoutes.technology}>{pageCopy.nav.technology}</Link>
            <Link className="focus-ring hover:text-[#0e6f3b]" href={pageRoutes.brand}>{pageCopy.nav.brand}</Link>
          </div>
          <div className="flex items-center gap-2">
            <Link
              className="focus-ring inline-flex h-10 items-center gap-2 border border-black/10 px-3 text-sm text-[#536056] hover:border-[#0e6f3b] hover:text-[#0e6f3b]"
              href={pageRoutes.language[page]}
            >
              <Globe2 size={16} />
              {pageCopy.nav.language}
            </Link>
            <a
              className="focus-ring hidden h-10 items-center gap-2 bg-[#0b130e] px-3 text-sm font-semibold text-white hover:bg-[#0e6f3b] sm:inline-flex"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} />
              {pageCopy.nav.github}
            </a>
          </div>
        </nav>
      </header>

      <section className="bg-[#0b130e] px-5 py-20 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="reveal-up">
            <Link className="focus-ring mb-8 inline-flex items-center gap-2 text-sm text-white/64 hover:text-white" href={pageRoutes.home}>
              <ArrowLeft size={16} />
              {pageCopy.back}
            </Link>
            <p className="text-sm font-semibold uppercase tracking-normal text-[#b8f35a]">{pageCopy.kicker}</p>
            <h1 className="mt-5 text-balance text-5xl font-semibold leading-none sm:text-7xl">{pageCopy.title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-white/72">{pageCopy.body}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="focus-ring inline-flex h-12 items-center justify-center gap-2 bg-[#b8f35a] px-5 font-semibold text-[#052e16] hover:bg-white" href={githubUrl} target="_blank" rel="noreferrer">
                <Github size={18} />
                {pageCopy.primary}
              </a>
              {secondaryExternal ? (
                <a
                  className="focus-ring inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white hover:border-[#37d6ca] hover:bg-white/10"
                  href={secondaryHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ArrowRight size={18} />
                  {pageCopy.secondary}
                </a>
              ) : (
                <Link className="focus-ring inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white hover:border-[#37d6ca] hover:bg-white/10" href={secondaryHref}>
                  {page === "technology" ? <Download size={18} /> : <ArrowRight size={18} />}
                  {pageCopy.secondary}
                </Link>
              )}
            </div>
          </div>

          <div className="reveal-up border border-white/12 bg-white/[0.04] p-6 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold uppercase tracking-normal text-[#b8f35a]">{pageCopy.visualTitle}</p>
              <Layers3 className="text-[#37d6ca]" size={24} />
            </div>
            <div className="mt-8 grid gap-3">
              {pageCopy.visualItems.map((item, index) => (
                <div key={item} className="flex items-center gap-4 border border-white/10 bg-[#071009] p-4">
                  <span className="grid size-9 place-items-center bg-[#b8f35a] text-sm font-semibold text-[#052e16]">
                    {index + 1}
                  </span>
                  <span className="text-sm leading-6 text-white/78">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#0e6f3b]">{pageCopy.cardsTitle}</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {pageCopy.cards.map((card, index) => {
              const Icon = cardIcons[index] ?? Blocks;
              return (
                <article key={card.title} className="reveal-up border border-black/10 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="text-[#0e6f3b]" size={28} />
                    <span className="text-sm font-semibold uppercase tracking-normal text-[#b77905]">{card.label}</span>
                  </div>
                  <h2 className="mt-8 text-2xl font-semibold">{card.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#536056]">{card.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#ecf2e8] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#0e6f3b]">{pageCopy.sectionsTitle}</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {pageCopy.sections.map((section, index) => {
              const Icon = sectionIcons[index] ?? CheckCircle2;
              return (
                <article key={section.title} className="border border-black/10 bg-white p-6">
                  <Icon className="text-[#0e9fa5]" size={28} />
                  <h2 className="mt-7 text-3xl font-semibold">{section.title}</h2>
                  <p className="mt-4 text-base leading-8 text-[#536056]">{section.body}</p>
                  <ul className="mt-7 grid gap-3">
                    {section.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 text-sm text-[#111a14]">
                        <CheckCircle2 className="shrink-0 text-[#0e6f3b]" size={18} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <p className="mt-8 border border-[#b77905]/25 bg-[#fff8e8] p-5 text-sm leading-7 text-[#6b4a05]">{pageCopy.note}</p>
        </div>
      </section>
    </main>
  );
}
