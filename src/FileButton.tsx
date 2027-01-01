import * as stylex from "@stylexjs/stylex";
import { cloneElement, type ReactElement, type Ref } from "react";
import { media } from "./media.stylex";
import { sx } from "./sx";
import { color, size } from "./tokens.stylex";

export function FileButton({ title, line, inputRef, onFiles, children }: { title: string; line?: boolean; inputRef?: Ref<HTMLInputElement>; onFiles: (files: FileList) => void; children: ReactElement<{ className?: string }> }) {
  return (
    <label title={title} {...stylex.props(s.button, line && s.line)}>
      {cloneElement(children, sx(children.props.className, s.glyph))}
      <input ref={inputRef} type="file" multiple hidden onChange={(e) => { if (e.target.files) onFiles(e.target.files); e.target.value = ""; }} />
    </label>
  );
}

const s = stylex.create({
  button: {
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    justifyContent: "center",
    width: size["--control-md"],
    height: size["--control-md"],
    padding: 0,
    borderRadius: "50%",
    backgroundColor: { default: "transparent", [media.phone]: color["--btn-soft"], ":hover": color["--bg-icon-hover"] },
    color: { default: color["--text-3"], ":hover": color["--text-1"] },
    cursor: "pointer",
  },
  line: { order: -1 },
  glyph: { width: { default: null, [media.phone]: size["--icon-sm"] }, height: { default: null, [media.phone]: size["--icon-sm"] } },
});
