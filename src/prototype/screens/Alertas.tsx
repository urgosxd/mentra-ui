// `12 · Alertas` as a plain React component: no Storybook import, no router, no
// data fetching. It composes the shared chrome with the generated components of the
// library; the pieces the library does not ship (the KPI card of this module with its
// success and warning tones, the alert rule table with its own header, footer and one
// switch per channel, the configured channels list, the quiet-hours panel, the info
// note and the recent-sends table) are private to this file.
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { PageHeader } from "../../stories/generated/PageHeader";
import { Switch } from "../../stories/generated/Switch";
import { DashboardLayout } from "../DashboardLayout";
import {
  alertas,
  type AlertasChannelKey,
  type AlertasColumn,
  type AlertasData,
  type AlertasKpi,
  type AlertasKpiTone,
} from "../fixtures/alertas";

export type AlertasProps = {
  /** Screen data; defaults to the design fixture. */
  data?: AlertasData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

const DETAIL_TONE: Record<AlertasKpiTone, string> = {
  secondary: "text-(--color-text-secondary)",
  success: "text-(--color-text-success)",
  warning: "text-(--color-text-warning)",
};

/** Brand link of a panel header: text, never a button frame in this frame. */
const LINK = "shrink-0 cursor-pointer font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-link)";

/** The library button is 44px; this frame draws the export's 36px `height-md`. */
const CONTROL_HEIGHT = "h-(--size-control-md)!";

/**
 * The three delivery channels of `Encabezado tabla`, in export order. Each alert rule
 * draws one switch per channel under these labels.
 */
const CHANNELS: { key: AlertasChannelKey; label: string }[] = [
  { key: "app", label: "APP" },
  { key: "correo", label: "CORREO" },
  { key: "sms", label: "SMS" },
];

/**
 * KPI card of this module. The export frames it at 279×138 with a hairline border,
 * 24px padding, a 32px figure and a semibold 12px line that carries the tone.
 */
function KpiCard({ card }: { card: AlertasKpi }) {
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

/** One cell of a table header or a table row: fixed width, or the growing rest. */
function ColumnCell({ column, children }: { column: AlertasColumn; children?: React.ReactNode }) {
  return (
    <div
      data-column-cell=""
      style={column.width === undefined ? undefined : { width: column.width }}
      className={column.width === undefined ? "min-w-0 flex-1" : "flex shrink-0 items-center"}
    >
      {children}
    </div>
  );
}

/**
 * Header block shared by the two tables of this frame: a 13px title over a 12px line
 * and the brand link on the right, inside the export's 14px/16px inset.
 */
function TablePanelHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action: string;
}) {
  return (
    <div data-panel-header="" className="flex w-full items-center gap-3 py-3.5 px-4">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 className="truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{title}</h2>
        <p className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">{description}</p>
      </div>
      <span className={LINK}>{action}</span>
    </div>
  );
}

/** The 31px header strip of a table, on the recessed surface of the export. */
function TableHeader({ columns }: { columns: AlertasColumn[] }) {
  return (
    <div
      data-table-header=""
      className="flex w-full items-center gap-3 bg-(--color-bg-sunken) py-2 px-4 font-[Inter] text-[12px] leading-[15px]"
    >
      {columns.map((column) => (
        <ColumnCell key={column.label} column={column}>
          <span className="block truncate text-(--color-text-secondary)">{column.label}</span>
        </ColumnCell>
      ))}
    </div>
  );
}

/**
 * One `Alerta · <nombre>` row: the 12px name over its muted explanation, then the
 * on/off switch of each channel in the 80px cells of the export. The switch is
 * uncontrolled, so clicking a cell keeps working without turning this screen into a
 * stateful editor.
 */
function RuleRow({ rule }: { rule: AlertasData["rules"]["rules"][number] }) {
  return (
    <div data-alert-rule={rule.name} className="flex w-full items-center gap-3 py-3 px-4">
      <div data-column-cell="" className="min-w-0 flex-1">
        <span className="block truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-primary)">
          {rule.name}
        </span>
        <span className="mt-0.5 block truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-muted)">
          {rule.detail}
        </span>
      </div>
      {CHANNELS.map((channel) => (
        <div key={channel.key} data-column-cell="" style={{ width: 80 }} className="flex shrink-0 items-center">
          <Switch
            label={`${rule.name} · ${channel.label}`}
            defaultChecked={rule.channels[channel.key]}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * `Columna alertas` of the export: the 768px card with its 61px header block, the
 * 31px table header, the six 56px rules and the 43px footer note.
 */
function RulesPanel({ rules }: { rules: AlertasData["rules"] }) {
  return (
    <section
      data-panel={rules.title}
      data-column="main"
      className="flex w-[768px] shrink-0 flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <TablePanelHeader title={rules.title} description={rules.description} action={rules.action} />
      <TableHeader columns={rules.columns} />
      {rules.rules.map((rule) => (
        <RuleRow key={rule.name} rule={rule} />
      ))}
      <div data-table-footer="" className="flex w-full items-center gap-3 py-3.5 px-4">
        <span className="min-w-0 flex-1 truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-muted)">
          {rules.footer}
        </span>
      </div>
    </section>
  );
}

/**
 * `Panel · Canales`: the 16px inset card of the export. Each 28px row is the 11px
 * channel name over its 10px hint, with the state badge on the right.
 */
function ChannelsPanel({ panel }: { panel: AlertasData["channels"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      {panel.channels.map((channel) => (
        <div key={channel.name} data-channel={channel.name} className="flex w-full items-center gap-2.5 overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="truncate font-[Inter] text-[11px] font-semibold leading-[13px] text-(--color-text-primary)">
              {channel.name}
            </span>
            <span className="truncate font-[Inter] text-[10px] leading-3 text-(--color-text-muted)">
              {channel.detail}
            </span>
          </div>
          <Badge tone={channel.status.tone} label={channel.status.label} />
        </div>
      ))}
    </section>
  );
}

/**
 * `Panel · Silencio`: title, the explanation of the quiet window and the recessed
 * 340×51 row that carries its own switch.
 */
function QuietPanel({ panel }: { panel: AlertasData["quiet"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      <p className="w-full font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
        {panel.description}
      </p>
      <div
        data-quiet-row=""
        className="flex w-full items-center gap-2.5 overflow-hidden rounded-(--radius-control) bg-(--color-bg-sunken) p-2.5"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-px">
          <span className="truncate font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-primary)">
            {panel.row.title}
          </span>
          <span className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
            {panel.row.detail}
          </span>
        </div>
        <Switch label={panel.row.title} defaultChecked={panel.row.enabled} />
      </div>
    </section>
  );
}

/**
 * `Panel · Nota`: the blue info card of the export. The library `InfoNote` draws a
 * 344px icon-plus-caption line, so the export's 14px inset card is transcribed here.
 */
function NotePanel({ panel }: { panel: AlertasData["note"] }) {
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
 * One `Envío · <alerta>` row: 11px above and below the 28px state badge, which is what
 * fixes the row at the 50px of the export.
 */
function SendRow({ row, columns }: { row: AlertasData["sends"]["rows"][number]; columns: AlertasColumn[] }) {
  const cells = [row.name, row.recipients, row.channel, row.date];

  return (
    <div data-send={row.name} className="flex w-full items-center gap-3 py-[11px] px-4">
      {columns.map((column, index) => (
        <ColumnCell key={column.label} column={column}>
          {index < cells.length ? (
            <span
              className={[
                "block truncate font-[Inter] text-[12px] leading-[15px]",
                index === 0 ? "text-(--color-text-primary)" : "text-(--color-text-secondary)",
              ].join(" ")}
            >
              {cells[index]}
            </span>
          ) : (
            <Badge tone={row.status.tone} label={row.status.label} />
          )}
        </ColumnCell>
      ))}
    </div>
  );
}

/** `Panel · Envíos recientes`: the full-width card under the two columns. */
function SendsPanel({ panel }: { panel: AlertasData["sends"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <TablePanelHeader title={panel.title} description={panel.description} action={panel.action} />
      <TableHeader columns={panel.columns} />
      {panel.rows.map((row) => (
        <SendRow key={row.name} row={row} columns={panel.columns} />
      ))}
    </section>
  );
}

/**
 * Alertas screen of the Configuración module: the KPI row, the alert rule table
 * beside the channels, quiet-hours and note column, and the recent sends underneath.
 * `Cuerpo` keeps its natural 925px, as the export frames it.
 */
export function Alertas({ data = alertas, onNavSelect }: AlertasProps) {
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

      <div data-alertas-body="" className="flex w-full flex-col gap-3">
        <div data-kpi-row="" className="grid h-[138px] w-full grid-cols-4 gap-3">
          {data.kpis.map((card) => (
            <KpiCard key={card.title} card={card} />
          ))}
        </div>

        {/* 768px rule table column plus the 372px lateral column, top-aligned: the
            export leaves the lateral column at its natural 411px instead of stretching
            it to the 471px the rule table fills. */}
        <div data-alertas-columns="" className="flex w-full items-start gap-3">
          <RulesPanel rules={data.rules} />

          <div data-column="lateral" className="flex w-[372px] shrink-0 flex-col gap-3">
            <ChannelsPanel panel={data.channels} />
            <QuietPanel panel={data.quiet} />
            <NotePanel panel={data.note} />
          </div>
        </div>

        <SendsPanel panel={data.sends} />
      </div>
    </DashboardLayout>
  );
}
