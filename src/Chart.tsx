import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useState } from "react";
import { color, motion, radius, shadow, space, type } from "./tokens.stylex";

export type Series = { key: string; name: string; fill: stylex.StyleXStyles };
export type ChartBar = { key: string; label: ReactNode; name?: string; values: Record<string, number> };

export type BarChartProps = {
  label: string;
  series: Series[];
  bars: ChartBar[];
  height?: number;
  step?: number;
  format?: (value: number) => string;
  picked?: string | null;
  onPick?: (key: string) => void;
  only?: string | null;
  xstyle?: stylex.StyleXStyles;
};

export function niceStep(max: number, lines = 6) {
  if (max <= 0) return 1;
  const rough = max / lines, unit = 10 ** Math.floor(Math.log10(rough));
  return unit * ([1, 2, 5].find((n) => n * unit >= rough) ?? 10);
}

export function BarChart({ label, series, bars, height = 220, step, format = String, picked, onPick, only, xstyle }: BarChartProps) {
  const [at, setAt] = useState<string | null>(null);
  const sum = (bar: ChartBar) => series.reduce((n, one) => n + (bar.values[one.key] ?? 0), 0);
  const most = Math.max(0, ...bars.map(sum)), each = step ?? niceStep(most), top = Math.max(each, Math.ceil(most / each - 1e-9) * each);
  const lines = Array.from({ length: Math.round(top / each) + 1 }, (_, i) => i * each);
  const share = (value: number) => `${(value / top) * 100}%`;
  return (
    <div data-ui="bar-chart" role="group" aria-label={label} {...stylex.props(s.chart, xstyle)}>
      <div {...stylex.props(s.plot, dyn.height(height))}>
        {lines.map((value) => (
          <span key={value} aria-hidden="true" {...stylex.props(s.line, value === 0 && s.base, dyn.up(share(value)))}><span {...stylex.props(s.scale)}>{format(value)}</span></span>
        ))}
        <div {...stylex.props(s.bars)}>
          {bars.map((bar, i) => {
            const shown = series.filter((one) => bar.values[one.key]), name = bar.name ?? (typeof bar.label === "string" ? bar.label : bar.key);
            const Column = onPick ? "button" : "div";
            return (
              <Column key={bar.key} {...(onPick ? { type: "button", "aria-pressed": picked === bar.key, onClick: () => onPick(bar.key) } : { tabIndex: 0, role: "img" })} data-ui="chart-bar"
                aria-label={`${name}: ${shown.map((one) => `${one.name} ${format(bar.values[one.key])}`).join(", ") || "nothing"}`}
                onMouseEnter={() => setAt(bar.key)} onMouseLeave={() => setAt(null)} onFocus={() => setAt(bar.key)} onBlur={() => setAt(null)}
                {...stylex.props(s.column, onPick && s.press)}>
                <span {...stylex.props(s.bar, (at ?? picked) !== null && (at ?? picked) !== undefined && (at ?? picked) !== bar.key && s.quiet)}>
                  {shown.map((one) => <span key={one.key} {...stylex.props(s.part, one.fill, only !== null && only !== undefined && only !== one.key && s.quiet, dyn.tall(share(bar.values[one.key])))} />)}
                </span>
                {at === bar.key && shown.length > 0 && (
                  <span {...stylex.props(s.card, i < bars.length / 2 ? s.after : s.before)}>
                    <span {...stylex.props(s.cardName)}>{name}<span {...stylex.props(s.cardValue)}>{format(sum(bar))}</span></span>
                    {[...shown].reverse().map((one) => (
                      <span key={one.key} {...stylex.props(s.cardLine)}><Swatch fill={one.fill} />{one.name}<span {...stylex.props(s.cardValue)}>{format(bar.values[one.key])}</span></span>
                    ))}
                  </span>
                )}
              </Column>
            );
          })}
        </div>
      </div>
      <div aria-hidden="true" {...stylex.props(s.labels)}>{bars.map((bar) => <span key={bar.key} {...stylex.props(s.label, bar.key === (at ?? picked) && s.labelOn)}>{bar.label}</span>)}</div>
    </div>
  );
}

export function Swatch({ fill }: { fill: stylex.StyleXStyles }) {
  return <span aria-hidden="true" {...stylex.props(s.swatch, fill)} />;
}

const SCALE = 44;

const s = stylex.create({
  chart: { fontFamily: type["--font"], fontSize: type["--font-size-xs"], fontVariantNumeric: "tabular-nums", color: color["--chart-label"] },
  plot: { position: "relative", marginTop: space["--space-8"], marginRight: SCALE },
  line: { position: "absolute", left: 0, right: 0, height: 0, borderTopWidth: 1, borderTopStyle: "dashed", borderTopColor: color["--chart-grid"] },
  base: { borderTopStyle: "solid" },
  scale: { position: "absolute", left: `calc(100% + ${space["--space-8"]})`, top: 0, transform: "translateY(-50%)", whiteSpace: "nowrap" },
  bars: { position: "absolute", inset: 0, display: "flex" },
  column: {
    position: "relative",
    flex: "1 1 0%",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
    minWidth: 0,
    height: "100%",
    padding: 0,
    borderWidth: 0,
    borderRadius: radius["--radius-mark"],
    backgroundColor: "transparent",
    font: "inherit",
    color: "inherit",
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 1,
    outlineColor: color["--accent"],
  },
  press: { cursor: "pointer" },
  bar: { display: "flex", flexDirection: "column-reverse", width: 10, height: "100%", transitionProperty: "opacity", transitionDuration: motion["--duration-quick"] },
  part: { flex: "none", boxSizing: "border-box", minHeight: 2, paddingTop: 1, backgroundClip: "content-box", transitionProperty: "opacity", transitionDuration: motion["--duration-quick"] },
  quiet: { opacity: 0.35 },
  labels: { display: "flex", marginRight: SCALE, paddingTop: space["--space-8"] },
  label: { flex: "1 1 0%", minWidth: 0, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  labelOn: { color: color["--text-1"] },
  card: {
    position: "absolute",
    top: 0,
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    gap: space["--space-4"],
    minWidth: 160,
    paddingBlock: space["--space-8"],
    paddingInline: space["--space-10"],
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--border-tip"],
    borderRadius: radius["--radius-field"],
    boxShadow: shadow["--shadow-pop"],
    lineHeight: "18px",
    textAlign: "left",
    whiteSpace: "nowrap",
    color: color["--text-tip"],
    backgroundColor: color["--bg-tip"],
    pointerEvents: "none",
  },
  after: { left: "calc(50% + 14px)" },
  before: { right: "calc(50% + 14px)" },
  cardName: { display: "flex", gap: space["--space-16"], fontWeight: type["--weight-medium"] },
  cardLine: { display: "flex", alignItems: "center", gap: space["--space-6"], color: color["--text-tip-key"] },
  cardValue: { marginLeft: "auto", color: color["--text-tip"] },
  swatch: { flex: "none", width: 8, height: 8, borderRadius: 2 },
});

const dyn = stylex.create({
  height: (v: number) => ({ height: v }),
  up: (v: string) => ({ bottom: v }),
  tall: (v: string) => ({ height: v }),
});
