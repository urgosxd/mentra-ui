// `07 · Usuarios` as a plain React component: no Storybook import, no router, no
// data fetching. It composes the shared chrome with the generated components of the
// library; the pieces the library does not ship (the KPI card of this module, the
// members table with its group bands, its footer pager and the nested audit panel,
// the 34px role filter pill, the roles/security/invitations panels) are private to
// this file.
import type { ReactNode } from "react";
import { Icon as IconifyIcon } from "@iconify/react";
import { Avatar } from "../../stories/generated/Avatar";
import { Badge } from "../../stories/generated/Badge";
import { Button } from "../../stories/generated/Button";
import { PageHeader } from "../../stories/generated/PageHeader";
import { Switch } from "../../stories/generated/Switch";
import { DashboardLayout } from "../DashboardLayout";
import {
  usuarios,
  type AuditEntry,
  type KpiDetailTone,
  type Member,
  type MemberGroup,
  type TableColumn,
  type UsuariosData,
  type UsuariosInvitationsPanel,
  type UsuariosKpi,
  type UsuariosRolesPanel,
  type UsuariosSecurityPanel,
  type UsuariosTablePanel,
} from "../fixtures/usuarios";

export type UsuariosProps = {
  /** Screen data; defaults to the design fixture. */
  data?: UsuariosData;
  /** Sidebar handler forwarded from an outer shell; absent when the screen is rendered alone. */
  onNavSelect?: (item: string) => void;
};

const DETAIL_TONE: Record<KpiDetailTone, string> = {
  secondary: "text-(--color-text-secondary)",
  success: "text-(--color-text-success)",
  danger: "text-(--color-text-danger)",
};

/** The library button is 44px; this frame draws the export's 36px `height-md`. */
const CONTROL_HEIGHT = "h-(--size-control-md)!";

/**
 * KPI card of this module. The export frames it at 279×138 with a hairline border,
 * 24px padding, a 32px figure and a semibold 12px line that carries the tone.
 */
function KpiCard({ card }: { card: UsuariosKpi }) {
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
 * Surface pill of the filter row: 34px, pill radius and the export's 8px gap.
 * `FilterChip` is not reused because the library rounds it to the 8px control
 * radius, while this frame draws a 17px pill inside a 44px row.
 */
function FilterPill({ label }: { label: string }) {
  return (
    <div className="flex h-11 shrink-0 items-center justify-center">
      <button
        type="button"
        className="flex h-[34px] cursor-pointer items-center gap-2 rounded-[17px] border border-(--color-border-subtle) bg-(--color-bg-surface) px-3 font-[Inter] text-[12px] leading-[15px] whitespace-nowrap text-(--color-text-primary) hover:bg-(--color-bg-sunken) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)"
      >
        {label}
        <IconifyIcon icon="lucide:chevron-down" aria-hidden="true" className="h-[13px] w-[13px] shrink-0 text-(--color-text-secondary)" />
      </button>
    </div>
  );
}

/** One cell of a table header or of a `Log` row: fixed width, or the growing rest. */
function ColumnCell({ column, children }: { column: TableColumn; children?: ReactNode }) {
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

/** `Insignia` cell of a member row or of a log entry, centred in its column. */
function StatusCell({ label, tone }: { label: string; tone: Member["status"]["tone"] }) {
  return (
    <div data-status-cell="" className="flex shrink-0 items-center justify-center" style={{ width: 90 }}>
      <Badge tone={tone} label={label} />
    </div>
  );
}

/** One `Fila · <usuario>` of the members table: 52px, hairline drawn on top. */
function MemberRow({ member }: { member: Member }) {
  return (
    <div
      data-member={member.name}
      className="flex h-[52px] w-full items-center gap-3 border-t border-(--color-border-divider) px-4"
    >
      <div className="flex w-[208px] shrink-0 items-center gap-2.5">
        <Avatar initials={member.initials} className="h-[26px] w-[26px] [&_span]:text-[12px]" />
        <div className="flex min-w-0 flex-1 flex-col gap-px">
          <span className="truncate font-[Inter] text-[12px] text-(--color-text-primary)">{member.name}</span>
          <span className="truncate font-[Inter] text-[12px] text-(--color-text-muted)">{member.email}</span>
        </div>
      </div>
      <div className="flex w-[110px] shrink-0 items-center justify-center">
        <span className="truncate font-[Inter] text-[12px] text-(--color-text-primary)">{member.role}</span>
      </div>
      <div className="flex w-[140px] shrink-0 items-center justify-center">
        <span className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">{member.access}</span>
      </div>
      <StatusCell label={member.status.label} tone={member.status.tone} />
      <div className="flex w-[60px] shrink-0 items-center justify-center">
        <span className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">{member.twoFactor}</span>
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-center">
        <span className="truncate font-[Inter] text-[12px] text-(--color-text-muted)">{member.lastAccess}</span>
      </div>
    </div>
  );
}

/** `Cabecera · <grupo>`: 38px recessed band with the chevron as the export draws it. */
function GroupBand({ group }: { group: MemberGroup }) {
  return (
    <div
      data-group={group.label}
      className="flex h-[38px] w-full items-center gap-2 bg-(--color-bg-sunken) px-4"
    >
      <span className="font-[Inter] text-[12px] text-(--color-text-secondary)">{group.chevron}</span>
      <span className="font-[Inter] text-[12px] text-(--color-text-primary)">{group.label}</span>
      <span className="font-[Inter] text-[12px] text-(--color-text-secondary)">{group.count}</span>
    </div>
  );
}

/**
 * Footer pager: the range label plus four 32px cells. The library `Pagination`
 * draws 26px cells inside a 280px nav with a 10px label, so the export's geometry
 * is transcribed here instead.
 */
function Pager({ range, page, totalPages }: { range: string; page: number; totalPages: number }) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const arrow =
    "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-(--radius-control) border border-(--color-border-subtle) text-(--color-icon-muted) hover:bg-(--color-bg-sunken) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)";

  return (
    <nav data-pager="" aria-label="Paginación" className="flex shrink-0 items-center gap-1.5">
      <span className="w-[152px] font-[Inter] text-[12px] text-(--color-text-secondary)">{range}</span>
      <button type="button" aria-label="Página anterior" className={arrow}>
        <IconifyIcon icon="lucide:chevron-left" aria-hidden="true" className="h-[13px] w-[13px] shrink-0" />
      </button>
      {pages.map((cell) => (
        <button
          key={cell}
          type="button"
          aria-current={cell === page ? "page" : undefined}
          className={[
            "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-(--radius-control) font-[Inter] text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-border-focus)",
            cell === page
              ? "bg-(--color-action-primary) font-semibold text-(--color-text-on-brand)"
              : "border border-(--color-border-subtle) text-(--color-text-primary) hover:bg-(--color-bg-sunken)",
          ].join(" ")}
        >
          {cell}
        </button>
      ))}
      <button type="button" aria-label="Página siguiente" className={arrow}>
        <IconifyIcon icon="lucide:chevron-right" aria-hidden="true" className="h-[13px] w-[13px] shrink-0" />
      </button>
    </nav>
  );
}

/** One `Log · <usuario>` line of the audit panel: 40px, four columns. */
function AuditRow({ entry }: { entry: AuditEntry }) {
  return (
    <div
      data-audit-row={entry.user}
      className="flex h-10 w-full items-center gap-3 border-t border-(--color-border-divider) px-4"
    >
      <div className="w-[100px] shrink-0 font-[Inter] text-[12px] text-(--color-text-muted)">{entry.date}</div>
      <div className="w-[180px] shrink-0 truncate font-[Inter] text-[12px] text-(--color-text-primary)">
        {entry.user}
      </div>
      <div className="min-w-0 flex-1 truncate font-[Inter] text-[12px] text-(--color-text-secondary)">
        {entry.event}
      </div>
      <div className="flex w-[100px] shrink-0 items-center justify-center">
        <Badge tone={entry.type.tone} label={entry.type.label} />
      </div>
    </div>
  );
}

/**
 * `Panel · Registro de auditoría`: the export nests it inside the table column, so
 * it keeps its own hairline and radius under the table footer.
 */
function AuditPanel({ audit }: { audit: UsuariosTablePanel["audit"] }) {
  return (
    <section
      data-panel={audit.title}
      className="flex w-full flex-col rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) leading-[15px]"
    >
      <header className="flex w-full items-center justify-between gap-3 py-3 px-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{audit.title}</h2>
          <p className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">{audit.description}</p>
        </div>
        <div className="flex shrink-0 items-center">
          <Button style="Tertiary" label={audit.action} className={CONTROL_HEIGHT} />
        </div>
      </header>

      <div data-audit-header="" className="flex h-7 w-full items-center gap-3 bg-(--color-bg-sunken) px-4">
        {audit.columns.map((column) => (
          <ColumnCell key={column.label} column={column}>
            <span className="font-[Inter] text-[12px] text-(--color-text-secondary)">{column.label}</span>
          </ColumnCell>
        ))}
      </div>

      {audit.rows.map((entry) => (
        <AuditRow key={entry.user + entry.date} entry={entry} />
      ))}
    </section>
  );
}

/**
 * `Columna tabla` of the export: 810px card that holds the members table, its
 * footer and the audit panel, one under the other without a gap.
 */
function MembersTable({ table }: { table: UsuariosTablePanel }) {
  return (
    <section
      data-table=""
      className="flex w-[810px] shrink-0 flex-col rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) leading-[15px]"
    >
      <header data-table-header="" className="flex w-full items-center justify-between gap-3 py-3.5 px-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{table.title}</h2>
          <p className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">{table.description}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <FilterPill label={table.filter} />
          <Button style="Primary" label={table.inviteAction} className={CONTROL_HEIGHT} />
        </div>
      </header>

      <div data-member-header="" className="flex h-[30px] w-full items-center gap-3 bg-(--color-bg-sunken) px-4">
        {table.columns.map((column) => (
          <ColumnCell key={column.label} column={column}>
            <span className="font-[Inter] text-[12px] text-(--color-text-secondary)">{column.label}</span>
          </ColumnCell>
        ))}
      </div>

      {/* Rows never expand: the collapsed `Sin acceso activo` band still draws its
          member in the export, so the glyph is transcribed and the row stays. */}
      {table.groups.map((group) => (
        <div key={group.label} className="flex w-full flex-col">
          <GroupBand group={group} />
          {group.members.map((member) => (
            <MemberRow key={member.name} member={member} />
          ))}
        </div>
      ))}

      <div
        data-table-footer=""
        className="flex h-11 w-full items-center justify-between gap-3 border-t border-(--color-border-divider) px-4"
      >
        <span className="min-w-0 truncate font-[Inter] text-[12px] text-(--color-text-muted)">
          {table.footer.count}
        </span>
        <Pager range={table.footer.range} page={table.footer.page} totalPages={table.footer.totalPages} />
      </div>

      <AuditPanel audit={table.audit} />
    </section>
  );
}

/** `Panel · Roles`: title block over one 54px row per role, switch on the right. */
function RolesPanel({ panel }: { panel: UsuariosRolesPanel }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) leading-[15px]"
    >
      <header className="flex w-full flex-col gap-0.5 p-4">
        <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
        <p className="w-full font-[Inter] text-[12px] text-(--color-text-secondary)">{panel.description}</p>
      </header>

      {panel.rows.map((role) => (
        <div
          key={role.name}
          data-role={role.name}
          className="flex h-[54px] w-full items-center gap-2.5 border-t border-(--color-border-divider) px-4"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="truncate font-[Inter] text-[12px] text-(--color-text-primary)">{role.name}</span>
              <span className="truncate font-[Inter] text-[12px] text-(--color-text-muted)">{role.count}</span>
            </div>
            <span className="truncate font-[Inter] text-[12px] text-(--color-text-secondary)">{role.detail}</span>
          </div>
          <Switch label={role.name} defaultChecked={role.enabled} />
        </div>
      ))}
    </section>
  );
}

/** `Panel · Seguridad`: three account-wide rules and the audit shortcut. */
function SecurityPanel({ panel }: { panel: UsuariosSecurityPanel }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-2.5 rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4 leading-[15px]"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>
      <p className="w-full font-[Inter] text-[12px] text-(--color-text-secondary)">{panel.description}</p>

      {panel.rows.map((rule) => (
        <div key={rule.label} data-rule={rule.label} className="flex w-full items-center gap-2.5">
          <span className="min-w-0 flex-1 truncate font-[Inter] text-[12px] text-(--color-text-primary)">
            {rule.label}
          </span>
          <Switch label={rule.label} defaultChecked={rule.enabled} />
        </div>
      ))}

      <div className="flex w-full items-center">
        <Button style="Secondary" label={panel.action} className={CONTROL_HEIGHT} />
      </div>
    </section>
  );
}

/** `Panel · Invitaciones`: pending invitation and its resend action, 44px each. */
function InvitationsPanel({ panel }: { panel: UsuariosInvitationsPanel }) {
  return (
    <section
      data-panel={panel.title}
      className="flex w-full flex-col gap-2 rounded-(--radius-surface) bg-(--color-bg-surface) outline-1 -outline-offset-1 outline-(--color-border-subtle) p-4 leading-[15px]"
    >
      <h2 className="font-[Inter] text-[13px] leading-4 text-(--color-text-primary)">{panel.title}</h2>

      {panel.rows.map((invitation) => (
        <div key={invitation.name} data-invitation={invitation.name} className="flex w-full items-center gap-2 py-1">
          <div className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="truncate font-[Inter] text-[12px] text-(--color-text-primary)">{invitation.name}</span>
            <span className="truncate font-[Inter] text-[12px] text-(--color-text-muted)">{invitation.meta}</span>
          </div>
          <div className="flex shrink-0 items-center">
            <Button style="Tertiary" label={panel.action} className={CONTROL_HEIGHT} />
          </div>
        </div>
      ))}
    </section>
  );
}

/**
 * Usuarios screen of the Configuración module: KPI row over the members table and
 * the roles column. `Cuerpo` keeps its natural 970px, as the export frames it.
 */
export function Usuarios({ data = usuarios, onNavSelect }: UsuariosProps) {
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
          63px the frame draws it at. */}
      <PageHeader
        breadcrumb={data.header.breadcrumb}
        title={data.header.title}
        subtitle={data.header.subtitle}
        className="w-full! [&_span]:text-[12px] [&_span]:leading-[15px]"
      />

      <div data-usuarios-body="" className="flex w-full flex-col gap-3">
        <div data-kpi-row="" className="grid h-[138px] w-full grid-cols-4 gap-3">
          {data.kpis.map((card) => (
            <KpiCard key={card.title} card={card} />
          ))}
        </div>

        {/* 810px table plus the 330px roles column, top-aligned: the export leaves
            the roles column at its natural 741px instead of stretching it. */}
        <div data-usuarios-columns="" className="flex w-full items-start gap-3">
          <MembersTable table={data.table} />

          <div data-column="roles" className="flex w-[330px] shrink-0 flex-col gap-3">
            <RolesPanel panel={data.roles} />
            <SecurityPanel panel={data.security} />
            <InvitationsPanel panel={data.invitations} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
