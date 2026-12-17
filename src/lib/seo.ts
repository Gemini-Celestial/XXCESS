import { divisions } from "../data/divisions";
import { pastEvents, upcomingEvents, type EventItem } from "../data/events";
import { site } from "../data/site";
import { divisionPath, eventPath } from "./details";
import { pagePaths, resourceViews } from "./routes";

/** What search engines and link previews show for one page. */
export type RouteMeta = { path: string; title: string; description: string; jsonLd?: object[] };

export const homeTitle = "CESS Unilag | Civil Engineering Students’ Society";
export const defaultDescription =
  "The Civil Engineering Students’ Society (NICE-SA UNILAG), University of Lagos: events, news, academic resources, the lecture timetable, e-library and ways to get involved.";
export const ogImage = `${site.url}/og-image.png`;

export const titleFor = (title: string) => `${title} | ${site.name}`;

/** Search results show about 155 characters. */
export const shorten = (text: string, max = 155) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
};

const staticRoutes: RouteMeta[] = [
  { path: pagePaths.home, title: homeTitle, description: defaultDescription },
  {
    path: pagePaths.about,
    title: titleFor("About Us"),
    description: "Learn about the Civil Engineering Students’ Society, University of Lagos: our story, mission, values, executives, sub-divisions (CESAB and the CESS Conference) and FAQs.",
  },
  {
    path: pagePaths.activities,
    title: titleFor("Events and Gallery"),
    description: "Upcoming and past CESS Unilag events, from the HOD Games to the CESS Conference, plus photo albums from our technical visits, sunset experiences and more.",
  },
  {
    path: pagePaths.stories,
    title: titleFor("Stories"),
    description: "News, achievements, student spotlights and newsletters from the Civil Engineering Students’ Society, University of Lagos.",
  },
  {
    path: pagePaths.resources,
    title: titleFor("Student Resources"),
    description: "Free resources for Civil Engineering students at Unilag: lecture timetables, an e-library, orientation recordings, the academic calendar, course outlines and important links.",
  },
  {
    path: pagePaths.involved,
    title: titleFor("Get Involved"),
    description: "Volunteer, partner with or sponsor the Civil Engineering Students’ Society, University of Lagos, and help us grow the next generation of engineers.",
  },
  {
    path: pagePaths.contact,
    title: titleFor("Contact Us"),
    description: "Get in touch with the Civil Engineering Students’ Society, University of Lagos, for sponsorship, partnerships, events, media enquiries or general questions.",
  },
];

const resourceRoutes: RouteMeta[] = resourceViews.map((view) => ({
  path: `${pagePaths.resources}/${view.id}`,
  title: titleFor(`${view.title} | Resources`),
  description: `${view.title} for Civil Engineering students at the University of Lagos, from the Civil Engineering Students’ Society.`,
}));

const eventJsonLd = (event: EventItem, path: string): object[] => {
  if (!event.startDate || !event.venue) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Event",
      name: event.title,
      description: event.text,
      startDate: event.startDate,
      ...(event.endDate ? { endDate: event.endDate } : {}),
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: event.venue, address: "University of Lagos, Akoka, Lagos, Nigeria" },
      organizer: { "@type": "Organization", name: "Civil Engineering Students’ Society (NICE-SA UNILAG)", url: site.url },
      isAccessibleForFree: true,
      url: site.url + path,
    },
  ];
};

const eventRoutes: RouteMeta[] = [...upcomingEvents, ...pastEvents].map((event) => {
  const path = eventPath(event.title);
  return { path, title: titleFor(event.title), description: shorten(event.text), jsonLd: eventJsonLd(event, path) };
});

const divisionRoutes: RouteMeta[] = divisions.map((division) => ({
  path: divisionPath(division.title),
  title: titleFor(division.title),
  description: shorten(division.body[0]),
}));

/** Every page of the site that has its own address. The sitemap and the per-page tags are built from this. */
export const allRoutes: RouteMeta[] = [...staticRoutes, ...resourceRoutes, ...eventRoutes, ...divisionRoutes];

export const routeMeta = (path: string) => allRoutes.find((r) => r.path === path);
