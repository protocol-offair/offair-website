export type CinematicPhoneChapterKey = "opening" | "online" | "promise" | "transport" | "reconciliation" | "videos";
export type CompanionPhoneSceneKey =
  | "hero"
  | "intro"
  | "onlineMode"
  | "offlineMode"
  | "cinematic"
  | "architecture"
  | "security"
  | "roadmap"
  | "cta";

export type CinematicPhoneOrientation = "portrait" | "landscape";
export type CinematicPhonePlacement = "center" | "left" | "right" | "wide";
export type CinematicPhoneAppMode = "opening" | "airpay" | "promise" | "transport" | "sync" | "youtube";
export type CinematicPhoneMockupScale = "standard" | "immersive";

export interface CinematicPhoneChapter {
  key: CinematicPhoneChapterKey;
  accent: "lime" | "cyan" | "amber" | "coral";
  orientation: CinematicPhoneOrientation;
  placement: CinematicPhonePlacement;
  appMode: CinematicPhoneAppMode;
  mockupScale: CinematicPhoneMockupScale;
}

export interface CinematicPhoneState {
  chapter: CinematicPhoneChapter;
  chapterIndex: number;
  chapterProgress: number;
  totalProgress: number;
  orientation: CinematicPhoneOrientation;
  placement: CinematicPhonePlacement;
  appMode: CinematicPhoneAppMode;
  mockupScale: CinematicPhoneMockupScale;
}

export interface CompanionPhoneScene {
  key: CompanionPhoneSceneKey;
  chapter: CinematicPhoneChapterKey;
  placement: CinematicPhonePlacement;
}

export const cinematicPhoneChapters: CinematicPhoneChapter[] = [
  { key: "opening", accent: "lime", orientation: "portrait", placement: "right", appMode: "opening", mockupScale: "standard" },
  { key: "online", accent: "cyan", orientation: "portrait", placement: "right", appMode: "airpay", mockupScale: "standard" },
  { key: "promise", accent: "amber", orientation: "portrait", placement: "left", appMode: "promise", mockupScale: "standard" },
  { key: "transport", accent: "cyan", orientation: "portrait", placement: "right", appMode: "transport", mockupScale: "standard" },
  { key: "reconciliation", accent: "coral", orientation: "portrait", placement: "center", appMode: "sync", mockupScale: "standard" },
  { key: "videos", accent: "lime", orientation: "landscape", placement: "wide", appMode: "youtube", mockupScale: "immersive" },
];

export const companionPhoneScenes: CompanionPhoneScene[] = [
  { key: "hero", chapter: "opening", placement: "right" },
  { key: "intro", chapter: "online", placement: "right" },
  { key: "onlineMode", chapter: "online", placement: "right" },
  { key: "offlineMode", chapter: "promise", placement: "right" },
  { key: "cinematic", chapter: "opening", placement: "right" },
  { key: "architecture", chapter: "transport", placement: "right" },
  { key: "security", chapter: "reconciliation", placement: "left" },
  { key: "roadmap", chapter: "promise", placement: "right" },
  { key: "cta", chapter: "reconciliation", placement: "left" },
];

function clampProgress(progress: number) {
  if (!Number.isFinite(progress)) {
    return 0;
  }

  return Math.min(1, Math.max(0, progress));
}

export function getCinematicPhoneState(progress: number): CinematicPhoneState {
  const totalProgress = clampProgress(progress);
  const rawIndex = Math.min(
    cinematicPhoneChapters.length - 1,
    Math.floor(totalProgress * cinematicPhoneChapters.length),
  );
  const chapter = cinematicPhoneChapters[rawIndex];
  const segmentStart = rawIndex / cinematicPhoneChapters.length;
  const segmentSize = 1 / cinematicPhoneChapters.length;
  const chapterProgress = Math.min(1, Math.max(0, (totalProgress - segmentStart) / segmentSize));

  return {
    chapter,
    chapterIndex: rawIndex,
    chapterProgress,
    totalProgress,
    orientation: chapter.orientation,
    placement: chapter.placement,
    appMode: chapter.appMode,
    mockupScale: chapter.mockupScale,
  };
}

export function getCompanionPhoneStateForScene(
  sceneKey: CompanionPhoneSceneKey,
  progress: number,
): CinematicPhoneState {
  if (sceneKey === "cinematic") {
    return getCinematicPhoneState(progress);
  }

  const scene = companionPhoneScenes.find((candidate) => candidate.key === sceneKey) ?? companionPhoneScenes[0];
  const chapter = cinematicPhoneChapters.find((candidate) => candidate.key === scene.chapter) ?? cinematicPhoneChapters[0];
  const sceneIndex = companionPhoneScenes.findIndex((candidate) => candidate.key === scene.key);
  const totalProgress = (Math.max(0, sceneIndex) + clampProgress(progress)) / companionPhoneScenes.length;

  return {
    chapter: { ...chapter, placement: scene.placement },
    chapterIndex: Math.max(0, cinematicPhoneChapters.findIndex((candidate) => candidate.key === chapter.key)),
    chapterProgress: clampProgress(progress),
    totalProgress,
    orientation: chapter.orientation,
    placement: scene.placement,
    appMode: chapter.appMode,
    mockupScale: chapter.mockupScale,
  };
}
