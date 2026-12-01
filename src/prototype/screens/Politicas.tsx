// `08 · Políticas` as a plain React component: no Storybook import, no router, no
// data fetching. It composes the shared chrome with the generated components of the
// library; the pieces the library does not ship (the KPI card of this module with its
// warning and info tones, the tab bar surface that only this frame of the eight
// draws, the rules table with its footer, the compliance meters, the exception list
// and the info note) are private to this file.
import type { ReactNode } from "react";
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { PageHeader } from "../../stories/generated/PageHeader";
import { Tab } from "../../stories/generated/Tab";
import { DashboardLayout } from "../DashboardLayout";
import {
  politicas,
  type ComplianceTone,
  type PoliticasColumn,
  type PoliticasData,
  type PoliticasException,
  type PoliticasHistoryRow,
  type PoliticasKpi,
  type PoliticasKpiTone,
  type PoliticasRule,
} from "../fixtures/politicas";

export type PoliticasProps = {
  /** Screen data; defaults to the design fixture. */
  data?: PoliticasData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

const DETAIL_TONE: Record<PoliticasKpiTone, string> = {
  secondary: "text-(--color-text-secondary)",
  warning: "text-(--color-text-warning)",
  info: "text-(--color-text-info)",
  success: "text-(--color-text-success)",
};

/** Fill tones of the compliance meters: success for coverage, warning when it lags. */
const FILL_TONE: Record<ComplianceTone, string> = {
  success: "bg-(--color-text-success)",
  warning: "bg-(--color-text-warning)",
};

/** The exception states are drawn as a coloured word, never as a badge. */
const STATE_TONE: Record<PoliticasException["stateTone"], string> = {
  success: "text-(--color-text-success)",
  warning: "text-(--color-text-warning)",
};

/** The library button is 44px; this frame draws the export's 36px `height-md`. */
const CONTROL_HEIGHT = "h-(--size-control-md)!";

/**
 * KPI card of this module. The export frames it at 279×138 with a hairline border,
 * 24px padding, a 32px figure and a semibold 12px line that carries the tone.
 */
function KpiCard({ card }: { card: PoliticasKpi }) {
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

/** One cell of a table header or row: fixed width, or the growing rest of the row. */
function ColumnCell({ column, children }: { column: PoliticasColumn; children?: ReactNode }) {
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

/** Header block shared by the panels of this frame: 13px title over a 12px line. */
function PanelHeadline({ title, description }: { title: string; description?: string }) {
  return (
    <div data-panel-header="" className="flex w-full items-center gap-3 py-3.5 px-4">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 className="truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{title}</h2>
        {description === undefined ? null : (
          <p className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

/** One `Fila · <regla>`: 52px, five columns and the state badge of the last one. */
function RuleRow({ row }: { row: PoliticasRule }) {
  return (
    <div
      data-rule={row.rule}
      className="flex w-full items-center gap-3 py-3 px-4 font-[Inter] text-[12px] leading-[15px]"
    >
      <div data-column-cell="" className="min-w-0 flex-1">
        <span className="text-(--color-text-primary)">{row.rule}</span>
      </div>
      <div data-column-cell="" style={{ width: 92 }} className="shrink-0">
        <span className="font-semibold text-(--color-text-primary)">{row.value}</span>
      </div>
      <div data-column-cell="" style={{ width: 118 }} className="shrink-0">
        <span className="text-(--color-text-secondary)">{row.scope}</span>
      </div>
      <div data-column-cell="" style={{ width: 112 }} className="shrink-0">
        <span className="text-(--color-text-secondary)">{row.approval}</span>
      </div>
      <div data-column-cell="" style={{ width: 96 }} className="flex shrink-0 items-center">
        <Badge tone={row.status.tone} label={row.status.label} />
      </div>
    </div>
  );
}

/**
 * `Columna reglas` of the export: the 768px card that holds the table header, the
 * eight rules and the footer line. It keeps its natural 551px, so it stops 19px
 * short of the lateral column instead of stretching to the `Dos columnas` height.
 */
function RulesPanel({ rules }: { rules: PoliticasData["rules"] }) {
  return (
    <section
      data-panel={rules.title}
      className="flex w-[768px] shrink-0 flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <PanelHeadline title={rules.title} description={rules.description} />

      <div
        data-rules-header=""
        className="flex w-full items-center gap-3 bg-(--color-bg-sunken) py-2 px-4 font-[Inter] text-[12px] leading-[15px]"
      >
        {rules.columns.map((column) => (
          <ColumnCell key={column.label} column={column}>
            <span className="text-(--color-text-secondary)">{column.label}</span>
          </ColumnCell>
        ))}
      </div>

      {rules.rows.map((row) => (
        <RuleRow key={row.rule} row={row} />
      ))}

      <div
        data-rules-footer=""
        className="flex w-full items-center gap-3 py-3.5 px-4 font-[Inter] text-[12px] leading-[15px]"
      >
        <span className="min-w-0 flex-1 truncate text-(--color-text-muted)">{rules.footer.note}</span>
        <span className="shrink-0 cursor-pointer font-semibold text-(--color-text-link)">{rules.footer.action}</span>
      </div>
    </section>
  );
}

/** One `Barra · <política>`: an 11px label pair over the 6px recessed track. */
function ComplianceBar({ bar }: { bar: PoliticasData["compliance"]["bars"][number] }) {
  return (
    <div data-compliance-bar={bar.label} className="flex w-full flex-col gap-1.5 overflow-hidden">
      <div className="flex w-full items-center gap-2 font-[Inter] text-[11px] leading-[13px]">
        <span className="min-w-0 flex-1 truncate text-(--color-text-secondary)">{bar.label}</span>
        <span className="shrink-0 font-semibold text-(--color-text-primary)">{bar.covered}</span>
      </div>
      <div data-track="" className="h-1.5 w-full overflow-hidden rounded-(--radius-pill) bg-(--color-bg-sunken)">
        <div
          data-fill=""
          data-fill-tone={bar.tone}
          style={{ width: bar.fill }}
          className={["h-full rounded-(--radius-pill)", FILL_TONE[bar.tone]].join(" ")}
        />
      </div>
    </div>
  );
}

/** `Panel · Cumplimiento`: five coverage meters, 14px apart. */
function CompliancePanel({ panel }: { panel: PoliticasData["compliance"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3.5 rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <h2 className="w-full font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      <p className="w-full font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
        {panel.description}
      </p>
      {panel.bars.map((bar) => (
        <ComplianceBar key={bar.label} bar={bar} />
      ))}
    </section>
  );
}

/** `Panel · Excepciones recientes`: three 31px rows, the state word on the right. */
function ExceptionsPanel({ panel }: { panel: PoliticasData["exceptions"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      {panel.rows.map((row) => (
        <div
          key={row.name}
          data-exception={row.name}
          className="flex w-full items-center gap-2.5 font-[Inter] text-[12px] leading-[15px]"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="truncate font-semibold text-(--color-text-primary)">{row.name}</span>
            <span className="truncate text-(--color-text-muted)">{row.detail}</span>
          </div>
          <span
            data-exception-state={row.stateTone}
            className={["shrink-0 font-semibold", STATE_TONE[row.stateTone]].join(" ")}
          >
            {row.stateLabel}
          </span>
        </div>
      ))}
    </section>
  );
}

/**
 * `Panel · Nota legal`: the blue info card of the side column. The library `InfoNote`
 * draws a 344px icon-plus-caption line, so the export's 14px inset card is
 * transcribed here instead.
 */
function LegalNote({ note }: { note: PoliticasData["legalNote"] }) {
  return (
    <section
      data-panel={note.title}
      className="flex w-full flex-col gap-1.5 overflow-hidden rounded-(--radius-surface) bg-(--color-feedback-info-bg) p-3.5"
    >
      <h2 className="font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-info)">{note.title}</h2>
      <p className="w-full font-[Inter] text-[12px] leading-4 text-(--color-text-info)">{note.body}</p>
    </section>
  );
}

/** One `Cambio · <política>`: 52px, four columns and the state badge. */
function HistoryRow({ row }: { row: PoliticasHistoryRow }) {
  return (
    <div
      data-history-row={row.change}
      className="flex w-full items-center gap-3 py-3 px-4 font-[Inter] text-[12px] leading-[15px]"
    >
      <div data-column-cell="" className="min-w-0 flex-1">
        <span className="text-(--color-text-primary)">{row.change}</span>
      </div>
      <div data-column-cell="" style={{ width: 150 }} className="shrink-0">
        <span className="text-(--color-text-secondary)">{row.author}</span>
      </div>
      <div data-column-cell="" style={{ width: 150 }} className="shrink-0">
        <span className="text-(--color-text-secondary)">{row.date}</span>
      </div>
      <div data-column-cell="" style={{ width: 130 }} className="flex shrink-0 items-center">
        <Badge tone={row.status.tone} label={row.status.label} />
      </div>
    </div>
  );
}

/** `Panel · Historial de versiones`: full-width card under the two columns. */
function HistoryPanel({ panel }: { panel: PoliticasData["history"] }) {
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
        <span className="shrink-0 cursor-pointer font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-link)">
          {panel.action}
        </span>
      </div>

      <div
        data-history-header=""
        className="flex w-full items-center gap-3 bg-(--color-bg-sunken) py-2 px-4 font-[Inter] text-[12px] leading-[15px]"
      >
        {panel.columns.map((column) => (
          <ColumnCell key={column.label} column={column}>
            <span className="text-(--color-text-secondary)">{column.label}</span>
          </ColumnCell>
        ))}
      </div>

      {panel.rows.map((row) => (
        <HistoryRow key={row.change} row={row} />
      ))}
    </section>
  );
}

/**
 * Políticas screen of the Configuración module: KPI row, the module's tab bar, the
 * rules table beside the compliance column, and the version history underneath.
 * `Cuerpo` keeps its natural 984px, as the export frames it.
 */
export function Politicas({ data = politicas, onNavSelect }: PoliticasProps) {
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

      <div data-politicas-body="" className="flex w-full flex-col gap-3">
        <div data-kpi-row="" className="grid h-[138px] w-full grid-cols-4 gap-3">
          {data.kpis.map((card) => (
            <KpiCard key={card.title} card={card} />
          ))}
        </div>

        {/* The only `Barra de tabs` of the eight frames: its own surface card, with
            the export's 41px indicator under the selected label. */}
        <div
          data-tab-strip=""
          className="flex h-11 w-full shrink-0 items-center overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) px-2 outline-1 -outline-offset-1 outline-(--color-border-subtle)"
        >
          <div role="tablist" aria-label="Tipos de política" className="flex h-full items-center">
            {data.tabs.map((tab) => (
              <Tab
                key={tab}
                label={tab}
                selected={tab === data.activeTab}
                className="h-full! [&_[data-indicator]]:w-[41px]"
              />
            ))}
          </div>
        </div>

        {/* 768px rules table plus the 372px lateral column, top-aligned: the export
            leaves the rules panel at its natural 551px instead of stretching it. */}
        <div data-politicas-columns="" className="flex w-full items-start gap-3">
          <RulesPanel rules={data.rules} />

          <div data-column="lateral" className="flex w-[372px] shrink-0 flex-col gap-3">
            <CompliancePanel panel={data.compliance} />
            <ExceptionsPanel panel={data.exceptions} />
            <LegalNote note={data.legalNote} />
          </div>
        </div>

        <HistoryPanel panel={data.history} />
      </div>
    </DashboardLayout>
  );
}
