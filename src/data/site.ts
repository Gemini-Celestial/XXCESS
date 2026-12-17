import type { Page } from "../types";

/** Site-wide details in one place so they only need changing once. */
export const site = {
  name: "CESS Unilag",
  // The address people reach the site at. Change it here if you buy your own domain (for example https://cessunilag.org).
  url: "https://xxcess.vercel.app",
  email: "nicesaunilag@gmail.com",
  // Taken from the original design, not from the copy document. Please confirm.
  address: "Department of Civil & Environmental Engineering, University of Lagos, Akoka, Lagos",
  handle: "@cessunilag",
  // The contact form's Web3Forms access key (free at web3forms.com, sent to nicesaunilag@gmail.com). Paste it between the quotes.
  contactFormKey: "4b706e5d-6899-4ab8-9b08-039d4cde63ab",
  substackUrl: "https://cessunilag.substack.com",
  // Paste the Google Form link here (Google Forms > Send > link). The form then appears on the About page.
  feedbackFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeOmdm_C-caJTSenBWqfcjeIz4_TAW4BIaaTF3LfWJ_5LYtzQ/viewform" as string,
  social: {
    instagram: "https://www.instagram.com/cessunilag",
    linkedin: "https://www.linkedin.com/company/nigerian-institution-of-civil-engineers-students-affiliate-unilag-chapter/",
    tiktok: "https://www.tiktok.com/@cessunilag",
    x: "https://x.com/_cessunilag",
  },
} as const;

export type NavItem = { label: string; page: Page; items?: { label: string; section: string }[] };

export const navItems: NavItem[] = [
  { label: "Home", page: "home" },
  { label: "About Us", page: "about", items: [{ label: "About CESS", section: "about-cess" }, { label: "Leadership", section: "leadership" }, { label: "Sub-Divisions", section: "subdivisions" }, { label: "FAQs", section: "faqs" }, { label: "Feedback Form", section: "feedback" }] },
  { label: "Activities", page: "activities", items: [{ label: "Events", section: "events" }, { label: "Gallery", section: "gallery" }] },
  { label: "Stories", page: "stories", items: [{ label: "News & Achievements", section: "latest" }, { label: "Student Spotlights", section: "latest" }, { label: "Newsletters", section: "newsletter" }] },
  { label: "Resources", page: "resources" },
  { label: "Get Involved", page: "involved" },
];

/** Options for the "How can we help?" menu on the contact form: everything on the site. */
export const contactTopics = [
  "Sponsorship",
  "Partnership",
  "Events and collaborations",
  "Media and press",
  "Donations and support",
  "General enquiry",
];
