import type { ReactNode } from "react";

const YELLOW = "#FECE20";

/** Footer social marks: bold white strokes with a small yellow accent, to match the other icons. */
const paths = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.500" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.500" cy="6.500" r="1.200" fill={YELLOW} stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <path d="M6 10v9M10.500 19v-9M10.500 14c0-2.800 6.500-3.600 6.500 1V19" />
      <circle cx="6" cy="6" r="1.300" fill={YELLOW} stroke="none" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 4v10.500a4.500 4.500 0 1 1-4-4.470" />
      <path d="M14 4c.7 2.400 2.100 3.700 5 4" stroke={YELLOW} />
    </>
  ),
  x: (
    <>
      <path d="m5 4 14 16" />
      <path d="M19 4 5 20" stroke={YELLOW} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type SocialName = keyof typeof paths;

export default function SocialIcon({ name }: { name: SocialName }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.200"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
