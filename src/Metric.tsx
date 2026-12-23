import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { Card } from "./Card";
import { color, part, space, type } from "./tokens.stylex";

export function Metric({ title, value, note, xstyle }: { title: ReactNode; value: ReactNode; note?: ReactNode; xstyle?: stylex.StyleXStyles }) {
  return (
    <Card title={title} xstyle={[s.card, xstyle]}>
      <div {...stylex.props(s.middle)}>
        <span {...stylex.props(s.value)}>{value}</span>
        {note && <span {...stylex.props(s.note)}>{note}</span>}
      </div>
    </Card>
  );
}

const s = stylex.create({
  card: { display: "flex", flexDirection: "column" },
  middle: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: space["--space-4"], minHeight: 96, paddingBlock: space["--space-8"], textAlign: "center" },
  value: { fontFamily: type["--font-title"], fontSize: part["--metric-size"], fontWeight: type["--weight-medium"], fontVariantNumeric: "tabular-nums", lineHeight: 1.2, letterSpacing: "-0.02em", color: color["--text-1"] },
  note: { fontSize: type["--font-size-xs"], lineHeight: "16px", color: color["--text-3"], textWrap: "balance" },
});
