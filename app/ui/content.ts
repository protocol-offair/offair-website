export type Locale = "en" | "pt";

export interface SiteCopy {
  nav: {
    videos: string;
    whyDifferent: string;
    riskProtocol: string;
    brand: string;
    architecture: string;
    security: string;
    roadmap: string;
    github: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    colosseum: string;
    signal: string;
    metrics: Array<{ value: string; label: string }>;
  };
  videos: {
    kicker: string;
    title: string;
    body: string;
    pitchLabel: string;
    openPitch: string;
    playlist: string;
    linksTitle: string;
    links: Array<{ title: string; body: string; href: string }>;
  };
  whyDifferent: {
    kicker: string;
    title: string;
    body: string;
    columns: Array<{ label: string; title: string; body: string; points: string[] }>;
    takeaway: string;
  };
  regulatoryPosture: {
    kicker: string;
    title: string;
    body: string;
    note: string;
    items: Array<{ title: string; body: string }>;
  };
  intro: {
    kicker: string;
    title: string;
    body: string;
    items: Array<{ title: string; body: string }>;
  };
  modes: {
    title: string;
    body: string;
    online: string;
    offline: string;
    steps: string[];
  };
  cinematic: {
    kicker: string;
    title: string;
    body: string;
    chapters: Record<
      "opening" | "online" | "promise" | "transport" | "reconciliation" | "videos",
      { label: string; title: string; body: string; screenTitle: string; screenDetail: string }
    >;
    videos: Array<{ title: string; eyebrow: string; youtubeUrl: string }>;
    app: {
      dashboardTitle: string;
      dashboardBody: string;
      balanceLabel: string;
      balanceValue: string;
      trustLimitLabel: string;
      trustLimitValue: string;
      localChannelLabel: string;
      localChannelValue: string;
      reviewLabel: string;
      reviewValue: string;
      videoQueueLabel: string;
      videoStatusLabel: string;
      launchSteps: string[];
      signalStrip: string[];
      localExchange: {
        senderRole: string;
        receiverRole: string;
        senderTitle: string;
        senderDetail: string;
        receiverTitle: string;
        receiverDetail: string;
      };
      chapters: Record<
        "opening" | "online" | "promise" | "transport" | "reconciliation" | "videos",
        { status: string; metricLabel: string; metricValue: string; chips: string[] }
      >;
    };
  };
  riskProtocol: {
    kicker: string;
    title: string;
    body: string;
    items: Array<{ title: string; body: string; detail: string }>;
  };
  architecture: {
    kicker: string;
    title: string;
    body: string;
    layers: Array<{ name: string; title: string; body: string; detail: string }>;
  };
  security: {
    kicker: string;
    title: string;
    body: string;
    controls: Array<{ title: string; body: string }>;
  };
  roadmap: {
    kicker: string;
    title: string;
    body: string;
    phases: Array<{ phase: string; title: string; items: string[] }>;
  };
  cta: {
    title: string;
    body: string;
    github: string;
    colosseum: string;
    download: string;
    docs: string;
  };
  download: {
    eyebrow: string;
    title: string;
    body: string;
    apk: string;
    githubRelease: string;
    checksum: string;
    note: string;
  };
}

export const githubUrl = "https://github.com/cardozoarthur/airpay";
export const colosseumProjectUrl = "https://arena.colosseum.org/projects/explore/airpay";
export const androidDownloadPageUrl = "/download/android";
export const latestAndroidApkUrl = "/downloads/android/latest.apk";
export const latestAndroidMetadataUrl = "/downloads/android/latest.json";
export const githubLatestAndroidApkUrl =
  "https://github.com/cardozoarthur/airpay/releases/latest/download/airpay-android-latest.apk";
export const githubLatestReleaseUrl = "https://github.com/cardozoarthur/airpay/releases/latest";
export const youtubePlaylistUrl =
  "https://youtube.com/playlist?list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc";
export const youtubePitchUrl = "https://www.youtube.com/watch?v=wSlNUQv5ob0";
export const youtubePitchEmbedUrl =
  "https://www.youtube-nocookie.com/embed/wSlNUQv5ob0?rel=0&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc";

export const content: Record<Locale, SiteCopy> = {
  en: {
    nav: {
      videos: "Videos",
      whyDifferent: "Why different",
      riskProtocol: "Risk & policies",
      brand: "Brand",
      architecture: "Architecture",
      security: "Security",
      roadmap: "Mainnet beta",
      github: "GitHub",
      language: "PT",
    },
    hero: {
      eyebrow: "Devnet MVP / mainnet-ready protocol",
      title: "AirPay",
      subtitle:
        "Risk-aware deferred settlement infrastructure for bounded offline promises, reserve-backed capacity, and verifiable Solana clearing when connectivity returns.",
      primary: "View on GitHub",
      secondary: "Explore risk protocol",
      colosseum: "Explore on Colosseum",
      signal: "Offline financial continuity, risk-controlled by design.",
      metrics: [
        { value: "Devnet MVP", label: "public prototype and validation track" },
        { value: "OffAir reserve", label: "capacity-backed offline promise limits" },
        { value: "Solana audit", label: "claim, settlement, and penalty record layer" },
      ],
    },
    videos: {
      kicker: "Project videos",
      title: "Start with the AirPay pitch.",
      body:
        "Start with the investor pitch, then use the links below for real-device online, hybrid, offline promise creation, and reconnect sync evidence.",
      pitchLabel: "Investor pitch",
      openPitch: "Open pitch on YouTube",
      playlist: "Open full playlist",
      linksTitle: "More AirPay videos",
      links: [
        {
          title: "MVP tests",
          body: "Online, hybrid, offline promise creation, and reconnect sync path demonstrated on real Android devices.",
          href: "https://www.youtube.com/watch?v=kylnqN9nu8c&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "Create local profile and wallet",
          body: "Single-device onboarding flow for a local profile and mnemonic wallet creation.",
          href: "https://www.youtube.com/watch?v=NI3QQ_ovh2c&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "OffAir SOL reserve",
          body: "Where the sender funds the reserve that backs bounded offline promise capacity.",
          href: "https://www.youtube.com/watch?v=24X-so3wJB0&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "How to pay or transfer",
          body: "Send screen walkthrough up to the point available with one emulated device.",
          href: "https://www.youtube.com/watch?v=cp7oE2AvvhU&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "How to receive",
          body: "Receiver mode walkthrough and local discovery preparation.",
          href: "https://www.youtube.com/watch?v=Th6bhawKMpU&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
      ],
    },
    whyDifferent: {
      kicker: "Why AirPay is different",
      title: "Not just offline wallet transfers. A trust-aware promise protocol.",
      body:
        "AirPay is designed as a deferred-settlement payment protocol for risk-controlled offline promises. The user experience can look like a wallet, but the product boundary is economic control, verifiable evidence, and later clearing.",
      columns: [
        {
          label: "Category",
          title: "Offline wallet transfer",
          body:
            "Usually optimizes for local handoff UX and treats the offline exchange like a wallet-to-wallet payment surface.",
          points: [
            "Risk can be hidden behind the interface.",
            "Capacity may be a static app limit.",
            "Receipts can be hard to audit after reconnection.",
            "Settlement assumptions are often unclear to merchants.",
          ],
        },
        {
          label: "AirPay",
          title: "Offline promise protocol",
          body:
            "Makes the offline object explicit: a signed promise bounded by policy, reserve capacity, local trust state, and a claim lifecycle.",
          points: [
            "Exposure is gated before local exchange.",
            "OffAir reserve defines available offline capacity.",
            "Tamper-evident journals support later dispute review.",
            "Solana records claims, settlement, and penalties.",
          ],
        },
      ],
      takeaway:
        "AirPay competes on risk architecture and settlement accountability, not only on wallet UX.",
    },
    regulatoryPosture: {
      kicker: "SOL-native posture",
      title: "A protocol narrative before a digital-money narrative.",
      body:
        "AirPay starts with native SOL, self-custody, user-controlled signing, and deferred crypto settlement. That does not remove regulatory analysis, but it keeps the MVP closer to protocol infrastructure than fiat-backed stored value.",
      note:
        "AirPay should never claim there is no regulatory risk. The responsible claim is narrower: no fiat custody, no redemption promise, no issued fiat-backed asset, and no promise that an offline exchange is final settlement.",
      items: [
        {
          title: "Native blockchain asset",
          body: "The MVP uses SOL rather than USDC, USDT, BRZ, or other fiat-backed assets, avoiding an early stablecoin redemption narrative.",
        },
        {
          title: "Non-custodial signing",
          body: "Users control wallet keys and sign their own transfers or promises; AirPay is not positioned as a custody provider or stored-value product.",
        },
        {
          title: "No fiat-value promise",
          body: "The protocol does not promise fiat parity, redemption, or stored-value stability for merchants or users.",
        },
        {
          title: "Deferred crypto settlement",
          body: "The offline object is closer to a programmable digital check: a promise with explicit counterparty risk and later on-chain clearing.",
        },
      ],
    },
    intro: {
      kicker: "Why it exists",
      title: "Payments should not collapse just because the network is overloaded.",
      body:
        "AirPay combines wallet custody, local transport, cryptographic signatures, backend observability, and smart-contract settlement so merchants and users can keep operating through rural dead zones, large events, emergency outages, and unstable mobile networks without pretending offline promises are already final settlement.",
      items: [
        {
          title: "Direct when reachable",
          body: "If either side can reach the chain path, the experience converges toward direct submission and familiar instant-payment behavior.",
        },
        {
          title: "Deferred when isolated",
          body: "When both sides are offline, the sender issues a signed promise with policy limits, local risk scoring, and later reconciliation.",
        },
        {
          title: "Public by design",
          body: "The source code, mobile wallet, FastAPI service, shared protocol, and native Solana program are published as one inspectable monorepo.",
        },
      ],
    },
    modes: {
      title: "One protocol, two operating conditions.",
      body:
        "The protocol chooses the safest available route at transaction time. Connectivity unlocks direct submission; disconnection falls back to bounded promises with reserve capacity and a tamper-evident journal.",
      online: "Online route",
      offline: "Offline promise",
      steps: [
        "Wallet signs a Solana transfer or OffAir promise.",
        "Policy and capacity limits gate the transaction before handoff.",
        "NFC bootstraps the peer session and BLE carries the encrypted payload.",
        "Receipts, journals, and promise state sync when a device returns online.",
      ],
    },
    cinematic: {
      kicker: "Mobile flow",
      title: "Watch the wallet move through the protocol.",
      body:
        "A central smartphone follows the story from online payment to isolated promise, local transport, reconciliation, and video demos.",
      chapters: {
        opening: {
          label: "App launch",
          title: "The AirPay app opens before the protocol starts.",
          body: "The phone wakes up with a launch-screen moment, then the app expands into the payment flow.",
          screenTitle: "Opening AirPay",
          screenDetail: "Wallet app launching",
        },
        online: {
          label: "Online",
          title: "Direct payment when the network is reachable.",
          body: "The phone starts with a live wallet route: signed transfer intent, policy check, and immediate submission.",
          screenTitle: "Online route",
          screenDetail: "Signed SOL transfer ready for submission",
        },
        promise: {
          label: "Offline",
          title: "Bounded promise when both peers are isolated.",
          body: "The display switches to an OffAir promise with limits, identity material, and local risk context.",
          screenTitle: "OffAir promise",
          screenDetail: "Limit checked and peer receipt pending",
        },
        transport: {
          label: "Transport",
          title: "NFC starts the session, BLE carries the payload.",
          body: "The stage shifts into device-to-device exchange, showing the local handoff path without mobile data.",
          screenTitle: "Local handoff",
          screenDetail: "NFC bootstrap with BLE encrypted payload",
        },
        reconciliation: {
          label: "Sync",
          title: "Journals reconcile when connectivity returns.",
          body: "The phone returns online, syncs receipts, validates chained hashes, and prepares the settlement path.",
          screenTitle: "Reconciliation",
          screenDetail: "Journal hashes and promise state synced",
        },
        videos: {
          label: "Videos",
          title: "The phone rotates into a YouTube demo surface.",
          body: "The final chapter turns the device horizontal so demo videos can sit naturally around the product story.",
          screenTitle: "YouTube demos",
          screenDetail: "Offline payment walkthroughs",
        },
      },
      videos: [
        {
          title: "AirPay MVP demo",
          eyebrow: "MVP video",
          youtubeUrl: "https://www.youtube.com/watch?v=wSlNUQv5ob0",
        },
        {
          title: "AirPay test flow",
          eyebrow: "Test video",
          youtubeUrl: "https://www.youtube.com/watch?v=kylnqN9nu8c",
        },
        {
          title: "AirPay short demos playlist",
          eyebrow: "AirPay playlist",
          youtubeUrl: "https://www.youtube.com/playlist?list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
      ],
      app: {
        dashboardTitle: "Offline wallet",
        dashboardBody: "Every screen shows the safest route, the current limit, and the next sync action.",
        balanceLabel: "Available",
        balanceValue: "R$ 248.90",
        trustLimitLabel: "Trust limit",
        trustLimitValue: "R$ 42.00",
        localChannelLabel: "Local channel",
        localChannelValue: "NFC + BLE",
        reviewLabel: "Review",
        reviewValue: "2 receipts",
        videoQueueLabel: "Up next",
        videoStatusLabel: "Demo queue",
        launchSteps: ["Keys ready", "Policy synced", "Wallet online"],
        signalStrip: ["Signed intent", "Risk window", "Sync trail"],
        localExchange: {
          senderRole: "Sender",
          receiverRole: "Receiver",
          senderTitle: "Signed promise",
          senderDetail: "Limit and wallet identity are sealed before the local handoff.",
          receiverTitle: "Local receipt",
          receiverDetail: "The merchant returns a cryptographic receipt for later reconciliation.",
        },
        chapters: {
          opening: {
            status: "App ready",
            metricLabel: "Startup",
            metricValue: "2.4s",
            chips: ["Keys", "Policy", "Wallet"],
          },
          online: {
            status: "Direct settlement",
            metricLabel: "Route",
            metricValue: "Solana",
            chips: ["Intent", "Policy", "Submit"],
          },
          promise: {
            status: "Offline promise",
            metricLabel: "Exposure",
            metricValue: "Bounded",
            chips: ["Limit", "Identity", "Receipt"],
          },
          transport: {
            status: "Encrypted local channel",
            metricLabel: "Handoff",
            metricValue: "NFC handshake",
            chips: ["NFC handshake", "BLE payload", "Peer receipt"],
          },
          reconciliation: {
            status: "Sync recovery",
            metricLabel: "Journal",
            metricValue: "Hash chain",
            chips: ["Receipts", "Hashes", "Settlement"],
          },
          videos: {
            status: "Watch demos",
            metricLabel: "Playlist",
            metricValue: "AirPay",
            chips: ["MVP", "Tests", "Shorts"],
          },
        },
      },
    },
    riskProtocol: {
      kicker: "Risk protocol",
      title: "Offline continuity is useful only when exposure is bounded.",
      body:
        "AirPay keeps the offline path explicit: promises are created locally, constrained locally, and cleared later through a verifiable claim and settlement lifecycle.",
      items: [
        {
          title: "Reserve capacity",
          body: "The OffAir reserve establishes how much value a wallet can safely promise before reconnecting.",
          detail: "Reserve-backed capacity",
        },
        {
          title: "Local trust policy",
          body: "Device state, risk snapshots, transfer amount, and count limits are checked before the payload leaves the sender.",
          detail: "Policy before handoff",
        },
        {
          title: "Tamper-evident journals",
          body: "Chained local records make replacement, replay, gaps, and inconsistent receipts visible during reconciliation.",
          detail: "Auditable evidence",
        },
        {
          title: "Blocklist root + ledger",
          body: "Global sanctions use a 32-byte Merkle Root for active state and compact append-only LISTED/DELISTED event pages for history.",
          detail: "Scalable governance memory",
        },
      ],
    },
    architecture: {
      kicker: "System map",
      title: "A risk-aware stack instead of a central payment switch.",
      body:
        "The backend provides operational services, but it is not the source of truth for settlement. Final integrity lives in signatures, journals, claim records, and on-chain audit trails.",
      layers: [
        {
          name: "Mobile",
          title: "Android wallet and local transport",
          body: "Mnemonic custody, Solana intent signing, NFC bootstrap, BLE transfer, local journals, readiness checks, and trust prompts.",
          detail: "React Native / Expo",
        },
        {
          name: "Protocol",
          title: "Shared rules and cryptographic payloads",
          body: "Canonical hashes, policy gates, risk snapshots, wallet identity material, and offline transfer envelopes.",
          detail: "TypeScript package",
        },
        {
          name: "Backend",
          title: "Operational sync and recovery",
          body: "Device registration, policy fetch, budget provisioning, pending transaction sync, logs, risk, and reconciliation metadata.",
          detail: "FastAPI",
        },
        {
          name: "Chain",
          title: "Final settlement and audit",
          body: "Native Solana program accounts for wallet profiles, promise claims, reserves, metadata, settlement batches, and penalties.",
          detail: "Solana native",
        },
      ],
    },
    security: {
      kicker: "Risk model",
      title: "Offline payments are promises, so the system treats limits as a core product surface.",
      body:
        "AirPay does not pretend an isolated promise is already final money. It constrains exposure before exchange and makes later reconciliation verifiable.",
      controls: [
        {
          title: "Policy-bound limits",
          body: "Maximum amount, transfer count, allowance capacity, and device state are checked before an offline promise leaves the wallet.",
        },
        {
          title: "Cryptographic accountability",
          body: "Wallet, device, and post-quantum signature bundles bind each promise to canonical payloads and peer receipts.",
        },
        {
          title: "Tamper-evident journals",
          body: "Local histories use chained hashes so reconciliation can detect gaps, replacement, replay, and inconsistent settlement.",
        },
        {
          title: "Programmable reputation",
          body: "The beta track expands risk scoring, anti-fraud rules, and smart-contract driven limit reductions for repeated default behavior.",
        },
      ],
    },
    roadmap: {
      kicker: "Mainnet-ready roadmap",
      title: "Mainnet Beta is the next controlled stage, not the current state.",
      body:
        "The public product is in devnet MVP polish today. The next step is a controlled Mainnet Beta with stricter reserves, partner limits, and audit review before broader availability.",
      phases: [
        {
          phase: "Current",
          title: "Devnet MVP polish",
          items: ["Public APK", "Online and hybrid tests", "Offline promise sync path", "Policy and capacity checks"],
        },
        {
          phase: "Next",
          title: "Controlled Mainnet Beta",
          items: ["Limited partner wallets", "Reserve policy tuning", "Claim audit review", "Operational runbooks"],
        },
        {
          phase: "Later",
          title: "Public integrations",
          items: ["Merchant APIs", "SDK", "Distributed sync", "Risk and reputation expansion"],
        },
      ],
    },
    cta: {
      title: "Open the repository and inspect the protocol.",
      body:
        "The public devnet MVP includes the website, mobile wallet, backend, shared protocol package, Solana contracts, demo docs, and Kubernetes manifests.",
      github: "Open GitHub",
      colosseum: "Open Colosseum Arena",
      download: "Download Android APK",
      docs: "Read demo flow",
    },
    download: {
      eyebrow: "Latest Android devnet MVP build",
      title: "Install the current AirPay MVP APK.",
      body:
        "This link points to the latest Android APK published with the GitHub release. Use it to test the mobile wallet, bounded offline promise flow, local transport bridge, and deferred synchronization screens.",
      apk: "Download latest APK",
      githubRelease: "Open GitHub release",
      checksum: "View build metadata",
      note: "The APK is built from the public repository and distributed through GitHub Releases.",
    },
  },
  pt: {
    nav: {
      videos: "Vídeos",
      whyDifferent: "Diferencial",
      riskProtocol: "Risco e policies",
      brand: "Marca",
      architecture: "Arquitetura",
      security: "Segurança",
      roadmap: "Mainnet beta",
      github: "GitHub",
      language: "EN",
    },
    hero: {
      eyebrow: "MVP devnet / protocolo pronto para mainnet",
      title: "AirPay",
      subtitle:
        "Infraestrutura de liquidação diferida e consciente de risco para promessas offline limitadas, capacidade lastreada em reserva e clearing verificável na Solana quando a conectividade volta.",
      primary: "Ver no GitHub",
      secondary: "Explorar risco",
      colosseum: "Ver no Colosseum",
      signal: "Continuidade financeira offline, controlada por risco desde o desenho.",
      metrics: [
        { value: "MVP devnet", label: "protótipo público e trilha de validação" },
        { value: "Reserva OffAir", label: "limites de promessa offline por capacidade" },
        { value: "Auditoria Solana", label: "claims, liquidação e penalidades registráveis" },
      ],
    },
    videos: {
      kicker: "Vídeos do projeto",
      title: "Comece pelo pitch do AirPay.",
      body:
        "Comece pelo pitch para investidores e use os links abaixo para evidências em dispositivos reais: online, híbrido, criação de promessa offline e caminho de sync ao reconectar.",
      pitchLabel: "Pitch para investidores",
      openPitch: "Abrir pitch no YouTube",
      playlist: "Abrir playlist completa",
      linksTitle: "Mais vídeos do AirPay",
      links: [
        {
          title: "Testes do MVP",
          body: "Validação online e híbrida, criação de promessa offline e caminho de sync ao reconectar demonstrados em Androids reais.",
          href: "https://www.youtube.com/watch?v=kylnqN9nu8c&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "Criar perfil local e wallet",
          body: "Fluxo de onboarding em um dispositivo para perfil local e wallet mnemônica.",
          href: "https://www.youtube.com/watch?v=NI3QQ_ovh2c&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "Reserva SOL para OffAir",
          body: "Onde o sender faz a reserva que sustenta a capacidade limitada de promessas offline.",
          href: "https://www.youtube.com/watch?v=24X-so3wJB0&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "Como pagar ou transferir",
          body: "Tutorial da tela de envio até o limite possível com um dispositivo emulado.",
          href: "https://www.youtube.com/watch?v=cp7oE2AvvhU&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
        {
          title: "Como receber",
          body: "Tutorial do modo receiver e preparação para descoberta local.",
          href: "https://www.youtube.com/watch?v=Th6bhawKMpU&list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
      ],
    },
    whyDifferent: {
      kicker: "Por que é diferente",
      title: "Não é só transferência offline entre carteiras. É um protocolo de promessa com risco controlado.",
      body:
        "AirPay é um protocolo de pagamento com liquidação diferida para promessas offline controladas por risco. A experiência pode parecer uma wallet, mas o limite do produto é controle econômico, evidência verificável e clearing posterior.",
      columns: [
        {
          label: "Categoria",
          title: "Transferência offline de wallet",
          body:
            "Normalmente otimiza a experiência de entrega local e trata a troca offline como uma superfície de pagamento wallet-to-wallet.",
          points: [
            "O risco pode ficar escondido atrás da interface.",
            "A capacidade pode virar apenas um limite estático do app.",
            "Recibos podem ser difíceis de auditar depois da reconexão.",
            "Premissas de liquidação ficam pouco claras para lojistas.",
          ],
        },
        {
          label: "AirPay",
          title: "Protocolo de promessa offline",
          body:
            "Torna explícito o objeto offline: uma promessa assinada e limitada por policy, capacidade de reserva, trust local e ciclo de claim.",
          points: [
            "A exposição é bloqueada antes da troca local.",
            "A reserva OffAir define a capacidade offline disponível.",
            "Journals verificáveis sustentam revisão posterior de disputa.",
            "Registros Solana ancoram claims, liquidação e penalidades.",
          ],
        },
      ],
      takeaway:
        "AirPay compete por arquitetura de risco e responsabilidade de liquidação, não apenas por UX de wallet.",
    },
    regulatoryPosture: {
      kicker: "Postura SOL-native",
      title: "Narrativa de protocolo antes de narrativa de dinheiro digital.",
      body:
        "AirPay começa com SOL nativo, autocustódia, assinatura controlada pelo usuário e liquidação cripto diferida. Isso não elimina análise regulatória, mas mantém o MVP mais próximo de infraestrutura de protocolo do que de valor armazenado lastreado em fiat.",
      note:
        "AirPay nunca deve dizer que não há risco regulatório. A afirmação responsável é mais estreita: sem custódia fiat, sem promessa de resgate, sem emissão de ativo lastreado em fiat e sem promessa de que a troca offline é liquidação final.",
      items: [
        {
          title: "Ativo nativo da rede",
          body: "O MVP usa SOL em vez de USDC, USDT, BRZ ou outros ativos lastreados em fiat, evitando cedo uma narrativa de resgate de stablecoin.",
        },
        {
          title: "Assinatura non-custodial",
          body: "Usuários controlam as chaves e assinam transferências ou promessas; AirPay não se posiciona como custodiante ou produto de valor armazenado.",
        },
        {
          title: "Sem promessa fiat",
          body: "O protocolo não promete paridade em fiat, resgate ou estabilidade de valor armazenado para lojistas ou usuários.",
        },
        {
          title: "Liquidação cripto diferida",
          body: "O objeto offline se aproxima de um cheque digital programável: promessa com risco entre partes explícito e clearing posterior on-chain.",
        },
      ],
    },
    intro: {
      kicker: "Por que existe",
      title: "Pagamentos não deveriam parar só porque a rede está instável.",
      body:
        "AirPay combina custódia de wallet, transporte local, assinaturas criptográficas, observabilidade backend e liquidação por smart contract para operar em áreas rurais, grandes eventos, emergências e redes móveis sobrecarregadas sem fingir que promessa offline já é liquidação final.",
      items: [
        {
          title: "Direto quando há rede",
          body: "Se um dos lados alcança a rota online, a experiência converge para submissão direta e comportamento de pagamento instantâneo.",
        },
        {
          title: "Diferido quando há isolamento",
          body: "Quando ambos estão offline, o sender emite uma promessa assinada com limites de policy, risco local e reconciliação posterior.",
        },
        {
          title: "Público por design",
          body: "O código-fonte, app mobile, serviço FastAPI, protocolo compartilhado e programa Solana nativo estão publicados em um monorepo auditável.",
        },
      ],
    },
    modes: {
      title: "Um protocolo, duas condições operacionais.",
      body:
        "O protocolo escolhe a rota mais segura no momento da transação. Conectividade permite submissão direta; desconexão aciona promessas limitadas por capacidade de reserva e journal verificável.",
      online: "Rota online",
      offline: "Promessa offline",
      steps: [
        "A wallet assina uma transferência Solana ou promessa OffAir.",
        "Policy e capacidade bloqueiam excessos antes do envio.",
        "NFC inicia a sessão e BLE carrega o payload criptografado.",
        "Recibos, journals e estado das promessas sincronizam ao voltar online.",
      ],
    },
    cinematic: {
      kicker: "Fluxo mobile",
      title: "Veja a wallet atravessar o protocolo.",
      body:
        "Um smartphone central acompanha a história do pagamento online à promessa isolada, transporte local, reconciliação e demos em vídeo.",
      chapters: {
        opening: {
          label: "Abrindo app",
          title: "O app AirPay abre antes do protocolo começar.",
          body: "O telefone acorda com uma tela de abertura, então o app expande para o fluxo de pagamento.",
          screenTitle: "Abrindo AirPay",
          screenDetail: "Wallet app iniciando",
        },
        online: {
          label: "Online",
          title: "Pagamento direto quando a rede está disponível.",
          body: "O telefone começa na rota viva da wallet: intenção assinada, checagem de policy e submissão imediata.",
          screenTitle: "Rota online",
          screenDetail: "Transferência SOL assinada para submissão",
        },
        promise: {
          label: "Offline",
          title: "Promessa limitada quando os peers estão isolados.",
          body: "A tela muda para uma promessa OffAir com limites, identidade e contexto de risco local.",
          screenTitle: "Promessa OffAir",
          screenDetail: "Limite checado e recibo do peer pendente",
        },
        transport: {
          label: "Transporte",
          title: "NFC inicia a sessão, BLE carrega o payload.",
          body: "O palco muda para troca direta entre dispositivos, mostrando o caminho local sem dados móveis.",
          screenTitle: "Handoff local",
          screenDetail: "Bootstrap NFC com payload BLE criptografado",
        },
        reconciliation: {
          label: "Sync",
          title: "Journals reconciliam quando a conectividade volta.",
          body: "O telefone volta online, sincroniza recibos, valida hashes encadeados e prepara a rota de liquidação.",
          screenTitle: "Reconciliação",
          screenDetail: "Hashes do journal e estado da promessa sincronizados",
        },
        videos: {
          label: "Vídeos",
          title: "O telefone gira para uma superfície de demos YouTube.",
          body: "O capítulo final deixa o device na horizontal para os vídeos ficarem naturais dentro da narrativa do produto.",
          screenTitle: "Demos YouTube",
          screenDetail: "Walkthroughs de pagamento offline",
        },
      },
      videos: [
        {
          title: "Demo MVP AirPay",
          eyebrow: "Vídeo do MVP",
          youtubeUrl: "https://www.youtube.com/watch?v=wSlNUQv5ob0",
        },
        {
          title: "Fluxo de testes AirPay",
          eyebrow: "Vídeo de testes",
          youtubeUrl: "https://www.youtube.com/watch?v=kylnqN9nu8c",
        },
        {
          title: "Playlist de vídeos curtos AirPay",
          eyebrow: "Playlist AirPay",
          youtubeUrl: "https://www.youtube.com/playlist?list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
        },
      ],
      app: {
        dashboardTitle: "Wallet offline",
        dashboardBody: "Cada tela mostra a rota mais segura, o limite atual e a próxima ação de sincronização.",
        balanceLabel: "Disponível",
        balanceValue: "R$ 248,90",
        trustLimitLabel: "Limite de confiança",
        trustLimitValue: "R$ 42,00",
        localChannelLabel: "Canal local",
        localChannelValue: "NFC + BLE",
        reviewLabel: "Revisão",
        reviewValue: "2 recibos",
        videoQueueLabel: "A seguir",
        videoStatusLabel: "Fila de demos",
        launchSteps: ["Chaves prontas", "Policy sincronizada", "Wallet online"],
        signalStrip: ["Intent assinado", "Janela de risco", "Trilha de sync"],
        localExchange: {
          senderRole: "Transmissor",
          receiverRole: "Receptor",
          senderTitle: "Promessa assinada",
          senderDetail: "Limite e identidade da wallet são selados antes do envio local.",
          receiverTitle: "Recibo local",
          receiverDetail: "O lojista devolve um recibo criptográfico para reconciliação posterior.",
        },
        chapters: {
          opening: {
            status: "App pronto",
            metricLabel: "Abertura",
            metricValue: "2,4s",
            chips: ["Chaves", "Policy", "Wallet"],
          },
          online: {
            status: "Liquidação direta",
            metricLabel: "Rota",
            metricValue: "Solana",
            chips: ["Intent", "Policy", "Submeter"],
          },
          promise: {
            status: "Promessa offline",
            metricLabel: "Exposição",
            metricValue: "Limitada",
            chips: ["Limite", "Identidade", "Recibo"],
          },
          transport: {
            status: "Canal local criptografado",
            metricLabel: "Handoff",
            metricValue: "NFC handshake",
            chips: ["NFC handshake", "BLE payload", "Recibo peer"],
          },
          reconciliation: {
            status: "Recuperação de sync",
            metricLabel: "Journal",
            metricValue: "Hash chain",
            chips: ["Recibos", "Hashes", "Liquidação"],
          },
          videos: {
            status: "Ver demos",
            metricLabel: "Playlist",
            metricValue: "AirPay",
            chips: ["MVP", "Testes", "Curtos"],
          },
        },
      },
    },
    riskProtocol: {
      kicker: "Protocolo de risco",
      title: "Continuidade offline só é útil quando a exposição é limitada.",
      body:
        "AirPay mantém o caminho offline explícito: promessas são criadas localmente, limitadas localmente e liquidadas depois por um ciclo verificável de claim e settlement.",
      items: [
        {
          title: "Capacidade por reserva",
          body: "A reserva OffAir estabelece quanto valor uma wallet pode prometer com segurança antes de reconectar.",
          detail: "Capacidade lastreada",
        },
        {
          title: "Policy local de trust",
          body: "Estado do device, snapshot de risco, valor e quantidade de transferências são checados antes do payload sair do sender.",
          detail: "Policy antes da entrega",
        },
        {
          title: "Journals verificáveis",
          body: "Registros locais encadeados tornam substituição, replay, lacunas e recibos inconsistentes visíveis na reconciliação.",
          detail: "Evidência auditável",
        },
        {
          title: "Blocklist root + ledger",
          body: "Sanções globais usam uma Merkle Root de 32 bytes para o estado ativo e páginas compactas de eventos LISTED/DELISTED para histórico.",
          detail: "Memória de governança escalável",
        },
      ],
    },
    architecture: {
      kicker: "Mapa do sistema",
      title: "Uma stack consciente de risco em vez de um switch central de pagamentos.",
      body:
        "O backend oferece serviços operacionais, mas não é a autoridade de liquidação. A integridade final fica nas assinaturas, journals, registros de claim e trilhas de auditoria on-chain.",
      layers: [
        {
          name: "Mobile",
          title: "Wallet Android e transporte local",
          body: "Custódia por mnemônico, assinatura de intents Solana, bootstrap NFC, envio BLE, journals locais, readiness e trust prompts.",
          detail: "React Native / Expo",
        },
        {
          name: "Protocolo",
          title: "Regras compartilhadas e payloads criptográficos",
          body: "Hashes canônicos, policy gates, snapshots de risco, identidade da wallet e envelopes de transferência offline.",
          detail: "Pacote TypeScript",
        },
        {
          name: "Backend",
          title: "Sincronização operacional e recuperação",
          body: "Registro de device, policy fetch, provisionamento, fila de transações, logs, risco e metadados de reconciliação.",
          detail: "FastAPI",
        },
        {
          name: "Chain",
          title: "Liquidação final e auditoria",
          body: "Contas do programa Solana nativo para perfis de wallet, claims, reservas, metadados, lotes de liquidação e penalidades.",
          detail: "Solana nativo",
        },
      ],
    },
    security: {
      kicker: "Modelo de risco",
      title: "Pagamentos offline são promessas, então limites fazem parte do produto.",
      body:
        "AirPay não trata uma promessa isolada como dinheiro finalizado. Ele limita exposição antes da troca e torna a reconciliação posterior verificável.",
      controls: [
        {
          title: "Limites por policy",
          body: "Valor máximo, quantidade de transferências, capacidade e estado do device são checados antes de uma promessa offline sair da wallet.",
        },
        {
          title: "Responsabilização criptográfica",
          body: "Assinaturas da wallet, device e pacote pós-quântico vinculam cada promessa a payloads canônicos e recibos do peer.",
        },
        {
          title: "Journals anti-tamper",
          body: "Históricos locais usam hashes encadeados para detectar lacunas, substituição, replay e liquidação inconsistente.",
        },
        {
          title: "Reputação programável",
          body: "A beta expande scoring, antifraude e redução automática de limites por smart contract em caso de inadimplência recorrente.",
        },
      ],
    },
    roadmap: {
      kicker: "Roadmap mainnet-ready",
      title: "Mainnet Beta é o próximo estágio controlado, não o estado atual.",
      body:
        "O produto público está em polish de MVP devnet hoje. O próximo passo é uma Mainnet Beta controlada, com reservas mais rígidas, limites por parceiro e revisão de auditoria antes de disponibilidade ampla.",
      phases: [
        {
          phase: "Atual",
          title: "Polish do MVP devnet",
          items: ["APK público", "Testes online e híbridos", "Sync de promessa offline", "Checagens de policy e capacidade"],
        },
        {
          phase: "Próximo",
          title: "Mainnet Beta controlada",
          items: ["Wallets de parceiros limitados", "Ajuste de policy de reserva", "Revisão de auditoria de claims", "Runbooks operacionais"],
        },
        {
          phase: "Depois",
          title: "Integrações públicas",
          items: ["APIs para lojistas", "SDK", "Sync distribuído", "Expansão de risco e reputação"],
        },
      ],
    },
    cta: {
      title: "Abra o repositório e inspecione o protocolo.",
      body:
        "O MVP público em devnet inclui website, wallet mobile, backend, pacote de protocolo, contratos Solana, docs de demo e manifests Kubernetes.",
      github: "Abrir GitHub",
      colosseum: "Abrir Colosseum Arena",
      download: "Baixar APK Android",
      docs: "Ler demo flow",
    },
    download: {
      eyebrow: "Build Android mais recente do MVP devnet",
      title: "Instale o APK atual do MVP AirPay.",
      body:
        "Este link aponta para o APK Android mais recente publicado na release do GitHub. Use para testar a wallet mobile, o fluxo de promessa offline limitada, a ponte de transporte local e as telas de sincronização diferida.",
      apk: "Baixar APK mais recente",
      githubRelease: "Abrir release no GitHub",
      checksum: "Ver metadata da build",
      note: "O APK é compilado a partir do repositório público e distribuído pelo GitHub Releases.",
    },
  },
};
