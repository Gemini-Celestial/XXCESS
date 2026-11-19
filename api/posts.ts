import type { IncomingMessage, ServerResponse } from "node:http";

/**
 * Serves the latest Substack posts to the website as JSON, at /api/posts.
 *
 * It reads the newsletter's public RSS feed, so a new Substack post appears on the site by
 * itself (the result is cached for 10 minutes). The post text is cleaned of anything unsafe
 * before it is sent to the browser.
 *
 * Runs as a Vercel function in production and through the Vite dev server (see vite.config.ts).
 */

const FEED_URL = process.env.SUBSTACK_FEED_URL || "https://cessunilag.substack.com/feed";
const MAX_POSTS = 12;

export type Post = {
  title: string;
  subtitle: string;
  url: string;
  /** ISO date, e.g. 2026-09-09T08:01:28.000Z */
  date: string;
  author: string;
  image: string | null;
  /** Cleaned post body, safe to render as HTML. */
  html: string;
};

type FeedItem = Record<string, unknown>;

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Cleans a Substack post body: keeps reading content, drops scripts, forms, buttons and the "subscribe" boxes. */
export async function cleanHtml(html: string): Promise<string> {
  // Loaded here (not at the top of the file) so a problem with the library is reported as a readable error.
  const { default: sanitizeHtml } = await import("sanitize-html");
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "hr", "h1", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "sup", "sub",
      "a", "ul", "ol", "li", "blockquote", "pre", "code", "img", "picture", "figure", "figcaption",
      "div", "span", "table", "thead", "tbody", "tr", "th", "td",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["https", "http", "mailto"],
    allowedSchemesByTag: { img: ["https", "http"] },
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener noreferrer" }),
    },
    // Substack adds sign-up boxes, "subscribe now" buttons and share bars into the post body.
    exclusiveFilter: (frame) =>
      /subscription-widget|button-wrapper|share-dialog|post-ufi|paywall|footer-/.test(frame.attribs?.class ?? "") ||
      // an image whose address was blocked above would otherwise be left behind as an empty tag
      (frame.tag === "img" && !frame.attribs?.src),
  }).trim();
}

/** Turns the raw RSS feed into a list of posts, newest first. */
export async function parseFeed(xml: string): Promise<Post[]> {
  const { XMLParser } = await import("fast-xml-parser");
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    parseTagValue: false,
    isArray: (name) => name === "item",
  });
  const feed = parser.parse(xml);
  const items: FeedItem[] = feed?.rss?.channel?.item ?? [];

  const posts = await Promise.all(
    items.map(async (item) => {
      const time = Date.parse(text(item.pubDate));
      const enclosure = item.enclosure as Record<string, unknown> | undefined;
      const image = text(enclosure?.["@_url"]);
      return {
        title: text(item.title),
        subtitle: text(item.description),
        url: text(item.link),
        // An item with an unreadable date is skipped below instead of breaking the whole feed.
        date: Number.isNaN(time) ? "" : new Date(time).toISOString(),
        author: text(item["dc:creator"]),
        image: /^https?:\/\//.test(image) ? image : null,
        html: await cleanHtml(text(item["content:encoded"])),
      };
    }),
  );
  return posts
    .filter((post) => post.title && post.url && post.date)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, MAX_POSTS);
}

export async function fetchPosts(fetchFeed: typeof fetch = fetch): Promise<Post[]> {
  const response = await fetchFeed(FEED_URL, {
    headers: { Accept: "application/rss+xml, application/xml, text/xml", "User-Agent": "Mozilla/5.0 (compatible; CESS-Unilag-website)" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Substack feed returned ${response.status}`);
  return parseFeed(await response.text());
}

export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  try {
    const posts = await fetchPosts();
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    // Fresh for 10 minutes, then served instantly while a new copy is fetched in the background.
    res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
    res.end(JSON.stringify({ posts }));
  } catch (error) {
    console.error("Could not load the Substack feed:", error);
    res.statusCode = 502;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify({ error: "Could not load posts right now.", detail: error instanceof Error ? error.message : String(error) }));
  }
}
