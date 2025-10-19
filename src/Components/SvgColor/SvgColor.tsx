import { forwardRef } from "react";

import { svgColorClasses } from "./classes";

import type { SvgColorProps } from "./types";

export const SvgColor = forwardRef<HTMLSpanElement, SvgColorProps>(
  (
    {
      src,
      width = 24,
      height,
      className,
      color = "currentColor",
      style,
      ...other
    },
    ref
  ) => (
    <span
      ref={ref}
      className={[svgColorClasses.root, className].filter(Boolean).join(" ")} // Ensures dynamic className merging
      style={{
        width,
        height: height ?? width,
        flexShrink: 0,
        display: "inline-flex",
        backgroundColor: color,
        mask: `url(${src}) no-repeat center / contain`,
        WebkitMask: `url(${src}) no-repeat center / contain`,
        ...style,
      }}
      {...other}
    />
  )
);
