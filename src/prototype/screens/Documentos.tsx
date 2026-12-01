// `10 · Documentos` as a plain React component: no Storybook import, no router, no
// data fetching. It composes the shared chrome with the generated components of the
// library; the pieces the library does not ship (the KPI card of this module with its
// success, warning and danger tones, the repository table with its filter tabs and its
// footer, the compliance meter, the pending signature list and the info note) are
// private to this file.
import type { ReactNode } from "react";
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { PageHeader } from "../../stories/generated/PageHeader";
import { Tab } from "../../stories/generated/Tab";
import { DashboardLayout } from "../DashboardLayout";
import {
  documentos,
  type DocumentosColumn,
  type DocumentosData,
  type DocumentosKpi,
  type DocumentosKpiTone,
  type DocumentosSignature,
} from "../fixtures/documentos";

export type DocumentosProps = {
  /** Screen data; defaults to the design fixture. */
  data?: DocumentosData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

const DETAIL_TONE: Record<DocumentosKpiTone, string> = {
  success: "text-(--color-text-success)",
  warning: "text-(--color-text-warning)",
  danger: "text-(--color-text-danger)",
};

/** The signature list warns on two documents and flags the renewal in danger. */
const SIGNATURE_TONE: Record<DocumentosSignature["tone"], string> = {
  warning: "text-(--color-text-warning)",
  danger: "text-(--color-text-danger)",
};

/** Brand link of a panel header: text, never a button frame in this frame. */
const LINK = "shrink-0 cursor-pointer font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-link)";

/** The library button is 44px; this frame draws the export's 36px `height-md`. */
const CONTROL_HEIGHT = "h-(--size-control-md)!";

/**
 * KPI card of this module. The export frames it at 279×138 with a hairline border,
 * 24px padding, a 32px figure and a semibold 12px line that carries the tone.
 */
function KpiCard({ card }: { card: DocumentosKpi }) {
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
function ColumnCell({ column, children }: { column: DocumentosColumn; children?: ReactNode }) {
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

/** One `Fila · <documento>`: 50px, four columns and the state badge of the last one. */
function DocumentRow({ row }: { row: DocumentosData["repository"]["rows"][number] }) {
  return (
    <div
      data-row={row.document}
      className="flex w-full items-center gap-3 py-[11px] px-4 font-[Inter] text-[12px] leading-[15px]"
    >
      <div data-column-cell="" className="min-w-0 flex-1">
        <span className="text-(--color-text-primary)">{row.document}</span>
      </div>
      <div data-column-cell="" style={{ width: 118 }} className="shrink-0">
        <span className="text-(--color-text-secondary)">{row.collaborator}</span>
      </div>
      <div data-column-cell="" style={{ width: 108 }} className="shrink-0">
        <span className="text-(--color-text-secondary)">{row.expires}</span>
      </div>
      <div data-column-cell="" style={{ width: 150 }} className="flex shrink-0 items-center">
        <Badge tone={row.status.tone} label={row.status.label} />
      </div>
    </div>
  );
}

/**
 * `Columna documentos` of the export: the 768px card that holds the header block, the
 * filter tabs, the table with its seven rows and the footer line. Its rows add up to
 * the 543px the `Dos columnas` block draws, so it needs no stretch.
 */
function RepositoryPanel({ repository }: { repository: DocumentosData["repository"] }) {
  return (
    <section
      data-panel={repository.title}
      className="flex w-[768px] shrink-0 flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <div data-panel-header="" className="flex w-full items-center gap-3 py-3.5 px-4">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">
            {repository.title}
          </h2>
          <p className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
            {repository.description}
          </p>
        </div>
        <span className={LINK}>{repository.action}</span>
      </div>

      {/* `Filtros`: the four tab instances of the export inside a 14px bottom inset.
          The library indicator is `w-full`, so each tab pins the width the frame
          draws: 41px under the selected `Todos`, 39px under the other three. */}
      <div data-filters="" className="flex w-full items-center gap-2 pr-4 pb-3.5 pl-4">
        <div role="tablist" aria-label="Tipos de documento" className="flex items-center">
          {repository.tabs.map((tab) => (
            <Tab
              key={tab}
              label={tab}
              selected={tab === repository.activeTab}
              className={
                tab === repository.activeTab
                  ? "[&_[data-indicator]]:w-[41px]"
                  : "[&_[data-indicator]]:w-[39px]"
              }
            />
          ))}
        </div>
      </div>

      <div
        data-table-header=""
        className="flex w-full items-center gap-3 bg-(--color-bg-sunken) py-2 px-4 font-[Inter] text-[12px] leading-[15px]"
      >
        {repository.columns.map((column) => (
          <ColumnCell key={column.label} column={column}>
            <span className="text-(--color-text-secondary)">{column.label}</span>
          </ColumnCell>
        ))}
      </div>

      {repository.rows.map((row, index) => (
        <DocumentRow key={`${row.document}-${index}`} row={row} />
      ))}

      <div
        data-table-footer=""
        className="flex w-full items-center gap-3 py-3.5 px-4 font-[Inter] text-[12px] leading-[15px]"
      >
        <span className="min-w-0 flex-1 truncate text-(--color-text-muted)">{repository.footer.note}</span>
        <span className={LINK}>{repository.footer.action}</span>
      </div>
    </section>
  );
}

/**
 * `Panel · Cumplimiento documental`: the 32px percentage over the 8px recessed track
 * of the export, with the note under it.
 */
function CompliancePanel({ panel }: { panel: DocumentosData["compliance"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      <p className="w-full font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">
        {panel.description}
      </p>
      <span className="font-[Inter_Tight] text-[32px] leading-[39px] text-(--color-text-primary)">{panel.value}</span>
      <div data-track="" className="h-2 w-full overflow-hidden rounded-(--radius-pill) bg-(--color-bg-sunken)">
        <div
          data-fill=""
          style={{ width: panel.fill }}
          className="h-full rounded-(--radius-pill) bg-(--color-text-success)"
        />
      </div>
      <p className="w-full font-[Inter] text-[12px] leading-[15px] text-(--color-text-muted)">{panel.note}</p>
    </section>
  );
}

/** `Panel · Firmas pendientes`: three 31px identity pairs, the document toned. */
function SignaturesPanel({ panel }: { panel: DocumentosData["signatures"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      {panel.signatures.map((signature) => (
        <div
          key={signature.name}
          data-signature={signature.name}
          className="flex w-full flex-col gap-px font-[Inter] text-[12px] leading-[15px]"
        >
          <span className="truncate font-semibold text-(--color-text-primary)">{signature.name}</span>
          <span data-signature-tone={signature.tone} className={["truncate", SIGNATURE_TONE[signature.tone]].join(" ")}>
            {signature.document}
          </span>
        </div>
      ))}
    </section>
  );
}

/**
 * `Panel · Nota`: the blue info card that closes the lateral column. The library
 * `InfoNote` draws a 344px icon-plus-caption line, so the export's 14px inset card is
 * transcribed here instead.
 */
function NoteCard({ note }: { note: DocumentosData["note"] }) {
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

/** One `Plantilla · <nombre>`: the weight badge, the name and its explanation. */
function TemplateCard({ card }: { card: DocumentosData["templates"]["cards"][number] }) {
  return (
    <article
      data-template={card.name}
      className="flex w-[271px] shrink-0 flex-col gap-2 overflow-hidden rounded-(--radius-card) p-3 outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <Badge tone={card.requirement.tone} label={card.requirement.label} />
      <span className="w-full font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-primary)">
        {card.name}
      </span>
      <p className="w-full font-[Inter] text-[12px] leading-4 text-(--color-text-muted)">{card.description}</p>
    </article>
  );
}

/** `Panel · Plantillas de documentos`: full-width card under the two columns. */
function TemplatesPanel({ panel }: { panel: DocumentosData["templates"] }) {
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

      {/* Four 271px tiles in a single row, 12px apart: they fill the 1120px of the
          16px inset exactly. `items-start` keeps the third tile at its own 99px,
          because its description fits a single line. */}
      <div data-templates-grid="" className="flex w-full flex-wrap items-start gap-3 pt-0 pr-4 pb-4 pl-4">
        {panel.cards.map((card) => (
          <TemplateCard key={card.name} card={card} />
        ))}
      </div>
    </section>
  );
}

/**
 * Documentos screen of the Configuración module: KPI row, the repository table beside
 * the compliance column, and the reusable templates underneath. `Cuerpo` keeps its
 * natural 897px, as the export frames it.
 */
export function Documentos({ data = documentos, onNavSelect }: DocumentosProps) {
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

      <div data-documentos-body="" className="flex w-full flex-col gap-3">
        <div data-kpi-row="" className="grid h-[138px] w-full grid-cols-4 gap-3">
          {data.kpis.map((card) => (
            <KpiCard key={card.title} card={card} />
          ))}
        </div>

        {/* 768px repository plus the 372px lateral column, top-aligned: the export
            leaves the lateral column at its natural 455px instead of stretching it. */}
        <div data-documentos-columns="" className="flex w-full items-start gap-3">
          <RepositoryPanel repository={data.repository} />

          <div data-column="lateral" className="flex w-[372px] shrink-0 flex-col gap-3">
            <CompliancePanel panel={data.compliance} />
            <SignaturesPanel panel={data.signatures} />
            <NoteCard note={data.note} />
          </div>
        </div>

        <TemplatesPanel panel={data.templates} />
      </div>
    </DashboardLayout>
  );
}
