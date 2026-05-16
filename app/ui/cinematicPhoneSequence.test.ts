import { describe, expect, it } from "vitest";

import {
  companionPhoneScenes,
  cinematicPhoneChapters,
  getCinematicPhoneState,
  getCompanionPhoneStateForScene,
} from "./cinematicPhoneSequence";

describe("cinematic phone sequence", () => {
  it("clamps scroll progress and maps it to ordered chapters", () => {
    expect(getCinematicPhoneState(-0.25).chapter.key).toBe("opening");
    expect(getCinematicPhoneState(0).chapter.key).toBe("opening");
    expect(getCinematicPhoneState(0.19).chapter.key).toBe("online");
    expect(getCinematicPhoneState(0.36).chapter.key).toBe("promise");
    expect(getCinematicPhoneState(0.53).chapter.key).toBe("transport");
    expect(getCinematicPhoneState(0.69).chapter.key).toBe("reconciliation");
    expect(getCinematicPhoneState(0.88).chapter.key).toBe("videos");
    expect(getCinematicPhoneState(1.4).chapter.key).toBe("videos");
  });

  it("uses landscape orientation only for the YouTube video chapter", () => {
    for (const [index, chapter] of cinematicPhoneChapters.entries()) {
      const progress = (index + 0.5) / cinematicPhoneChapters.length;
      const state = getCinematicPhoneState(progress);

      expect(state.orientation).toBe(chapter.key === "videos" ? "landscape" : "portrait");
    }
  });

  it("reports bounded chapter progress for screen transitions", () => {
    const state = getCinematicPhoneState(0.5);

    expect(state.chapterProgress).toBeGreaterThanOrEqual(0);
    expect(state.chapterProgress).toBeLessThanOrEqual(1);
    expect(state.totalProgress).toBe(0.5);
  });

  it("moves the phone around the stage and switches apps for the final video chapter", () => {
    expect(getCinematicPhoneState(0.02).placement).toBe("right");
    expect(getCinematicPhoneState(0.2).placement).toBe("right");
    expect(getCinematicPhoneState(0.38).placement).toBe("left");
    expect(getCinematicPhoneState(0.55).placement).toBe("right");
    expect(getCinematicPhoneState(0.72).placement).toBe("center");
    expect(getCinematicPhoneState(0.9).placement).toBe("wide");
    expect(getCinematicPhoneState(0.9).appMode).toBe("youtube");
  });

  it("uses an immersive mockup scale when YouTube videos open", () => {
    expect(getCinematicPhoneState(0.5).mockupScale).toBe("standard");
    expect(getCinematicPhoneState(0.9).mockupScale).toBe("immersive");
  });

  it("maps the whole page into companion phone scenes", () => {
    expect(companionPhoneScenes.map((scene) => scene.key)).toEqual([
      "hero",
      "intro",
      "onlineMode",
      "offlineMode",
      "cinematic",
      "architecture",
      "security",
      "roadmap",
      "cta",
    ]);

    expect(getCompanionPhoneStateForScene("hero", 0).placement).toBe("right");
    expect(getCompanionPhoneStateForScene("onlineMode", 0.5).appMode).toBe("airpay");
    expect(getCompanionPhoneStateForScene("onlineMode", 0.5).placement).toBe("right");
    expect(getCompanionPhoneStateForScene("offlineMode", 0.5).appMode).toBe("promise");
    expect(getCompanionPhoneStateForScene("offlineMode", 0.5).placement).toBe("right");
    expect(getCompanionPhoneStateForScene("security", 0.5).placement).toBe("left");
    expect(getCompanionPhoneStateForScene("cinematic", 0.9).appMode).toBe("youtube");
  });
});
