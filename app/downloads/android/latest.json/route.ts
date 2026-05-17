import {
  githubLatestAndroidApkUrl,
  githubLatestReleaseUrl,
  latestAndroidApkUrl,
} from "../../../ui/content";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: "MobAir Android MVP",
    version: "0.3.2-mvp",
    apk: latestAndroidApkUrl,
    githubRelease: githubLatestReleaseUrl,
    githubAsset: githubLatestAndroidApkUrl,
    filename: "mobair-android-latest.apk",
    sha256: "54631e044491da6e5a54f2a3b2591721c6025e869a57159419460087a6723971",
  });
}
