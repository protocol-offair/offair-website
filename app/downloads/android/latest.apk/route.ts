export const dynamic = "force-static";

export function GET() {
  return Response.redirect("https://api.offair.digital-directive.com/downloads/android/latest.apk", 302);
}
