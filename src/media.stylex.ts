import * as stylex from "@stylexjs/stylex";

export const media = stylex.defineConsts({
  phone: "@media (max-width: 640px)",
  desk: "@media (min-width: 641px)",
  touch: "@media (hover: none)",
  still: "@media (prefers-reduced-motion: reduce)",
});

export const ease = stylex.defineConsts({
  spring: "linear(0, 0.127 6.7%, 0.349 13.3%, 0.551 20%, 0.705 26.7%, 0.812 33.3%, 0.883 40%, 0.929 46.7%, 0.957 53.3%, 0.985 66.7%, 0.996 80%, 1)",
});
