// `06 · Apariencia` as a plain React component: no Storybook import, no router, no
// data fetching. It composes the shared chrome with the generated components of the
// library; the pieces the library does not ship (the settings panel of this frame,
// its row, the segmented track and the accent swatches) are private to this file.
import { Avatar } from "../../stories/generated/Avatar";
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { PageHeader } from "../../stories/generated/PageHeader";
import { Select } from "../../stories/generated/Select";
import { Switch } from "../../stories/generated/Switch";
import { DashboardLayout } from "../DashboardLayout";
import {
  apariencia,
  type AparienciaControl,
  type AparienciaData,
  type AparienciaPanel,
  type AparienciaPreview,
  type AparienciaRow,
  type AparienciaSaveBar,
  type SegmentOption,
} from "../fixtures/apariencia";

export type AparienciaProps = {
  /** Screen data; defaults to the design fixture. */
  data?: AparienciaData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

/**
 * `Segmentado` track of the export: 28px sunken well, 24px cells and a 2px inset.
 * The selected cell is the only one painted with the surface colour.
 */
function Segmented({ options }: { options: SegmentOption[] }) {
  return (
    <div
      data-segmented=""
      className="flex h-7 shrink-0 items-center gap-0.5 rounded-(--radius-control) bg-(--color-bg-sunken) p-0.5"
    >
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          data-segment=""
          data-selected={option.selected ? "" : undefined}
          aria-pressed={option.selected ?? false}
          className={[
            "flex h-6 cursor-pointer items-center justify-center rounded-[6px] px-2.5 font-[Inter] text-[12px] leading-[15px] whitespace-nowrap",
            option.selected
              ? "bg-(--color-bg-surface) text-(--color-text-primary)"
              : "text-(--color-text-secondary)",
          ].join(" ")}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Right-hand control of a settings row, one per `kind` the export draws. */
function RowControl({ control }: { control: AparienciaControl }) {
  switch (control.kind) {
    case "switch":
      return <Switch label={control.label} defaultChecked={control.on} />;

    case "segmented":
      return <Segmented options={control.options} />;

    // The export frames `12 px` inside the same 28px well but never paints the cell,
    // so it is read-only copy and not a selectable segment.
    case "static":
      return (
        <div
          data-segmented=""
          className="flex h-7 shrink-0 items-center rounded-(--radius-control) bg-(--color-bg-sunken) p-0.5"
        >
          <span
            data-static=""
            className="flex h-6 items-center justify-center rounded-[6px] px-2.5 font-[Inter] text-[12px] leading-[15px] whitespace-nowrap text-(--color-text-secondary)"
          >
            {control.value}
          </span>
        </div>
      );

    case "select":
      return (
        // The library draws a 190px control; this frame narrows both of them to 150px.
        <Select
          size="Sm"
          aria-label={control.label}
          defaultValue={control.value}
          className="w-[150px]!"
        >
          {control.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      );

    // The export fills all four circles with the surface colour and only draws the
    // 2px ring of the active one, so the three idle swatches stay invisible on the
    // panel: transcribed as drawn rather than recoloured.
    case "swatches":
      return (
        <div className="flex shrink-0 items-center gap-1.5">
          {control.swatches.map((swatch) => (
            <span
              key={swatch.name}
              data-swatch={swatch.name}
              data-selected={swatch.selected ? "" : undefined}
              className={[
                "block h-[26px] w-[26px] rounded-(--radius-pill) bg-(--color-bg-surface)",
                swatch.selected ? "outline-2 outline-(--color-text-primary)" : "",
              ].join(" ")}
            />
          ))}
        </div>
      );
  }
}

/** One `Fila`: label and muted hint on the left, the control on the right. */
function SettingRow({ row }: { row: AparienciaRow }) {
  return (
    <div
      data-setting-row=""
      className="flex h-14 w-full items-center gap-4 border-t border-(--color-border-divider) px-4"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate font-[Inter] text-[12px] text-(--color-text-primary)">{row.label}</span>
        <span className="truncate font-[Inter] text-[12px] text-(--color-text-muted)">{row.hint}</span>
      </div>
      <RowControl control={row.control} />
    </div>
  );
}

/**
 * `Panel · <módulo>` of this screen: 16px header block whose 13px title and 12px
 * description close at the export's 65px, then one 56px row per setting with the
 * hairline drawn on top of each one.
 */
function SettingPanel({ panel }: { panel: AparienciaPanel }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col rounded-(--radius-surface) bg-(--color-bg-surface) leading-[15px] outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <header className="flex w-full flex-col gap-0.5 p-4">
        <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
        <p className="w-full font-[Inter] text-[12px] text-(--color-text-secondary)">{panel.description}</p>
      </header>
      {panel.rows.map((row) => (
        <SettingRow key={row.label} row={row} />
      ))}
    </section>
  );
}

/** `Panel · Vista previa`: example card plus the type ladder and state badges. */
function PreviewPanel({ preview }: { preview: AparienciaPreview }) {
  return (
    <section
      data-panel={preview.title}
      className="flex w-full flex-col rounded-(--radius-surface) bg-(--color-bg-surface) leading-[15px] outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <header className="flex w-full items-center justify-between gap-3 p-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{preview.title}</h2>
          <p className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">{preview.description}</p>
        </div>
        <span className="shrink-0 font-[Inter] text-[12px] text-(--color-text-muted)">{preview.note}</span>
      </header>

      <div className="flex w-full items-stretch gap-4 rounded-b-(--radius-surface) bg-(--color-bg-sunken) p-4">
        <article
          data-preview-card=""
          className="flex w-[260px] shrink-0 flex-col gap-2 rounded-(--radius-card) bg-(--color-bg-surface) p-3.5 outline-1 -outline-offset-1 outline-(--color-border-subtle)"
        >
          <div className="flex w-full items-center gap-2">
            <Avatar initials={preview.card.initials} className="h-7 w-7 [&_span]:text-[12px]" />
            <div className="flex min-w-0 flex-1 flex-col gap-px">
              <span className="truncate font-[Inter] text-[12px] text-(--color-text-primary)">
                {preview.card.name}
              </span>
              <span className="truncate font-[Inter] text-[12px] text-(--color-text-muted)">
                {preview.card.role}
              </span>
            </div>
            <Badge tone="Positivo" label={preview.card.badge} />
          </div>

          <p className="w-full font-[Inter] text-[12px] leading-4 text-(--color-text-secondary)">
            {preview.card.body}
          </p>

          <div className="flex w-full gap-2">
            <Button
              style="Secondary"
              label={preview.card.actions.secondary}
              className="h-(--size-control-md)!"
            />
            <Button style="Primary" label={preview.card.actions.primary} className="h-(--size-control-md)!" />
          </div>
        </article>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-(--radius-card) bg-(--color-bg-surface) p-3.5 outline-1 -outline-offset-1 outline-(--color-border-subtle)">
          <span className="font-[Inter] text-[18px] leading-[22px] text-(--color-text-primary)">
            {preview.types.title}
          </span>
          <span className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">
            {preview.types.subtitle}
          </span>
          <span className="font-[Inter] text-[12px] text-(--color-text-secondary)">{preview.types.body}</span>
          <span className="font-[Inter] text-[12px] text-(--color-text-muted)">{preview.types.meta}</span>

          <div className="h-px w-full shrink-0 bg-(--color-border-divider)" />

          <div data-preview-states="" className="flex w-full flex-wrap items-center gap-1.5">
            {preview.states.map((state) => (
              <Badge key={state.label} tone={state.tone} label={state.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * `Barra guardar`: the account-wide note on the left, reset and save on the right.
 *
 * The library button is 44px (`--component-button-height-md` resolves to
 * `--size-control-lg`), while this frame draws the 36px `component/button/height-md`
 * of its own tokens; the bar pins that height so it closes at the export's 60px.
 */
function SaveBar({ bar }: { bar: AparienciaSaveBar }) {
  return (
    <div
      data-save-bar=""
      className="flex w-full items-center justify-between gap-3 rounded-(--radius-surface) bg-(--color-bg-surface) px-4 py-3 outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <span className="min-w-0 truncate font-[Inter] text-[10.5px] leading-[13px] text-(--color-text-secondary)">
        {bar.note}
      </span>
      <div className="flex shrink-0 items-center gap-2">
        <Button style="Tertiary" label={bar.actions.secondary} className="h-(--size-control-md)!" />
        <Button style="Primary" label={bar.actions.primary} className="h-(--size-control-md)!" />
      </div>
    </div>
  );
}

/** Apariencia screen of the Configuración module: settings columns, preview and save bar. */
export function Apariencia({ data = apariencia, onNavSelect }: AparienciaProps) {
  return (
    <DashboardLayout
      title={data.chrome.title}
      rangeLabel={data.chrome.rangeLabel}
      userName={data.chrome.userName}
      initials={data.chrome.initials}
      activeNavItem={data.chrome.activeNavItem}
      onNavSelect={onNavSelect}
    >
      {/* `w-full!` drops the 1240px card width of the generated header, and the
          breadcrumb is pinned to the export's 12px/15px so the block closes at the
          63px the frame frames it at. */}
      <PageHeader
        breadcrumb={data.header.breadcrumb}
        title={data.header.title}
        subtitle={data.header.subtitle}
        className="w-full! [&_span]:text-[12px] [&_span]:leading-[15px]"
      />

      {/* No KPI row and no tabs bar on this frame: two 570px columns of settings, the
          1152px preview panel and the 60px save bar, 12px apart. */}
      <div data-apariencia-body="" className="flex min-h-0 w-full flex-1 flex-col gap-3">
        <div className="grid w-full grid-cols-2 items-start gap-3">
          <div data-column="left" className="flex min-w-0 flex-col gap-3">
            {data.left.map((panel) => (
              <SettingPanel key={panel.title} panel={panel} />
            ))}
          </div>
          <div data-column="right" className="flex min-w-0 flex-col gap-3">
            {data.right.map((panel) => (
              <SettingPanel key={panel.title} panel={panel} />
            ))}
          </div>
        </div>

        <PreviewPanel preview={data.preview} />
        <SaveBar bar={data.saveBar} />
      </div>
    </DashboardLayout>
  );
}
