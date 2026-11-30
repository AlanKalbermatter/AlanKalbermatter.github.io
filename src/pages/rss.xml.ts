import { buildFeed } from "@/utils/feed";
import config from "@/config";

/** Combined feed: essays and experiments. */
export function GET() {
  return buildFeed({
    title: config.site.title,
    description: config.site.description,
  });
}
