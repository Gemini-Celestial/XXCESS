import type { Detail, Page } from "../types";
import { detailByPath } from "./details";

type PlainPage = Exclude<Page, "detail" | "post">;

export const pagePaths: Record<PlainPage, string> = {
  home: "/",
  about: "/about",
  activities: "/activities",
  stories: "/stories",
  resources: "/resources",
  involved: "/get-involved",
  contact: "/contact",
};

/** The cards on the Resources page, each with its own address (/resources/e-library). */
export const resourceViews = [
  { id: "timetable", title: "Lecture Timetable" },
  { id: "e-library", title: "E-Library" },
  { id: "orientations", title: "Orientation Recordings" },
  { id: "calendar", title: "Academic Calendar" },
  { id: "courses", title: "Courses and Outlines" },
  { id: "links", title: "Important Links" },
];

/** The address for a page, plus a section: a #section on most pages, a /card on Resources. */
export function urlFor(page: PlainPage, section?: string | null): string {
  if (page === "resources") return section ? `${pagePaths.resources}/${section}` : pagePaths.resources;
  return pagePaths[page] + (section ? `#${section}` : "");
}

export type Route = { page: Page; resourceView?: string | null; detail?: Detail; postSlug?: string };

/** Works out which page an address is for. Returns null for an address the site doesn't have. */
export function parsePath(pathname: string): Route | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  for (const [page, p] of Object.entries(pagePaths)) if (p === path) return { page: page as Page };
  const view = /^\/resources\/([a-z-]+)$/.exec(path)?.[1];
  if (view && resourceViews.some((v) => v.id === view)) return { page: "resources", resourceView: view };
  const detail = detailByPath(path);
  if (detail) return { page: "detail", detail };
  const slug = /^\/stories\/([^/]+)$/.exec(path)?.[1];
  if (slug) return { page: "post", postSlug: decodeURIComponent(slug) };
  return null;
}
