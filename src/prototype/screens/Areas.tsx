// `09 · Áreas` as a plain React component: no Storybook import, no router, no data
// fetching. It composes the shared chrome with the generated components of the
// library; the pieces the library does not ship (the KPI card of this module with its
// success and warning tones, the area tile grid with its header and footer, the
// distribution meters, the attention notices and the owner grid) are private to this
// file.
import { Avatar } from "../../stories/generated/Avatar";
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { PageHeader } from "../../stories/generated/PageHeader";
import { DashboardLayout } from "../DashboardLayout";
import {
  areas,
  type AreasAreaCard,
  type AreasData,
  type AreasKpi,
  type AreasKpiTone,
  type AreasOwnerCard,
  type CoverageNotice,
  type DistributionBar,
  type DistributionTone,
} from "../fixtures/areas";

export type AreasProps = {
  /** Screen data; defaults to the design fixture. */
  data?: AreasData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

const DETAIL_TONE: Record<AreasKpiTone, string> = {
  secondary: "text-(--color-text-secondary)",
  success: "text-(--color-text-success)",
  warning: "text-(--color-text-warning)",
};

/** Fill tones of the distribution meters: success for coverage, warning when thin. */
const FILL_TONE: Record<DistributionTone, string> = {
  success: "bg-(--color-text-success)",
  warning: "bg-(--color-text-warning)",
};

/** The notice the export paints on the warning surface, and the recessed one. */
const NOTICE_TONE: Record<CoverageNotice["tone"], string> = {
  warning: "bg-(--color-feedback-warning-bg)",
  neutral: "bg-(--color-bg-sunken)",
};

/** The library button is 44px; this frame draws the export's 36px `height-md`. */
const CONTROL_HEIGHT = "h-(--size-control-md)!";

/**
 * KPI card of this module. The export frames it at 279×138 with a hairline border,
 * 24px padding, a 32px figure and a semibold 12px line that carries the tone.
 */
function KpiCard({ card }: { card: AreasKpi }) {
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
 * Header block shared by the two panels of this frame: a 13px title over a 12px line
 * and, when the panel draws one, the brand link on the right. It closes at the 61px
 * the export frames it at.
 */
function PanelHeadline({ title, description, action }: { title: string; description: string; action?: string }) {
  return (
    <div data-panel-header="" className="flex w-full items-center gap-3 py-3.5 px-4">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 className="truncate font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{title}</h2>
        <p className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-secondary)">{description}</p>
      </div>
      {action === undefined ? null : (
        <span className="shrink-0 cursor-pointer font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-link)">
          {action}
        </span>
      )}
    </div>
  );
}

/**
 * One `Área · <nombre>` tile: a 28px badge header, the description and the 32px
 * owner line, 10px apart inside the export's 14px inset. `Área · Barra` is the one
 * tile set at 10.5px, which is what makes it the 123px of the export.
 */
function AreaCard({ card }: { card: AreasAreaCard }) {
  const compact = card.compact === true;

  return (
    <article
      data-area={card.name}
      className="flex w-[362px] shrink-0 flex-col gap-2.5 overflow-hidden rounded-(--radius-card) p-3.5 outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <div className="flex w-full items-center gap-2 overflow-hidden">
        <span className="min-w-0 flex-1 truncate font-[Inter] text-[12.5px] font-semibold leading-[15px] text-(--color-text-primary)">
          {card.name}
        </span>
        <Badge tone={card.status.tone} label={card.status.label} />
      </div>

      <p
        data-description-size={compact ? "compact" : "default"}
        className={[
          "w-full truncate font-[Inter] text-(--color-text-secondary)",
          compact ? "text-[10.5px] leading-[15px]" : "text-[12px] leading-4",
        ].join(" ")}
      >
        {card.description}
      </p>

      <div className="flex w-full items-center gap-2 overflow-hidden">
        <Avatar initials={card.initials} className="[&_span]:text-[12px]" />
        <span
          className={[
            "min-w-0 flex-1 truncate font-[Inter] text-(--color-text-secondary)",
            compact ? "text-[10.5px] leading-[13px]" : "text-[12px] leading-[15px]",
          ].join(" ")}
        >
          {card.owner}
        </span>
        <span
          className={[
            "shrink-0 font-[Inter] font-semibold text-(--color-text-muted)",
            compact ? "text-[10.5px] leading-[13px]" : "text-[12px] leading-[15px]",
          ].join(" ")}
        >
          {card.headcount}
        </span>
      </div>
    </article>
  );
}

/**
 * `Columna áreas` of the export: the 768px card that holds the tile grid, its header
 * and the footer line. It keeps its natural 516px, so it stops 93px short of the
 * lateral column instead of stretching to the `Dos columnas` height.
 */
function AreasPanel({ panel }: { panel: AreasData["areas"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-[768px] shrink-0 flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <PanelHeadline title={panel.title} description={panel.description} action={panel.action} />

      {/* Two 362px tiles per row, 12px apart on both axes: the export draws them in
          three rows inside the 16px inset of the panel. `items-start` keeps every
          tile at its own height, so the 10.5px `Barra` tile stays the 123px of the
          export instead of being stretched to its 124px neighbour. */}
      <div data-areas-grid="" className="flex w-full flex-wrap items-start gap-3 pt-0 pr-4 pb-4 pl-4">
        {panel.cards.map((card) => (
          <AreaCard key={card.name} card={card} />
        ))}
      </div>

      <div data-panel-footer="" className="flex w-full items-center gap-3 py-3.5 px-4">
        <span className="min-w-0 flex-1 truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-muted)">
          {panel.footer.note}
        </span>
        <span className="shrink-0 cursor-pointer font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-link)">
          {panel.footer.action}
        </span>
      </div>
    </section>
  );
}

/** One `Barra · <área>`: an 11px label pair over the 6px recessed track. */
function DistributionMeter({ bar }: { bar: DistributionBar }) {
  return (
    <div data-distribution-bar={bar.label} className="flex w-full flex-col gap-3.5 overflow-hidden">
      <div className="flex w-full items-center gap-2 font-[Inter] text-[11px] leading-[13px]">
        <span className="min-w-0 flex-1 truncate text-(--color-text-secondary)">{bar.label}</span>
        <span className="shrink-0 font-semibold text-(--color-text-primary)">{bar.count}</span>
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

/** `Panel · Distribución de personal`: six headcount meters, 14px apart. */
function DistributionPanel({ panel }: { panel: AreasData["distribution"] }) {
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
        <DistributionMeter key={bar.label} bar={bar} />
      ))}
    </section>
  );
}

/**
 * One `Aviso · <punto>`: 10px inset, a semibold line over its explanation. The third
 * notice is the one the export shrinks to 10.5px over 10px, which is what closes it
 * at 48px instead of 53px.
 */
function NoticeCard({ notice }: { notice: CoverageNotice }) {
  const compact = notice.compact === true;

  return (
    <div
      data-notice={notice.title}
      data-notice-tone={notice.tone}
      className={[
        "flex w-full flex-col gap-[3px] overflow-hidden rounded-(--radius-control) p-2.5",
        NOTICE_TONE[notice.tone],
      ].join(" ")}
    >
      <span
        className={[
          "w-full font-[Inter] font-semibold text-(--color-text-primary)",
          compact ? "text-[10.5px] leading-[13px]" : "text-[12px] leading-[15px]",
        ].join(" ")}
      >
        {notice.title}
      </span>
      <span
        className={[
          "w-full font-[Inter] text-(--color-text-secondary)",
          compact ? "text-[10px] leading-3" : "text-[12px] leading-[15px]",
        ].join(" ")}
      >
        {notice.body}
      </span>
    </div>
  );
}

/** `Panel · Puntos de atención`: three notices under the panel title. */
function CoveragePanel({ panel }: { panel: AreasData["coverage"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-3 rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      {panel.notices.map((notice) => (
        <NoticeCard key={notice.title} notice={notice} />
      ))}
    </section>
  );
}

/** One `Resp · <responsable>`: the 32px identity line on the 12px inset tile. */
function OwnerCard({ card }: { card: AreasOwnerCard }) {
  return (
    <article
      data-owner={card.name}
      className="flex w-[365px] shrink-0 flex-col gap-2 overflow-hidden rounded-(--radius-card) p-3 outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <div className="flex w-full items-center gap-2.5 overflow-hidden">
        <Avatar initials={card.initials} className="[&_span]:text-[12px]" />
        <div className="flex min-w-0 flex-1 flex-col gap-px">
          <span className="truncate font-[Inter] text-[12px] font-semibold leading-[15px] text-(--color-text-primary)">
            {card.name}
          </span>
          <span className="truncate font-[Inter] text-[12px] leading-[15px] text-(--color-text-muted)">{card.area}</span>
        </div>
        <Badge tone={card.status.tone} label={card.status.label} />
      </div>
    </article>
  );
}

/** `Panel · Responsables por área`: full-width card under the two columns. */
function OwnersPanel({ panel }: { panel: AreasData["owners"] }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col overflow-hidden rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle)"
    >
      <PanelHeadline title={panel.title} description={panel.description} action={panel.action} />

      {/* Three 365px tiles per row, 12px apart: two rows inside the 16px inset. */}
      <div data-owners-grid="" className="flex w-full flex-wrap gap-3 pt-0 pr-4 pb-4 pl-4">
        {panel.owners.map((card) => (
          <OwnerCard key={card.name} card={card} />
        ))}
      </div>
    </section>
  );
}

/**
 * Áreas screen of the Configuración module: KPI row, the area tiles beside the
 * distribution and attention columns, and the responsibles grid underneath.
 * `Cuerpo` keeps its natural 972px, as the export frames it.
 */
export function Areas({ data = areas, onNavSelect }: AreasProps) {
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

      <div data-areas-body="" className="flex w-full flex-col gap-3">
        <div data-kpi-row="" className="grid h-[138px] w-full grid-cols-4 gap-3">
          {data.kpis.map((card) => (
            <KpiCard key={card.title} card={card} />
          ))}
        </div>

        {/* 768px tile panel plus the 372px lateral column, top-aligned: the export
            leaves the tile panel at its natural 516px instead of stretching it. */}
        <div data-areas-columns="" className="flex w-full items-start gap-3">
          <AreasPanel panel={data.areas} />

          <div data-column="lateral" className="flex w-[372px] shrink-0 flex-col gap-3">
            <DistributionPanel panel={data.distribution} />
            <CoveragePanel panel={data.coverage} />
          </div>
        </div>

        <OwnersPanel panel={data.owners} />
      </div>
    </DashboardLayout>
  );
}
