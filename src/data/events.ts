import { folderPhotos, photos, type Photo } from "./photos";

/** The first photo in src/assets/events/<title>/, or the placeholder. */
const eventPhoto = (title: string, fallback: Photo, focus?: string): Photo => {
  const own = folderPhotos(`events/${title}`, title)[0];
  return own ? { ...own, focus } : fallback;
};

export type EventItem = {
  /** Cover photo. Leave out to show the event's animated banner (see `theme`) on the card instead. */
  photo?: Photo;
  date: string;
  title: string;
  /** Short description shown on the card. */
  text: string;
  /** Extra paragraph shown on the detail page. */
  more?: string[];
  /** Short line shown under the title on the detail page. */
  tagline?: string;
  /** Which illustrated banner the detail page uses. */
  theme?: "sport" | "software";
  /** Title of the gallery folder with photos from the previous edition (must match an entry in `galleryItems`). */
  previousEdition?: string;
  /** For search engines: ISO start date, end date and place, such as "2026-12-16T15:00:00+01:00". */
  startDate?: string;
  endDate?: string;
  venue?: string;
};

export const upcomingEvents: EventItem[] = [
  {
    photo: eventPhoto("CESS Fair and Flick", photos[0], "center 20%"),
    date: "16th of December 2026 · 3PM – 9PM",
    title: "CESS Fair & Flick",
    startDate: "2026-12-16T15:00:00+01:00",
    endDate: "2026-12-16T21:00:00+01:00",
    venue: "Engineering Quadrangle, University of Lagos",
    tagline: "Games, good vibes and a film to end the night.",
    text: "A relaxed evening hosted by the Civil Engineering Student Society at the Engineering Quadrangle. Come for the games and stay for the screening. Free and open to all, with no registration required.",
    more: [
      "Phase 1, Casual Hangout & Games: Karaoke, Sip and Paint, Jenga, card games and more.",
      "Phase 2, The Main Screen: a film screening to wrap up the evening.",
      "Venue: Engineering Quadrangle. Time: 3PM – 9PM. Admission: free, open to all.",
    ],
  },
];

/** The "Past" tab appears once this has entries. */
export const pastEvents: EventItem[] = [
  {
    photo: eventPhoto("HOD Games", photos[1], "center 0%"),
    date: "23rd of November 2026",
    title: "HOD Games",
    startDate: "2026-11-23",
    theme: "sport",
    previousEdition: "HOD Games 26",
    tagline: "Beyond the Classroom. Beyond the Competition.",
    text: "The HOD Games bring together students of the Department of Civil and Environmental Engineering, University of Lagos, for an exciting celebration of sports, teamwork, and departmental spirit. Endorsed by the Head of Department, the event provides a vibrant platform for students to showcase their sporting talents, embrace healthy competition, and connect with one another beyond the academic environment.",
    more: [
      "More than just a sporting event, the HOD Games foster unity, sportsmanship, physical well-being, and a strong sense of belonging within the department. Through a variety of engaging sporting activities, students have the opportunity to challenge themselves, develop teamwork and leadership skills, strengthen friendships, and create lasting memories.",
      "From the excitement of competition to the joy of shared victories, the HOD Games reflect the energy, resilience, and collective spirit of the Civil and Environmental Engineering student community. It is a celebration of the belief that university life extends beyond lectures and examinations, embracing experiences that inspire personal growth, meaningful connections, and a thriving departmental community.",
    ],
  },
  {
    date: "8th of October 2026",
    title: "CESS Software Training",
    startDate: "2026-10-08",
    theme: "software",
    text: "Master key industry software with our intensive 6-week hands-on program covering AutoCAD, Revit, and ProtaStructure. Designed specifically for engineering students, this course equips you with high-demand design and structural analysis skills to level up your technical expertise and elevate your career potential.",
  },
];

/**
 * Gallery folders. `photo` is the cover; add more to `photos` to show a fuller set
 * (event pages show up to four of them under "From the previous edition").
 */
export type GalleryItem = { photo: Photo; title: string; photos?: Photo[]; /** Instagram post or reel shown at the top of the album. */ embed?: string };

/** Albums that also show an Instagram post or reel (use the plain post link, without ?utm_source=...). */
const albumEmbeds: Record<string, string> = {
  "Outside the Box 3.0": "https://www.instagram.com/reel/DafpDyaMi7v/",
};

/** Covers that need their crop pinned (the jump-ball photo must keep the ball in frame). */
const albumFocus: Record<string, string> = { "HOD Games 26": "center 0%" };

const placeholderAlbums: { title: string; photos: Photo[] }[] = [
  { title: "HOD Games 26", photos: [photos[0], photos[1], photos[3], photos[2]] },
  { title: "CESS Conference 7.0", photos: [photos[1]] },
  { title: "Technical Visit 2026", photos: [photos[2]] },
  { title: "The Sunset Experience", photos: [photos[3]] },
  { title: "Outside the Box 3.0", photos: [photos[0]] },
  { title: "Deepdive with Sir Folajomi", photos: [photos[1]] },
];

/** Each album uses the photos in src/assets/gallery/<title>/ when there are any; the first one is the cover. */
export const galleryItems: GalleryItem[] = placeholderAlbums.map(({ title, photos: fallback }) => {
  const own = folderPhotos(`gallery/${title}`, title);
  const all = own.length ? own : fallback;
  const cover = albumFocus[title] ? { ...all[0], focus: albumFocus[title] } : all[0];
  return { photo: cover, title, photos: all, embed: albumEmbeds[title] };
});
