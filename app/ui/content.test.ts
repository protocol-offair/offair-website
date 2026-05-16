import { describe, expect, it } from "vitest";

import { content } from "./content";

describe("site content", () => {
  it("provides real YouTube links for every cinematic video", () => {
    const expectedVideoUrls = [
      "https://www.youtube.com/watch?v=wSlNUQv5ob0",
      "https://www.youtube.com/watch?v=kylnqN9nu8c",
      "https://www.youtube.com/playlist?list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc",
    ];

    for (const localeCopy of Object.values(content)) {
      expect(localeCopy.cinematic.videos).toHaveLength(3);
      expect(localeCopy.cinematic.videos.map((video) => video.youtubeUrl)).toEqual(expectedVideoUrls);
    }
  });
});
