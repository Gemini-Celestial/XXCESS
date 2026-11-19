import { useMemo } from "react";
import type { JSX } from "react";

/**
 * Artwork for the hero bridge: vehicles, helicopter, clouds and the city skyline.
 * Everything is drawn in plain SVG units. Vehicles face right with their wheels on y = 0 and
 * the rear at x = 0; the bridge flips them when they drive the other way.
 * Body colour comes from CSS `color` (see the `tone-*` classes in index.css).
 */

const INK = "#14231a";
const CAB = "#2b3a31";
const GLASS = "#16303a";
const LAMP = "#fff6c0";
const YELLOW = "#FECE20";
const SAND = "#c9a66b";
const STEEL = "#e6ece7";

const Wheel = ({ cx, r }: { cx: number; r: number }) => (
  <g transform={`translate(${cx} ${-r})`}>
    <circle r={r} fill={INK} />
    <g className="wheel">
      <circle r={r * 0.58} fill="#cfd8d2" />
      <path d={`M${-r * 0.58} 0H${r * 0.58}M0 ${-r * 0.58}V${r * 0.58}`} stroke={INK} strokeWidth={r * 0.2} />
    </g>
    <circle r={r * 0.2} fill={INK} />
  </g>
);

/** Front of a lorry: cab, window, lamp and bumper. `x` is where the cab starts. */
const Cab = ({ x }: { x: number }) => (
  <g>
    <path fill={CAB} d={`M${x} -8V-24H${x + 12}L${x + 22} -13V-8Z`} />
    <path fill={GLASS} fillOpacity=".9" d={`M${x + 3} -21.500H${x + 11}L${x + 18.500} -13.500H${x + 3}Z`} />
    <path fill="#fff" fillOpacity=".3" d={`M${x + 4} -20.500H${x + 7}L${x + 4} -15Z`} />
    <rect x={x + 19} y="-12" width="3" height="2.400" rx="1" fill={LAMP} />
    <rect x={x + 17.500} y="-7.500" width="4.500" height="2" rx=".6" fill={INK} />
    <rect x={x} y="-9" width="22" height="1.400" fill="#000" fillOpacity=".25" />
  </g>
);

const Car = () => (
  <g>
    <path
      fill="currentColor"
      d="M2 -4Q0 -4 0 -7L1 -10Q2 -11 6 -11.500L12 -12L18 -17.500Q19 -18 21 -18H31Q33 -18 35 -16L40 -12L47 -11Q50 -10.500 50 -8V-5Q50 -4 48 -4Z"
    />
    <path fill="#fff" fillOpacity=".25" d="M19.500 -17.300H31Q32.500 -17.300 34 -15.900H18.500Z" />
    <path fill={GLASS} fillOpacity=".9" d="M13.500 -12.500L18.500 -16.800H24V-12.500ZM26 -12.500V-16.800H31L36.500 -12.500Z" />
    <path fill="#fff" fillOpacity=".4" d="M15 -12.500L19 -16.200H20.500L16.500 -12.500Z" />
    <path stroke="#000" strokeOpacity=".28" strokeWidth=".7" fill="none" d="M25 -12V-5M27.500 -9.500H30" />
    <rect x="47.500" y="-9.500" width="2.500" height="2.200" rx="1" fill={LAMP} />
    <rect x="0" y="-9.500" width="1.800" height="2.600" fill="#e0453b" />
    <rect x="1" y="-6" width="48" height="2" fill="#000" fillOpacity=".2" />
    <Wheel cx={11} r={4} />
    <Wheel cx={39} r={4} />
  </g>
);

/** Lagos danfo: yellow minibus with the black stripe and luggage on the roof. */
const Danfo = () => (
  <g>
    <rect x="9" y="-31" width="11" height="7" rx="1.200" fill="#b78a52" />
    <rect x="12" y="-31" width="1.200" height="7" fill="#000" fillOpacity=".2" />
    <rect x="22" y="-29" width="9" height="5" rx="2" fill="#7d9a8c" />
    <rect x="33" y="-30" width="8" height="6" rx="1.200" fill="#b78a52" />
    <path d="M6 -24V-26.500H46V-24" fill="none" stroke={INK} strokeWidth="1.200" />
    <path fill="currentColor" d="M0 -8Q0 -22 4 -24H50Q56 -24 60 -17L64 -11V-6Q64 -5 62 -5H2Q0 -5 0 -8Z" />
    <rect x="4" y="-24" width="46" height="1.500" fill="#fff" fillOpacity=".3" />
    <path
      fill={GLASS}
      fillOpacity=".9"
      d="M5 -21H15V-14H5ZM17 -21H27V-14H17ZM29 -21H39V-14H29ZM41 -21H50Q54 -21 57 -15L58 -14H41Z"
    />
    <path fill="#fff" fillOpacity=".35" d="M6 -20.500H9L6 -15Z" />
    <rect x="0" y="-12.500" width="64" height="2.600" fill={INK} />
    <path stroke="#000" strokeOpacity=".25" strokeWidth=".7" d="M28 -24V-6" fill="none" />
    <circle cx="62.500" cy="-8.500" r="1.700" fill={LAMP} />
    <rect x="0" y="-9.500" width="1.600" height="3" fill="#e0453b" />
    <rect x="59.500" y="-6.500" width="4.500" height="2" rx=".6" fill={INK} />
    <rect x="0" y="-6.500" width="4" height="2" rx=".6" fill={INK} />
    <Wheel cx={14} r={4.800} />
    <Wheel cx={49} r={4.800} />
  </g>
);

/** City bus with a yellow stripe and a lit destination sign. */
const Bus = () => (
  <g>
    <rect x="12" y="-26" width="28" height="3" rx="1.200" fill="#000" fillOpacity=".3" />
    <rect x="0" y="-23.500" width="82" height="18.500" rx="3.500" fill="currentColor" />
    <rect x="3" y="-23.500" width="76" height="1.500" fill="#fff" fillOpacity=".28" />
    <path
      fill={GLASS}
      fillOpacity=".9"
      d="M5 -20.500H13.500V-13H5ZM15.500 -20.500H24V-13H15.500ZM26 -20.500H34.500V-13H26ZM36.500 -20.500H45V-13H36.500ZM47 -20.500H55.500V-13H47Z"
    />
    <rect x="58" y="-20.500" width="9" height="16" rx="1.200" fill={GLASS} fillOpacity=".6" />
    <path stroke="#fff" strokeOpacity=".5" strokeWidth=".8" d="M62.500 -20.500V-4.500" />
    <path fill={GLASS} fillOpacity=".9" d="M69.500 -20.500H77Q80.500 -20.500 81 -16.500V-13H69.500Z" />
    <rect x="70" y="-22.500" width="9" height="1.600" rx=".6" fill="#ffb000" />
    <rect x="0" y="-10.500" width="82" height="2.200" fill={YELLOW} />
    <rect x="0" y="-8" width="82" height="3.200" fill="#000" fillOpacity=".22" />
    <rect x="79.500" y="-9.500" width="2.500" height="2.200" rx="1" fill={LAMP} />
    <rect x="0" y="-12.500" width="1.600" height="2.800" fill="#e0453b" />
    <Wheel cx={17} r={4.800} />
    <Wheel cx={64} r={4.800} />
  </g>
);

/** Okada: a motorbike taxi with a rider in a yellow helmet and a delivery box. */
const Okada = () => (
  <g>
    <rect x="-1" y="-20" width="7.500" height="7.500" rx="1" fill="currentColor" />
    <rect x="-1" y="-17" width="7.500" height="1.200" fill="#fff" fillOpacity=".5" />
    <path d="M5 -4.800L11 -9H19L22 -7L23 -4.800M23 -4.800L20.500 -13.500M19 -14L22.500 -14.800" fill="none" stroke={INK} strokeWidth="1.600" strokeLinecap="round" />
    <rect x="9" y="-8.500" width="6.500" height="4.500" rx="1" fill="#3a4a40" />
    <path fill="currentColor" d="M7.500 -10.500Q12.500 -13.500 19 -11.500L19 -9H7.500Z" />
    <path fill={INK} d="M2 -10.500L9 -11V-9.200L2 -8.800Z" />
    <circle cx="22.500" cy="-12.800" r="1.500" fill={LAMP} />
    <path d="M7.500 -11L13.500 -10L15 -5.500" fill="none" stroke="#1b2a20" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" />
    <path fill="#1b2a20" d="M6.500 -11.500L11.500 -21.500L15 -20L11.500 -11Z" />
    <path d="M13.500 -19.500L19.500 -14.500" fill="none" stroke="#1b2a20" strokeWidth="2.200" strokeLinecap="round" />
    <circle cx="14.500" cy="-24" r="2.700" fill={YELLOW} />
    <path d="M15.500 -24.800Q17.600 -24.800 17.400 -23.200H15.500Z" fill={GLASS} />
    <Wheel cx={5} r={4.800} />
    <Wheel cx={23} r={4.800} />
  </g>
);

/** Keke: the three-wheeler, with two passengers under the canopy. */
const Keke = () => (
  <g>
    <path fill="currentColor" d="M3 -24Q3 -27 6.500 -27H23Q27 -27 28.500 -22.500L29.500 -18H3Z" />
    <rect x="6" y="-27" width="18" height="1.400" fill="#fff" fillOpacity=".3" />
    <path fill="currentColor" d="M2 -18H30L33.500 -11Q35.500 -10 35.500 -8V-6H2Z" />
    <rect x="6" y="-17" width="18" height="8.500" rx="1" fill={GLASS} fillOpacity=".55" />
    <circle cx="11.500" cy="-13.500" r="2" fill="#0d1a12" />
    <path d="M9 -9.500Q9 -12 11.500 -12T14 -9.500Z" fill="#0d1a12" />
    <circle cx="18.500" cy="-13.500" r="2" fill="#0d1a12" />
    <path d="M16 -9.500Q16 -12 18.500 -12T21 -9.500Z" fill="#0d1a12" />
    <path fill={GLASS} fillOpacity=".9" d="M28.700 -18L31.700 -12.500H26.500Z" />
    <rect x="2" y="-9" width="33.500" height="2.200" fill={INK} />
    <circle cx="34.500" cy="-9.500" r="1.300" fill={LAMP} />
    <path d="M31 -6L29 -4" stroke={INK} strokeWidth="1.400" />
    <Wheel cx={8} r={4.200} />
    <Wheel cx={30} r={3.800} />
  </g>
);

/** Cement mixer: the drum keeps turning as it drives. */
const Mixer = () => (
  <g>
    <rect x="0" y="-9" width="80" height="3.200" fill={CAB} />
    <path fill="currentColor" d="M2 -12Q0 -20 6 -26L22 -31Q34 -33.500 44 -28.500L54 -22V-12Q54 -9 50 -9H6Q2 -9 2 -12Z" />
    <path fill="#fff" fillOpacity=".22" d="M8 -26L22 -30.500Q34 -33 43 -28.500L46 -26.500Q30 -29 8 -23Z" />
    <path className="drum-spiral" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="2.600" strokeDasharray="8 6" d="M5 -25Q18 -14 12 -9M21 -31Q34 -16 26 -9M40 -29.500Q52 -16 44 -9" />
    <ellipse cx="3.500" cy="-18" rx="2" ry="6.500" fill={INK} fillOpacity=".55" />
    <path d="M4 -9L1 -4" stroke={INK} strokeWidth="1.200" />
    <Cab x={58} />
    <Wheel cx={12} r={4.800} />
    <Wheel cx={25} r={4.800} />
    <Wheel cx={66} r={4.800} />
  </g>
);

/** Fuel tanker with a stripe in the tone colour. */
const Tanker = () => (
  <g>
    <rect x="0" y="-9" width="80" height="3.200" fill={CAB} />
    <rect x="2" y="-27" width="54" height="18" rx="8.500" fill={STEEL} />
    <rect x="2" y="-20" width="54" height="4" fill="currentColor" />
    <rect x="3" y="-26" width="52" height="2" rx="1" fill="#fff" fillOpacity=".6" />
    <rect x="26" y="-30" width="7" height="3.500" rx="1" fill="#9aa59e" />
    <rect x="2" y="-27" width="54" height="18" rx="8.500" fill="none" stroke="#000" strokeOpacity=".15" />
    <Cab x={58} />
    <Wheel cx={12} r={4.800} />
    <Wheel cx={25} r={4.800} />
    <Wheel cx={66} r={4.800} />
  </g>
);

/** Tipper truck carrying a heap of sand. */
const Tipper = () => (
  <g>
    <path fill={SAND} d="M2 -25Q9 -34 21 -30Q33 -36 45 -25Z" />
    <path fill="#000" fillOpacity=".12" d="M21 -30Q33 -36 45 -25L33 -25Z" />
    <path fill="currentColor" d="M0 -9V-26H48L46 -9Z" />
    <rect x="0" y="-26" width="48" height="2" fill="#fff" fillOpacity=".3" />
    <rect x="0" y="-16" width="46" height="1.800" fill="#000" fillOpacity=".2" />
    <rect x="0" y="-9" width="74" height="3.200" fill={CAB} />
    <Cab x={52} />
    <Wheel cx={12} r={4.800} />
    <Wheel cx={25} r={4.800} />
    <Wheel cx={60} r={4.800} />
  </g>
);

export type VehicleKind = "car" | "danfo" | "bus" | "okada" | "keke" | "mixer" | "tanker" | "tipper";

const vehicles: Record<VehicleKind, () => JSX.Element> = {
  car: Car,
  danfo: Danfo,
  bus: Bus,
  okada: Okada,
  keke: Keke,
  mixer: Mixer,
  tanker: Tanker,
  tipper: Tipper,
};

export function Vehicle({ kind }: { kind: VehicleKind }) {
  const Shape = vehicles[kind];
  return <Shape />;
}

/** Helicopter in CESS colours, nose to the right. Rotors and lights are animated from index.css. */
export function Helicopter() {
  return (
    <g>
      {/* rotor blur and blades */}
      <ellipse cx="-2" cy="-27.500" rx="64" ry="3" fill="currentColor" fillOpacity=".12" />
      <g className="heli-rotor">
        <rect x="-62" y="-28.500" width="120" height="2.200" rx="1.100" fill="currentColor" />
      </g>
      {/* tail */}
      <path fill="currentColor" d="M-26 -4L-62 -6.500V-2L-26 3Z" />
      <path fill="currentColor" d="M-62 -6.500L-70 -19H-63L-55 -6Z" />
      <path fill="currentColor" fillOpacity=".7" d="M-60 -3.500H-50L-52 -1H-62Z" />
      <rect x="-70" y="-19.500" width="7" height="1.800" fill={YELLOW} />
      <g className="heli-tail-rotor">
        <rect x="-67.500" y="-27" width="2" height="15" rx="1" fill="currentColor" />
      </g>
      {/* fuselage */}
      <path fill="currentColor" d="M-30 -2C-30 -12 -16 -17 -2 -17H12C22 -17 32 -10 38 -2C40 2 38 8 30 9H-22C-28 9 -30 5 -30 -2Z" />
      <path fill="#000" fillOpacity=".2" d="M-30 3H38Q37 8 30 9H-22Q-28 9 -30 5Z" />
      <path fill="currentColor" d="M-14 -17H6L4 -23H-10Z" />
      <path fill="#000" fillOpacity=".2" d="M-14 -17H6L5.500 -18.500H-13Z" />
      <path d="M-4 -23V-28" stroke="currentColor" strokeWidth="3" />
      {/* glass */}
      <path fill={GLASS} fillOpacity=".92" d="M14 -15C22 -14 31 -8.500 35 -2.500L14 -2.500Z" />
      <path fill="#fff" fillOpacity=".4" d="M16 -13.500C21 -12.800 25 -10 28 -6.500L16 -6.500Z" />
      <rect x="-8" y="-14" width="18" height="11.500" rx="3" fill={GLASS} fillOpacity=".92" />
      <rect x="-6" y="-12.500" width="5" height="5" rx="1.500" fill="#fff" fillOpacity=".35" />
      {/* livery */}
      <path fill={YELLOW} d="M-30 3.500L38 3.500L37.500 6.300L-29.500 6.300Z" />
      <text x="-26" y="-4" fontSize="8" fontWeight="800" fill="#fff" fontFamily="Manrope, sans-serif" letterSpacing=".6">
        CESS
      </text>
      {/* skids */}
      <path d="M-24 17H28Q34 17 37 12.500M-14 9L-16 17M12 9L14 17" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* lights */}
      <circle className="heli-beacon" cx="-68" cy="-19" r="2" fill="#e0453b" />
      <circle className="heli-strobe" cx="0" cy="10.500" r="2" fill="#fff" stroke="#e0453b" strokeWidth=".8" />
    </g>
  );
}

/* ---------------------------------------------------------------- skyline */

type Style = "box" | "setback" | "slant" | "spire" | "twin" | "dome" | "glass";
type Building = { x: number; w: number; h: number; style: Style; lit: boolean };

const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const makeRow = (W: number, minH: number, maxH: number, unit: number, seed: number, styles: Style[]): Building[] => {
  const rand = seeded(seed);
  const row: Building[] = [];
  for (let x = -10; x < W + 10; ) {
    const w = (16 + rand() * 32) * unit;
    row.push({ x, w, h: minH + rand() * (maxH - minH), style: styles[Math.floor(rand() * styles.length)], lit: rand() < 0.55 });
    x += w + rand() * 2.500 * unit;
  }
  return row;
};

/** Silhouette of one building as a single path, plus the top of its roof for antennas. */
const outline = (b: Building, base: number) => {
  const { x, w, h, style } = b;
  const top = base - h;
  const r = (rx: number, ry: number, rw: number, rh: number) => `M${rx} ${ry}h${rw}v${rh}h${-rw}z`;
  switch (style) {
    case "setback":
      return r(x, top + h * 0.45, w, h * 0.55) + r(x + w * 0.12, top + h * 0.18, w * 0.76, h * 0.3) + r(x + w * 0.3, top, w * 0.4, h * 0.2);
    case "slant":
      return `M${x} ${base}V${top + h * 0.16}L${x + w} ${top}V${base}Z`;
    case "twin": {
      const tw = w * 0.38;
      return r(x, top, tw, h) + r(x + w - tw, top + h * 0.06, tw, h * 0.94) + r(x + tw - 1, top + h * 0.42, w - tw * 2 + 2, h * 0.07);
    }
    case "dome": {
      const bodyH = h * 0.6;
      const rad = w * 0.36;
      return r(x, base - bodyH, w, bodyH) + `M${x + w / 2 - rad} ${base - bodyH}A${rad} ${rad} 0 0 1 ${x + w / 2 + rad} ${base - bodyH}Z`;
    }
    default:
      return r(x, top, w, h);
  }
};

/** Three rows of buildings. The far row has tall towers with beacons, the near row is low and has a few lit windows. */
export function Skyline({ W, towerH, base, unit, seed }: { W: number; towerH: number; base: number; unit: number; seed: number }) {
  const rows = useMemo(
    () => ({
      far: makeRow(W, towerH * 0.34, towerH * 0.86, unit, seed + 1, ["spire", "setback", "glass", "slant", "box"]),
      mid: makeRow(W, towerH * 0.2, towerH * 0.58, unit, seed + 2, ["box", "setback", "twin", "dome", "slant", "glass"]),
      near: makeRow(W, towerH * 0.07, towerH * 0.26, unit, seed + 3, ["box", "dome", "slant", "box"]),
    }),
    [W, towerH, unit, seed],
  );
  const top = (b: Building) => base - b.h;

  return (
    <g>
      <defs>
        <pattern id="hb-windows" width={7 * unit + 2} height={9 * unit + 2} patternUnits="userSpaceOnUse">
          <rect width={2.600 * unit} height={3.400 * unit} x={1.500} y={2} fill="#fff" fillOpacity=".5" />
        </pattern>
        <pattern id="hb-lit" width={26 * unit + 4} height={34 * unit + 4} patternUnits="userSpaceOnUse">
          <rect width={3.200 * unit} height={4 * unit} x={3} y={5} fill={YELLOW} fillOpacity=".7" />
          <rect width={3.200 * unit} height={4 * unit} x={16 * unit} y={20 * unit} fill={YELLOW} fillOpacity=".5" />
        </pattern>
      </defs>

      <g className="city-far">
        {rows.far.map((b, i) => (
          <g key={i}>
            <path d={outline(b, base)} />
            {b.style === "spire" && (
              <>
                <rect x={b.x + b.w / 2 - 0.9} y={top(b) - 22 * unit} width={1.800} height={22 * unit} />
                {i % 2 === 0 && <circle className="city-beacon" cx={b.x + b.w / 2} cy={top(b) - 22 * unit} r={2} style={{ animationDelay: `${(i % 5) * 0.4}s` }} />}
              </>
            )}
          </g>
        ))}
      </g>

      <g className="city-mid">
        {rows.mid.map((b, i) => (
          <g key={i}>
            <path d={outline(b, base)} />
            <path d={outline(b, base)} fill="url(#hb-windows)" />
            {b.style === "glass" && <path d={`M${b.x} ${base}L${b.x + b.w * 0.55} ${top(b)}H${b.x + b.w * 0.85}L${b.x + b.w * 0.3} ${base}Z`} className="city-sheen" />}
            {b.style === "dome" && <rect x={b.x + b.w / 2 - 0.7} y={base - b.h * 0.6 - b.w * 0.36 - 10 * unit} width={1.400} height={10 * unit} />}
          </g>
        ))}
      </g>

      <g className="city-near">
        {rows.near.map((b, i) => (
          <g key={i}>
            <path d={outline(b, base)} />
            {b.lit && <path d={outline(b, base)} fill="url(#hb-lit)" />}
          </g>
        ))}
      </g>
    </g>
  );
}
