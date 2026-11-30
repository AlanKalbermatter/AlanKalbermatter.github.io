import readingTime from "reading-time";

/** "7 min read", from the raw Markdown/MDX body. Code and frontmatter count as words, which is close enough. */
export function getReadingTime(body: string | undefined): string {
  return readingTime(body ?? "").text;
}
