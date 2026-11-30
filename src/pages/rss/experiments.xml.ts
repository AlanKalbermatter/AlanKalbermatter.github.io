import { buildFeed, isExperiment } from "@/utils/feed";
import config from "@/config";

export function GET() {
  return buildFeed({
    title: `${config.site.title}: experiments`,
    description:
      "Write-ups of experiments with AI tools, with their metrics, including the ones that didn't work.",
    filter: isExperiment,
  });
}
