// Transcribed from OpenPencil · pdf4.fig · "Biblioteca de componentes" · Select (1766767364:3361)
import type { ComponentProps } from "react";

export type SelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: "Sm" | "Md" | "Lg";
  invalid?: boolean;
};

const SIZES = {
  Sm: { height: "h-8", text: "text-(length:--type-label-size)" },
  Md: { height: "h-9", text: "text-(length:--type-body-size)" },
  Lg: { height: "h-11", text: "text-(length:--type-body-size)" }
} as const;

/**
 * Select COMPONENT_SET: 190px wide, 8px radius, 16px inline padding, 8px gap,
 * `color/border/subtle` hairline, chevron 12×12 with a 1.5px stroke.
 *
 * `Size` fixes the height (32/36/44) and the label size (12px for Sm, 14px above);
 * `State` fixes the stroke — 2px `color/border/focus`, `color/text/danger` for
 * Invalid, and the Default hairline with `color/text/muted` ink for Disabled. The
 * border lives on the wrapper so the control keeps its native `<select>`
 * semantics.
 */
export function Select({
  size = "Md",
  invalid,
  disabled,
  children,
  className,
  ...props
}: SelectProps) {
  const sizing = SIZES[size];

  return (
    <span
      data-size={size}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={[
        "group/select relative flex w-[190px] items-center gap-2 rounded-(--radius-control) border border-(--color-border-subtle) bg-(--color-bg-surface) px-4",
        sizing.height,
        "focus-within:border-2 focus-within:border-(--color-border-focus)",
        "data-invalid:border-(--color-text-danger)",
        "data-invalid:focus-within:border-2 data-invalid:focus-within:border-(--color-text-danger)",
        "data-disabled:border-(--color-border-subtle)",
        className
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <select
        {...props}
        disabled={disabled}
        aria-invalid={invalid || props["aria-invalid"]}
        className={[
          "peer m-0 h-full w-full min-w-0 cursor-pointer appearance-none border-0 bg-transparent p-0 font-[Inter] font-normal leading-5 text-(--color-text-secondary) outline-none",
          sizing.text,
          "disabled:cursor-not-allowed disabled:text-(--color-text-muted)"
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children ?? <option value="">Seleccionar</option>}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none h-3 w-3 shrink-0 stroke-(--color-icon-muted)"
      >
        {/* Design vector: 7×3.5 at (2.5, 4.5) inside the 12×12 frame. */}
        <path d="M2.5 4.5L6 8L9.5 4.5" />
      </svg>
    </span>
  );
}
