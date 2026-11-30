import { buildFeed, isEssay } from "@/utils/feed";
import config from "@/config";

export function GET() {
  return buildFeed({
    title: `${config.site.title}: essays`,
    description: "Long-form essays and case studies on AI engineering.",
    filter: isEssay,
  });
}
