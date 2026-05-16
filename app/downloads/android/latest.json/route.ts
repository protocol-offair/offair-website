import {
  githubLatestAndroidApkUrl,
  githubLatestReleaseUrl,
  latestAndroidApkUrl,
} from "../../../ui/content";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: "AirPay Android MVP",
    version: "0.3.2-mvp",
    apk: latestAndroidApkUrl,
    githubRelease: githubLatestReleaseUrl,
    githubAsset: githubLatestAndroidApkUrl,
    filename: "airpay-android-latest.apk",
    sha256: "2542d7558c598ccad57c585d88125855f852e415384db89567b58f723d70d635",
  });
}
