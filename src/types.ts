export type Page = "home" | "about" | "activities" | "stories" | "involved" | "resources" | "contact" | "detail" | "post";

/** Content shown on the generic detail page (events, sub-divisions). */
export type Detail = {
  eyebrow: string;
  title: string;
  /** Short line shown under the title on the detail page. */
  tagline?: string;
  image?: string;
  /** One entry per paragraph. */
  body: string[];
  meta?: string;
  /** Illustrated banner for the page. Without it, the bridge banner is used. */
  theme?: "sport" | "software";
  /** The page address of this detail page, such as /events/hod-games. */
  path?: string;
  /** Photos from the previous edition, taken from the gallery. */
  previous?: { title: string; photos: string[] };
};

export type OpenDetail = (detail: Detail) => void;
/** Go to a page, optionally scrolling straight to one of its sections (by element id). */
export type Navigate = (page: Page, section?: string) => void;
