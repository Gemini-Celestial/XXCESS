import type { ReactNode } from "react";

const INK = "#14231a";
const YELLOW = "#FECE20";

/**
 * Plain interface symbols (arrows, menu, tick). Simple strokes, a little bolder than default.
 */
const glyphs = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12 4 4L19 6" />,
  external: (
    <>
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
} satisfies Record<string, ReactNode>;

/**
 * Feature icons, drawn like the bridge scene: solid shapes in the current colour (brand green by default),
 * a yellow accent, white highlights and a touch of shading.
 */
const art = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16.500" rx="3.200" fill="currentColor" />
      <path d="M3 8.200Q3 5 6.200 5H17.800Q21 5 21 8.200V10.500H3Z" fill={YELLOW} />
      <rect x="7" y="2.600" width="2.400" height="4.800" rx="1.200" fill={INK} />
      <rect x="14.600" y="2.600" width="2.400" height="4.800" rx="1.200" fill={INK} />
      <g fill="#fff" fillOpacity=".88">
        <rect x="6.500" y="12.800" width="2.600" height="2.600" rx=".7" />
        <rect x="10.700" y="12.800" width="2.600" height="2.600" rx=".7" />
        <rect x="14.900" y="12.800" width="2.600" height="2.600" rx=".7" />
        <rect x="6.500" y="16.600" width="2.600" height="2.600" rx=".7" />
        <rect x="10.700" y="16.600" width="2.600" height="2.600" rx=".7" />
      </g>
      <rect x="14.900" y="16.600" width="2.600" height="2.600" rx=".7" fill={YELLOW} />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4.500" width="20" height="15" rx="3.200" fill="currentColor" />
      <path d="M2 7.700Q2 4.500 5.200 4.500H18.800Q22 4.500 22 7.700L12 13.800Z" fill="#fff" fillOpacity=".24" />
      <path d="M3.500 7L12 12.500L20.500 7" fill="none" stroke={YELLOW} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 17Q2 19.500 5.200 19.500H18.800Q22 19.500 22 17L22 16Z" fill="#000" fillOpacity=".16" />
      <circle cx="20.500" cy="4.800" r="3.200" fill={YELLOW} stroke="#fff" strokeWidth="1.200" />
    </>
  ),
  location: (
    <>
      <ellipse cx="12" cy="21.600" rx="5" ry="1.400" fill="currentColor" fillOpacity=".25" />
      <path d="M12 21C12 21 4.500 15.200 4.500 9.800A7.500 7.500 0 0 1 19.500 9.800C19.500 15.200 12 21 12 21Z" fill="currentColor" />
      <path d="M7.200 8.600A5 5 0 0 1 11 5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.600" strokeLinecap="round" />
      <circle cx="12" cy="10" r="3.200" fill={YELLOW} />
    </>
  ),
  phone: (
    <>
      <path
        d="M20.500 16.600v2.600a1.800 1.800 0 0 1-2 1.800 16 16 0 0 1-7-2.500 15.800 15.800 0 0 1-4.900-4.900A16 16 0 0 1 4.100 6.600a1.800 1.800 0 0 1 1.800-2h2.600a1.800 1.800 0 0 1 1.800 1.500c.1.800.3 1.600.6 2.300a1.800 1.800 0 0 1-.4 1.900L9.400 11.400a14.400 14.400 0 0 0 5.200 5.200l1.100-1.100a1.800 1.800 0 0 1 1.900-.4c.8.300 1.500.5 2.300.6a1.800 1.800 0 0 1 1.500 1.800Z"
        fill="currentColor"
      />
      <path d="M14.500 3.800Q19.500 4.300 20.200 9.300" fill="none" stroke={YELLOW} strokeWidth="2" strokeLinecap="round" />
      <path d="M14.200 7.200Q16.600 7.500 17 9.900" fill="none" stroke={YELLOW} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  users: (
    <>
      <circle cx="17" cy="8.200" r="3.200" fill={YELLOW} />
      <path d="M15.600 14.200Q22 14.300 22 20.500H17.200Q17.300 16.800 15.600 14.200Z" fill={YELLOW} />
      <circle cx="9" cy="8" r="4" fill="currentColor" />
      <path d="M1.600 21Q1.600 14.200 9 14.200T16.400 21Z" fill="currentColor" />
      <path d="M6.200 6.200A3.200 3.200 0 0 1 9 4.600" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.300" strokeLinecap="round" />
    </>
  ),
  book: (
    <>
      <path d="M2.200 5.800Q7.400 4.200 12 6.900V20.200Q7.400 17.600 2.200 19.200Z" fill="currentColor" />
      <path d="M21.800 5.800Q16.600 4.200 12 6.900V20.200Q16.600 17.600 21.800 19.200Z" fill="currentColor" />
      <path d="M21.800 5.800Q16.600 4.200 12 6.900V20.200Q16.600 17.600 21.800 19.200Z" fill="#fff" fillOpacity=".16" />
      <path d="M4.600 9.200Q7.500 8.600 9.600 9.800M4.600 12.400Q7.500 11.800 9.600 13M4.600 15.600Q7.500 15 9.600 16.200" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.200" strokeLinecap="round" />
      <path d="M15.200 4.900V11.200L17.300 9.600L19.400 11.200V5.300Q17.300 4.600 15.200 4.900Z" fill={YELLOW} />
    </>
  ),
  building: (
    <>
      <rect x="2" y="20.600" width="20" height="1.800" rx=".9" fill="currentColor" />
      <rect x="14.500" y="8.800" width="6" height="12" rx="1.400" fill="currentColor" fillOpacity=".62" />
      <rect x="4.500" y="2.600" width="11" height="18" rx="1.800" fill="currentColor" />
      <path d="M6.300 2.600H13.700Q15.500 2.600 15.500 4.400V5H4.500V4.400Q4.500 2.600 6.300 2.600Z" fill="#fff" fillOpacity=".2" />
      <g fill="#fff" fillOpacity=".88">
        <rect x="6.800" y="6.400" width="2.200" height="2.400" rx=".5" />
        <rect x="11" y="6.400" width="2.200" height="2.400" rx=".5" />
        <rect x="6.800" y="10.400" width="2.200" height="2.400" rx=".5" />
        <rect x="11" y="10.400" width="2.200" height="2.400" rx=".5" />
        <rect x="16.800" y="12" width="1.800" height="2" rx=".5" />
      </g>
      <rect x="11" y="14.200" width="2.200" height="2.400" rx=".5" fill={YELLOW} />
      <path d="M7.800 20.600V17.400Q7.800 16 9 16H9.800Q11 16 11 17.400V20.600Z" fill={YELLOW} />
    </>
  ),
  heart: (
    <>
      <path d="M20.300 5.200a5.300 5.300 0 0 0-7.500 0L12 6l-.8-.8a5.300 5.300 0 0 0-7.500 7.500L12 21l8.300-8.300a5.300 5.300 0 0 0 0-7.500Z" fill="currentColor" />
      <path d="M6.200 8.200A3 3 0 0 1 9.200 6.400" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.500" strokeLinecap="round" />
      <path d="M12 9.800V15.400M9.200 12.600H14.800" stroke={YELLOW} strokeWidth="2.200" strokeLinecap="round" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof glyphs | keyof typeof art;

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  if (name in art) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {art[name as keyof typeof art]}
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.100"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyphs[name as keyof typeof glyphs]}
    </svg>
  );
}
