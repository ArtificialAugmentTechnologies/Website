import { useEffect, useState, type ReactNode } from "react";

import { AnimatedBrandIcon } from "@/components/AnimatedBrandIcon";
import { HOME_REPLAY_EVENT } from "@/lib/home-link";

/*
 * Hero artwork: six capabilities "added" together equal an augmented business,
 * drawn on a rising growth curve. Pure SVG + CSS keyframes (see `.eq-*` in styles.css),
 * so it renders on the server and honours reduced motion and the site-wide pause state.
 */

type CapabilityId = "prod" | "msme" | "auto" | "sup" | "train" | "iot";

const capabilities: { id: CapabilityId; top: string; bottom: string }[] = [
  { id: "prod", top: "Product", bottom: "development" },
  { id: "msme", top: "AI for", bottom: "MSMEs" },
  { id: "auto", top: "Process", bottom: "automation" },
  { id: "sup", top: "Software", bottom: "support" },
  { id: "train", top: "Industry AI", bottom: "Program" },
  { id: "iot", top: "IoT", bottom: "development" },
];

/** Tile centres along the equation, and where each lands on the growth curve. */
const X = [95, 203, 311, 419, 527, 635];
const DY = [479, 462, 449, 432, 405, 368];
const delay = (i: number) => `${(0.5 + i * 0.62).toFixed(2)}s`;

/** 24×24 line icons: `eq-ink` strokes in cream, `eq-hot` marks in orange. */
const icons: Record<CapabilityId, ReactNode> = {
  prod: (
    <>
      <path className="eq-ink" d="M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 4 8-4 M12 11v10" />
      <circle className="eq-hot-fill" cx="12" cy="11" r="1.8" />
    </>
  ),
  msme: (
    <>
      <path className="eq-ink" d="M3 21V10l5 3v-3l5 3V6h8v15z" />
      <path className="eq-hot" d="M16 9h2M16 12h2M16 15h2" />
    </>
  ),
  auto: (
    <>
      <path
        className="eq-ink"
        d="M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 0 0-9 3 M20 12a8 8 0 0 1-14 5l-2 2v-6h6l-2 2a5 5 0 0 0 9-3"
      />
      <circle className="eq-hot-fill" cx="12" cy="12" r="1.8" />
    </>
  ),
  sup: (
    <>
      <path
        className="eq-ink"
        d="M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v5H5a1 1 0 0 1-1-1z M20 14h-3v5h2a1 1 0 0 0 1-1z"
      />
      <path className="eq-hot" d="M17 19c0 2-2 2-4 2" />
    </>
  ),
  train: (
    <>
      <path className="eq-ink" d="M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5" />
      <path className="eq-hot" d="M22 9v6" />
    </>
  ),
  iot: (
    <>
      <rect className="eq-ink" x="8" y="8" width="8" height="8" rx="1.5" />
      <path className="eq-ink" d="M12 2v4M12 18v4M2 12h4M18 12h4M10 4v2M14 4v2M10 18v2M14 18v2" />
      <circle className="eq-hot-fill" cx="12" cy="12" r="1.8" />
    </>
  ),
};

function CapabilityIcon({
  id,
  ...box
}: {
  id: CapabilityId;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" {...box} aria-hidden="true">
      {icons[id]}
    </svg>
  );
}

export function AugmentEquation() {
  // Remounting the drawing restarts its CSS animations from the first frame.
  const [replay, setReplay] = useState(0);
  useEffect(() => {
    const onReplay = () => setReplay((n) => n + 1);
    window.addEventListener(HOME_REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(HOME_REPLAY_EVENT, onReplay);
  }, []);

  return (
    <div
      className="eq-art mt-[clamp(24px,4vw,44px)]"
      role="img"
      aria-label="Product development plus AI enablement for MSMEs plus process automation plus software support plus Industry AI Program plus IoT development equals an augmented business, shown on a rising growth curve"
    >
      {/* Desktop and tablet: the full animated equation. */}
      <svg
        key={replay}
        viewBox="0 0 1000 530"
        className="block h-auto w-full overflow-visible max-[700px]:hidden"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="eq-tile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className="eq-stop-tile-a" />
            <stop offset="1" className="eq-stop-tile-b" />
          </linearGradient>
          <linearGradient id="eq-result" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className="eq-stop-result-a" />
            <stop offset="1" className="eq-stop-result-b" />
          </linearGradient>
          <linearGradient id="eq-curve" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" className="eq-stop-curve-a" />
            <stop offset=".5" className="eq-stop-curve-b" />
            <stop offset="1" className="eq-stop-curve-c" />
          </linearGradient>
          <radialGradient id="eq-glow">
            <stop offset="0" className="eq-stop-glow-a" />
            <stop offset="1" className="eq-stop-glow-b" />
          </radialGradient>
        </defs>

        <ellipse cx="870" cy="95" rx="150" ry="150" fill="url(#eq-glow)" className="eq-glow" />
        <path className="eq-bracket" d="M40 22 Q14 92 40 162" />
        <path className="eq-bracket" d="M690 22 Q716 92 690 162" />

        {capabilities.map((c, i) => {
          const x = X[i]!;
          return (
            <g key={c.id}>
              <line className="eq-drop" x1={x} y1={190} x2={x} y2={DY[i]! - 12} />
              <rect
                className="eq-tile"
                x={x - 42}
                y={50}
                width={84}
                height={84}
                rx={14}
                fill="url(#eq-tile)"
              />
              <path className="eq-sheen" d={`M${x - 32} 56 H${x + 30}`} />
              <rect
                className="eq-lit"
                style={{ animationDelay: delay(i) }}
                x={x - 45}
                y={47}
                width={90}
                height={90}
                rx={16}
              />
              <CapabilityIcon id={c.id} x={x - 22} y={70} width={44} height={44} />
              <text className="eq-label" x={x} y={160} textAnchor="middle">
                {c.top}
              </text>
              <text className="eq-label" x={x} y={180} textAnchor="middle">
                {c.bottom}
              </text>
              {i < capabilities.length - 1 && (
                <text className="eq-plus" x={x + 54} y={102} textAnchor="middle">
                  +
                </text>
              )}
            </g>
          );
        })}

        <text className="eq-equals" x="740" y="108" textAnchor="middle">
          =
        </text>

        <g className="eq-result">
          <rect
            x="790"
            y="15"
            width="160"
            height="160"
            rx="26"
            fill="url(#eq-result)"
            className="eq-result-frame"
          />
          <path className="eq-result-sheen" d="M806 24 H930" />
          <svg x="815" y="40" width="110" height="110">
            <AnimatedBrandIcon />
          </svg>
        </g>
        <text className="eq-result-title" x="870" y="214" textAnchor="middle">
          Augmented business
        </text>
        <text className="eq-result-sub" x="870" y="240" textAnchor="middle">
          faster · leaner · smarter
        </text>

        <path
          className="eq-curve"
          pathLength={1000}
          d="M20 510 C70 488,130 470,203 462 S340 447,419 432 S570 395,635 368 S720 340,760 318"
          stroke="url(#eq-curve)"
        />
        <polygon
          className="eq-pop eq-hot-fill"
          style={{ animationDelay: "4.3s" }}
          points="788,302 767,331 753,305"
        />
        {X.map((x, i) => (
          <g key={x} className="eq-pop" style={{ animationDelay: delay(i) }}>
            <circle className="eq-node" cx={x} cy={DY[i]} r={12} />
            <circle className="eq-hot-fill" cx={x} cy={DY[i]} r={5} />
          </g>
        ))}
      </svg>

      {/* Phones: the same equation as a stacked grid. */}
      <div className="hidden grid-cols-3 gap-3 max-[700px]:grid" aria-hidden="true">
        {capabilities.map((c) => (
          <div key={c.id} className="eq-mobile-tile">
            <CapabilityIcon id={c.id} className="mx-auto mb-2 block size-[34px]" />
            {c.top} {c.bottom}
          </div>
        ))}
        <div className="col-span-full text-center font-display text-3xl font-extrabold leading-none">
          =
        </div>
        <div className="eq-mobile-result col-span-full">
          <AnimatedBrandIcon className="size-16" />
          <div>
            <b className="block font-display text-[22px] font-extrabold leading-tight">
              Augmented business
            </b>
            <span className="text-sm text-surface-foreground/80">faster · leaner · smarter</span>
          </div>
        </div>
      </div>
    </div>
  );
}
