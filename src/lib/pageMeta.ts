import { site } from "../data/site";
import type { Detail, Page } from "../types";
import { postSlug, type Post } from "./posts";
import { pagePaths, resourceViews } from "./routes";
import { defaultDescription, homeTitle, ogImage, routeMeta, shorten, titleFor } from "./seo";

type Meta = { title: string; description: string; path: string };

/** The title, description and address for what is on screen. */
export function metaForRoute(state: { page: Page; detail: Detail | null; post: Post | null; resourceView: string | null }): Meta {
  const { page, detail, post, resourceView } = state;
  if (page === "post" && post) return { title: titleFor(post.title), description: shorten(post.subtitle || post.title), path: `/stories/${postSlug(post)}` };
  if (page === "detail" && detail) {
    const known = detail.path ? routeMeta(detail.path) : undefined;
    return known ?? { title: titleFor(detail.title), description: shorten(detail.body[0] ?? defaultDescription), path: detail.path ?? "/" };
  }
  if (page === "resources" && resourceView && resourceViews.some((v) => v.id === resourceView)) {
    const known = routeMeta(`${pagePaths.resources}/${resourceView}`);
    if (known) return known;
  }
  if (page === "detail" || page === "post") return { title: homeTitle, description: defaultDescription, path: "/" };
  return routeMeta(pagePaths[page]) ?? { title: homeTitle, description: defaultDescription, path: "/" };
}

const setTag = (selector: string, attribute: string, value: string, create: () => HTMLElement) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
};

const meta = (key: "name" | "property", name: string, content: string) =>
  setTag(`meta[${key}="${name}"]`, "content", content, () => {
    const el = document.createElement("meta");
    el.setAttribute(key, name);
    return el;
  });

/** Updates the tab title and the tags that search engines and link previews read. */
export function applyMeta({ title, description, path }: Meta) {
  const url = site.url + (path === "/" ? "" : path);
  document.title = title;
  meta("name", "description", description);
  meta("property", "og:title", title);
  meta("property", "og:description", description);
  meta("property", "og:url", url);
  meta("property", "og:image", ogImage);
  meta("name", "twitter:title", title);
  meta("name", "twitter:description", description);
  setTag('link[rel="canonical"]', "href", url, () => {
    const el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    return el;
  });
}
