import { site } from "../data/site";

/** Opens Substack's subscribe page in a new tab with the visitor's email filled in, so they can confirm there. */
export function subscribeOnSubstack(email: string) {
  window.open(`${site.substackUrl}/subscribe?email=${encodeURIComponent(email.trim())}`, "_blank", "noopener");
}
