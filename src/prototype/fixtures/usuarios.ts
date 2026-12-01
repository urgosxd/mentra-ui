// Fixture data for the `07 · Usuarios` prototype screen. Every string is transcribed
// from frame 398114963:1848 of pdf4.fig, spelling and separators included
// (`Configuración · Usuarios y roles`, `RRHH · Finanzas`, `12/02 · 3 intentos`).
// The frame is named `07 · Usuarios` but its visible heading is the longer
// `Usuarios y roles` that lives in `Encabezado de página > Título > Título`.
import type { BadgeProps } from "../../stories/generated/Badge";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type UsuariosChrome = {
  title: string;
  rangeLabel: string;
  userName: string;
  initials: string;
  activeNavItem: string;
};

/** Page heading block above the KPI row. */
export type UsuariosHeader = {
  breadcrumb: string;
  title: string;
  subtitle: string;
};

/** Tone of the semibold line under a KPI figure. */
export type KpiDetailTone = "secondary" | "success" | "danger";

/** One card of `Fila KPI`: title, figure and the semibold line under it. */
export type UsuariosKpi = {
  title: string;
  value: string;
  detail: string;
  detailTone: KpiDetailTone;
};

/** Tone of a badge of this frame, as the library spells it. */
export type BadgeTone = NonNullable<BadgeProps["tone"]>;

/** `Insignia · <estado>`: the account state of a member row. */
export type MemberStatus = {
  label: string;
  tone: BadgeTone;
};

/** One row of the `Miembros del equipo` table, in export order. */
export type Member = {
  /** Avatar initials, e.g. `LC`. */
  initials: string;
  name: string;
  email: string;
  /** `Rol` column, e.g. `Administradora`. */
  role: string;
  /** `Acceso` column, e.g. `RRHH · Finanzas`. */
  access: string;
  status: MemberStatus;
  /** `2FA` column: `Sí`, `No` or the em dash of a pending invitation. */
  twoFactor: string;
  /** `Último acceso` column, e.g. `Ayer · 22:04`. */
  lastAccess: string;
};

/**
 * Group band of the table. The export folds `Sin acceso activo` with a `▸` chevron
 * and still draws its row, so the glyph is transcribed as drawn and the row is
 * always rendered.
 */
export type MemberGroup = {
  label: string;
  count: string;
  chevron: "▾" | "▸";
  members: Member[];
};

/** One column of a table header: its label and its fixed width in the export. */
export type TableColumn = {
  label: string;
  /** Absent on the single column that grows to fill the row. */
  width?: number;
};

/** One line of `Panel · Registro de auditoría`. */
export type AuditEntry = {
  date: string;
  user: string;
  event: string;
  /** `TIPO` badge, e.g. `Informativo`. */
  type: MemberStatus;
};

/** `Columna tabla`: members table plus the audit panel nested under its footer. */
export type UsuariosTablePanel = {
  title: string;
  description: string;
  filter: string;
  inviteAction: string;
  columns: TableColumn[];
  groups: MemberGroup[];
  footer: {
    count: string;
    range: string;
    page: number;
    totalPages: number;
  };
  audit: {
    title: string;
    description: string;
    action: string;
    columns: TableColumn[];
    rows: AuditEntry[];
  };
};

/** One `Rol · <nombre>` row: label, member count, scope and its switch. */
export type UsuariosRole = {
  name: string;
  count: string;
  detail: string;
  enabled: boolean;
};

/** `Panel · Roles`. */
export type UsuariosRolesPanel = {
  title: string;
  description: string;
  rows: UsuariosRole[];
};

/** `Panel · Seguridad`: three account-wide rules and the audit shortcut. */
export type UsuariosSecurityPanel = {
  title: string;
  description: string;
  rows: { label: string; enabled: boolean }[];
  action: string;
};

/** `Panel · Invitaciones`: pending invitations and their resend action. */
export type UsuariosInvitationsPanel = {
  title: string;
  rows: { name: string; meta: string }[];
  action: string;
};

export type UsuariosData = {
  chrome: UsuariosChrome;
  header: UsuariosHeader;
  /** `Fila KPI`: four cards above the two columns. */
  kpis: UsuariosKpi[];
  table: UsuariosTablePanel;
  roles: UsuariosRolesPanel;
  security: UsuariosSecurityPanel;
  invitations: UsuariosInvitationsPanel;
};

/** Widths of the six columns, before `ÚLTIMO ACCESO` takes the rest of the row. */
const MEMBER_COLUMNS: TableColumn[] = [
  { label: "USUARIO", width: 208 },
  { label: "ROL", width: 110 },
  { label: "ACCESO", width: 140 },
  { label: "ESTADO", width: 90 },
  { label: "2FA", width: 60 },
  { label: "ÚLTIMO ACCESO" },
];

/** Widths of the four audit columns, before `EVENTO` takes the rest of the row. */
const AUDIT_COLUMNS: TableColumn[] = [
  { label: "FECHA", width: 100 },
  { label: "USUARIO", width: 180 },
  { label: "EVENTO" },
  { label: "TIPO", width: 100 },
];

/** Data of frame 398114963:1848, region by region, in export order. */
export const usuarios: UsuariosData = {
  chrome: {
    title: "Configuración · Usuarios y roles",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Usuarios",
  },
  header: {
    breadcrumb: "Configuración / Usuarios",
    title: "Usuarios y roles",
    subtitle: "Quién puede entrar a Mentra y qué puede hacer dentro de cada módulo.",
  },
  kpis: [
    {
      title: "Usuarios activos",
      value: "12",
      detail: "2 invitaciones pendientes",
      detailTone: "secondary",
    },
    {
      title: "Administradores",
      value: "3",
      detail: "Acceso total a la cuenta",
      detailTone: "secondary",
    },
    {
      title: "Últimos accesos",
      value: "9 de 12",
      detail: "En las últimas 24 horas",
      detailTone: "success",
    },
    {
      title: "Cuentas bloqueadas",
      value: "1",
      detail: "Por intentos fallidos",
      detailTone: "danger",
    },
  ],
  table: {
    title: "Miembros del equipo",
    description: "12 usuarios · 6 con acceso al módulo de RRHH",
    filter: "Todos los roles",
    inviteAction: "Invitar usuario",
    columns: MEMBER_COLUMNS,
    groups: [
      {
        label: "Equipo de gerencia",
        count: "3",
        chevron: "▾",
        members: [
          {
            initials: "LC",
            name: "Lucía Campos",
            email: "lucia.campos@mentra.pe",
            role: "Administradora",
            access: "Toda la cuenta",
            status: { label: "Activa", tone: "Positivo" },
            twoFactor: "Sí",
            lastAccess: "Hoy · 08:12",
          },
          {
            initials: "JR",
            name: "Jorge Ramírez",
            email: "jorge.ramirez@mentra.pe",
            role: "Gerente",
            access: "RRHH · Finanzas",
            status: { label: "Activa", tone: "Positivo" },
            twoFactor: "Sí",
            lastAccess: "Hoy · 07:45",
          },
          {
            initials: "MS",
            name: "María Sánchez",
            email: "maria.sanchez@mentra.pe",
            role: "Jefa de salón",
            access: "Operaciones",
            status: { label: "Activa", tone: "Positivo" },
            twoFactor: "Sí",
            lastAccess: "Ayer · 22:04",
          },
        ],
      },
      {
        label: "Operaciones y cocina",
        count: "2",
        chevron: "▾",
        members: [
          {
            initials: "DR",
            name: "Diego Rojas",
            email: "diego.rojas@mentra.pe",
            role: "Analista",
            access: "Analíticas",
            status: { label: "Activa", tone: "Positivo" },
            twoFactor: "No",
            lastAccess: "Ayer · 18:30",
          },
          {
            initials: "PP",
            name: "Paola Paredes",
            email: "paola.paredes@mentra.pe",
            role: "Cocina",
            access: "Operaciones",
            status: { label: "Invitación", tone: "Advertencia" },
            twoFactor: "—",
            lastAccess: "Sin acceso aún",
          },
        ],
      },
      {
        label: "Sin acceso activo",
        count: "1",
        chevron: "▸",
        members: [
          {
            initials: "RH",
            name: "Renzo Huamán",
            email: "renzo.huaman@mentra.pe",
            role: "Analista",
            access: "Analíticas",
            status: { label: "Bloqueada", tone: "Negativo" },
            twoFactor: "Sí",
            lastAccess: "12/02 · 3 intentos",
          },
        ],
      },
    ],
    footer: {
      count: "Mostrando 6 de 12 usuarios",
      range: "Página 1 de 2",
      page: 1,
      totalPages: 2,
    },
    audit: {
      title: "Registro de auditoría",
      description: "Últimos cambios de acceso y permisos.",
      action: "Ver todo",
      columns: AUDIT_COLUMNS,
      rows: [
        {
          date: "Hoy · 08:12",
          user: "Lucía Campos",
          event: "Inició sesión desde Lima · Chrome",
          type: { label: "Positivo", tone: "Positivo" },
        },
        {
          date: "Hoy · 07:45",
          user: "Jorge Ramírez",
          event: "Cambió el rol de Diego Rojas a Analista",
          type: { label: "Informativo", tone: "Informativo" },
        },
        {
          date: "Ayer · 22:04",
          user: "María Sánchez",
          event: "Exportó el reporte de asistencia de febrero",
          type: { label: "Neutro", tone: "Neutro" },
        },
        {
          date: "Ayer · 18:30",
          user: "Renzo Huamán",
          event: "3 intentos fallidos · cuenta bloqueada",
          type: { label: "Negativo", tone: "Negativo" },
        },
      ],
    },
  },
  roles: {
    title: "Roles",
    description: "Define qué módulos ve cada rol.",
    rows: [
      {
        name: "Administradora",
        count: "1 usuario",
        detail: "Control total, facturación y usuarios.",
        enabled: true,
      },
      {
        name: "Gerente",
        count: "1 usuario",
        detail: "Ve todas las áreas, no gestiona usuarios.",
        enabled: true,
      },
      {
        name: "Jefa de salón",
        count: "1 usuario",
        detail: "Operaciones, horarios y asistencia.",
        enabled: true,
      },
      {
        name: "Analista",
        count: "2 usuarios",
        detail: "Solo lectura de tableros y reportes.",
        enabled: false,
      },
      {
        name: "Cocina",
        count: "1 usuario",
        detail: "Inventarios y food cost de su área.",
        enabled: false,
      },
    ],
  },
  security: {
    title: "Seguridad de la cuenta",
    description: "Reglas que se aplican a todos los usuarios, incluidos los administradores.",
    rows: [
      { label: "Exigir 2FA al iniciar sesión", enabled: true },
      { label: "Cerrar sesión tras 8 h inactivas", enabled: true },
      { label: "Permitir ingreso sin correo corporativo", enabled: false },
    ],
    action: "Ver registro de auditoría",
  },
  invitations: {
    title: "Invitaciones pendientes",
    rows: [
      { name: "Paola Paredes", meta: "Cocina · vence en 3 días" },
      { name: "Sofía Delgado", meta: "Analíticas · vence hoy" },
    ],
    action: "Reenviar",
  },
};
