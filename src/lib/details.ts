import { divisions } from "../data/divisions";
import { galleryItems, pastEvents, upcomingEvents, type EventItem } from "../data/events";
import type { Detail } from "../types";
import { slugify } from "./slug";

export const eventPath = (title: string) => `/events/${slugify(title)}`;
export const divisionPath = (title: string) => `/divisions/${slugify(title)}`;

/** The detail page for an event. */
export function eventDetail(event: EventItem, past: boolean): Detail & { path: string } {
  const folder = galleryItems.find((item) => item.title === event.previousEdition);
  return {
    eyebrow: past ? "PAST EVENT" : "UPCOMING EVENT",
    title: event.title,
    image: event.photo?.src(1200),
    meta: event.date,
    body: event.more ? [event.text, ...event.more] : [event.text],
    tagline: event.tagline,
    theme: event.theme,
    path: eventPath(event.title),
    previous: folder ? { title: folder.title, photos: (folder.photos ?? [folder.photo]).map((p) => p.src(900)) } : undefined,
  };
}

/** The detail page for a sub-division (CESAB, CESS Conference). */
export function divisionDetail(title: string): Detail & { path: string } {
  const division = divisions.find((d) => d.title === title) ?? divisions[0];
  return { eyebrow: "SUB-DIVISION", title: division.title, body: division.body, path: divisionPath(division.title) };
}

/** Finds a detail page from its address, for when someone opens or refreshes a link to it. */
export function detailByPath(path: string): Detail | null {
  for (const event of upcomingEvents) if (eventPath(event.title) === path) return eventDetail(event, false);
  for (const event of pastEvents) if (eventPath(event.title) === path) return eventDetail(event, true);
  for (const division of divisions) if (divisionPath(division.title) === path) return divisionDetail(division.title);
  return null;
}
