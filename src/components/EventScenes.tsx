/**
 * Illustrated banners for event pages, drawn in the same flat green and yellow style as the bridge.
 * Both scenes are 1440 x 240 and crop from the sides on narrow screens, so the action sits in the middle.
 * Moving parts are animated from index.css.
 */

const INK = "#14231a";
const YELLOW = "#FECE20";
const GREEN = "#054F1C";

/* ------------------------------------------------------------------ athletics */

type Kit = { skin: string; vest: string; shorts: string; band: string };

const kits: Kit[] = [
  { skin: "#6b4226", vest: GREEN, shorts: YELLOW, band: YELLOW },
  { skin: "#8a5a3b", vest: YELLOW, shorts: GREEN, band: GREEN },
  { skin: "#4a2c1a", vest: "#ffffff", shorts: GREEN, band: YELLOW },
  { skin: "#7a4b2c", vest: "#0d6a29", shorts: "#ffffff", band: "#ffffff" },
  { skin: "#5b3720", vest: YELLOW, shorts: INK, band: INK },
];

/**
 * A sprinter, side on, facing right, feet on y = 0. The two legs and arms swing out of step
 * (the second of each pair starts half a stride later), and every knee folds on the way through.
 */
const Sprinter = ({ kit, y, scale, pace }: { kit: Kit; y: number; scale: number; pace: number }) => {
  const hip = "0px -16px";
  const knee = "0px -8px";
  const shoulder = "1.2px -30px";

  const Leg = ({ alt }: { alt?: boolean }) => (
    <g className={`run-thigh ${alt ? "run-alt" : ""}`} style={{ transformOrigin: hip }}>
      <path d="M0 -16V-8" stroke={kit.skin} strokeWidth="4.600" strokeLinecap="round" />
      <path d="M0 -16V-12" stroke={kit.shorts} strokeWidth="6.400" strokeLinecap="round" />
      <g className={`run-shin ${alt ? "run-alt" : ""}`} style={{ transformOrigin: knee }}>
        <path d="M0 -8V-1.400" stroke={kit.skin} strokeWidth="3.500" strokeLinecap="round" />
        <path d="M-0.600 -0.700H5" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
        <path d="M3.600 -0.700H5.200" stroke={YELLOW} strokeWidth="2.800" strokeLinecap="round" />
      </g>
    </g>
  );

  const Arm = ({ alt }: { alt?: boolean }) => (
    <g className={`run-arm ${alt ? "" : "run-alt"}`} style={{ transformOrigin: shoulder }}>
      <path d="M1.200 -30V-24" stroke={kit.skin} strokeWidth="3.300" strokeLinecap="round" />
      <g transform="rotate(-88 1.200 -24)">
        <path d="M1.200 -24V-18.600" stroke={kit.skin} strokeWidth="2.900" strokeLinecap="round" />
        <circle cx="1.200" cy="-17.800" r="1.700" fill={kit.skin} />
      </g>
    </g>
  );

  return (
    <g className={`scene-run pace-${pace}`}>
      <g transform={`translate(0 ${y}) scale(${scale})`}>
        <ellipse cx="2" cy="0" rx="11" ry="1.900" fill="#000" fillOpacity=".22" />
        <Leg alt />
        <Arm alt />
        {/* torso, shorts, head: leaning into the run */}
        <g transform="rotate(10 0 -16)">
          <rect x="-3.800" y="-19.500" width="7.800" height="6" rx="1.800" fill={kit.shorts} />
          <path d="M-3.400 -17.500L-1.800 -32.500H5.600L3.800 -17.500Z" fill={kit.vest} />
          <rect x="-1" y="-28.500" width="4.600" height="5" rx="1" fill="#fff" fillOpacity=".92" />
          <path d="M0.200 -26.500H2.400" stroke={INK} strokeWidth="1" strokeLinecap="round" />
          <path d="M2.600 -32.500L3.400 -34.600" stroke={kit.skin} strokeWidth="3" strokeLinecap="round" />
          <circle cx="4.600" cy="-37.200" r="4.200" fill={kit.skin} />
          <path d="M0.600 -37.800Q1 -43.200 6.400 -42Q9.600 -41 8.800 -37.600Q5.400 -40 0.600 -37.800Z" fill={INK} />
          <path d="M0.700 -37.600L8.700 -37.900" stroke={kit.band} strokeWidth="1.500" strokeLinecap="round" />
          <circle cx="7.300" cy="-36.600" r=".7" fill={INK} />
        </g>
        <Leg />
        <Arm />
      </g>
    </g>
  );
};

const Floodlight = ({ x, ground, beam = true }: { x: number; ground: number; beam?: boolean }) => (
  <g>
    {beam && <path className="scene-beam" d={`M${x - 22} 42L${x - 120} ${ground}H${x + 120}L${x + 22} 42Z`} fill="url(#sport-beam)" />}
    <rect x={x - 3} y="38" width="6" height={ground - 38} fill={INK} fillOpacity=".78" />
    <rect x={x - 26} y="20" width="52" height="24" rx="3.500" fill={INK} />
    <g fill="#fff6c0">
      {[0, 1, 2, 3].map((c) => (
        <g key={c}>
          <circle cx={x - 18 + c * 12} cy="28" r="3.200" />
          <circle cx={x - 18 + c * 12} cy="37" r="3.200" />
        </g>
      ))}
    </g>
  </g>
);

export function SportScene() {
  // Bunting hangs along a gentle curve across the top.
  const flags = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const x = 1440 * t;
    const y = (1 - t) ** 2 * 6 + 2 * t * (1 - t) * 52 + t * t * 6;
    return { x, y, tone: i % 2 ? YELLOW : GREEN };
  });

  // Track: five lanes, each a little deeper than the one behind it, for a sense of distance.
  const edges = [160, 172, 186, 203, 221, 240];
  const lanes = edges.slice(0, -1).map((top, i) => ({ top, bottom: edges[i + 1] }));
  // One race, repeated: they all set off together, run the full width at slightly different paces,
  // leave the screen, wait, then line up and go again. `pace` picks the keyframes (see index.css).
  const runners = [
    { kit: kits[0], scale: 1.12, pace: 3 },
    { kit: kits[1], scale: 1.3, pace: 1 },
    { kit: kits[2], scale: 1.5, pace: 5 },
    { kit: kits[3], scale: 1.72, pace: 2 },
    { kit: kits[4], scale: 1.95, pace: 4 },
  ];

  return (
    <svg className="event-scene" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <pattern id="sport-crowd" width="9" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2.500" cy="3" r="1.900" fill={GREEN} fillOpacity=".6" />
          <circle cx="7" cy="6.500" r="1.900" fill={YELLOW} fillOpacity=".85" />
        </pattern>
        <pattern id="sport-check" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#fff" />
          <rect width="5" height="5" fill={INK} />
          <rect x="5" y="5" width="5" height="5" fill={INK} />
        </pattern>
        <linearGradient id="sport-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={YELLOW} stopOpacity=".4" />
          <stop offset="1" stopColor={YELLOW} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* stands, with a crowd in club colours */}
      <path d="M0 118L150 72H1290L1440 118V150H0Z" fill="rgba(5,79,28,.1)" />
      <path d="M0 140L120 102H1320L1440 140V150H0Z" fill="rgba(5,79,28,.17)" />
      <path d="M0 140L120 102H1320L1440 140V150H0Z" fill="url(#sport-crowd)" fillOpacity=".5" />
      <path d="M150 72H1290M120 102H1320" stroke={GREEN} strokeOpacity=".3" strokeWidth="2" />

      {/* bunting */}
      <path d={`M0 6Q720 98 1440 6`} fill="none" stroke={INK} strokeOpacity=".5" strokeWidth="1.300" />
      {flags.map((f, i) => (
        <path
          key={i}
          className="scene-flag"
          d={`M${f.x - 8} ${f.y}H${f.x + 8}L${f.x} ${f.y + 17}Z`}
          fill={f.tone}
          style={{ transformOrigin: `${f.x}px ${f.y}px`, animationDelay: `${(i % 7) * -0.35}s` }}
        />
      ))}

      <Floodlight x={360} ground={150} />
      <Floodlight x={720} ground={150} beam={false} />
      <Floodlight x={1080} ground={150} />

      {/* infield */}
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={i * 120} y="148" width="120" height="13" fill={i % 2 ? "#0d6a29" : "#095a22"} />
      ))}

      {/* track */}
      {lanes.map((lane, i) => (
        <rect key={i} x="0" y={lane.top} width="1440" height={lane.bottom - lane.top} fill={i % 2 ? "#c2593c" : "#b44b30"} />
      ))}
      {edges.slice(0, -1).map((y) => (
        <rect key={y} x="0" y={y - 0.8} width="1440" height="1.600" fill="#fff" fillOpacity=".85" />
      ))}
      <rect x="0" y="159.200" width="1440" height="1.800" fill="#fff" />

      {/* finish line */}
      <rect x="1196" y="160" width="12" height="80" fill="url(#sport-check)" />
      <rect x="1190" y="132" width="3" height="108" fill="#fff" fillOpacity=".9" />
      <rect x="1211" y="132" width="3" height="108" fill="#fff" fillOpacity=".9" />
      <path d="M1191 138H1213" stroke={YELLOW} strokeWidth="5" strokeLinecap="round" />

      {/* the race; nearer lanes are drawn last */}
      {runners.map((r, i) => (
        <Sprinter key={i} kit={r.kit} y={lanes[i].bottom - 3} scale={r.scale} pace={r.pace} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ blueprint */

const Draw = ({ d, delay = 0, dashed = false, color = "#fff", width = 1.800 }: { d: string; delay?: number; dashed?: boolean; color?: string; width?: number }) => (
  <path
    className={dashed ? "scene-draw dashed" : "scene-draw"}
    d={d}
    pathLength={1}
    fill="none"
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ animationDelay: `${delay}s` }}
  />
);

/** A four-storey frame in isometric view, drawn storey by storey, with yellow bracing. */
const Frame = () => {
  const cx = 720;
  const hw = 86;
  const hd = 38;
  const levels = [202, 160, 118, 76];
  const slab = (y: number) => `M${cx} ${y - hd}L${cx + hw} ${y}L${cx} ${y + hd}L${cx - hw} ${y}Z`;
  return (
    <g>
      {levels.map((y, i) => (
        <g key={y}>
          <Draw d={slab(y)} delay={i * 0.55} width={2} />
          {i > 0 && (
            <>
              <Draw d={`M${cx - hw} ${levels[i - 1]}V${y}M${cx} ${levels[i - 1] + hd}V${y + hd}M${cx + hw} ${levels[i - 1]}V${y}`} delay={i * 0.55 - 0.25} width={2} />
              <Draw d={`M${cx} ${levels[i - 1] - hd}V${y - hd}`} dashed delay={i * 0.55 - 0.25} width={1.300} />
            </>
          )}
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} className="scene-brace" style={{ animationDelay: `${2.2 + i * 0.4}s` }}>
          <Draw
            d={`M${cx - hw} ${levels[i]}L${cx} ${levels[i + 1] + hd}M${cx} ${levels[i] + hd}L${cx + hw} ${levels[i + 1]}`}
            color={YELLOW}
            delay={2 + i * 0.4}
            width={1.800}
          />
        </g>
      ))}
    </g>
  );
};

export function BlueprintScene() {
  return (
    <svg className="event-scene" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <pattern id="bp-fine" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="1" />
        </pattern>
        <pattern id="bp-bold" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M100 0H0V100" fill="none" stroke="#fff" strokeOpacity=".15" strokeWidth="1.200" />
        </pattern>
      </defs>
      <rect width="1440" height="240" fill={GREEN} />
      <rect width="1440" height="240" fill="url(#bp-fine)" />
      <rect width="1440" height="240" fill="url(#bp-bold)" />
      <Frame />
    </svg>
  );
}
