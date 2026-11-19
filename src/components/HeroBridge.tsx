import { useLayoutEffect, useRef, useState } from "react";
import { Helicopter, Skyline, Vehicle, type VehicleKind } from "./BridgeScenery";

const clamp = (min: number, value: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Height of a quadratic curve at parameter t. The control point is always centred
 * horizontally between the ends, so x moves in a straight line with t.
 */
const curveY = (y0: number, yControl: number, y1: number, t: number) =>
  (1 - t) ** 2 * y0 + 2 * t * (1 - t) * yControl + t * t * y1;

/** Traffic on the deck. `dir` 1 drives left to right, -1 right to left; a negative delay means it is already mid-bridge on load. */
const traffic: { kind: VehicleKind; tone: string; dir: 1 | -1; dur: number; delay: number }[] = [
  { kind: "car", tone: "green", dir: 1, dur: 9, delay: 0 },
  { kind: "danfo", tone: "yellow", dir: -1, dur: 15, delay: -4 },
  { kind: "okada", tone: "yellow", dir: 1, dur: 6.5, delay: -2 },
  { kind: "mixer", tone: "green", dir: -1, dur: 19, delay: -9 },
  { kind: "car", tone: "yellow", dir: -1, dur: 10.5, delay: -6.5 },
  { kind: "bus", tone: "green", dir: 1, dur: 17, delay: -13 },
  { kind: "keke", tone: "yellow", dir: -1, dur: 12, delay: -1 },
  { kind: "tanker", tone: "green", dir: 1, dur: 21, delay: -16 },
  { kind: "okada", tone: "green", dir: -1, dur: 7.5, delay: -5 },
  { kind: "car", tone: "dark", dir: 1, dur: 8.5, delay: -12 },
  { kind: "tipper", tone: "yellow", dir: 1, dur: 18, delay: -7 },
];

/**
 * Full-width suspension (chain) bridge, drawn in the style of Budapest's Chain Bridge.
 * "Welcome to the" is the centre span of the deck: it stands on the roadway and is hung from
 * the chains by a top rail. Everything is calculated from the screen width so it stays
 * sharp and legible from phones to wide monitors.
 *
 * The visible words are SVG text, so the heading itself carries a visually hidden copy.
 */
export default function HeroBridge({ text = "Welcome to the", compact = false }: { text?: string; compact?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const [W, setW] = useState(1200);
  const [measured, setMeasured] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setW(Math.round(el.getBoundingClientRect().width));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // font size. On the home page it matches the heading below; on inner pages the bridge is a smaller banner
  const fs = compact ? clamp(30, W * 0.045, 56) : clamp(32, W * 0.057, 82);
  const ls = -0.035 * fs; // letter spacing: a touch tighter than normal, loose enough to read as outlines

  // Re-measure the text whenever its size changes or the web font finishes loading.
  useLayoutEffect(() => {
    const measure = () => {
      const length = textRef.current?.getComputedTextLength();
      if (length) setMeasured(length);
    };
    measure();
    document.fonts.addEventListener("loadingdone", measure);
    void document.fonts.ready.then(measure);
    return () => document.fonts.removeEventListener("loadingdone", measure);
  }, [fs, text]);

  const textW = measured ?? fs * 7;
  const cx = W / 2;
  const railHalf = textW / 2 + Math.abs(ls) / 2 + fs * 0.08; // half-width of the rail above the words

  // Vertical layout
  const towerH = clamp(120, fs * 3.2, 270);
  const saddleY = 6;
  const deckY = saddleY + towerH;
  const deckT = clamp(6, fs * 0.1, 9);
  const H = deckY + deckT + 10;
  const lift = clamp(5, fs * 0.1, 9); // the words sit a little above the road so traffic can pass beneath
  const textBase = deckY - lift;
  const railY = textBase - fs * 0.75; // sits on the tops of the tallest letters, so they hang from it
  const lowY = railY - Math.max(12, fs * 0.22); // lowest point of the main chain

  // Towers
  const tW = clamp(18, W * 0.03, 44);
  const towerX = Math.max(tW / 2 + 10, Math.min(W * 0.16, (W - textW) / 2 - Math.max(30, fs * 0.6)));
  const towerR = W - towerX;
  const chainY = saddleY + 4; // chains sit on top of each tower
  const chainW = clamp(2.5, fs * 0.05, 4.5);

  // Chains: one main span between the towers, one side span down to each screen edge
  const mainControlY = chainY + 2 * (lowY - chainY);
  const anchorY = deckY - Math.max(12, fs * 0.28);
  const sideSag = fs * 0.15;
  const sideControlY = (chainY + anchorY) / 2 + 2 * sideSag;
  const edge = 4; // anchors sit just past the screen edge
  const sideControlX = (towerX - edge) / 2;

  // Hangers: vertical ties from the chains down to the deck, or to the rail above the words
  const spacing = clamp(16, fs * 0.46, 36);
  const hangers: { x: number; y1: number; y2: number }[] = [];
  const mainCount = Math.max(2, Math.round((towerR - towerX) / spacing));
  for (let i = 1; i < mainCount; i++) {
    const t = i / mainCount;
    const x = towerX + t * (towerR - towerX);
    const y2 = Math.abs(x - cx) <= railHalf ? railY : deckY;
    hangers.push({ x, y1: curveY(chainY, mainControlY, chainY, t), y2 });
  }
  for (let x = towerX - spacing; x > 8; x -= spacing) {
    const t = (towerX - x) / (towerX + edge);
    const y1 = curveY(chainY, sideControlY, anchorY, t);
    hangers.push({ x, y1, y2: deckY });
    hangers.push({ x: W - x, y1, y2: deckY });
  }
  const visibleHangers = hangers.filter((h) => h.y2 - h.y1 > 6);

  // Outline width for the words. Drawn with a filter, not a stroke, so the overlapping
  // shapes inside letters like e, m and h don't show up as stray lines.
  const outline = clamp(1.3, fs * 0.022, 1.8);

  // City behind the bridge
  const unit = clamp(0.7, W / 1200, 1.2);

  const vehicleScale = clamp(0.4, fs / 80, 0.95);
  const heliScale = clamp(0.42, fs / 130, 0.72);
  const sky = compact ? 0 : clamp(48, fs * 0.85, 72); // clear sky above the tower tops, for the helicopter
  const heliY = -sky * 0.55;

  // Pylon with an arched gateway for the road to pass through
  const pylon = (x: number) => {
    const half = tW / 2;
    const topHalf = half * 0.8;
    const cornice = clamp(6, tW * 0.2, 12);
    const corniceHalf = half * 1.22;
    const top = saddleY + 4;
    const bodyTop = top + cornice;
    const base = deckY + deckT;
    const archW = tW * 0.5;
    const archH = clamp(34, towerH * 0.4, 105);
    const spring = deckY - archH + archW / 2;
    return [
      `M${x - corniceHalf} ${top}H${x + corniceHalf}V${bodyTop}H${x + topHalf}L${x + half} ${base}H${x - half}L${x - topHalf} ${bodyTop}H${x - corniceHalf}Z`,
      `M${x - archW / 2} ${base}V${spring}A${archW / 2} ${archW / 2} 0 0 1 ${x + archW / 2} ${spring}V${base}Z`,
    ].join("");
  };

  return (
    <div className="hero-bridge" ref={wrapRef} aria-hidden="true" style={{ ["--w" as string]: W }}>
      <svg width={W} height={H + sky} viewBox={`0 0 ${W} ${H + sky}`}>
        <g transform={`translate(0 ${sky})`}>
        <defs>
          <filter id="hero-bridge-outline" x="-2%" y="-10%" width="104%" height="125%">
            <feMorphology in="SourceAlpha" operator="erode" radius={outline} result="inside" />
            <feComposite in="SourceGraphic" in2="inside" operator="out" />
          </filter>
        </defs>

        {/* the city: far towers, middle blocks, low buildings */}
        <Skyline W={W} towerH={towerH} base={deckY} unit={unit} seed={31 + text.length} />

        {/* chains */}
        <g className="bridge-chain" strokeWidth={chainW}>
          <path d={`M${towerX} ${chainY}Q${cx} ${mainControlY} ${towerR} ${chainY}`} />
          <path d={`M${towerX} ${chainY}Q${sideControlX} ${sideControlY} ${-edge} ${anchorY}`} />
          <path d={`M${towerR} ${chainY}Q${W - sideControlX} ${sideControlY} ${W + edge} ${anchorY}`} />
        </g>

        {/* hangers, dropping outward from the centre on page load */}
        <g>
          {visibleHangers.map(({ x, y1, y2 }) => (
            <line
              key={x}
              className="bridge-hanger"
              x1={x}
              x2={x}
              y1={y1}
              y2={y2}
              style={{ transformOrigin: `${x}px ${y1}px`, ["--d" as string]: `${Math.round((Math.abs(x - cx) / W) * 600)}ms` }}
            />
          ))}
        </g>

        {/* traffic: drawn before the pylons, so vehicles disappear behind them and come out through the arches */}
        <g className="bridge-traffic">
          {traffic.map((v, i) => (
            <g
              key={i}
              className="bridge-vehicle"
              style={{ animationName: v.dir > 0 ? "bridge-drive" : "bridge-drive-back", animationDuration: `${v.dur}s`, animationDelay: `${v.delay}s` }}
            >
              <g className={`tone-${v.tone}`} transform={`translate(0 ${deckY}) scale(${v.dir * vehicleScale} ${vehicleScale})`}>
                <Vehicle kind={v.kind} />
              </g>
            </g>
          ))}
        </g>

        {/* pylons, then the deck passes through their arches */}
        <path className="bridge-pylon" d={pylon(towerX)} fillRule="evenodd" />
        <path className="bridge-pylon" d={pylon(towerR)} fillRule="evenodd" />
        <rect className="bridge-deck" x={0} y={deckY} width={W} height={deckT} />
        <line className="bridge-mark" x1={0} x2={W} y1={deckY + deckT / 2} y2={deckY + deckT / 2} />

        {/* a helicopter crossing the sky now and then (home page only) */}
        {!compact && (
          <g className="bridge-heli">
            <g transform={`translate(0 ${heliY}) scale(${heliScale})`}>
              <g className="heli-bob">
                <Helicopter />
              </g>
            </g>
          </g>
        )}

        {/* the words: standing on the deck, hung from the rail */}
        <rect className="bridge-rail" x={cx - railHalf} y={railY - 1.5} width={railHalf * 2} height={3} />
        <text
          ref={textRef}
          className="bridge-text"
          filter="url(#hero-bridge-outline)"
          x={cx + ls / 2}
          y={textBase}
          textAnchor="middle"
          fontSize={fs}
          letterSpacing={ls}
        >
          {text}
        </text>
        </g>
      </svg>
    </div>
  );
}
