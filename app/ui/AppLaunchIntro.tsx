"use client";

import React, { useEffect, useState } from "react";

import type { SiteCopy } from "./content";

export function AppLaunchIntro({ copy }: { copy: SiteCopy }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 2450);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div
      className={[
        "pointer-events-none fixed inset-0 z-[70] bg-[#060806] transition duration-700",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      ].join(" ")}
      aria-hidden={!visible}
    >
      <span className="sr-only">{copy.cinematic.chapters.opening.screenDetail}</span>
    </div>
  );
}
