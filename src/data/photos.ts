/**
 * Photos come from folders under src/assets. Drop image files in and they appear on the site, no code needed:
 *   src/assets/home/                      -> the photo strip on the Home page
 *   src/assets/gallery/<Album title>/     -> one album on the Gallery page (folder name = album title, see galleryItems)
 *   src/assets/events/<Event title>/      -> the picture on an event's page (folder name = event title)
 * Any folder left empty falls back to the Unsplash placeholders below.
 */
export type Photo = {
  alt: string;
  /** CSS object-position when the photo is cropped (e.g. "center 10%" keeps the top of the frame). */
  focus?: string;
  /** URL sized for the given display width (Unsplash serves WebP/AVIF automatically). */
  src: (width: number) => string;
};

const found = import.meta.glob("../assets/{home,gallery,events}/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

/** Photos dropped into a folder under src/assets, in filename order. */
export const folderPhotos = (dir: string, alt: string): Photo[] =>
  Object.keys(found)
    .filter((path) => path.startsWith(`../assets/${dir}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => ({ alt, src: () => found[path] }));

const unsplash = (id: string) => (width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;

export const photos: Photo[] = [
  { alt: "Students collaborating around a table", src: unsplash("photo-1578665277794-88bc5dfe703d") },
  { alt: "A student community gathered on campus", src: unsplash("photo-1634954238233-3d1445638a0e") },
  { alt: "Young professionals collaborating around a laptop", src: unsplash("photo-1739301674182-452a0f2b14dd") },
  { alt: "A group of young Nigerian professionals", src: unsplash("photo-1739298061757-7a3339cee982") },
];
