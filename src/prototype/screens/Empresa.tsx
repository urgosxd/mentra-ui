// `11 · Empresa` as a plain React component: no Storybook import, no router, no
// data fetching. It composes the shared chrome with the generated components of the
// library; the pieces the library does not ship (the KPI card of this module with its
// success, secondary, info and warning tones, the labelled field grid of the fiscal
// identity and payroll panels, the locations table with its own header, the brand
// drop zone, the info note and the change grid of the history panel) are private to
// this file.
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { PageHeader } from "../../stories/generated/PageHeader";
import { DashboardLayout } from "../DashboardLayout";
import {
  empresa,
  type BadgeTone,
  type EmpresaData,
  type EmpresaField,
  type EmpresaFieldPanel,
  type EmpresaKpi,
  type EmpresaKpiTone,
  type EmpresaLocation,
  type EmpresaLocationColumn,
} from "../fixtures/empresa";

export type EmpresaProps = {
  /** Screen data; defaults to the design fixture. */
  data?: EmpresaData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

const DETAIL_TONE: Record<EmpresaKpiTone, string> = {
  secondary: "text-(--color-text-secondary)",
  success: "text-(--color-text-success)",
  info: "text-(--color-text-info)",
  warning: "text-(--color-text-warning)",
};

/** Brand link of a panel header: text, never a button frame in this frame. */
const LINK = "shrink-0 cursor-pointer font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-link)";

/** The library button is 44px; this frame draws the export's 36px `height-md`. */
const CONTROL_HEIGHT = "h-(--size-control-md)!";

/**
 * KPI card of this module. The export frames it at 279×138 with a hairline border,
 * 24px padding, a 32px figure and a semibold 12px line that carries the tone.
 */
function KpiCard({ card }: { card: EmpresaKpi }) {
  return (
    <div
      data-kpi-card={card.title}
      className="flex h-full w-full flex-col gap-2 overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-6"
    >
      <span className="w-full truncate font-[Inter] text-[12px] leading-[18px] text-(--color-text-secondary)">
        {card.title}
      </span>
      <span className="font-[Inter_Tight] text-[32px] font-semibold leading-[38px] tracking-[-0.8px] text-(--color-text-primary)">
        {card.value}
      </span>
      <span
        data-detail-tone={card.detailTone}
        className={[
          "w-full truncate font-[Inter] text-[12px] font-semibold leading-[18px]",
          DETAIL_TONE[card.detailTone],
        ].join(" ")}
      >
        {card.detail}
      </span>
    </div>
  );
}

/**
 * Header block shared by the panels of this frame: a 13px title over a 12px line.
 * `Panel · Identidad fiscal` nests the pair in its own 2px block; every other panel
 * leaves them as direct children of its own 12px or 14px gap.
 */
function PanelTitle({
  title,
  description,
  nested = false,
}: {
  title: string;
  description: string;
  nested?: boolean;
}) {
  if (nested) {
    return (
      <div data-panel-header="" className="flex w-full flex-col gap-0.5 overflow-hidden">
        <h2 className="truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{title}</h2>
        <p className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">{description}</p>
      </div>
    );
  }

  return (
    <>
      <h2 className="w-full truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{title}</h2>
      <p className="w-full truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
        {description}
      </p>
    </>
  );
}

/**
 * One `Campo · <nombre>`: the 12px label over the 36px input of the export. Every
 * input of this frame shows its stored value in the secondary tone, because the
 * export draws none of them focused.
 */
function Field({ field, width }: { field: EmpresaField; width?: number }) {
  return (
    <div
      data-field={field.label}
      style={width === undefined ? undefined : { width }}
      className={width === undefined ? "w-full" : "shrink-0"}
    >
      <span className="block font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
        {field.label}
      </span>
      <div
        data-input=""
        className="mt-1 flex h-9 w-full items-center gap-2 overflow-hidden rounded-(--radius-control) bg-(--color-bg-surface) px-4 outline-1 -outline-offset-1 outline-(--color-border-subtle)"
      >
        <span className="min-w-0 flex-1 truncate font-[Inter] text-[14px] leading-5 text-(--color-text-secondary)">
          {field.value}
        </span>
      </div>
    </div>
  );
}

/**
 * Fields block of the two fiscal panels: the export draws them two per row at a
 * fixed 362px inside the 736px of the 16px inset, so they wrap into three rows for
 * the six identity fields and two for the four payroll ones.
 */
function FieldGrid({ panel }: { panel: EmpresaFieldPanel }) {
  return (
    <div data-fields="" className="flex w-full flex-wrap items-start gap-3 overflow-hidden">
      {panel.fields.map((field) => (
        <Field key={field.label} field={field} width={362} />
      ))}
    </div>
  );
}

/**
 * `Panel · Identidad fiscal` and `Panel · Parámetros de planilla`: 14px apart.
 * Their headers are drawn differently: the identity panel nests title and
 * explanation in their own 2px block, while the payroll panel leaves them as direct
 * children of the 14px gap, which is what makes it 213px instead of 220px.
 */
function FieldPanel({ panel, headline }: { panel: EmpresaFieldPanel; headline: "nested" | "direct" }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3.5 overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <PanelTitle title={panel.title} description={panel.description} nested={headline === "nested"} />
      <FieldGrid panel={panel} />
    </section>
  );
}

/** One cell of the locations table: fixed width, or the growing rest of the row. */
function ColumnCell({ column, children }: { column: EmpresaLocationColumn; children?: React.ReactNode }) {
  return (
    <div
      data-column-cell=""
      style={column.width === undefined ? undefined : { width: column.width }}
      className={column.width === undefined ? "min-w-0 flex-1" : "shrink-0"}
    >
      {children}
    </div>
  );
}

/**
 * One `Local · <nombre>` row: name, address, headcount and the state badge, 12px
 * apart in the export's 16px inset. `Local · Barranco` is the row set at 11.5px over
 * 11px, which is what makes it visually smaller than its neighbour.
 */
function LocationRow({ row }: { row: EmpresaLocation }) {
  const dense = row.dense === true;
  const status: { label: string; tone: BadgeTone } = row.status;

  return (
    <div data-location={row.name} className="flex w-full items-center gap-3 py-3 px-4">
      <div data-column-cell="" className="min-w-0 flex-1">
        <span
          data-cell-size={dense ? "dense" : "default"}
          className={[
            "block truncate font-[Inter] font-semibold text-(--color-text-primary)",
            dense ? "text-[11.5px] leading-[14px]" : "text-[12px] leading-[15px]",
          ].join(" ")}
        >
          {row.name}
        </span>
      </div>
      <div data-column-cell="" style={{ width: 200 }} className="shrink-0">
        <span
          className={[
            "block truncate font-[Inter] text-(--color-text-secondary)",
            dense ? "text-[11px] leading-[13px]" : "text-[12px] leading-[15px]",
          ].join(" ")}
        >
          {row.address}
        </span>
      </div>
      <div data-column-cell="" style={{ width: 110 }} className="shrink-0">
        <span
          className={[
            "block truncate font-[Inter] text-(--color-text-secondary)",
            dense ? "text-[11px] leading-[13px]" : "text-[12px] leading-[15px]",
          ].join(" ")}
        >
          {row.headcount}
        </span>
      </div>
      <div data-column-cell="" style={{ width: 90 }} className="flex shrink-0 items-center">
        <Badge tone={status.tone} label={status.label} />
      </div>
    </div>
  );
}

/**
 * `Panel · Locales` of the export: the 768px card with its 61px header block, the
 * 31px table header on the recessed surface and the two 52px rows.
 */
function LocationsPanel({ panel }: { panel: EmpresaData["locations"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <div data-panel-header="" className="flex w-full items-center gap-3 py-3.5 px-4">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
          <p className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
            {panel.description}
          </p>
        </div>
        <span className={LINK}>{panel.action}</span>
      </div>

      <div
        data-table-header=""
        className="flex w-full items-center gap-3 bg-(--color-bg-sunken) py-2 px-4 font-[Inter] text-[12px] leading-[15px]"
      >
        {panel.columns.map((column) => (
          <ColumnCell key={column.label} column={column}>
            <span className="block truncate text-(--color-text-secondary)">{column.label}</span>
          </ColumnCell>
        ))}
      </div>

      {panel.rows.map((row) => (
        <LocationRow key={row.name} row={row} />
      ))}
    </section>
  );
}

/**
 * `Panel · Marca`: the 340×109 drop zone on the recessed surface, with the 44px
 * monogram tile the sidebar also draws and the format hint under it.
 */
function BrandPanel({ panel }: { panel: EmpresaData["brand"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <PanelTitle title={panel.title} description={panel.description} />
      <div
        data-drop-zone=""
        className="flex w-full flex-col items-center justify-center gap-1.5 overflow-hidden rounded-(--radius-card) bg-(--color-bg-sunken) py-[22px] px-0"
      >
        <div
          data-monogram=""
          className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-(--radius-control) bg-(--color-bg-brand)"
        >
          <span className="font-[Inter] text-[18px] font-semibold leading-[22px] text-(--color-text-on-brand)">
            {panel.monogram}
          </span>
        </div>
        <span className="font-[Inter] text-[12px] leading-[15px] text-(--color-text-muted)">{panel.hint}</span>
      </div>
    </section>
  );
}

/**
 * `Panel · Nota`: the blue info card of the export. The library `InfoNote` draws a
 * 344px icon-plus-caption line, so the export's 14px inset card is transcribed here.
 */
function NotePanel({ panel }: { panel: EmpresaData["note"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-1.5 overflow-hidden rounded-(--radius-surface) bg-(--color-feedback-info-bg) p-3.5"
    >
      <h2 className="font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-info)">{panel.title}</h2>
      <p className="w-full font-[Inter] text-[12px] leading-4 text-(--color-text-info)">{panel.body}</p>
    </section>
  );
}

/**
 * `Panel · Contacto de RRHH`: the same title-and-explanation header over two
 * full-width fields, stacked instead of gridded.
 */
function ContactPanel({ panel }: { panel: EmpresaData["contact"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <PanelTitle title={panel.title} description={panel.description} />
      <div data-fields="" className="flex w-full flex-col gap-3 overflow-hidden">
        {panel.fields.map((field) => (
          <Field key={field.label} field={field} />
        ))}
      </div>
    </section>
  );
}

/** One `Cambio · <punto>`: the 12px change line over its author and date. */
function ChangeCard({ change }: { change: EmpresaData["history"]["changes"][number] }) {
  return (
    <article
      data-change={change.title}
      className="flex w-[362px] shrink-0 flex-col gap-[3px] overflow-hidden rounded-(--radius-control) bg-(--color-bg-sunken) py-2.5 px-3"
    >
      <span className="w-full truncate font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-primary)">
        {change.title}
      </span>
      <span className="w-full truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
        {change.meta}
      </span>
    </article>
  );
}

/** `Panel · Historial de cambios`: full-width card under the two columns. */
function HistoryPanel({ panel }: { panel: EmpresaData["history"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <div data-panel-header="" className="flex w-full items-center gap-3 py-3.5 px-4">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
          <p className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
            {panel.description}
          </p>
        </div>
        <span className={LINK}>{panel.action}</span>
      </div>

      {/* Three 362px tiles in a single row, 12px apart, inside the bottom and side
          16px inset of the export. */}
      <div data-changes-grid="" className="flex w-full flex-wrap items-start gap-3 pt-0 pr-4 pb-4 pl-4">
        {panel.changes.map((change) => (
          <ChangeCard key={change.title} change={change} />
        ))}
      </div>
    </section>
  );
}

/**
 * Empresa screen of the Configuración module: KPI row, the fiscal identity, the
 * locations and the payroll parameters beside the brand, note and HR contact column,
 * and the change history underneath. `Cuerpo` keeps its natural 993px, as the export
 * frames it.
 */
export function Empresa({ data = empresa, onNavSelect }: EmpresaProps) {
  return (
    <DashboardLayout
      title={data.chrome.title}
      rangeLabel={data.chrome.rangeLabel}
      userName={data.chrome.userName}
      initials={data.chrome.initials}
      activeNavItem={data.chrome.activeNavItem}
      onNavSelect={onNavSelect}
    >
      {/* `w-full!` drops the 1240px card width of the generated header, and only the
          breadcrumb is pinned to the export's 12px/15px — scoped to the first child
          span so the 14px action labels keep their own size. */}
      <PageHeader
        breadcrumb={data.header.breadcrumb}
        title={data.header.title}
        subtitle={data.header.subtitle}
        className="w-full! [&>div>span]:text-[12px] [&>div>span]:leading-[15px]"
        actions={
          <>
            <Button style="Secondary" label={data.header.actions.secondary} className={CONTROL_HEIGHT} />
            <Button style="Primary" label={data.header.actions.primary} className={CONTROL_HEIGHT} />
          </>
        }
      />

      <div data-empresa-body="" className="flex w-full flex-col gap-3">
        <div data-kpi-row="" className="grid h-[138px] w-full grid-cols-4 gap-3">
          {data.kpis.map((card) => (
            <KpiCard key={card.title} card={card} />
          ))}
        </div>

        {/* 768px form column plus the 372px lateral column, top-aligned: the export
            leaves the lateral column at its natural 510px instead of stretching it to
            the 701px the form column fills. */}
        <div data-empresa-columns="" className="flex w-full items-start gap-3">
          <div data-column="main" className="flex w-[768px] shrink-0 flex-col gap-3 overflow-hidden">
            <FieldPanel panel={data.identity} headline="nested" />
            <LocationsPanel panel={data.locations} />
            <FieldPanel panel={data.payroll} headline="direct" />
          </div>

          <div data-column="lateral" className="flex w-[372px] shrink-0 flex-col gap-3">
            <BrandPanel panel={data.brand} />
            <NotePanel panel={data.note} />
            <ContactPanel panel={data.contact} />
          </div>
        </div>

        <HistoryPanel panel={data.history} />
      </div>
    </DashboardLayout>
  );
}
