// Transcribed from OpenPencil · pdf4.fig · "Biblioteca de componentes" · IconButton (1766767364:3549)
import type { ComponentProps } from "react";

export type IconButtonProps = Omit<ComponentProps<"button">, "style"> & {
  size?: "Sm" | "Md" | "Lg";
  style?: "Primary" | "Tertiary";
  /** Accessible name: the design only draws the glyph. */
  label?: string;
};

/**
 * One entry per `Size`: the box, the plus glyph and its stroke. The glyph
 * coordinates come straight from the design vector, whose stroke is the same
 * colour as the button's ink — so the icon inherits it through `currentColor`.
 */
const SIZES = {
  Sm: { box: "h-7 w-7 px-[7px]", glyph: 14, strokeWidth: 1.4, path: "M2.63 7H11.38M7 2.63V11.38" },
  Md: { box: "h-9 w-9 px-[10px]", glyph: 16, strokeWidth: 1.6, path: "M3 8H13M8 3V13" },
  Lg: {
    box: "h-11 w-11 px-[13px]",
    glyph: 18,
    strokeWidth: 1.8,
    path: "M3.38 9H14.63M9 3.38V14.63"
  }
} as const;

/**
 * IconButton COMPONENT_SET: 8px radius, square because each height is the glyph
 * plus twice the inline padding (28/36/44 tall over 14/16/18 glyphs).
 *
 * `Style` picks the palette: Primary fills with `color/bg/brand` and draws the
 * glyph in `color/bg/surface`, Tertiary keeps the surface and a
 * `color/border/subtle` hairline with a `color/text/primary` glyph. Hover only
 * moves Tertiary (`color/bg/sunken`); Primary stays put. Disabled: Primary becomes
 * `color/brand/300` with a `color/data/2` glyph, Tertiary `color/icon/muted`.
 *
 * Focus is a 2px stroke of whatever colour the design gives the border, which for
 * Primary is `color/bg/brand` — the fill colour, so that ring is invisible.
 */
export function IconButton({
  size = "Md",
  style = "Primary",
  label = "Agregar",
  className,
  ...props
}: IconButtonProps) {
  const glyph = SIZES[size];
  const primary = style === "Primary";

  return (
    <button
      type="button"
      {...props}
      aria-label={label}
      data-size={size}
      data-style={style}
      className={[
        "flex cursor-pointer items-center justify-center border font-[Inter] outline-none",
        glyph.box,
        "rounded-(--radius-control)",
        primary
          ? [
              "border-(--color-bg-brand) bg-(--color-bg-brand) text-(--color-bg-surface)",
              "hover:bg-(--color-bg-brand)",
              "focus-visible:border-2 focus-visible:border-(--color-bg-brand)",
              "disabled:cursor-not-allowed disabled:border-(--color-brand-300) disabled:bg-(--color-brand-300) disabled:text-(--color-data-2)"
            ].join(" ")
          : [
              "border-(--color-border-subtle) bg-(--color-bg-surface) text-(--color-text-primary)",
              "hover:bg-(--color-bg-sunken)",
              "focus-visible:border-2 focus-visible:border-(--color-border-focus)",
              "disabled:cursor-not-allowed disabled:border-(--color-border-subtle) disabled:bg-(--color-bg-surface) disabled:text-(--color-icon-muted) disabled:hover:bg-(--color-bg-surface)"
            ].join(" "),
        className
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <svg
        aria-hidden="true"
        width={glyph.glyph}
        height={glyph.glyph}
        viewBox={`0 0 ${glyph.glyph} ${glyph.glyph}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={glyph.strokeWidth}
        strokeLinecap="round"
        className="shrink-0"
      >
        <path d={glyph.path} />
      </svg>
    </button>
  );
}
