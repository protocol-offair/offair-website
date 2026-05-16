import { WebsitePage } from "./ui/WebsitePage";
import { content } from "./ui/content";

export const dynamic = "force-static";
export const revalidate = false;

export default function Page() {
  return <WebsitePage locale="en" copy={content.en} />;
}
