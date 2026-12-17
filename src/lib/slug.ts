/** "CESS Fair & Flick" becomes "cess-fair-flick": the readable part of a page address. */
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
