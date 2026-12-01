// Transcribed from OpenPencil · pdf4.fig · "Biblioteca de componentes" · Switch (398114963:1448)
import type { ComponentProps } from "react";

export type SwitchProps = Omit<ComponentProps<"input">, "type"> & {
  /** Accessible name: the design only draws the 40×22 track, without a visible label. */
  label?: string;
};

/**
 * Switch COMPONENT_SET: 40×22 track, 18×18 thumb inset 2px, 18px of travel.
 *
 * Off rests on `color/border/strong` and hovers to `color/text/secondary`; On
 * rests on `color/bg/brand` and hovers to the muted brand. Focus is a 2px stroke
 * drawn inside the track (`color/border/focus` off, `color/action/primary` on —
 * the On/Focus track also drops to `color/bg/brand-muted`). Disabled is
 * `color/action/disabled` off and `color/bg/sunken` on.
 */
export function Switch({ label = "Activar", className, ...props }: SwitchProps) {
  return (
    <span className="relative inline-flex h-[22px] w-[40px] shrink-0">
      <input
        type="checkbox"
        role="switch"
        {...props}
        aria-label={label}
        className={[
          "peer absolute inset-0 m-0 h-[22px] w-[40px] cursor-pointer appearance-none rounded-(--radius-pill) bg-(--color-border-strong) outline-none",
          "hover:bg-(--color-text-secondary)",
          "focus-visible:border-2 focus-visible:border-(--color-border-focus)",
          "checked:bg-(--color-bg-brand) checked:hover:bg-(--color-bg-brand-muted)",
          "checked:focus-visible:border-2 checked:focus-visible:border-(--color-action-primary) checked:focus-visible:bg-(--color-bg-brand-muted)",
          "disabled:cursor-not-allowed disabled:bg-(--color-action-disabled) disabled:hover:bg-(--color-action-disabled)",
          "checked:disabled:bg-(--color-bg-sunken) checked:disabled:hover:bg-(--color-bg-sunken)",
          className
        ]
          .filter(Boolean)
          .join(" ")}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[2px] top-[2px] h-[18px] w-[18px] rounded-(--radius-pill) bg-(--color-bg-surface) peer-checked:translate-x-[18px]"
      />
    </span>
  );
}
