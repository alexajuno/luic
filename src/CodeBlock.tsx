import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useEffect, useState } from "react";
import { GLYPH } from "./icons";
import { IconButton } from "./IconButton";
import { color, radius, space, type } from "./tokens.stylex";

export function CodeBlock({ code, tools, xstyle }: { code: string; tools?: ReactNode; xstyle?: stylex.StyleXStyles }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <div data-ui="code-block" {...stylex.props(s.block, stylex.defaultMarker(), xstyle)}>
      <pre {...stylex.props(s.box)}><code {...stylex.props(s.code)}>{code}</code></pre>
      <span {...stylex.props(s.tools)}>
        {tools}
        <IconButton type="button" size="sm" label={copied ? "Copied" : "Copy"} icon={copied ? GLYPH.check : GLYPH.copy} onClick={() => { void navigator.clipboard.writeText(code).then(() => setCopied(true)); }} />
      </span>
    </div>
  );
}

const s = stylex.create({
  block: { position: "relative" },
  box: {
    margin: 0,
    paddingBlock: space["--space-6"],
    paddingInline: space["--space-10"],
    borderRadius: radius["--radius-field"],
    backgroundColor: color["--code-bg"],
    color: color["--text-1"],
    fontFamily: type["--mono"],
    fontSize: type["--font-size-sm"],
    lineHeight: "20px",
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
  },
  code: { fontFamily: "inherit" },
  tools: {
    position: "absolute",
    top: 4,
    right: 4,
    display: "flex",
    gap: space["--space-2"],
    borderRadius: radius["--radius-control"],
    backgroundColor: color["--code-bg"],
    opacity: { default: 0, [stylex.when.ancestor(":hover")]: 1, ":focus-within": 1, "@media (hover: none)": 1 },
  },
});
