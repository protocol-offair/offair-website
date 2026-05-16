import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Ban,
  CheckCircle2,
  CircleAlert,
  Clock,
  FileCheck2,
  Github,
  Globe2,
  Handshake,
  Layers3,
  LockKeyhole,
  RadioTower,
  ShieldCheck,
  Siren,
  WalletCards,
  WifiOff,
} from "lucide-react";

import { AirPayLogo } from "./AirPayLogo";
import type { Locale } from "./content";
import { githubUrl } from "./content";

type DecisionTone = "allow" | "warn" | "block";

interface SimpleItem {
  title: string;
  body: string;
}

interface IconItem extends SimpleItem {
  icon: LucideIcon;
}

interface SignalItem {
  signal: string;
  meaning: string;
}

interface DecisionItem {
  label: string;
  title: string;
  body: string;
  tone: DecisionTone;
}

interface TierItem {
  name: string;
  limit: string;
  body: string;
}

interface RiskPageCopy {
  nav: {
    product: string;
    about: string;
    support: string;
    backlog: string;
    technology: string;
    brand: string;
    github: string;
    language: string;
  };
  routes: {
    home: string;
    about: string;
    support: string;
    backlog: string;
    technology: string;
    brand: string;
    language: string;
  };
  back: string;
  hero: {
    kicker: string;
    title: string;
    body: string;
    primary: string;
    secondary: string;
    statement: string;
    chips: string[];
  };
  analogy: {
    kicker: string;
    title: string;
    body: string;
    exampleTitle: string;
    exampleBody: string;
  };
  score: {
    kicker: string;
    title: string;
    body: string;
    scale: Array<{ label: string; value: string; body: string }>;
  };
  signals: {
    title: string;
    body: string;
    items: SignalItem[];
  };
  decisions: {
    title: string;
    body: string;
    items: DecisionItem[];
  };
  cases: {
    title: string;
    body: string;
    items: IconItem[];
  };
  policies: {
    title: string;
    body: string;
    items: IconItem[];
  };
  identityHardening: {
    title: string;
    body: string;
    items: IconItem[];
  };
  technical: {
    title: string;
    body: string;
    items: IconItem[];
  };
  tiers: {
    title: string;
    body: string;
    note: string;
    items: TierItem[];
  };
  layers: {
    title: string;
    body: string;
    items: IconItem[];
  };
  guardrails: {
    title: string;
    body: string;
    items: string[];
  };
  context: {
    title: string;
    body: string;
    links: Array<{ label: string; body: string; href: string }>;
  };
  cta: {
    title: string;
    body: string;
    primary: string;
    secondary: string;
  };
}

const copy: Record<Locale, RiskPageCopy> = {
  en: {
    nav: {
      product: "Product",
      about: "About",
      support: "Support",
      backlog: "Backlog",
      technology: "Technology",
      brand: "Brand",
      github: "GitHub",
      language: "PT",
    },
    routes: {
      home: "/",
      about: "/about",
      support: "/support",
      backlog: "/backlog",
      technology: "/technology-flows",
      brand: "/brand",
      language: "/pt/risco-policies",
    },
    back: "Back to AirPay",
    hero: {
      kicker: "Risk system and policies",
      title: "AirPay's trust layer for offline promises.",
      body:
        "AirPay lets people create bounded offline payment promises, but it does not assume every device, wallet, or counterparty is safe. Score, trust, blocklists, quarantine, and policy limits work together like an immune system for local settlement.",
      primary: "How the decision works",
      secondary: "See technology flows",
      statement: "Trust is earned, risk is bounded, settlement is verified after reconnect.",
      chips: ["local trust", "wallet lineage", "risk score", "on-chain blocklist"],
    },
    analogy: {
      kicker: "Simple analogy",
      title: "Think of a neighborhood tab, not a magic offline bank.",
      body:
        "In the US, imagine a local diner, campus pop-up, or farmers market that lets known customers keep a small tab. People who come back and pay cleanly can get more flexibility. A stranger with inconsistent behavior gets a smaller limit or a warning.",
      exampleTitle: "The digital check idea",
      exampleBody:
        "An AirPay offline promise behaves more like a signed digital check than instant final cash. The promise is created locally, then synchronized, claimed, and settled when connectivity returns.",
    },
    score: {
      kicker: "What is score?",
      title: "A practical trust note from 0 to 100.",
      body:
        "The score is not a moral judgment. It is an operational risk signal used by the app and protocol policy before an offline promise is accepted.",
      scale: [
        { label: "High trust", value: "80-100", body: "Clean history, settled promises, low pending exposure, and predictable reconnect behavior." },
        { label: "New or unknown", value: "~50", body: "Usable with tighter limits because the device has not yet built enough local evidence." },
        { label: "High risk", value: "0-30", body: "Suspicious, inconsistent, blocked, or quarantined behavior can prevent offline promises." },
      ],
    },
    signals: {
      title: "What AirPay observes",
      body:
        "The app looks for behavior that matters when there is no live server approval. Good evidence increases confidence. Unsettled or inconsistent evidence lowers it.",
      items: [
        { signal: "Long time offline", meaning: "More uncertainty because recent state cannot be verified." },
        { signal: "Many pending promises", meaning: "Higher exposure before clearing." },
        { signal: "Inconsistent local history", meaning: "Potential replay, tampering, or broken journal state." },
        { signal: "Settled payments", meaning: "Trust improves when promises are reconciled cleanly." },
        { signal: "Clean sessions", meaning: "Healthy sync and device behavior reduce friction." },
        { signal: "Rejected claims", meaning: "Risk rises when clearing fails or evidence is disputed." },
      ],
    },
    decisions: {
      title: "Before an offline payment, the app asks one question.",
      body: "Does this device and counterparty look safe enough for the requested offline amount?",
      items: [
        {
          label: "allow",
          title: "Proceed normally",
          body: "The score, policy, amount, reserve, and local evidence are within the expected risk range.",
          tone: "allow",
        },
        {
          label: "warn",
          title: "Show a visible warning",
          body: "The user can continue only after understanding why the promise is riskier than usual.",
          tone: "warn",
        },
        {
          label: "block",
          title: "Stop the operation",
          body: "The promise is above limit, the wallet is blocked, or the risk evidence is too weak.",
          tone: "block",
        },
      ],
    },
    cases: {
      title: "Practical US examples",
      body: "The exact language changes by culture, but the safety logic is the same: keep small local commerce usable while limiting abuse.",
      items: [
        {
          icon: BadgeCheck,
          title: "Campus seller with clean history",
          body:
            "A student has used AirPay at club events for months, syncs often, and has no rejected claims. The app can allow a faster flow with a higher local limit.",
        },
        {
          icon: CircleAlert,
          title: "Pop-up booth with a suspicious device",
          body:
            "A device returns after weeks offline with many pending promises. The app lowers the limit, shows a warning, or refuses the offline path.",
        },
        {
          icon: Ban,
          title: "Compromised wallet",
          body:
            "If evidence points to a stolen wallet or fraud pattern, a local block can protect one user and an on-chain block can protect the protocol.",
        },
      ],
    },
    policies: {
      title: "Local trust, blocklists, and quarantine",
      body:
        "AirPay separates mild doubt from serious protocol risk. Not every suspicious signal needs a global ban.",
      items: [
        {
          icon: Handshake,
          title: "Local trust",
          body:
            "Your phone can remember that you have traded cleanly with a person before. This local reputation can work even before a central service is reachable.",
        },
        {
          icon: Ban,
          title: "Two blocklist levels",
          body:
            "A local blocklist says your app no longer trusts a wallet. The global protocol layer now uses a Merkle Root plus compact historical events instead of storing every wallet in one on-chain array.",
        },
        {
          icon: Siren,
          title: "Quarantine",
          body:
            "Quarantine is a pause state. If the backend sees altered app state, high exposure, or unusual behavior, it can stop offline budget and limit synchronization until the risk is reviewed.",
        },
      ],
    },
    identityHardening: {
      title: "Identity continuity without raw device tracking",
      body:
        "AirPay no longer treats a fresh wallet as a completely fresh reputation. The app derives a private Device Reputation Anchor from salted local signals, then uses wallet lineage, cooldowns, and trust ceilings to make disposable-wallet abuse harder.",
      items: [
        {
          icon: LockKeyhole,
          title: "Device Reputation Anchor",
          body:
            "The app mixes local installation salt, device capability signals, policy epoch, and strong hashing. Raw MAC addresses, serials, Android IDs, and human identity data are not stored.",
        },
        {
          icon: WalletCards,
          title: "Wallet lineage",
          body:
            "A new wallet on the same reputation anchor inherits a risk floor, trust ceiling, cooldown state, and unresolved exposure. Creating a new wallet is no longer an instant reputation reset.",
        },
        {
          icon: ShieldCheck,
          title: "Adaptive exposure",
          body:
            "Good lineage can recover over time through clean settlements. Degraded, rooted, tampered, or reset-heavy lineage gets lower fast-offline limits or verified-only settlement.",
        },
      ],
    },
    technical: {
      title: "Blocklist Root + Historical Ledger",
      body:
        "The scalable blocklist model separates current state from historical memory. Solana stores a compact active-state commitment and append-only event pages; apps, backends, and indexers can reconstruct the active set from history.",
      items: [
        {
          icon: Layers3,
          title: "Merkle Root state",
          body:
            "The canonical active blocklist is represented by one 32-byte Merkle Root, an epoch, an update timestamp, event count, active count, authority, and accrued protocol-fee accounting.",
        },
        {
          icon: FileCheck2,
          title: "Append-only ledger",
          body:
            "LISTED and DELISTED events are written into compact history pages with wallet, action, epoch, timestamp, reason hash, admin cost, and unresolved obligation.",
        },
        {
          icon: ShieldCheck,
          title: "Proof and recovery model",
          body:
            "The program includes Merkle membership proof validation and records administrative costs so delisting can recover obligation, entry review cost, exit review cost, and the 10% risk-pool fee.",
        },
      ],
    },
    tiers: {
      title: "Trust tiers shape the fast offline limit.",
      body:
        "AirPay keeps limits in SOL, not dollars. Dollar references are only mental models for humans. The protocol stores and enforces SOL-denominated capacity.",
      note: "Current MVP policy example. Values can change as the protocol is tuned.",
      items: [
        { name: "new", limit: "~0.054 SOL", body: "Small everyday promises for a device with little history." },
        { name: "trusted", limit: "~0.215 SOL", body: "Higher fast offline capacity after clean sessions and settlement evidence." },
        { name: "high_trust", limit: "~1.073 SOL", body: "Expanded capacity for strong local and protocol reputation." },
      ],
    },
    layers: {
      title: "Three protection layers",
      body: "The risk system is not one switch. It combines local context, backend policy, and blockchain enforcement.",
      items: [
        { icon: WifiOff, title: "Local app", body: "Contextual reputation, warning screens, local blocklist, and offline amount checks." },
        { icon: RadioTower, title: "Policy backend", body: "Risk analysis, budget provisioning, quarantine, sync review, and policy distribution." },
        { icon: Layers3, title: "Blockchain", body: "Strong blocklist, replay protection, claim, settlement, burn, and auditable records." },
      ],
    },
    guardrails: {
      title: "What AirPay does not promise",
      body:
        "Clear boundaries make the product safer and easier to understand.",
      items: [
        "It does not say every offline promise is guaranteed final money.",
        "It does not remove counterparty risk.",
        "It does not need a bank-like account to create a local promise.",
        "It does not turn a risky stranger into a trusted payer just because the UI is smooth.",
      ],
    },
    context: {
      title: "Market context, without copying banks",
      body:
        "Payment systems around the world already teach users that fraud, reversal, and identity risk need explicit UX. AirPay applies that lesson to offline crypto promises while staying clear that it is not Pix, Zelle, a bank account, or a stored-value product.",
      links: [
        {
          label: "FTC payment app safety guidance",
          body: "US consumer guidance emphasizes verifying who you are paying and treating app transfers carefully.",
          href: "https://consumer.ftc.gov/articles/mobile-payment-apps-how-avoid-scam-when-you-use-one",
        },
        {
          label: "Banco Central do Brasil MED guide",
          body: "Brazilian Pix rules show how mature payment networks use formal fraud, dispute, and return procedures. AirPay uses this only as a risk-communication analogy.",
          href: "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf",
        },
      ],
    },
    cta: {
      title: "Risk-aware UX is the product boundary.",
      body:
        "AirPay is designed so offline payments stay useful for communities without hiding that deferred settlement has risk.",
      primary: "Inspect the repository",
      secondary: "Technology flows",
    },
  },
  pt: {
    nav: {
      product: "Produto",
      about: "Quem somos",
      support: "Support",
      backlog: "Backlog",
      technology: "Tecnologias",
      brand: "Marca",
      github: "GitHub",
      language: "EN",
    },
    routes: {
      home: "/pt",
      about: "/pt/quem-somos",
      support: "/pt/support",
      backlog: "/pt/backlog",
      technology: "/pt/tecnologias-fluxos",
      brand: "/pt/brand",
      language: "/risk-policies",
    },
    back: "Voltar ao AirPay",
    hero: {
      kicker: "Sistema de risco e policies",
      title: "A camada de confiança do AirPay para promessas offline.",
      body:
        "O AirPay permite criar promessas de pagamento offline com limites, mas não presume que todo dispositivo, carteira ou pessoa é confiável. Score, trust, blocklist, quarentena e policies funcionam juntos como um sistema imunológico da liquidação local.",
      primary: "Como a decisão funciona",
      secondary: "Ver fluxos técnicos",
      statement: "Confiança é construída, risco é limitado e a liquidação é verificada quando a conexão volta.",
      chips: ["trust local", "lineage de wallet", "score de risco", "blocklist on-chain"],
    },
    analogy: {
      kicker: "Analogia simples",
      title: "Pense no fiado do bairro, não em um banco offline mágico.",
      body:
        "No Brasil, imagine a mercearia do bairro, a barraca da feira ou a cantina que conhece os clientes. Quem paga certinho ganha mais flexibilidade. Quem é novo, some por muito tempo ou tem histórico estranho recebe limite menor, aviso ou bloqueio.",
      exampleTitle: "A ideia do cheque digital",
      exampleBody:
        "Uma promessa offline do AirPay se parece mais com um cheque digital assinado do que com dinheiro final instantâneo. A promessa nasce localmente, depois é sincronizada, reivindicada e liquidada quando a conexão volta.",
    },
    score: {
      kicker: "O que é score?",
      title: "Uma nota prática de confiança de 0 a 100.",
      body:
        "O score não é julgamento moral. É um sinal operacional de risco usado pelo app e pela policy do protocolo antes de aceitar uma promessa offline.",
      scale: [
        { label: "Alta confiança", value: "80-100", body: "Histórico limpo, promessas liquidadas, baixa exposição pendente e reconexão previsível." },
        { label: "Novo ou desconhecido", value: "~50", body: "Pode operar com limites menores porque o dispositivo ainda não acumulou evidência local suficiente." },
        { label: "Alto risco", value: "0-30", body: "Comportamento suspeito, inconsistente, bloqueado ou em quarentena pode impedir promessas offline." },
      ],
    },
    signals: {
      title: "O que o AirPay observa",
      body:
        "O app olha comportamentos que importam quando não existe aprovação online em tempo real. Evidência boa aumenta confiança. Evidência pendente ou inconsistente reduz.",
      items: [
        { signal: "Muito tempo offline", meaning: "Aumenta incerteza porque o estado recente não foi verificado." },
        { signal: "Muitas promessas pendentes", meaning: "Aumenta exposição antes da liquidação." },
        { signal: "Histórico local inconsistente", meaning: "Pode indicar replay, adulteração ou journal quebrado." },
        { signal: "Pagamentos liquidados", meaning: "A confiança melhora quando promessas reconciliam corretamente." },
        { signal: "Sessões limpas", meaning: "Sincronização saudável e comportamento estável reduzem atrito." },
        { signal: "Claims rejeitadas", meaning: "O risco sobe quando a liquidação falha ou a evidência é contestada." },
      ],
    },
    decisions: {
      title: "Antes de um pagamento offline, o app faz uma pergunta.",
      body: "Esse dispositivo e essa contraparte parecem seguros o suficiente para o valor offline solicitado?",
      items: [
        {
          label: "allow",
          title: "Segue normal",
          body: "Score, policy, valor, reserva e evidência local estão dentro do risco esperado.",
          tone: "allow",
        },
        {
          label: "warn",
          title: "Mostra alerta visível",
          body: "O usuário só continua depois de entender por que a promessa está mais arriscada do que o normal.",
          tone: "warn",
        },
        {
          label: "block",
          title: "Impede a operação",
          body: "A promessa passou do limite, a wallet está bloqueada ou a evidência de risco está fraca demais.",
          tone: "block",
        },
      ],
    },
    cases: {
      title: "Casos práticos no Brasil",
      body: "A linguagem muda por cultura, mas a lógica de segurança é a mesma: manter o comércio local utilizável sem liberar abuso.",
      items: [
        {
          icon: BadgeCheck,
          title: "Cliente conhecido na feira",
          body:
            "Uma pessoa compra há meses, sincroniza o app com frequência e nunca teve claim rejeitada. O AirPay pode permitir fluxo rápido e limite local maior.",
        },
        {
          icon: CircleAlert,
          title: "Celular que sumiu por semanas",
          body:
            "Um aparelho volta depois de muitos dias offline com várias promessas pendentes. O app reduz limite, mostra aviso ou recusa o modo offline.",
        },
        {
          icon: Ban,
          title: "Carteira roubada ou comportamento de golpe",
          body:
            "Se a evidência aponta fraude, roubo de wallet ou dispositivo comprometido, o bloqueio local protege uma pessoa e o bloqueio on-chain protege o protocolo.",
        },
      ],
    },
    policies: {
      title: "Trust local, blocklist e quarentena",
      body:
        "O AirPay separa dúvida leve de risco sério de protocolo. Nem todo sinal suspeito precisa virar banimento global.",
      items: [
        {
          icon: Handshake,
          title: "Trust local",
          body:
            "Seu celular pode lembrar que você já negociou com alguém várias vezes sem problema. Essa reputação local ajuda mesmo antes de um servidor central estar disponível.",
        },
        {
          icon: Ban,
          title: "Dois níveis de blocklist",
          body:
            "A blocklist local diz que o seu app não confia mais naquela wallet. A camada global do protocolo agora usa Merkle Root mais eventos históricos compactos em vez de guardar toda wallet em um array on-chain.",
        },
        {
          icon: Siren,
          title: "Quarentena",
          body:
            "Quarentena é um estado de pausa. Se o backend perceber app alterado, exposição alta ou comportamento estranho, ele pode travar orçamento offline e limitar sincronização até o risco ser revisto.",
        },
      ],
    },
    identityHardening: {
      title: "Continuidade de identidade sem rastrear dados brutos do aparelho",
      body:
        "O AirPay deixou de tratar wallet nova como reputação totalmente nova. O app deriva um Device Reputation Anchor privado a partir de sinais locais com salt, depois usa lineage de wallets, cooldowns e teto de confiança para dificultar abuso com carteiras descartáveis.",
      items: [
        {
          icon: LockKeyhole,
          title: "Device Reputation Anchor",
          body:
            "O app mistura salt local da instalação, sinais de capacidade do dispositivo, epoch da policy e hashing forte. MAC, serial, Android ID e dados de identidade humana não são armazenados em formato bruto.",
        },
        {
          icon: WalletCards,
          title: "Lineage de wallets",
          body:
            "Uma wallet nova no mesmo anchor herda piso de risco, teto de confiança, cooldown e exposição pendente. Criar uma nova carteira deixa de ser reset instantâneo de reputação.",
        },
        {
          icon: ShieldCheck,
          title: "Exposição adaptativa",
          body:
            "Uma lineage boa pode recuperar confiança com o tempo e liquidações limpas. Lineage degradada, rooted, adulterada ou com muitos resets recebe limite fast offline menor ou cai para verified-only.",
        },
      ],
    },
    technical: {
      title: "Blocklist Root + Historical Ledger",
      body:
        "O modelo escalável de blocklist separa estado atual de memória histórica. A Solana guarda um compromisso compacto do estado ativo e páginas de eventos append-only; apps, backends e indexadores podem reconstruir o conjunto ativo a partir do histórico.",
      items: [
        {
          icon: Layers3,
          title: "Estado por Merkle Root",
          body:
            "A blocklist ativa canônica é representada por uma Merkle Root de 32 bytes, epoch, timestamp de atualização, contador de eventos, contador ativo, autoridade e contabilidade de taxa acumulada.",
        },
        {
          icon: FileCheck2,
          title: "Ledger append-only",
          body:
            "Eventos LISTED e DELISTED são escritos em páginas históricas compactas com wallet, ação, epoch, timestamp, hash do motivo, custo administrativo e obrigação pendente.",
        },
        {
          icon: ShieldCheck,
          title: "Prova e recuperação",
          body:
            "O programa valida prova de membership Merkle e registra custos administrativos para que o delisting recupere obrigação, custo de entrada, custo de saída e a taxa de 10% do risk pool.",
        },
      ],
    },
    tiers: {
      title: "Tiers de confiança moldam o limite fast offline.",
      body:
        "O AirPay mantém limites em SOL, não em dólar. Referências em reais ou dólares servem só como modelo mental para humanos. O protocolo armazena e aplica capacidade denominada em SOL.",
      note: "Exemplo de policy atual do MVP. Os valores podem mudar conforme o protocolo for calibrado.",
      items: [
        { name: "new", limit: "~0,054 SOL", body: "Promessas pequenas do dia a dia para um dispositivo com pouco histórico." },
        { name: "trusted", limit: "~0,215 SOL", body: "Capacidade fast offline maior após sessões limpas e evidência de liquidação." },
        { name: "high_trust", limit: "~1,073 SOL", body: "Capacidade ampliada para reputação local e de protocolo mais forte." },
      ],
    },
    layers: {
      title: "Três camadas de proteção",
      body: "O sistema de risco não é uma chave única. Ele combina contexto local, policy de backend e enforcement em blockchain.",
      items: [
        { icon: WifiOff, title: "App local", body: "Reputação contextual, telas de alerta, blocklist local e checagem de valor offline." },
        { icon: RadioTower, title: "Backend de policy", body: "Análise de risco, orçamento offline, quarentena, revisão de sync e distribuição de regras." },
        { icon: Layers3, title: "Blockchain", body: "Blocklist forte, replay protection, claim, settlement, burn e registros auditáveis." },
      ],
    },
    guardrails: {
      title: "O que o AirPay não promete",
      body:
        "Limites claros deixam o produto mais seguro e mais fácil de entender.",
      items: [
        "Não diz que toda promessa offline é dinheiro final garantido.",
        "Não elimina risco entre pessoas.",
        "Não precisa de conta bancária para criar uma promessa local.",
        "Não transforma um desconhecido arriscado em pagador confiável só porque a interface é bonita.",
      ],
    },
    context: {
      title: "Contexto de mercado, sem copiar bancos",
      body:
        "Sistemas de pagamento já educam usuários sobre fraude, contestação e cuidado com destinatário. O AirPay aplica essa lição às promessas cripto offline, deixando claro que não é Pix, banco, conta digital nem produto de valor armazenado.",
      links: [
        {
          label: "Guia MED do Banco Central",
          body: "O Pix mostra como redes maduras tratam fraude, contestação e devolução com procedimentos formais. Aqui isso entra apenas como analogia de comunicação de risco.",
          href: "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf",
        },
        {
          label: "Orientação da FTC sobre apps de pagamento",
          body: "Nos EUA, a comunicação pública reforça a importância de verificar quem recebe dinheiro e tratar transferências com cautela.",
          href: "https://consumer.ftc.gov/articles/mobile-payment-apps-how-avoid-scam-when-you-use-one",
        },
      ],
    },
    cta: {
      title: "UX com risco visível é parte do produto.",
      body:
        "O AirPay foi desenhado para manter pagamentos offline úteis para comunidades sem esconder que liquidação posterior envolve risco.",
      primary: "Inspecionar repositório",
      secondary: "Fluxos técnicos",
    },
  },
};

function Header({ page }: { page: RiskPageCopy }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f8faf5]/92 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href={page.routes.home} className="focus-ring group inline-flex items-center">
          <AirPayLogo className="h-12 w-28 transition-transform group-hover:scale-105" />
        </Link>
        <div className="hidden items-center gap-6 text-sm text-[#566154] lg:flex">
          <Link className="transition hover:text-[#101810]" href={page.routes.home}>{page.nav.product}</Link>
          <Link className="transition hover:text-[#101810]" href={page.routes.about}>{page.nav.about}</Link>
          <Link className="transition hover:text-[#101810]" href={page.routes.support}>{page.nav.support}</Link>
          <Link className="transition hover:text-[#101810]" href={page.routes.backlog}>{page.nav.backlog}</Link>
          <Link className="transition hover:text-[#101810]" href={page.routes.technology}>{page.nav.technology}</Link>
          <Link className="transition hover:text-[#101810]" href={page.routes.brand}>{page.nav.brand}</Link>
        </div>
        <div className="flex items-center gap-2">
          <Link
            className="focus-ring inline-flex h-10 items-center gap-2 border border-black/10 bg-white/70 px-3 text-sm text-[#354033] transition hover:border-[#8adf3f]"
            href={page.routes.language}
          >
            <Globe2 size={16} />
            {page.nav.language}
          </Link>
          <a
            className="focus-ring inline-flex h-10 items-center gap-2 bg-[#101810] px-3 text-sm font-semibold text-white transition hover:bg-[#253225]"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} />
            <span className="hidden sm:inline">{page.nav.github}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

function SectionHeading({ kicker, title, body }: { kicker?: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl">
      {kicker ? <p className="text-sm font-semibold uppercase tracking-normal text-[#4b8f2f]">{kicker}</p> : null}
      <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight text-[#111a14] sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-[#566154] sm:text-lg">{body}</p>
    </div>
  );
}

function toneClasses(tone: DecisionTone) {
  if (tone === "allow") {
    return "border-[#6fbd3f]/35 bg-[#eefbe7] text-[#24510d]";
  }

  if (tone === "warn") {
    return "border-[#e5a61b]/40 bg-[#fff7df] text-[#704700]";
  }

  return "border-[#e16969]/40 bg-[#fff0f0] text-[#7b1f1f]";
}

function IconGrid({ items }: { items: IconItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="rounded-[8px] border border-black/10 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#8adf3f]/70 hover:shadow-lg hover:shadow-[#1d2a1a]/10">
          <div className="flex size-11 items-center justify-center rounded-full border border-[#8adf3f]/45 bg-[#f0fbe9] text-[#3c7f24]">
            <item.icon size={20} />
          </div>
          <h3 className="mt-6 text-xl font-semibold text-[#111a14]">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-[#566154]">{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function RiskPolicyPage({ locale }: { locale: Locale }) {
  const page = copy[locale];

  return (
    <main className="min-h-screen bg-[#f8faf5] text-[#111a14]">
      <Header page={page} />

      <section className="relative overflow-hidden border-b border-black/10 px-5 py-20 sm:px-8 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(138,223,63,0.22),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(55,214,202,0.18),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Link href={page.routes.home} className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-[#4b5b44] transition hover:text-[#111a14]">
              <ArrowLeft size={16} />
              {page.back}
            </Link>
            <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#8adf3f]/55 bg-white/80 px-3 py-2 text-sm font-semibold text-[#3c7f24]">
              <ShieldCheck size={16} />
              {page.hero.kicker}
            </div>
            <h1 className="mt-7 text-balance text-5xl font-semibold leading-[0.98] text-[#111a14] sm:text-7xl lg:text-8xl">
              {page.hero.title}
            </h1>
            <p className="mt-7 max-w-3xl text-balance text-lg leading-9 text-[#4d5a49] sm:text-2xl">{page.hero.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#decision"
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 bg-[#111a14] px-5 font-semibold text-white transition hover:bg-[#2a3a28]"
              >
                {page.hero.primary}
                <ArrowRight size={18} />
              </a>
              <Link
                href={page.routes.technology}
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 border border-black/10 bg-white/80 px-5 font-semibold text-[#111a14] transition hover:border-[#8adf3f]"
              >
                {page.hero.secondary}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="rounded-[8px] border border-black/10 bg-[#111a14] p-5 text-white shadow-2xl shadow-[#111a14]/20">
            <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-[#b8f35a]">risk decision</p>
                  <p className="mt-2 text-3xl font-semibold">allow / warn / block</p>
                </div>
                <div className="flex size-14 items-center justify-center rounded-full bg-[#b8f35a] text-[#111a14]">
                  <LockKeyhole size={24} />
                </div>
              </div>
              <p className="mt-7 text-lg leading-8 text-[#dce8d6]">{page.hero.statement}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {page.hero.chips.map((chip) => (
                  <div key={chip} className="rounded-[8px] border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-[#edf7e6]">
                    {chip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading kicker={page.analogy.kicker} title={page.analogy.title} body={page.analogy.body} />
          <article className="rounded-[8px] border border-black/10 bg-white p-7 shadow-sm">
            <div className="flex size-12 items-center justify-center rounded-full border border-[#37d6ca]/35 bg-[#eefdfb] text-[#168980]">
              <FileCheck2 size={22} />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-[#111a14]">{page.analogy.exampleTitle}</h3>
            <p className="mt-4 text-base leading-8 text-[#566154]">{page.analogy.exampleBody}</p>
          </article>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker={page.score.kicker} title={page.score.title} body={page.score.body} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {page.score.scale.map((item) => (
              <article key={item.label} className="rounded-[8px] border border-black/10 bg-[#f8faf5] p-6">
                <p className="text-sm font-semibold uppercase tracking-normal text-[#4b8f2f]">{item.label}</p>
                <p className="mt-4 text-4xl font-semibold text-[#111a14]">{item.value}</p>
                <p className="mt-4 text-sm leading-7 text-[#566154]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading title={page.signals.title} body={page.signals.body} />
          <div className="overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-sm">
            {page.signals.items.map((item, index) => (
              <div key={item.signal} className="grid gap-3 border-b border-black/10 p-5 last:border-b-0 sm:grid-cols-[0.45fr_0.55fr]">
                <div className="flex items-center gap-3 font-semibold text-[#111a14]">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#f0fbe9] text-sm text-[#3c7f24]">{index + 1}</span>
                  {item.signal}
                </div>
                <p className="text-sm leading-7 text-[#566154]">{item.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="decision" className="border-y border-black/10 bg-[#111a14] px-5 py-20 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-normal text-[#b8f35a]">allow / warn / block</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight sm:text-5xl">{page.decisions.title}</h2>
            <p className="mt-5 text-base leading-8 text-[#d9e6d4] sm:text-lg">{page.decisions.body}</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {page.decisions.items.map((item) => (
              <article key={item.label} className="rounded-[8px] border border-white/10 bg-white/[0.05] p-6">
                <span className={`inline-flex rounded-full border px-3 py-1 text-sm font-semibold ${toneClasses(item.tone)}`}>{item.label}</span>
                <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#d9e6d4]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={page.cases.title} body={page.cases.body} />
          <div className="mt-10">
            <IconGrid items={page.cases.items} />
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={page.policies.title} body={page.policies.body} />
          <div className="mt-10">
            <IconGrid items={page.policies.items} />
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={page.identityHardening.title} body={page.identityHardening.body} />
          <div className="mt-10">
            <IconGrid items={page.identityHardening.items} />
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={page.technical.title} body={page.technical.body} />
          <div className="mt-10">
            <IconGrid items={page.technical.items} />
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading title={page.tiers.title} body={page.tiers.body} />
          <div>
            <div className="grid gap-4 md:grid-cols-3">
              {page.tiers.items.map((item) => (
                <article key={item.name} className="rounded-[8px] border border-black/10 bg-white p-6 shadow-sm">
                  <p className="font-mono text-sm text-[#4b8f2f]">{item.name}</p>
                  <p className="mt-4 text-3xl font-semibold text-[#111a14]">{item.limit}</p>
                  <p className="mt-4 text-sm leading-7 text-[#566154]">{item.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-4 rounded-[8px] border border-[#e5a61b]/35 bg-[#fff7df] p-4 text-sm leading-7 text-[#704700]">{page.tiers.note}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title={page.layers.title} body={page.layers.body} />
          <div className="mt-10">
            <IconGrid items={page.layers.items} />
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading title={page.guardrails.title} body={page.guardrails.body} />
          <div className="rounded-[8px] border border-black/10 bg-white p-6 shadow-sm">
            <div className="grid gap-3">
              {page.guardrails.items.map((item) => (
                <div key={item} className="flex gap-3 rounded-[8px] border border-black/10 bg-[#f8faf5] p-4 text-sm leading-7 text-[#4d5a49]">
                  <CheckCircle2 className="mt-1 shrink-0 text-[#4b8f2f]" size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#edf7e8] px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading title={page.context.title} body={page.context.body} />
          <div className="grid gap-4">
            {page.context.links.map((link) => (
              <a
                key={link.href}
                className="focus-ring group rounded-[8px] border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#8adf3f]"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="flex items-start justify-between gap-4">
                  <span>
                    <span className="font-semibold text-[#111a14]">{link.label}</span>
                    <span className="mt-2 block text-sm leading-7 text-[#566154]">{link.body}</span>
                  </span>
                  <ArrowRight className="mt-1 shrink-0 text-[#3c7f24] transition group-hover:translate-x-1" size={18} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-[8px] bg-[#111a14] p-8 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex size-12 items-center justify-center rounded-full bg-[#b8f35a] text-[#111a14]">
                <Clock size={22} />
              </div>
              <h2 className="mt-6 text-balance text-3xl font-semibold sm:text-5xl">{page.cta.title}</h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-[#dce8d6]">{page.cta.body}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 bg-[#b8f35a] px-5 font-semibold text-[#111a14] transition hover:bg-white"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                {page.cta.primary}
              </a>
              <Link
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 border border-white/15 px-5 font-semibold text-white transition hover:border-[#b8f35a]"
                href={page.routes.technology}
              >
                <WalletCards size={18} />
                {page.cta.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
