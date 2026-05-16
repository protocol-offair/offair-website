import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AppLaunchIntro } from "./AppLaunchIntro";
import { getTextParticleTravelPlan, getYoutubeEmbedUrl, ParticleText, PhoneAppSurface, SideTravelParticles } from "./CinematicPhoneMoment";
import { getCinematicPhoneState, getCompanionPhoneStateForScene } from "./cinematicPhoneSequence";
import { content } from "./content";
import { WebsitePage } from "./WebsitePage";

describe("single phone launch", () => {
  it("keeps the opening loading state inside the same phone surface used later", () => {
    const html = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} launching state={getCinematicPhoneState(0)} stage="inline" />,
    );

    expect(html).toContain('data-shared-phone="airpay-cinematic"');
    expect(html).toContain('data-cinematic-phone-screen=""');
    expect(html).toContain('data-launch-phone-progress="true"');
    expect(html).toContain("Wallet app launching");
  });

  it("does not render a second smartphone layer above the hero during launch", () => {
    const html = renderToStaticMarkup(<AppLaunchIntro copy={content.en} />);

    expect(html).not.toContain('data-shared-phone="airpay-cinematic"');
    expect(html).not.toContain('data-launch-phone-progress="true"');
  });

  it("uses the official AirPay logo in the header and phone launch surface", () => {
    const phoneHtml = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} launching state={getCinematicPhoneState(0)} stage="inline" />,
    );
    const pageHtml = renderToStaticMarkup(<WebsitePage copy={content.en} locale="en" />);

    expect(phoneHtml).toContain('data-airpay-logo="official"');
    expect(phoneHtml).toContain("/brand/airpay-logo.png");
    expect(pageHtml).toContain('data-airpay-logo="official"');
    expect(pageHtml).toContain("/brand/airpay-logo.png");
  });

  it("keeps the YouTube player readable without a dark overlay on top of the iframe", () => {
    const html = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} state={getCinematicPhoneState(0.95)} stage="inline" />,
    );

    expect(html).toContain('data-cinematic-youtube-player="true"');
    expect(html).toContain("youtube-nocookie.com/embed/wSlNUQv5ob0");
    expect(html).not.toContain("bg-black/50");
  });

  it("builds YouTube embeds for AirPay videos and playlists", () => {
    const mvpEmbed = getYoutubeEmbedUrl("https://www.youtube.com/watch?v=wSlNUQv5ob0");
    const playlistEmbed = getYoutubeEmbedUrl("https://www.youtube.com/playlist?list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc");

    expect(mvpEmbed).toContain("youtube-nocookie.com/embed/wSlNUQv5ob0");
    expect(playlistEmbed).toContain("youtube-nocookie.com/embed/videoseries");
    expect(playlistEmbed).toContain("list=PLjuLKiMkc4NgS7HLp3YuuOCORhbzi98Oc");
  });

  it("shows two local devices with bidirectional arced particles during offline promise transactions", () => {
    const html = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} state={getCinematicPhoneState(0.38)} stage="inline" />,
    );

    expect(html).toContain('data-offline-local-exchange="true"');
    expect(html).toContain("local-exchange-stage");
    expect(html).toContain('data-local-device="sender"');
    expect(html).toContain('data-local-device="receiver"');
    expect(html).toContain('data-local-particle-stream="sender-to-receiver"');
    expect(html).toContain('data-local-particle-stream="receiver-to-sender"');
    expect(html).toContain('data-local-particle-path="bezier-upper-near-field-arc"');
    expect(html).toContain('data-local-particle-direction="forward"');
    expect(html).toContain('data-local-particle-direction="reverse"');
    expect(html).toContain("local-particle-blue");
    expect(html).toContain("local-particle-green");
    expect(html).toContain("Sender");
    expect(html).toContain("Receiver");
    expect(html).not.toContain("Transmissor");
    expect(html).not.toContain("bg-[#06100f]/70");
    expect(html).not.toContain("backdrop-blur-md");
  });

  it("internationalizes the copy rendered inside the phone screens", () => {
    const englishHtml = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} state={getCinematicPhoneState(0.24)} stage="inline" />,
    );
    const portugueseHtml = renderToStaticMarkup(
      <PhoneAppSurface copy={content.pt.cinematic} state={getCinematicPhoneState(0.24)} stage="inline" />,
    );
    const portugueseVideoHtml = renderToStaticMarkup(
      <PhoneAppSurface copy={content.pt.cinematic} state={getCinematicPhoneState(0.95)} stage="inline" />,
    );

    expect(englishHtml).toContain("Offline wallet");
    expect(englishHtml).toContain("Trust limit");
    expect(portugueseHtml).toContain("Wallet offline");
    expect(portugueseHtml).toContain("Limite de confiança");
    expect(portugueseVideoHtml).toContain("A seguir");
    expect(portugueseVideoHtml).not.toContain("Up next");
  });

  it("renders useful motion-design content inside the app, not only decorative bars", () => {
    const html = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} state={getCinematicPhoneState(0.55)} stage="inline" />,
    );

    expect(html).toContain('data-phone-motion-design="wallet-stack"');
    expect(html).toContain('data-app-signal-strip="true"');
    expect(html).toContain('data-app-chapter-card="transport"');
    expect(html).toContain("NFC handshake");
    expect(html).toContain("BLE payload");
    expect(html).toContain("Encrypted local channel");
  });

  it("centers the same phone during loading and shrinks it for the header float", () => {
    const loadingHtml = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} launching state={getCinematicPhoneState(0)} stage="global" />,
    );
    const headerHtml = renderToStaticMarkup(
      <PhoneAppSurface copy={content.en.cinematic} state={getCompanionPhoneStateForScene("hero", 1)} stage="global" />,
    );

    expect(loadingHtml).toContain('data-phone-launching="true"');
    expect(loadingHtml).toContain("top-1/2");
    expect(headerHtml).toContain('data-phone-header-float="true"');
    expect(headerHtml).toContain("phone-bob");
    expect(headerHtml).toContain("top-[42%]");
  });

  it("animates text changes with individual letter particles", () => {
    const html = renderToStaticMarkup(<ParticleText as="h2" text="AirPay" className="" />);

    expect(html).toContain('data-particle-text="true"');
    expect(html).toContain('data-particle-webgl="true"');
    expect(html).toContain('data-particle-letter="true"');
    expect(html).toContain("letter-particle-in");
  });

  it("keeps particle letters grouped inside whole words for natural line breaks", () => {
    const html = renderToStaticMarkup(<ParticleText as="h2" text="AirPay offline flow" className="" />);

    expect(html).toContain('data-particle-word="true"');
    expect(html.match(/data-particle-word="true"/g)?.length).toBe(3);
    expect(html.match(/data-particle-letter="true"/g)?.length).toBe("AirPayofflineflow".length);
    expect(html).not.toContain("particle-letter-space");
  });

  it("uses particle text across the page from the hero onward", () => {
    const html = renderToStaticMarkup(<WebsitePage copy={content.en} locale="en" />);

    expect(html.match(/data-particle-text="true"/g)?.length).toBeGreaterThanOrEqual(12);
    expect(html).toContain('data-global-side-particle-stage="true"');
    expect(html).toContain('aria-label="AirPay"');
    expect(html).toContain('aria-label="Payments should not collapse just because the network is overloaded."');
  });

  it("transports text particles to exact measured text coordinates before reconstructing the next copy", () => {
    const plan = getTextParticleTravelPlan({
      from: "left",
      to: "right",
      originRect: { left: 120, top: 240, width: 420, height: 180 },
      destinationRect: { left: 760, top: 132, width: 510, height: 210 },
    });
    const html = renderToStaticMarkup(
      <SideTravelParticles
        from="left"
        to="right"
        plan={plan}
        title="Offline promise"
        body="Particles cross the screen."
        nextTitle="Online route"
        nextBody="The new text is rebuilt from the same moving particles."
      />,
    );

    expect(plan.phase).toBe("deconstruct-reconstruct");
    expect(plan.from).toBe("left");
    expect(plan.to).toBe("right");
    expect(plan.originRect).toEqual({ left: 120, top: 240, width: 420, height: 180 });
    expect(plan.destinationRect).toEqual({ left: 760, top: 132, width: 510, height: 210 });
    expect(plan.deltaX).toBe(640);
    expect(plan.deltaY).toBe(-108);
    expect(plan.arcY).toBeLessThan(-80);
    expect(plan.durationMs).toBeGreaterThanOrEqual(1100);
    expect(html).toContain('data-side-particle-transport="true"');
    expect(html).toContain('data-side-particle-phase="deconstruct-reconstruct"');
    expect(html).toContain(`data-side-particle-duration-ms="${plan.durationMs}"`);
    expect(html).toContain(`data-side-particle-arc-y="${plan.arcY}"`);
    expect(html).toContain('data-side-particle-from="left"');
    expect(html).toContain('data-side-particle-to="right"');
    expect(html).toContain('data-side-particle-origin-left="120"');
    expect(html).toContain('data-side-particle-origin-top="240"');
    expect(html).toContain('data-side-particle-destination-left="760"');
    expect(html).toContain('data-side-particle-destination-top="132"');
    expect(html).toContain("letter-particle-depart");
    expect(html).toContain("letter-particle-arrive");
    expect(html).toContain('data-particle-word="true"');
  });
});
