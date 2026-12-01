// Transcribed from OpenPencil · pdf4.fig · "Biblioteca de componentes" · Checkbox (1766767364:3213)
import type { ComponentProps } from "react";

export type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  /** Accessible name: the design only draws the 18×18 box, without a visible label. */
  label?: string;
};

/**
 * Checkbox COMPONENT_SET: 18×18, 4px radius, `color/icon/muted` hairline at rest.
 *
 * The design's two axes are `State` (Off/On) and `Interaction`
 * (Default/Hover/Focus/Disabled). Off/Hover only warms the stroke to
 * `color/border/strong`; On keeps the brand fill and stroke in every interaction
 * except Disabled, where the fill becomes `color/brand/300`, the stroke matches it
 * and the tick switches to `color/data/2`. Focus thickens the stroke to 2px
 * instead of adding a ring, which is why the box drops the native outline.
 */
export function Checkbox({ label = "Aceptar", className, ...props }: CheckboxProps) {
  return (
    <span className="relative inline-flex h-[18px] w-[18px] shrink-0">
      <input
        type="checkbox"
        {...props}
        aria-label={label}
        className={[
          "peer absolute inset-0 m-0 h-[18px] w-[18px] cursor-pointer appearance-none rounded-(--radius-100) border border-(--color-icon-muted) bg-(--color-bg-surface) outline-none",
          // Off: the stroke warms on hover and thickens to the focus width.
          // The hover stroke is written as the `border` shorthand so the rule can
          // be read back by the story's `declaredStateStyle` probe (a `border-color`
          // holding `var()` cannot be expanded by the CSSOM).
          "hover:[border:var(--border-width-default)_solid_var(--color-border-strong)]",
          "focus-visible:border-2 focus-visible:border-(--color-icon-muted)",
          // On: brand fill and stroke, unchanged by hover.
          "checked:border-(--color-bg-brand) checked:bg-(--color-bg-brand)",
          "checked:hover:[border:var(--border-width-default)_solid_var(--color-bg-brand)]",
          "checked:focus-visible:border-2 checked:focus-visible:border-(--color-bg-brand)",
          // Disabled: sunken fill with the subtle stroke, on or off.
          "disabled:cursor-not-allowed disabled:bg-(--color-bg-sunken) disabled:border-(--color-border-subtle)",
          "disabled:hover:[border:var(--border-width-default)_solid_var(--color-border-subtle)]",
          "checked:disabled:bg-(--color-brand-300) checked:disabled:border-(--color-brand-300)",
          className
        ]
          .filter(Boolean)
          .join(" ")}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute inset-0 hidden h-[18px] w-[18px] stroke-(--color-bg-surface) peer-checked:block peer-disabled:stroke-(--color-data-2)"
      >
        {/* Design vector: 10×7.2 at (4, 5.4) inside the 18×18 frame. */}
        <path d="M4 9.2L7.4 12.6L14 5.4" />
      </svg>
    </span>
  );
}
