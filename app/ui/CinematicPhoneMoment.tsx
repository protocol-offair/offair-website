"use client";

import React, { useEffect, useMemo, useRef, useState, type RefObject } from "react";

import { AirPayLogo } from "./AirPayLogo";
import type { Locale, SiteCopy } from "./content";
import {
  cinematicPhoneChapters,
  getCompanionPhoneStateForScene,
  getCinematicPhoneState,
  type CinematicPhoneChapter,
  type CompanionPhoneSceneKey,
  type CinematicPhoneState,
} from "./cinematicPhoneSequence";

type ThreeModule = typeof import("three");
type ThreeGroup = import("three").Group;
type ThreeMesh = import("three").Mesh;
type ThreeScene = import("three").Scene;

const accentColors: Record<CinematicPhoneChapter["accent"], string> = {
  lime: "#b8f35a",
  cyan: "#37d6ca",
  amber: "#f6b84a",
  coral: "#ff6f59",
};

const placementTargets = {
  center: { x: 0, y: 0, cssX: "0px" },
  left: { x: -1.38, y: -0.04, cssX: "clamp(-480px, -34vw, -240px)" },
  right: { x: 1.38, y: 0.04, cssX: "clamp(240px, 34vw, 480px)" },
  wide: { x: 0, y: 0.02, cssX: "0px" },
};

function getYoutubeVideoId(youtubeUrl: string) {
  try {
    const url = new URL(youtubeUrl);

    if (url.hostname === "youtu.be") {
      return url.pathname.replace("/", "");
    }

    if (url.pathname.startsWith("/embed/")) {
      return url.pathname.replace("/embed/", "");
    }

    return url.searchParams.get("v");
  } catch {
    return youtubeUrl;
  }
}

function getYoutubePlaylistId(youtubeUrl: string) {
  try {
    return new URL(youtubeUrl).searchParams.get("list");
  } catch {
    return null;
  }
}

export function getYoutubeEmbedUrl(youtubeUrl: string) {
  const youtubeId = getYoutubeVideoId(youtubeUrl);
  const playlistId = getYoutubePlaylistId(youtubeUrl);
  const params = new URLSearchParams({
    autoplay: "1",
    controls: "1",
    modestbranding: "1",
    mute: "1",
    playsinline: "1",
    rel: "0",
  });

  if (playlistId) {
    params.set("list", playlistId);
  }

  if (!youtubeId && playlistId) {
    return `https://www.youtube-nocookie.com/embed/videoseries?${params.toString()}`;
  }

  return `https://www.youtube-nocookie.com/embed/${youtubeId ?? youtubeUrl}?${params.toString()}`;
}

function clamp(value: number, min = 0, max = 1) {
  if (!Number.isFinite(value)) {
    return min;
  }

  return Math.min(max, Math.max(min, value));
}

function useCinematicProgress(sectionRef: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollDistance = Math.max(1, rect.height - window.innerHeight);
      setProgress(clamp(-rect.top / scrollDistance));
    };

    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionRef]);

  return progress;
}

function useCompanionPhoneState() {
  const [sceneState, setSceneState] = useState<{ key: CompanionPhoneSceneKey; progress: number }>({
    key: "hero",
    progress: 0,
  });

  useEffect(() => {
    let frame = 0;
    let hashTimeouts: number[] = [];

    const measure = () => {
      frame = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-phone-scene]"));

      if (sections.length === 0) {
        setSceneState({ key: "hero", progress: 0 });
        return;
      }

      const anchor = window.innerHeight * 0.52;
      const activeSection =
        sections.find((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= anchor && rect.bottom >= anchor;
        }) ?? sections[0];
      const rect = activeSection.getBoundingClientRect();
      const key = (activeSection.dataset.phoneScene ?? "hero") as CompanionPhoneSceneKey;
      const progress = clamp((anchor - rect.top) / Math.max(1, rect.height));

      setSceneState({ key, progress });
    };

    const clearHashTimeouts = () => {
      hashTimeouts.forEach((timeout) => window.clearTimeout(timeout));
      hashTimeouts = [];
    };

    const alignHashSection = () => {
      clearHashTimeouts();
      const hash = window.location.hash.slice(1);
      if (!hash) {
        return;
      }

      const align = () => {
        const target = document.getElementById(hash);
        if (!target) {
          return;
        }

        const key = target.dataset.phoneScene as CompanionPhoneSceneKey | undefined;
        if (key) {
          setSceneState({ key, progress: key === "cinematic" ? 0 : 0.35 });
        }

        target.scrollIntoView({ behavior: "auto", block: "start" });
        window.requestAnimationFrame(measure);
      };

      align();
      hashTimeouts = [window.setTimeout(align, 80), window.setTimeout(align, 260)];
    };

    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(measure);
      }
    };

    alignHashSection();
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("hashchange", alignHashSection);
    window.addEventListener("resize", schedule);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      clearHashTimeouts();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", alignHashSection);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return sceneState;
}

function useThreeEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return enabled;
}

function particleLetterStyle(index: number) {
  const x = ((index % 9) - 4) * 13;
  const y = (((index * 5) % 11) - 5) * 8;
  const rotation = ((index % 7) - 3) * 8;

  return {
    "--letter-x": `${x}px`,
    "--letter-y": `${y}px`,
    "--letter-out-x": `${-x * 1.35}px`,
    "--letter-out-y": `${y * 1.75 - 28}px`,
    "--letter-rotate": `${rotation}deg`,
    animationDelay: `${Math.min(index, 38) * 12}ms`,
  } as React.CSSProperties;
}

type ParticleWordMode = "in" | "out" | "transit" | "depart" | "arrive";
type ParticleSide = "left" | "right";

export interface TextParticleViewportRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface TextParticleTravelPlan {
  from: ParticleSide;
  to: ParticleSide;
  originRect: TextParticleViewportRect;
  destinationRect: TextParticleViewportRect;
  deltaX: number;
  deltaY: number;
  midX: number;
  midY: number;
  arcY: number;
  durationMs: number;
  phase: "deconstruct-reconstruct";
}

function normalizeTextParticleRect(rect: TextParticleViewportRect): TextParticleViewportRect {
  const safeNumber = (value: number, fallback = 0) => (Number.isFinite(value) ? Math.round(value) : fallback);

  return {
    left: safeNumber(rect.left),
    top: safeNumber(rect.top),
    width: Math.max(1, safeNumber(rect.width, 1)),
    height: Math.max(1, safeNumber(rect.height, 1)),
  };
}

function getFallbackTextParticleRect(side: ParticleSide): TextParticleViewportRect {
  const viewportWidth = typeof window === "undefined" ? 1280 : window.innerWidth;
  const viewportHeight = typeof window === "undefined" ? 760 : window.innerHeight;
  const edge = Math.max(24, Math.min(96, viewportWidth * 0.06));
  const width = Math.min(560, Math.max(320, viewportWidth * 0.42));

  return normalizeTextParticleRect({
    left: side === "left" ? edge : viewportWidth - width - edge,
    top: Math.max(96, viewportHeight * 0.32),
    width,
    height: 220,
  });
}

export function getTextParticleTravelPlan({
  from,
  to,
  originRect,
  destinationRect,
  durationMs = 1240,
}: {
  from: ParticleSide;
  to: ParticleSide;
  originRect?: TextParticleViewportRect;
  destinationRect?: TextParticleViewportRect;
  durationMs?: number;
}): TextParticleTravelPlan {
  const resolvedOriginRect = normalizeTextParticleRect(originRect ?? getFallbackTextParticleRect(from));
  const resolvedDestinationRect = normalizeTextParticleRect(destinationRect ?? getFallbackTextParticleRect(to));
  const deltaX = resolvedDestinationRect.left - resolvedOriginRect.left;
  const deltaY = resolvedDestinationRect.top - resolvedOriginRect.top;
  const distance = Math.hypot(deltaX, deltaY);
  const arcY = -Math.round(Math.min(220, Math.max(96, distance * 0.2)));

  return {
    from,
    to,
    originRect: resolvedOriginRect,
    destinationRect: resolvedDestinationRect,
    deltaX,
    deltaY,
    midX: Math.round(deltaX / 2),
    midY: Math.round(deltaY / 2 + arcY),
    arcY,
    durationMs,
    phase: "deconstruct-reconstruct",
  };
}

function getParticleLetterClass(mode: ParticleWordMode) {
  if (mode === "in") {
    return "letter-particle-in";
  }

  if (mode === "out") {
    return "letter-particle-out";
  }

  if (mode === "depart") {
    return "letter-particle-depart";
  }

  if (mode === "arrive") {
    return "letter-particle-arrive";
  }

  return "letter-particle-transit";
}

function renderParticleWords(text: string, mode: ParticleWordMode) {
  let letterIndex = 0;
  let wordIndex = 0;

  return (text.match(/\S+|\s+/g) ?? []).map((token, tokenIndex) => {
    if (/^\s+$/.test(token)) {
      return (
        <span key={`${mode}-gap-${tokenIndex}`} className="particle-word-gap" aria-hidden="true">
          {" "}
        </span>
      );
    }

    const currentWordIndex = wordIndex;
    wordIndex += 1;

    return (
      <span
        key={`${mode}-word-${tokenIndex}-${token}`}
        data-particle-word="true"
        className="particle-word"
        style={{ animationDelay: `${Math.min(currentWordIndex, 18) * 22}ms` }}
      >
        {Array.from(token).map((char) => {
          const index = letterIndex;
          letterIndex += 1;

          return (
            <span
              key={`${mode}-${index}-${char}`}
              data-particle-letter="true"
              className={["particle-letter", getParticleLetterClass(mode)].join(" ")}
              style={particleLetterStyle(index)}
            >
              {char}
            </span>
          );
        })}
      </span>
    );
  });
}

export function SideTravelParticles({
  from,
  to,
  plan,
  title,
  body,
  nextTitle,
  nextBody,
  durationMs = 1240,
}: {
  from: ParticleSide;
  to: ParticleSide;
  plan?: TextParticleTravelPlan;
  title: string;
  body: string;
  nextTitle?: string;
  nextBody?: string;
  durationMs?: number;
}) {
  const travelPlan = plan ?? getTextParticleTravelPlan({ from, to, durationMs });
  const resolvedNextTitle = nextTitle ?? title;
  const resolvedNextBody = nextBody ?? body;

  return (
    <div
      data-side-particle-transport="true"
      data-side-particle-from={from}
      data-side-particle-to={to}
      data-side-particle-phase={travelPlan.phase}
      data-side-particle-duration-ms={travelPlan.durationMs}
      data-side-particle-origin-left={travelPlan.originRect.left}
      data-side-particle-origin-top={travelPlan.originRect.top}
      data-side-particle-destination-left={travelPlan.destinationRect.left}
      data-side-particle-destination-top={travelPlan.destinationRect.top}
      data-side-particle-arc-y={travelPlan.arcY}
      className="side-particle-transport"
      style={
        {
          "--side-origin-left": `${travelPlan.originRect.left}px`,
          "--side-origin-top": `${travelPlan.originRect.top}px`,
          "--side-origin-width": `${travelPlan.originRect.width}px`,
          "--side-destination-width": `${travelPlan.destinationRect.width}px`,
          "--side-flight-x": `${travelPlan.deltaX}px`,
          "--side-flight-y": `${travelPlan.deltaY}px`,
          "--side-mid-x": `${travelPlan.midX}px`,
          "--side-mid-y": `${travelPlan.midY}px`,
          "--side-flight-duration": `${travelPlan.durationMs}ms`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className="side-particle-card side-particle-card-depart">
        <div className="side-particle-title">{renderParticleWords(title, "depart")}</div>
        <div className="side-particle-body">{renderParticleWords(body, "depart")}</div>
      </div>
      <div className="side-particle-card side-particle-card-arrive">
        <div className="side-particle-title">{renderParticleWords(resolvedNextTitle, "arrive")}</div>
        <div className="side-particle-body">{renderParticleWords(resolvedNextBody, "arrive")}</div>
      </div>
    </div>
  );
}

function getTextSideForPhoneState(state: CinematicPhoneState): ParticleSide {
  return state.placement === "left" ? "right" : "left";
}

function getCompanionSceneParticleCopy(copy: SiteCopy, sceneKey: CompanionPhoneSceneKey, state: CinematicPhoneState) {
  if (sceneKey === "hero") {
    return { title: copy.hero.title, body: copy.hero.subtitle };
  }

  if (sceneKey === "intro") {
    return { title: copy.intro.title, body: copy.intro.body };
  }

  if (sceneKey === "onlineMode") {
    return { title: copy.modes.online, body: copy.modes.body };
  }

  if (sceneKey === "offlineMode") {
    return { title: copy.modes.offline, body: copy.modes.body };
  }

  if (sceneKey === "cinematic") {
    const activeCopy = copy.cinematic.chapters[state.chapter.key];
    return {
      title: state.chapter.key === "opening" ? copy.cinematic.title : activeCopy.title,
      body: state.chapter.key === "opening" ? copy.cinematic.body : activeCopy.body,
    };
  }

  if (sceneKey === "architecture") {
    return { title: copy.architecture.title, body: copy.architecture.body };
  }

  if (sceneKey === "security") {
    return { title: copy.security.title, body: copy.security.body };
  }

  if (sceneKey === "roadmap") {
    return { title: copy.roadmap.title, body: copy.roadmap.body };
  }

  return { title: copy.cta.title, body: copy.cta.body };
}

function getTextParticleViewportRect(rect: DOMRect): TextParticleViewportRect | null {
  if (rect.width <= 0 || rect.height <= 0) {
    return null;
  }

  return normalizeTextParticleRect({
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  });
}

function mergeTextParticleRects(rects: TextParticleViewportRect[]): TextParticleViewportRect | null {
  if (rects.length === 0) {
    return null;
  }

  const left = Math.min(...rects.map((rect) => rect.left));
  const top = Math.min(...rects.map((rect) => rect.top));
  const right = Math.max(...rects.map((rect) => rect.left + rect.width));
  const bottom = Math.max(...rects.map((rect) => rect.top + rect.height));

  return normalizeTextParticleRect({
    left,
    top,
    width: right - left,
    height: bottom - top,
  });
}

function measureCompanionSceneTextRect(
  sceneKey: CompanionPhoneSceneKey,
  sceneCopy: { title: string; body: string },
): TextParticleViewportRect | null {
  if (typeof document === "undefined") {
    return null;
  }

  const section = document.querySelector<HTMLElement>(`[data-phone-scene="${sceneKey}"]`);
  if (!section) {
    return null;
  }

  const particleTexts = Array.from(section.querySelectorAll<HTMLElement>("[data-particle-text]"));
  const labels = new Set([sceneCopy.title, sceneCopy.body]);
  const exactMatches = particleTexts.filter((element) => labels.has(element.getAttribute("aria-label") ?? ""));
  const measuredElements = exactMatches.length > 0 ? exactMatches : particleTexts.slice(0, 2);
  const rects = measuredElements
    .map((element) => getTextParticleViewportRect(element.getBoundingClientRect()))
    .filter((rect): rect is TextParticleViewportRect => Boolean(rect));

  return mergeTextParticleRects(rects);
}

function TextParticleWebGL({ text }: { text: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "180px 0px",
    });
    observer.observe(canvas);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      return;
    }

    const count = Math.max(28, Math.min(180, text.replace(/\s/g, "").length * 5));
    const columns = Math.max(1, Math.ceil(Math.sqrt(count)));
    const rows = Math.max(1, Math.ceil(count / columns));
    const particles = Array.from({ length: count }, (_, index) => {
      const column = (index % columns) / Math.max(1, columns - 1);
      const row = Math.floor(index / columns) / Math.max(1, rows - 1);

      return {
        originX: Math.sin(index * 17.13) * 0.75 + 0.5,
        originY: Math.cos(index * 9.71) * 0.58 + 0.5,
        targetX: column,
        targetY: row,
        delay: (index % 23) / 72,
      };
    });

    let frame = 0;
    let width = 0;
    let height = 0;
    const start = performance.now();

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const render = (time: number) => {
      const progress = clamp((time - start) / 820);
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        const local = clamp((progress - particle.delay) / 0.72);
        const eased = 1 - (1 - local) ** 3;
        const x = (particle.originX + (particle.targetX - particle.originX) * eased) * width;
        const y = (particle.originY + (particle.targetY - particle.originY) * eased) * height;
        const radius = 1.2 + (1 - eased) * 2.4;
        context.globalAlpha = 0.18 + eased * 0.58;
        context.fillStyle = "#b8f35a";
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      });

      context.globalAlpha = 1;

      if (progress < 1) {
        frame = window.requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      context.clearRect(0, 0, width, height);
    };
  }, [active, text]);

  return <canvas ref={canvasRef} data-particle-webgl="true" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}

export function ParticleText({
  as: Component,
  text,
  className,
}: {
  as: "h1" | "h2" | "h3" | "p";
  text: string;
  className: string;
}) {
  const [currentText, setCurrentText] = useState(text);
  const [previousText, setPreviousText] = useState<string | null>(null);

  useEffect(() => {
    if (text === currentText) {
      return;
    }

    setPreviousText(currentText);
    setCurrentText(text);
    const timeout = window.setTimeout(() => setPreviousText(null), 760);

    return () => window.clearTimeout(timeout);
  }, [currentText, text]);

  return (
    <Component data-particle-text="true" aria-label={currentText} className={["relative", className].join(" ")}>
      <TextParticleWebGL text={currentText} />
      {previousText ? (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          {renderParticleWords(previousText, "out")}
        </span>
      ) : null}
      <span aria-hidden="true" className="relative inline">
        {renderParticleWords(currentText, "in")}
      </span>
    </Component>
  );
}

function LocalDevice({
  role,
  roleLabel,
  title,
  detail,
}: {
  role: "sender" | "receiver";
  roleLabel: string;
  title: string;
  detail: string;
}) {
  const isSender = role === "sender";

  return (
    <div data-local-device={role} className={["local-device-phone", isSender ? "local-device-sender" : "local-device-receiver"].join(" ")}>
      <div className="local-device-screen">
        <div className="flex items-center justify-between border-b border-white/10 px-2 py-1.5">
          <AirPayLogo className="h-5 w-12" />
          <span className={["size-2", isSender ? "bg-[var(--cyan)]" : "bg-[var(--lime)]"].join(" ")} />
        </div>
        <div className="grid h-[calc(100%-2rem)] content-center gap-2 p-3">
          <p className={["text-[9px] font-semibold uppercase tracking-normal", isSender ? "text-[var(--cyan)]" : "text-[var(--lime)]"].join(" ")}>
            {roleLabel}
          </p>
          <p className="text-sm font-semibold leading-4 text-white">{title}</p>
          <p className="text-[10px] leading-4 text-white/60">{detail}</p>
          <div className="mt-1 grid grid-cols-3 gap-1" data-local-device-motion="payload-meter">
            <span className="local-device-meter h-6 bg-white/10" />
            <span className="local-device-meter h-6 bg-white/10" />
            <span className="local-device-meter h-6 bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

function LocalParticleStream({
  direction,
  color,
}: {
  direction: "sender-to-receiver" | "receiver-to-sender";
  color: "blue" | "green";
}) {
  return (
    <div
      data-local-particle-stream={direction}
      data-local-particle-path="bezier-upper-near-field-arc"
      data-local-particle-direction={direction === "receiver-to-sender" ? "reverse" : "forward"}
      className={["local-particle-stream", `local-particle-${color}`, direction === "receiver-to-sender" ? "local-particle-return" : ""].join(" ")}
      aria-hidden="true"
    >
      {Array.from({ length: 9 }).map((_, index) => (
        <span key={`${direction}-${index}`} style={{ animationDelay: `${index * 92}ms` }} />
      ))}
    </div>
  );
}

function createFallbackPhone(THREE: ThreeModule) {
  const group = new THREE.Group();
  const limeMaterial = new THREE.MeshBasicMaterial({
    color: "#b8f35a",
    opacity: 0.2,
    side: THREE.DoubleSide,
    transparent: true,
  });
  const cyanMaterial = new THREE.MeshBasicMaterial({
    color: "#37d6ca",
    opacity: 0.11,
    side: THREE.DoubleSide,
    transparent: true,
  });
  const nearHalo = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.012, 8, 128), limeMaterial);
  const farHalo = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.01, 8, 128), cyanMaterial);

  nearHalo.scale.set(0.66, 1.52, 1);
  farHalo.scale.set(0.82, 1.74, 1);
  farHalo.rotation.z = 0.1;
  group.add(nearHalo, farHalo);

  for (let index = 0; index < 4; index += 1) {
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.34, 0.04),
      new THREE.MeshBasicMaterial({ color: "#b8f35a", opacity: 0.16, transparent: true }),
    );
    const side = index % 2 === 0 ? -1 : 1;
    marker.position.set(side * (1.05 + Math.floor(index / 2) * 0.42), index < 2 ? -1.3 : 1.3, 0);
    marker.rotation.z = side * 0.08;
    group.add(marker);
  }

  return group;
}

function PhoneFallback({ state, copy }: { state: CinematicPhoneState; copy: SiteCopy["cinematic"] }) {
  const chapterCopy = copy.chapters[state.chapter.key];

  return (
    <div
      data-cinematic-phone-surface={state.appMode}
      className={[
        "mx-auto grid place-items-center border-[6px] border-[#dfe8d6] bg-[#11170f] shadow-[0_34px_90px_rgba(0,0,0,0.48)] transition-all duration-500",
        state.orientation === "landscape" ? "aspect-[16/9] w-[min(82vw,560px)]" : "aspect-[9/18] w-[min(58vw,260px)]",
      ].join(" ")}
    >
      <div className="grid h-[82%] w-[82%] content-center gap-4 border border-white/15 bg-[rgba(184,243,90,0.08)] p-5 text-center">
        <p className="text-sm font-semibold uppercase tracking-normal text-[var(--lime)]">{chapterCopy.label}</p>
        <p className="text-xl font-semibold text-white">{chapterCopy.screenTitle}</p>
        <p className="text-sm leading-6 text-[var(--muted)]">{chapterCopy.screenDetail}</p>
      </div>
    </div>
  );
}

function PhoneThreeStage({ state, copy }: { state: CinematicPhoneState; copy: SiteCopy["cinematic"] }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef(state);
  const copyRef = useRef(copy);
  const threeEnabled = useThreeEnabled();

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  useEffect(() => {
    if (!threeEnabled) {
      return;
    }

    const mount = mountRef.current;
    if (!mount) {
      return;
    }

    let disposed = false;
    let animationFrame = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let scene: ThreeScene | undefined;
    let phoneGroup: ThreeGroup | undefined;

    async function start() {
      const THREE = await import("three");

      if (disposed || !mountRef.current) {
        return;
      }

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0.16, 7.4);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = true;
      mountRef.current.appendChild(renderer.domElement);

      const ambient = new THREE.HemisphereLight(0xf4f7ee, 0x17210f, 2.2);
      const key = new THREE.DirectionalLight(0xb8f35a, 3.2);
      const fill = new THREE.DirectionalLight(0x37d6ca, 1.8);
      key.position.set(3.2, 4.5, 4.8);
      fill.position.set(-4, 2, 3);
      key.castShadow = true;
      scene.add(ambient, key, fill);

      phoneGroup = new THREE.Group();
      scene.add(phoneGroup);

      const fallback = createFallbackPhone(THREE);
      phoneGroup.add(fallback);

      const resize = () => {
        if (!renderer || !mountRef.current) {
          return;
        }

        const rect = mountRef.current.getBoundingClientRect();
        renderer.setSize(rect.width, rect.height, false);
        camera.aspect = rect.width / Math.max(1, rect.height);
        camera.updateProjectionMatrix();
      };

      const render = (time: number) => {
        if (disposed || !renderer || !scene || !phoneGroup) {
          return;
        }

        const current = stateRef.current;
        const isLandscape = current.orientation === "landscape";
        const targetZ = isLandscape ? -Math.PI / 2 : 0;
        const placement = placementTargets[current.placement];
        const targetY = isLandscape ? 0.04 : 0.02;
        const targetX = isLandscape ? 0.01 : 0.04;
        const targetScale = current.mockupScale === "immersive" ? 1.18 : current.appMode === "opening" ? 1.06 : 0.98;
        const drift = Math.sin(time * 0.0007) * 0.04;
        const sweep = Math.sin(time * 0.00045 + current.chapterIndex) * 0.12;

        phoneGroup.rotation.z += (targetZ - phoneGroup.rotation.z) * 0.075;
        phoneGroup.rotation.y += (targetY - phoneGroup.rotation.y) * 0.075;
        phoneGroup.rotation.x += (targetX - phoneGroup.rotation.x) * 0.075;
        phoneGroup.scale.setScalar(phoneGroup.scale.x + (targetScale - phoneGroup.scale.x) * 0.08);
        phoneGroup.position.x += (placement.x + sweep - phoneGroup.position.x) * 0.065;
        phoneGroup.position.y += (placement.y + drift - phoneGroup.position.y) * 0.065;

        renderer.render(scene, camera);
        animationFrame = window.requestAnimationFrame(render);
      };

      resize();
      window.addEventListener("resize", resize);
      animationFrame = window.requestAnimationFrame(render);

      const cleanupResize = () => window.removeEventListener("resize", resize);
      const previousDispose = disposeCallbacks.current;
      disposeCallbacks.current = () => {
        cleanupResize();
        previousDispose();
      };
    }

    const disposeCallbacks = { current: () => undefined };
    void start();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      disposeCallbacks.current();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
      if (scene) {
        scene.traverse((object) => {
          const mesh = object as ThreeMesh;
          if (!mesh.isMesh) {
            return;
          }
          mesh.geometry?.dispose();
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((material) => material.dispose());
        });
      }
    };
  }, [threeEnabled]);

  if (!threeEnabled) {
    return <PhoneFallback state={state} copy={copy} />;
  }

  return <div ref={mountRef} className="pointer-events-none h-[52svh] min-h-[430px] w-full lg:h-[68svh]" />;
}

function PhoneMotionApp({
  state,
  copy,
  accent,
}: {
  state: CinematicPhoneState;
  copy: SiteCopy["cinematic"];
  accent: string;
}) {
  const appCopy = copy.app;
  const activeAppCopy = appCopy.chapters[state.chapter.key];

  return (
    <div data-phone-motion-design="wallet-stack" className="h-full overflow-hidden bg-[#060806] text-left">
      <div className="flex h-9 items-center justify-between border-b border-white/10 bg-[#080c07] px-3">
        <AirPayLogo className="h-5 w-14" />
        <span className="rounded-full border border-white/12 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-normal text-[var(--lime)]">
          {activeAppCopy.status}
        </span>
      </div>
      <div className="h-[calc(100%-2.25rem)] overflow-hidden">
        <div
          className="transition-transform duration-700"
          style={{ transform: `translateY(-${state.chapterIndex * 15}%)` }}
        >
          <div className="grid min-h-40 gap-3 bg-[radial-gradient(circle_at_70%_18%,rgba(55,214,202,0.18),transparent_34%),radial-gradient(circle_at_20%_10%,rgba(184,243,90,0.24),transparent_38%),#071007] p-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-normal text-[var(--lime)]">{appCopy.dashboardTitle}</p>
              <p className="mt-2 text-[11px] leading-4 text-white/58">{appCopy.dashboardBody}</p>
            </div>
            <div className="grid grid-cols-[1.1fr_0.9fr] gap-2">
              <div className="border border-white/10 bg-white/[0.06] p-2">
                <p className="text-[8px] uppercase tracking-normal text-white/45">{appCopy.balanceLabel}</p>
                <p className="mt-1 text-xl font-semibold leading-6 text-white">{appCopy.balanceValue}</p>
              </div>
              <div className="border border-[var(--lime)]/40 bg-[rgba(184,243,90,0.08)] p-2">
                <p className="text-[8px] uppercase tracking-normal text-[var(--lime)]">{appCopy.trustLimitLabel}</p>
                <p className="mt-1 text-lg font-semibold leading-6 text-white">{appCopy.trustLimitValue}</p>
              </div>
            </div>
            <div data-app-signal-strip="true" className="grid grid-cols-3 gap-1.5">
              {appCopy.signalStrip.map((signal, index) => (
                <span key={signal} className="app-signal-chip border border-white/10 bg-white/[0.055] px-1.5 py-1 text-[7px] font-semibold uppercase tracking-normal text-white/58" style={{ animationDelay: `${index * 130}ms` }}>
                  {signal}
                </span>
              ))}
            </div>
          </div>
          {cinematicPhoneChapters.slice(1, 5).map((chapter) => {
            const miniCopy = copy.chapters[chapter.key];
            const miniAppCopy = appCopy.chapters[chapter.key];
            const active = chapter.key === state.chapter.key;
            return (
              <div
                key={chapter.key}
                data-app-chapter-card={chapter.key}
                className={[
                  "grid min-h-34 content-center border-t border-white/10 p-4",
                  active ? "app-active-chapter" : "",
                ].join(" ")}
                style={{
                  background: active ? "rgba(184,243,90,0.09)" : "rgba(255,255,255,0.025)",
                  borderColor: active ? `${accent}66` : undefined,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-normal" style={{ color: active ? accent : "rgba(244,247,238,0.52)" }}>
                      {miniCopy.label}
                    </p>
                    <p className="mt-2 text-base font-semibold leading-5 text-white">{miniCopy.screenTitle}</p>
                  </div>
                  <div className="shrink-0 border border-white/10 bg-black/20 px-2 py-1 text-right">
                    <p className="text-[7px] uppercase tracking-normal text-white/40">{miniAppCopy.metricLabel}</p>
                    <p className="text-[10px] font-semibold text-white">{miniAppCopy.metricValue}</p>
                  </div>
                </div>
                <p className="mt-2 text-[11px] leading-4 text-white/58">{miniCopy.screenDetail}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {miniAppCopy.chips.map((chip) => (
                    <span key={chip} className="app-flow-chip bg-white/[0.08] px-2 py-1 text-[8px] font-semibold uppercase tracking-normal text-white/55">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
          <div data-app-chapter-card="videos" className="grid min-h-32 content-center border-t border-white/10 bg-[#0f0f0f] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-normal text-[#ff6f59]">{copy.chapters.videos.label}</p>
            <p className="mt-2 text-base font-semibold leading-5 text-white">{appCopy.videoStatusLabel}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {copy.videos.slice(0, 2).map((video) => (
                <div key={video.title} className="min-h-12 border border-white/10 bg-white/[0.06] p-2">
                  <p className="truncate text-[8px] font-semibold uppercase tracking-normal text-[#ff6f59]">{video.eyebrow}</p>
                  <p className="mt-1 line-clamp-2 text-[9px] leading-3 text-white/70">{video.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhoneAppSurface({
  state,
  copy,
  launching = false,
  stage = "section",
}: {
  state: CinematicPhoneState;
  copy: SiteCopy["cinematic"];
  launching?: boolean;
  stage?: "section" | "global" | "inline";
}) {
  const effectiveState = launching
    ? {
        ...state,
        chapter: cinematicPhoneChapters[0],
        chapterIndex: 0,
        chapterProgress: 0,
        orientation: "portrait" as const,
        placement: "right" as const,
        appMode: "opening" as const,
        mockupScale: "standard" as const,
      }
    : state;
  const chapterCopy = copy.chapters[effectiveState.chapter.key];
  const appCopy = copy.app;
  const placement = placementTargets[effectiveState.placement];
  const isLandscape = effectiveState.orientation === "landscape";
  const isYoutube = effectiveState.appMode === "youtube";
  const isGlobal = stage === "global";
  const isInline = stage === "inline";
  const isHeaderFloat = isGlobal && !launching && effectiveState.chapter.key === "opening";
  const accent = accentColors[effectiveState.chapter.accent];
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const selectedVideo = copy.videos[selectedVideoIndex] ?? copy.videos[0];
  const surfaceSize =
    launching && isGlobal
      ? "aspect-[9/18] w-[min(72vw,340px)]"
      : isHeaderFloat
        ? "aspect-[9/18] w-[min(38vw,190px)] sm:w-[min(19vw,210px)]"
        : isYoutube
      ? "aspect-video"
      : isLandscape
        ? "aspect-video w-[min(88vw,760px)]"
        : isGlobal
          ? "aspect-[9/18] w-[min(56vw,240px)] sm:w-[min(34vw,300px)] xl:w-[min(24vw,330px)]"
          : "aspect-[9/18] w-[min(54vw,310px)] sm:w-[min(36vw,330px)]";
  const openingScale = effectiveState.appMode === "opening" ? 0.94 + effectiveState.chapterProgress * 0.12 : 1;
  const positionClass = isInline
    ? "relative"
    : isGlobal
      ? launching
        ? "pointer-events-none fixed left-1/2 top-1/2 z-[80]"
        : isYoutube
        ? "pointer-events-auto fixed left-1/2 top-1/2 z-[60]"
        : isHeaderFloat
          ? "pointer-events-none fixed left-1/2 top-[42%] z-40"
          : "pointer-events-none fixed left-1/2 top-[54%] z-40"
      : isYoutube
        ? "pointer-events-auto fixed left-1/2 top-1/2 z-50"
        : "pointer-events-none absolute left-1/2 top-1/2 z-30";
  const globalRotation = isYoutube ? "0deg" : effectiveState.placement === "left" ? "-7deg" : effectiveState.placement === "right" ? "5deg" : "0deg";
  const sectionTransform = isYoutube
    ? "translate3d(-50%, -50%, 0)"
    : `translate3d(calc(-50% + ${placement.cssX}), -50%, 0) scale(${openingScale})`;
  const globalTransform = isYoutube
    ? "translate3d(-50%, -50%, 0) rotate(0deg)"
    : launching
      ? "translate3d(-50%, -50%, 0) rotate(0deg) scale(1)"
    : `translate3d(calc(-50% + ${placement.cssX}), -50%, 0) rotate(${globalRotation}) scale(${openingScale})`;

  useEffect(() => {
    if (!isYoutube) {
      setSelectedVideoIndex(0);
    }
  }, [isYoutube]);

  if (effectiveState.appMode === "promise" && !launching) {
    const localExchangeWidth = isGlobal
      ? "w-[min(90vw,620px)]"
      : isInline
        ? "w-[min(88vw,560px)]"
        : "w-[min(86vw,590px)]";
    const localPositionClass = isInline
      ? "relative"
      : isGlobal
        ? "pointer-events-none fixed left-1/2 top-[54%] z-40"
        : "pointer-events-none absolute left-1/2 top-1/2 z-30";
    const localCssX =
      effectiveState.placement === "right"
        ? "min(26vw, 300px)"
        : effectiveState.placement === "left"
          ? "calc(-1 * min(26vw, 300px))"
          : placement.cssX;
    const localTransform = isInline
      ? undefined
      : `translate3d(calc(-50% + ${localCssX}), -50%, 0) rotate(${globalRotation}) scale(0.96)`;

    return (
      <div
        data-shared-phone="airpay-cinematic"
        data-cinematic-phone-surface={effectiveState.appMode}
        data-offline-local-exchange="true"
        className={[
          localPositionClass,
          isGlobal ? "phone-bob" : "",
          "local-exchange-shell overflow-visible transition-[width,transform,box-shadow,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
          localExchangeWidth,
        ].join(" ")}
        style={{
          boxShadow: "none",
          transform: localTransform,
        }}
      >
        <div className="local-exchange-stage relative grid min-h-[236px] grid-cols-[1fr_1fr] items-center gap-20 p-2 max-sm:gap-8">
          <LocalDevice
            role="sender"
            roleLabel={appCopy.localExchange.senderRole}
            title={appCopy.localExchange.senderTitle}
            detail={appCopy.localExchange.senderDetail}
          />
          <LocalParticleStream direction="sender-to-receiver" color="blue" />
          <LocalParticleStream direction="receiver-to-sender" color="green" />
          <LocalDevice
            role="receiver"
            roleLabel={appCopy.localExchange.receiverRole}
            title={appCopy.localExchange.receiverTitle}
            detail={appCopy.localExchange.receiverDetail}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      data-shared-phone="airpay-cinematic"
      data-cinematic-phone-surface={effectiveState.appMode}
      data-phone-launching={launching ? "true" : undefined}
      data-phone-header-float={isHeaderFloat ? "true" : undefined}
      className={[
        positionClass,
        isGlobal && !isYoutube ? "phone-bob" : "",
        "overflow-visible border-[9px] border-[#dfe8d6] bg-[#0d120c] p-2 backdrop-blur-md transition-[width,transform,box-shadow,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
        isLandscape ? "rounded-[2.4rem]" : "rounded-[3.1rem]",
        surfaceSize,
      ].join(" ")}
      style={{
        boxShadow: `0 28px 110px rgba(0,0,0,0.62), 0 0 78px ${accent}30`,
        transform: isInline ? undefined : isGlobal ? globalTransform : sectionTransform,
        width: isYoutube ? "min(96vw, calc((100svh - 5.5rem) * 1.777))" : undefined,
      }}
    >
      {!isLandscape ? (
        <span className="absolute left-1/2 top-3 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/60" />
      ) : (
        <span className="absolute left-3 top-1/2 z-20 h-12 w-1.5 -translate-y-1/2 rounded-full bg-black/60" />
      )}
      <div
        data-cinematic-phone-screen=""
        className={[
          "relative h-full overflow-hidden bg-[#050705]",
          isLandscape ? "rounded-[1.65rem]" : "rounded-[2.35rem]",
        ].join(" ")}
      >
        {isYoutube ? (
          <div data-cinematic-video-list="" className="grid h-full grid-cols-[1fr_340px] bg-[#0f0f0f] p-3 max-sm:grid-cols-[1fr_128px]">
            <div className="relative min-w-0 overflow-hidden bg-[#171717]">
              <iframe
                data-cinematic-youtube-player="true"
                key={selectedVideo.youtubeUrl}
                className="absolute inset-0 h-full w-full"
                src={getYoutubeEmbedUrl(selectedVideo.youtubeUrl)}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-black/20 px-4 py-3 max-sm:px-2 max-sm:py-1.5">
                <span className="text-xs font-semibold uppercase tracking-normal text-white max-sm:text-[9px]">YouTube</span>
                <span className="h-2 w-16 bg-white/18 max-sm:h-1 max-sm:w-8" />
              </div>
            </div>
            <div className="grid content-start gap-3 overflow-y-auto border-l border-white/10 bg-[#1b1b1b] p-3 max-sm:gap-1.5 max-sm:p-1.5">
              <div className="flex items-center justify-between px-1 max-sm:hidden">
                <span className="text-[10px] font-semibold uppercase tracking-normal text-white/50">{appCopy.videoQueueLabel}</span>
                <span className="h-1.5 w-12 bg-[#ff2d20]" />
              </div>
              {copy.videos.map((video, index) => {
                const selected = selectedVideoIndex === index;
                return (
                  <button
                    key={video.title}
                    type="button"
                    aria-pressed={selected}
                    className={[
                      "grid grid-cols-[86px_1fr] gap-3 border border-white/10 bg-white/[0.08] p-2 text-left transition hover:bg-white/[0.14] max-sm:grid-cols-[34px_1fr] max-sm:gap-1.5 max-sm:p-1.5",
                      selected ? "border-[#ff2d20] bg-[#ff2d20]/12" : "",
                    ].join(" ")}
                    onClick={() => setSelectedVideoIndex(index)}
                  >
                    <span className="grid min-h-14 place-items-center bg-[#282828] max-sm:min-h-9">
                      <span className="ml-0.5 h-0 w-0 border-y-[9px] border-y-transparent border-l-[14px] border-l-[#ff2d20] max-sm:border-y-[5px] max-sm:border-l-[8px]" />
                    </span>
                    <span className="min-w-0 self-center">
                      <span className="block truncate text-[10px] font-semibold uppercase tracking-normal text-white/50 max-sm:text-[7px]">{video.eyebrow}</span>
                      <span className="mt-1 block text-xs font-semibold leading-4 text-white max-sm:text-[9px] max-sm:leading-3">{video.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
      ) : effectiveState.appMode === "opening" ? (
        <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_50%_35%,rgba(184,243,90,0.26),transparent_42%),#071007] p-6 text-center">
          <div>
            <AirPayLogo className="mx-auto h-32 w-36 drop-shadow-[0_18px_34px_rgba(55,214,202,0.28)]" />
            <p className="mt-3 text-sm text-[var(--muted)]">{chapterCopy.screenDetail}</p>
            <div data-phone-motion-design="launch-stack" className="mt-5 grid gap-1.5">
              {appCopy.launchSteps.map((step, index) => (
                <span
                  key={step}
                  className="app-launch-step mx-auto w-36 border border-white/10 bg-white/[0.055] px-2 py-1 text-[9px] font-semibold uppercase tracking-normal text-white/62"
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  {step}
                </span>
              ))}
            </div>
            <div data-launch-phone-progress="true" className="mx-auto mt-7 h-1.5 w-32 bg-white/12">
              <div className="h-full bg-[var(--lime)]" style={{ width: `${24 + effectiveState.chapterProgress * 76}%` }} />
            </div>
          </div>
        </div>
      ) : (
        <PhoneMotionApp state={effectiveState} copy={copy} accent={accent} />
        )}
      </div>
    </div>
  );
}

export function GlobalCinematicPhone({ copy }: { copy: SiteCopy }) {
  const scene = useCompanionPhoneState();
  const [launching, setLaunching] = useState(true);
  const state = useMemo(() => getCompanionPhoneStateForScene(scene.key, scene.progress), [scene.key, scene.progress]);
  const textSide = getTextSideForPhoneState(state);
  const sceneCopy = useMemo(() => getCompanionSceneParticleCopy(copy, scene.key, state), [copy, scene.key, state]);
  const previousSceneRef = useRef<{ side: ParticleSide; title: string; body: string; rect: TextParticleViewportRect | null } | null>(null);
  const sideFlightTimeoutRef = useRef<number | null>(null);
  const [sideFlight, setSideFlight] = useState<{
    id: string;
    from: ParticleSide;
    to: ParticleSide;
    plan: TextParticleTravelPlan;
    title: string;
    body: string;
    nextTitle: string;
    nextBody: string;
  } | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLaunching(false), 2450);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    return () => {
      if (sideFlightTimeoutRef.current !== null) {
        window.clearTimeout(sideFlightTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (!sideFlight) {
      delete root.dataset.sideTextTraveling;
      return undefined;
    }

    root.dataset.sideTextTraveling = sideFlight.to;
    const timeout = window.setTimeout(() => {
      if (root.dataset.sideTextTraveling === sideFlight.to) {
        delete root.dataset.sideTextTraveling;
      }
    }, sideFlight.plan.durationMs + 80);

    return () => {
      window.clearTimeout(timeout);
      if (root.dataset.sideTextTraveling === sideFlight.to) {
        delete root.dataset.sideTextTraveling;
      }
    };
  }, [sideFlight]);

  useEffect(() => {
    const previous = previousSceneRef.current;
    const currentRect = measureCompanionSceneTextRect(scene.key, sceneCopy);

    if (previous && previous.side !== textSide && !launching) {
      const plan = getTextParticleTravelPlan({
        from: previous.side,
        to: textSide,
        originRect: previous.rect ?? undefined,
        destinationRect: currentRect ?? undefined,
      });
      setSideFlight({
        id: `${previous.side}-${textSide}-${scene.key}-${state.chapter.key}`,
        from: plan.from,
        to: plan.to,
        plan,
        title: previous.title,
        body: previous.body,
        nextTitle: sceneCopy.title,
        nextBody: sceneCopy.body,
      });

      if (sideFlightTimeoutRef.current !== null) {
        window.clearTimeout(sideFlightTimeoutRef.current);
      }

      sideFlightTimeoutRef.current = window.setTimeout(() => {
        setSideFlight(null);
        sideFlightTimeoutRef.current = null;
      }, plan.durationMs + 80);
      previousSceneRef.current = { side: textSide, title: sceneCopy.title, body: sceneCopy.body, rect: currentRect };

      return undefined;
    }

    previousSceneRef.current = { side: textSide, title: sceneCopy.title, body: sceneCopy.body, rect: currentRect };
    return undefined;
  }, [launching, scene.key, scene.progress, sceneCopy.body, sceneCopy.title, state.chapter.key, textSide]);

  return (
    <>
      <div data-global-side-particle-stage="true" className="global-side-particle-stage">
        {sideFlight ? (
          <SideTravelParticles
            key={sideFlight.id}
            from={sideFlight.from}
            to={sideFlight.to}
            plan={sideFlight.plan}
            title={sideFlight.title}
            body={sideFlight.body}
            nextTitle={sideFlight.nextTitle}
            nextBody={sideFlight.nextBody}
          />
        ) : null}
      </div>
      <PhoneAppSurface copy={copy.cinematic} launching={launching} state={state} stage="global" />
    </>
  );
}

function ChapterList({
  state,
  copy,
  compact = false,
}: {
  state: CinematicPhoneState;
  copy: SiteCopy["cinematic"];
  compact?: boolean;
}) {
  return (
    <div className="grid gap-3">
      {cinematicPhoneChapters.map((chapter, index) => {
        const chapterCopy = copy.chapters[chapter.key];
        const active = index === state.chapterIndex;
        const color = accentColors[chapter.accent];

        return (
          <article
            key={chapter.key}
            className={[
              "border p-4 transition duration-300",
              compact ? "lg:p-3" : "",
              active ? "border-[var(--lime)] bg-[rgba(184,243,90,0.09)]" : "border-white/12 bg-white/[0.035]",
            ].join(" ")}
            style={active ? { borderColor: color } : undefined}
          >
            <div className="flex items-center gap-3">
              <span className="metric text-sm font-semibold" style={{ color }}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm font-semibold uppercase tracking-normal text-white">{chapterCopy.label}</p>
            </div>
            <h3 className={["mt-3 font-semibold text-white", compact ? "text-sm leading-5" : "text-lg leading-6"].join(" ")}>
              {chapterCopy.title}
            </h3>
            {!compact ? <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{chapterCopy.body}</p> : null}
          </article>
        );
      })}
    </div>
  );
}

function VideoRail({ state, copy }: { state: CinematicPhoneState; copy: SiteCopy["cinematic"] }) {
  const active = state.chapter.key === "videos";

  return (
    <div className={["grid gap-3 transition duration-500 sm:grid-cols-3 lg:grid-cols-1", active ? "opacity-100" : "opacity-55"].join(" ")}>
      {copy.videos.map((video, index) => (
        <div key={video.title} className="border border-white/12 bg-[#0b1009] p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-normal text-[var(--coral)]">{video.eyebrow}</span>
            <span className="grid size-9 place-items-center bg-[#ff2d20]">
              <span className="ml-0.5 h-0 w-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-white" />
            </span>
          </div>
          <p className="mt-5 text-base font-semibold leading-6 text-white">{video.title}</p>
          <div className="mt-4 h-1 bg-white/10">
            <div
              className="h-full bg-[var(--lime)] transition-all duration-500"
              style={{ width: active ? `${38 + index * 22}%` : "18%" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CinematicPhoneMoment({ copy, locale }: { copy: SiteCopy; locale: Locale }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progress = useCinematicProgress(sectionRef);
  const state = useMemo(() => getCinematicPhoneState(progress), [progress]);
  const activeCopy = copy.cinematic.chapters[state.chapter.key];
  const textOnRight = state.placement === "left";

  return (
    <section
      id="cinematic"
      data-phone-scene="cinematic"
      ref={sectionRef}
      className="relative bg-[#060806] px-5 py-24 sm:px-8 lg:h-[520svh] lg:py-0 section-grid"
      aria-labelledby={`cinematic-phone-title-${locale}`}
    >
      <div className="mx-auto max-w-7xl lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center">
        <div className="grid w-full gap-10 lg:grid-cols-2 lg:items-center">
          <div
            className={[
              "reveal-up transition-[transform,opacity] duration-700",
              textOnRight ? "lg:col-start-2 lg:translate-x-8" : "lg:col-start-1 lg:-translate-x-4",
              state.appMode === "youtube" ? "lg:opacity-30" : "opacity-100",
            ].join(" ")}
          >
            <p className="text-sm font-semibold uppercase tracking-normal text-[var(--lime)]">{copy.cinematic.kicker}</p>
            <ParticleText
              as="h2"
              text={state.chapter.key === "opening" ? copy.cinematic.title : activeCopy.title}
              className="mt-4 text-balance text-3xl font-semibold text-white sm:text-5xl"
            />
            <p id={`cinematic-phone-title-${locale}`} className="sr-only">
              {copy.cinematic.title}
            </p>
            <ParticleText
              as="p"
              text={state.chapter.key === "opening" ? copy.cinematic.body : activeCopy.body}
              className="mt-6 text-base leading-8 text-[var(--muted)] sm:text-lg"
            />
            <div className="mt-8 border border-white/12 bg-[#0b1009]/82 p-5 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-normal" style={{ color: accentColors[state.chapter.accent] }}>
                {activeCopy.label}
              </p>
              <ParticleText
                as="h3"
                text={activeCopy.screenTitle}
                className="mt-4 text-2xl font-semibold leading-8 text-white"
              />
              <div className="mt-7 h-1 bg-white/10">
                <div className="h-full bg-[var(--lime)] transition-all duration-500" style={{ width: `${Math.round(state.totalProgress * 100)}%` }} />
              </div>
            </div>
            <div className="mt-8 hidden lg:block">
              <ChapterList state={state} copy={copy.cinematic} compact />
            </div>
          </div>

          <div className={["grid min-h-[520px] content-end gap-6 transition-opacity duration-700 lg:min-h-[68svh]", textOnRight ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-2"].join(" ")}>
            <VideoRail state={state} copy={copy.cinematic} />
          </div>

          <div className="lg:hidden">
            <ChapterList state={state} copy={copy.cinematic} />
          </div>
        </div>
      </div>
    </section>
  );
}
