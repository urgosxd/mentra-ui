// Transcribed from OpenPencil · pdf4.fig · "Biblioteca de componentes" · Radio (1766767364:3258)
import type { ComponentProps } from "react";

export type RadioProps = Omit<ComponentProps<"input">, "type"> & {
  /** Accessible name: the design only draws the 18×18 circle, without a visible label. */
  label?: string;
};

/**
 * Radio COMPONENT_SET: 18×18, fully rounded, `color/icon/muted` hairline at rest.
 *
 * Same `State` × `Interaction` matrix as the Checkbox, but the On cells keep the
 * surface fill and reveal an 8×8 `color/bg/brand` dot inside a 2px brand stroke —
 * so the selected state is a ring, not a filled circle. Disabled swaps the dot and
 * the ring to `color/brand/300` over `color/bg/sunken`.
 */
export function Radio({ label = "Opción", className, ...props }: RadioProps) {
  return (
    <span className="relative inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center">
      <input
        type="radio"
        {...props}
        aria-label={label}
        className={[
          "peer absolute inset-0 m-0 h-[18px] w-[18px] cursor-pointer appearance-none rounded-(--radius-pill) border border-(--color-icon-muted) bg-(--color-bg-surface) outline-none",
          // Off: stroke warms on hover, thickens on focus. The hover stroke is the
          // `border` shorthand so the story's `declaredStateStyle` probe can read
          // it back (a `border-color` holding `var()` cannot be expanded).
          "hover:[border:var(--border-width-default)_solid_var(--color-border-strong)]",
          "focus-visible:border-2 focus-visible:border-(--color-icon-muted)",
          // On: the ring is the brand colour at the focus width, fill stays surface.
          "checked:border-2 checked:border-(--color-bg-brand)",
          // On/Hover keeps the brand ring, so the warmer Off hover must not apply.
          "checked:hover:[border:var(--border-width-focus-2)_solid_var(--color-bg-brand)]",
          "checked:focus-visible:border-2 checked:focus-visible:border-(--color-bg-brand)",
          // Disabled: sunken fill with the subtle stroke.
          "disabled:cursor-not-allowed disabled:bg-(--color-bg-sunken) disabled:border-(--color-border-subtle)",
          "disabled:hover:[border:var(--border-width-default)_solid_var(--color-border-subtle)]",
          "checked:disabled:border-2 checked:disabled:border-(--color-brand-300)",
          className
        ]
          .filter(Boolean)
          .join(" ")}
      />
      {/* Design dot: 8×8 ellipse centred in the 18×18 frame. */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden h-2 w-2 rounded-(--radius-pill) bg-(--color-bg-brand) peer-checked:block peer-disabled:bg-(--color-brand-300)"
      />
    </span>
  );
}
