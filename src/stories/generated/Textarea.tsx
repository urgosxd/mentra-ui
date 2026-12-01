// Transcribed from OpenPencil · pdf4.fig · "Biblioteca de componentes" · Textarea (1766767364:3442)
import type { ComponentProps } from "react";

export type TextareaProps = ComponentProps<"textarea"> & { invalid?: boolean };

/**
 * Textarea COMPONENT_SET: 280×96, 8px radius, 10px/12px padding, `color/border/subtle`
 * hairline and 20px line height in every state.
 *
 * Five `State` cells. Focus is a 2px `color/border/focus` stroke, Invalid a 1px
 * `color/text/danger` stroke and Disabled keeps the subtle stroke but drops the
 * copy to `color/text/muted`. The design's Hover cell is identical to Default —
 * it introduces no token — so hover is not transcribed here.
 */
export function Textarea({ invalid, className, ...props }: TextareaProps) {
  return (
    <textarea
      defaultValue="Escribe una observación sobre el turno"
      {...props}
      aria-invalid={invalid || props["aria-invalid"]}
      data-invalid={invalid || undefined}
      className={[
        "m-0 box-border h-24 w-[280px] resize-none rounded-(--radius-control) border border-(--color-border-subtle) bg-(--color-bg-surface) px-3 py-[10px] font-[Inter] text-(length:--type-body-size) font-normal leading-5 text-(--color-text-secondary) outline-none",
        "focus-visible:border-2 focus-visible:border-(--color-border-focus)",
        // The error signal outranks focus, as in `Input`: same 2px width, danger colour.
        "data-invalid:border-(--color-text-danger)",
        "data-invalid:focus-visible:border-2 data-invalid:focus-visible:border-(--color-text-danger)",
        "disabled:cursor-not-allowed disabled:border-(--color-border-subtle) disabled:text-(--color-text-muted)",
        className
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
