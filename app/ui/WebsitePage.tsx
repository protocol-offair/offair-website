import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  CircuitBoard,
  Download,
  Github,
  Globe2,
  PlayCircle,
  Landmark,
  Layers3,
  LockKeyhole,
  Network,
  RadioTower,
  ShieldCheck,
  Smartphone,
  WifiOff,
  Youtube,
  Zap,
} from "lucide-react";

import { OffAirLogo } from "./OffAirLogo";
import { HeroScene } from "./HeroScene";
import { AppLaunchIntro } from "./AppLaunchIntro";
import { CinematicPhoneMoment, GlobalCinematicPhone, ParticleText } from "./CinematicPhoneMoment";
import { ProgressBar } from "./ProgressBar";
import type { Locale, SiteCopy } from "./content";
import {
  androidDownloadPageUrl,
  colosseumProjectUrl,
  githubUrl,
  youtubePitchEmbedUrl,
  youtubePitchUrl,
  youtubePlaylistUrl,
} from "./content";

const iconMap = [Smartphone, CircuitBoard, RadioTower, Landmark];
const securityIcons = [ShieldCheck, LockKeyhole, Network, BadgeCheck];
const postureIcons = [Landmark, LockKeyhole, ShieldCheck, Network];

function Header({ copy, locale }: { copy: SiteCopy; locale: Locale }) {
  const languageHref = locale === "en" ? "/pt" : "/";
  const brandHref = locale === "en" ? "/brand" : "/pt/brand";
  const pageLinks =
    locale === "en"
      ? [
          { href: "/", label: "Product" },
          { href: "/about", label: "About" },
          { href: "/support", label: "Support" },
          { href: "/risk-policies", label: copy.nav.riskProtocol },
          { href: "/backlog", label: "Backlog" },
          { href: "/technology-flows", label: "Technology" },
        ]
      : [
          { href: "/pt", label: "Produto" },
          { href: "/pt/quem-somos", label: "Quem somos" },
          { href: "/pt/support", label: "Support" },
          { href: "/pt/risco-policies", label: copy.nav.riskProtocol },
          { href: "/pt/backlog", label: "Backlog" },
          { href: "/pt/tecnologias-fluxos", label: "Tecnologias" },
        ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#060806]/78 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href={locale === "en" ? "/" : "/pt"} className="focus-ring group inline-flex items-center">
          <OffAirLogo className="h-12 w-28 transition-transform group-hover:scale-105" />
        </Link>
        <div className="hidden items-center gap-7 text-sm text-[var(--muted)] lg:flex">
          {pageLinks.map((link) => (
            <Link key={link.href} className="focus-ring transition-colors hover:text-white" href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="focus-ring transition-colors hover:text-white" href={brandHref}>
            {copy.nav.brand}
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link
            className="focus-ring inline-flex h-10 items-center gap-2 border border-white/15 px-3 text-sm text-[var(--muted)] transition hover:border-[var(--lime)] hover:text-white"
            href={languageHref}
          >
            <Globe2 size={16} />
            {copy.nav.language}
          </Link>
          <a
            className="focus-ring inline-flex h-10 items-center gap-2 bg-[var(--ink)] px-3 text-sm font-semibold text-[#080a07] transition hover:bg-[var(--lime)]"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} />
            <span className="hidden sm:inline">{copy.nav.github}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

function SectionTitle({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="reveal-up mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-normal text-[var(--lime)]">{kicker}</p>
      <ParticleText as="h2" text={title} className="mt-4 text-balance text-3xl font-semibold text-white sm:text-5xl" />
      <ParticleText as="p" text={body} className="mt-5 text-base leading-8 text-[var(--muted)] sm:text-lg" />
    </div>
  );
}

function Hero({ copy, locale }: { copy: SiteCopy; locale: Locale }) {
  return (
    <section data-phone-scene="hero" className="relative min-h-[88svh] overflow-hidden pt-16 section-grid">
      <div className="hero-canvas absolute inset-0">
        <HeroScene />
      </div>
      <div className="hero-mask absolute inset-0" />
      <div className="scanline pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto flex min-h-[calc(88svh-4rem)] max-w-7xl flex-col justify-center px-5 py-16 sm:px-8">
        <div className="reveal-up max-w-4xl lg:max-w-[760px] xl:max-w-[820px]">
          <div className="inline-flex items-center gap-2 border border-[rgba(184,243,90,0.32)] bg-[rgba(184,243,90,0.08)] px-3 py-2 text-sm text-[var(--lime)]">
            <Zap size={15} />
            {copy.hero.eyebrow}
          </div>
          <ParticleText as="h1" text={copy.hero.title} className="mt-7 text-balance text-6xl font-semibold leading-[0.95] text-white sm:text-8xl lg:text-9xl" />
          <ParticleText as="p" text={copy.hero.subtitle} className="mt-7 max-w-3xl text-balance text-xl leading-9 text-[#dbe3d3] sm:text-2xl" />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 bg-[var(--lime)] px-5 font-semibold text-[#080a07] transition hover:bg-white"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} />
              {copy.hero.primary}
            </a>
            <a
              className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 bg-white/5 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
              href={colosseumProjectUrl}
              target="_blank"
              rel="noreferrer"
            >
              {copy.hero.colosseum}
              <ArrowRight size={18} />
            </a>
            <a
              className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 bg-white/5 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
              href={locale === "en" ? "/risk-policies" : "/pt/risco-policies"}
            >
              {copy.hero.secondary}
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div
          className="reveal-up mt-12 grid gap-3 sm:grid-cols-3 lg:max-w-[760px] xl:max-w-[820px]"
          style={{ animationDelay: "120ms" }}
        >
          {copy.hero.metrics.map((metric) => (
            <div key={metric.label} className="glass-line p-4 transition hover:border-[rgba(184,243,90,0.38)]">
              <p className="metric text-2xl font-semibold text-white">{metric.value}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10 bg-[#0b0f0a]/90 px-5 py-4 text-center text-sm text-[#dfe8d6]">
        {copy.hero.signal}
      </div>
      <span className="sr-only">{locale === "en" ? "English page" : "Página em português"}</span>
    </section>
  );
}

function Intro({ copy }: { copy: SiteCopy }) {
  return (
    <section data-phone-scene="intro" className="soft-band px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl lg:pr-[min(34vw,430px)]">
        <SectionTitle kicker={copy.intro.kicker} title={copy.intro.title} body={copy.intro.body} />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {copy.intro.items.map((item, index) => (
            <article
              key={item.title}
              className="reveal-up lift-card glass-line p-6"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="mb-8 flex size-11 items-center justify-center border border-[rgba(55,214,202,0.34)] text-[var(--cyan)]">
                {index === 0 ? <Zap size={20} /> : index === 1 ? <WifiOff size={20} /> : <Github size={20} />}
              </div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Videos({ copy }: { copy: SiteCopy }) {
  return (
    <section id="videos" className="soft-band px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="reveal-up">
            <div className="mb-5 inline-flex items-center gap-2 border border-[rgba(184,243,90,0.32)] bg-[rgba(184,243,90,0.08)] px-3 py-2 text-sm text-[var(--lime)]">
              <Youtube size={16} />
              {copy.videos.kicker}
            </div>
            <h2 className="text-balance text-3xl font-semibold text-white sm:text-5xl">{copy.videos.title}</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">{copy.videos.body}</p>
            <div className="mt-8 overflow-hidden border border-[rgba(55,214,202,0.34)] bg-[#060806] shadow-2xl shadow-black/30">
              <iframe
                className="block w-full"
                style={{ aspectRatio: "16 / 9" }}
                src={youtubePitchEmbedUrl}
                title={copy.videos.pitchLabel}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 bg-[var(--lime)] px-5 font-semibold text-[#080a07] transition hover:bg-white"
                href={youtubePitchUrl}
                target="_blank"
                rel="noreferrer"
              >
                <PlayCircle size={18} />
                {copy.videos.openPitch}
              </a>
              <a
                className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
                href={youtubePlaylistUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Youtube size={18} />
                {copy.videos.playlist}
              </a>
            </div>
          </div>
          <aside className="reveal-up glass-line p-6" style={{ animationDelay: "120ms" }}>
            <h3 className="text-2xl font-semibold text-white">{copy.videos.linksTitle}</h3>
            <div className="mt-6 space-y-3">
              {copy.videos.links.map((video) => (
                <a
                  key={video.href}
                  className="focus-ring group block border border-white/10 bg-white/[0.03] p-4 transition hover:border-[rgba(184,243,90,0.42)] hover:bg-white/[0.06]"
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-white">{video.title}</span>
                    <ArrowRight className="shrink-0 text-[var(--lime)] transition group-hover:translate-x-1" size={18} />
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-[var(--muted)]">{video.body}</span>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function WhyDifferent({ copy }: { copy: SiteCopy }) {
  return (
    <section id="why-different" className="px-5 py-24 sm:px-8 section-grid">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker={copy.whyDifferent.kicker}
          title={copy.whyDifferent.title}
          body={copy.whyDifferent.body}
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {copy.whyDifferent.columns.map((column, index) => {
            const Icon = index === 0 ? Smartphone : ShieldCheck;
            return (
              <article
                key={column.title}
                className="reveal-up glass-line p-6 transition hover:border-[rgba(184,243,90,0.42)]"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold uppercase tracking-normal text-[var(--coral)]">{column.label}</p>
                  <Icon className={index === 0 ? "text-[var(--muted)]" : "text-[var(--lime)]"} size={24} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">{column.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{column.body}</p>
                <ul className="mt-7 space-y-3">
                  {column.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-[#dfe8d6]">
                      <span className="mt-2 size-2 shrink-0 bg-[var(--lime)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="reveal-up mx-auto mt-8 max-w-3xl border border-[rgba(55,214,202,0.34)] bg-[rgba(55,214,202,0.08)] p-5 text-center text-base leading-8 text-[#dfe8d6]">
          {copy.whyDifferent.takeaway}
        </p>
      </div>
    </section>
  );
}

function RegulatoryPosture({ copy }: { copy: SiteCopy }) {
  return (
    <section id="sol-native" className="soft-band px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker={copy.regulatoryPosture.kicker}
          title={copy.regulatoryPosture.title}
          body={copy.regulatoryPosture.body}
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.regulatoryPosture.items.map((item, index) => {
            const Icon = postureIcons[index] ?? ShieldCheck;
            return (
              <article
                key={item.title}
                className="reveal-up border border-white/12 bg-[#0d110c] p-6 transition hover:border-[rgba(246,184,74,0.45)]"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="mb-7 flex size-12 items-center justify-center border border-[rgba(246,184,74,0.42)] text-[var(--amber)]">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.body}</p>
              </article>
            );
          })}
        </div>
        <p className="reveal-up mx-auto mt-8 max-w-4xl border border-white/12 bg-white/[0.03] p-5 text-center text-sm leading-7 text-[var(--muted)]">
          {copy.regulatoryPosture.note}
        </p>
      </div>
    </section>
  );
}

function Modes({ copy, locale }: { copy: SiteCopy; locale: Locale }) {
  const onlineSteps = copy.modes.steps.slice(0, 2);
  const offlineSteps = copy.modes.steps.slice(2);

  return (
    <>
      <section id="online-mode" data-phone-scene="onlineMode" className="px-5 py-24 sm:px-8 section-grid">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:pr-[min(38vw,520px)]">
          <div className="reveal-up">
            <p className="text-sm font-semibold uppercase tracking-normal text-[var(--cyan)]">
              {locale === "en" ? "Online mode" : "Modo online"}
            </p>
            <ParticleText as="h2" text={copy.modes.title} className="mt-4 text-balance text-3xl font-semibold text-white sm:text-5xl" />
            <ParticleText as="p" text={copy.modes.body} className="mt-6 text-lg leading-8 text-[var(--muted)]" />
            <div className="mt-8 max-w-md border border-[rgba(55,214,202,0.32)] bg-[rgba(55,214,202,0.08)] p-5">
              <RadioTower className="mb-5 text-[var(--cyan)]" size={24} />
              <p className="text-xl font-semibold text-white">{copy.modes.online}</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-8 h-[calc(100%-4rem)] w-px bg-white/12" />
            <div className="space-y-4">
              {onlineSteps.map((step, index) => (
                <div
                  key={step}
                  className="reveal-up glass-line relative flex gap-5 p-5 transition hover:border-[rgba(55,214,202,0.42)]"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span className="metric z-10 grid size-12 shrink-0 place-items-center border border-[rgba(55,214,202,0.46)] bg-[#0b1009] font-semibold text-[var(--cyan)]">
                    {index + 1}
                  </span>
                  <p className="self-center text-base leading-7 text-[#dfe8d6]">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="offline-mode" data-phone-scene="offlineMode" className="soft-band px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:pr-[min(46vw,650px)]">
          <div className="reveal-up">
            <p className="text-sm font-semibold uppercase tracking-normal text-[var(--amber)]">
              {locale === "en" ? "Offline mode" : "Modo offline"}
            </p>
            <ParticleText as="h2" text={copy.modes.offline} className="mt-4 text-balance text-3xl font-semibold text-white sm:text-5xl" />
            <ParticleText as="p" text={copy.modes.body} className="mt-6 text-lg leading-8 text-[var(--muted)]" />
            <div className="mt-8 max-w-md border border-[rgba(246,184,74,0.36)] bg-[rgba(246,184,74,0.08)] p-5">
              <WifiOff className="mb-5 text-[var(--amber)]" size={24} />
              <p className="text-xl font-semibold text-white">{copy.modes.offline}</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-8 h-[calc(100%-4rem)] w-px bg-white/12" />
            <div className="space-y-4">
              {offlineSteps.map((step, index) => (
                <div
                  key={step}
                  className="reveal-up glass-line relative flex gap-5 p-5 transition hover:border-[rgba(246,184,74,0.42)]"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span className="metric z-10 grid size-12 shrink-0 place-items-center border border-[rgba(246,184,74,0.46)] bg-[#0b1009] font-semibold text-[var(--amber)]">
                    {index + 3}
                  </span>
                  <p className="self-center text-base leading-7 text-[#dfe8d6]">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function RiskProtocol({ copy }: { copy: SiteCopy }) {
  return (
    <section id="risk-protocol" className="soft-band px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker={copy.riskProtocol.kicker}
          title={copy.riskProtocol.title}
          body={copy.riskProtocol.body}
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.riskProtocol.items.map((item, index) => {
            const Icon = securityIcons[index] ?? ShieldCheck;
            return (
              <article
                key={item.title}
                className="reveal-up lift-card border border-white/12 bg-[#0d110c] p-6 transition hover:border-[rgba(55,214,202,0.5)]"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="mb-7 flex size-12 items-center justify-center border border-[rgba(55,214,202,0.34)] text-[var(--cyan)]">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.body}</p>
                <p className="mt-7 border-t border-white/10 pt-4 text-sm text-[var(--lime)]">{item.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Architecture({ copy }: { copy: SiteCopy }) {
  return (
    <section id="architecture" data-phone-scene="architecture" className="soft-band px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl lg:pr-[min(34vw,430px)]">
        <SectionTitle
          kicker={copy.architecture.kicker}
          title={copy.architecture.title}
          body={copy.architecture.body}
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-4">
          {copy.architecture.layers.map((layer, index) => {
            const Icon = iconMap[index] ?? Layers3;
            return (
              <article
                key={layer.name}
                className="reveal-up lift-card group border border-white/12 bg-[#0d110c] p-6 transition hover:border-[rgba(55,214,202,0.5)]"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-normal text-[var(--muted)]">{layer.name}</span>
                  <Icon className="text-[var(--cyan)] transition group-hover:scale-110" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white">{layer.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{layer.body}</p>
                <p className="mt-8 border-t border-white/10 pt-4 text-sm text-[var(--lime)]">{layer.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Security({ copy }: { copy: SiteCopy }) {
  return (
    <section id="security" data-phone-scene="security" className="px-5 py-24 sm:px-8 section-grid">
      <div className="mx-auto max-w-7xl lg:pl-[min(34vw,430px)]">
        <SectionTitle kicker={copy.security.kicker} title={copy.security.title} body={copy.security.body} />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {copy.security.controls.map((control, index) => {
            const Icon = securityIcons[index] ?? ShieldCheck;
            return (
              <article
                key={control.title}
                className="reveal-up glass-line flex gap-5 p-6 transition hover:border-[rgba(246,184,74,0.45)]"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="grid size-12 shrink-0 place-items-center border border-[rgba(246,184,74,0.42)] text-[var(--amber)]">
                  <Icon size={22} />
                </span>
                <span>
                  <h3 className="text-xl font-semibold text-white">{control.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{control.body}</p>
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Roadmap({ copy }: { copy: SiteCopy }) {
  return (
    <section id="roadmap" data-phone-scene="roadmap" className="soft-band px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl lg:pr-[min(34vw,430px)]">
        <span id="mainnet-beta" className="block scroll-mt-24" aria-hidden="true" />
        <SectionTitle kicker={copy.roadmap.kicker} title={copy.roadmap.title} body={copy.roadmap.body} />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {copy.roadmap.phases.map((phase, index) => (
            <article
              key={phase.phase}
              className="reveal-up border border-white/12 bg-[#0c100b] p-6"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <p className="text-sm font-semibold uppercase tracking-normal text-[var(--coral)]">{phase.phase}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{phase.title}</h3>
              <ul className="mt-8 space-y-3">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[var(--muted)]">
                    <span className="size-2 bg-[var(--lime)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ copy, locale }: { copy: SiteCopy; locale: Locale }) {
  const downloadHref = locale === "pt" ? "/pt/download/android" : androidDownloadPageUrl;

  return (
    <section data-phone-scene="cta" className="px-5 py-24 sm:px-8">
      <div className="reveal-up mx-auto max-w-5xl border border-[rgba(184,243,90,0.35)] bg-[#0d120b] p-8 text-center sm:p-12 lg:ml-[min(24vw,320px)]">
        <Blocks className="mx-auto text-[var(--lime)]" size={34} />
        <ParticleText as="h2" text={copy.cta.title} className="mt-6 text-balance text-3xl font-semibold text-white sm:text-5xl" />
        <ParticleText as="p" text={copy.cta.body} className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]" />
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 bg-[var(--lime)] px-5 font-semibold text-[#080a07] transition hover:bg-white"
            href={downloadHref}
          >
            <Download size={18} />
            {copy.cta.download}
          </a>
          <a
            className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
            href={colosseumProjectUrl}
            target="_blank"
            rel="noreferrer"
          >
            {copy.cta.colosseum}
            <ArrowRight size={18} />
          </a>
          <a
            className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={18} />
            {copy.cta.github}
          </a>
          <a
            className="focus-ring lift-link inline-flex h-12 items-center justify-center gap-2 border border-white/18 px-5 font-semibold text-white transition hover:border-[var(--cyan)] hover:bg-white/10"
            href="https://github.com/protocol-offair/offair-docs/blob/main/docs/demo-flow.md"
            target="_blank"
            rel="noreferrer"
          >
            {copy.cta.docs}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function WebsitePage({ copy, locale }: { copy: SiteCopy; locale: Locale }) {
  return (
    <main className="site-shell">
      <AppLaunchIntro copy={copy} />
      <div className="hidden lg:block">
        <GlobalCinematicPhone copy={copy} />
      </div>
      <ProgressBar />
      <Header copy={copy} locale={locale} />
      <Hero copy={copy} locale={locale} />
      <Videos copy={copy} />
      <WhyDifferent copy={copy} />
      <RegulatoryPosture copy={copy} />
      <Intro copy={copy} />
      <Modes copy={copy} locale={locale} />
      <CinematicPhoneMoment copy={copy} locale={locale} />
      <RiskProtocol copy={copy} />
      <Architecture copy={copy} />
      <Security copy={copy} />
      <Roadmap copy={copy} />
      <FinalCta copy={copy} locale={locale} />
      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-[var(--muted)]">
        OffAir / Digital Directive / GitHub public project
      </footer>
    </main>
  );
}
