import rss from "@astrojs/rss";
import { type CollectionEntry, getCollection } from "astro:content";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { getPostUrl } from "@/utils/getPostPaths";
import config from "@/config";

type Post = CollectionEntry<"posts">;

export const isExperiment = (post: Post) => post.data.experiment !== undefined;
export const isEssay = (post: Post) => post.data.experiment === undefined;

/** RSS response for the published posts that pass `filter`. */
export async function buildFeed(opts: {
  title: string;
  description: string;
  filter?: (post: Post) => boolean;
}) {
  const posts = getSortedPosts(await getCollection("posts")).filter(
    opts.filter ?? (() => true)
  );

  return rss({
    title: opts.title,
    description: opts.description,
    site: config.site.url,
    items: posts.map(({ data, id, filePath }) => ({
      link: getPostUrl(id, filePath, config.site.lang),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
      categories: data.experiment ? ["experiment", ...data.tags] : data.tags,
      author: data.author,
    })),
    customData: `<language>${config.site.lang}</language>`,
  });
}
