// Fixture data for the `08 · Políticas` prototype screen. Every string is transcribed
// from frame 398114963:3038 of pdf4.fig, spelling and separators included
// (`Configuración · Políticas`, `6 reglas activas · se aplican a 17 colaboradores`,
// `−2 días` with the export's U+2212 minus sign, `Ventana de solicitud: 15 → 20 días`).
// The frame is named `08 · Políticas` but its visible heading is the longer
// `Políticas de RRHH` that lives in `Encabezado de página > Título > Título`.
import type { BadgeProps } from "../../stories/generated/Badge";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type PoliticasChrome = {
  title: string;
  rangeLabel: string;
  userName: string;
  initials: string;
  activeNavItem: string;
};

/** Page heading block above the KPI row. */
export type PoliticasHeader = {
  breadcrumb: string;
  title: string;
  subtitle: string;
  /** `Slot · Acciones`: the outlined shortcut and the primary creation action. */
  actions: {
    secondary: string;
    primary: string;
  };
};

/**
 * Tone of the semibold line under a KPI figure. This frame is the first of the eight
 * that also draws the warning and info tones, so the set is wider than the one of
 * screens 05 and 07.
 */
export type PoliticasKpiTone = "secondary" | "warning" | "info" | "success";

/** One card of `Fila KPI`: title, figure and the semibold line under it. */
export type PoliticasKpi = {
  title: string;
  value: string;
  detail: string;
  detailTone: PoliticasKpiTone;
};

/** Tone of a badge of this frame, as the library spells it. */
export type BadgeTone = NonNullable<BadgeProps["tone"]>;

/** `Insignia · <estado>`: the state of a rule or of a version change. */
export type PoliticasStatus = {
  label: string;
  tone: BadgeTone;
};

/** One column of a table header: its label and its fixed width in the export. */
export type PoliticasColumn = {
  label: string;
  /** Absent on the single column that grows to fill the row. */
  width?: number;
};

/** One `Fila · <regla>` of `Reglas de vacaciones`, in export order. */
export type PoliticasRule = {
  /** `REGLA` column, e.g. `Días de vacaciones por año`. */
  rule: string;
  /** `VALOR` column, e.g. `30 días`; the export draws it semibold. */
  value: string;
  /** `ALCANCE` column, e.g. `Todos`. */
  scope: string;
  /** `APROBACIÓN` column, e.g. `Gerencia`. */
  approval: string;
  status: PoliticasStatus;
};

/** `Columna reglas`: the rules table with its header block and its footer line. */
export type PoliticasRulesPanel = {
  title: string;
  description: string;
  columns: PoliticasColumn[];
  rows: PoliticasRule[];
  footer: {
    note: string;
    action: string;
  };
};

/** Tone of a compliance fill: the export warns on the short one only. */
export type ComplianceTone = "success" | "warning";

/** One `Barra · <política>` of `Panel · Cumplimiento`. */
export type ComplianceBar = {
  label: string;
  /** Covered count, e.g. `15 de 17`. */
  covered: string;
  /** Fill width in px inside the 340px track, as the export draws it. */
  fill: number;
  tone: ComplianceTone;
};

/** `Panel · Cumplimiento`. */
export type PoliticasCompliancePanel = {
  title: string;
  description: string;
  bars: ComplianceBar[];
};

/** One `Excepción · <colaborador>`: two lines and the state word on the right. */
export type PoliticasException = {
  name: string;
  detail: string;
  /** The export colours the word instead of drawing a badge. */
  stateTone: "success" | "warning";
  stateLabel: string;
};

/** `Panel · Excepciones recientes`. */
export type PoliticasExceptionsPanel = {
  title: string;
  rows: PoliticasException[];
};

/** `Panel · Nota legal`: the blue info card under the side column. */
export type PoliticasLegalNote = {
  title: string;
  body: string;
};

/** One `Cambio · <política>` of `Panel · Historial de versiones`. */
export type PoliticasHistoryRow = {
  /** `CAMBIO` column, e.g. `Ventana de solicitud: 15 → 20 días`. */
  change: string;
  /** `AUTOR` column. */
  author: string;
  /** `FECHA` column, e.g. `Hoy · 09:14`. */
  date: string;
  status: PoliticasStatus;
};

/** `Panel · Historial de versiones`. */
export type PoliticasHistoryPanel = {
  title: string;
  description: string;
  action: string;
  columns: PoliticasColumn[];
  rows: PoliticasHistoryRow[];
};

/** Everything the screen renders, so a story can replace any region by prop. */
export type PoliticasData = {
  chrome: PoliticasChrome;
  header: PoliticasHeader;
  kpis: PoliticasKpi[];
  tabs: string[];
  /** Label of the tab the frame draws selected; only `Vacaciones` has a body. */
  activeTab: string;
  rules: PoliticasRulesPanel;
  compliance: PoliticasCompliancePanel;
  exceptions: PoliticasExceptionsPanel;
  legalNote: PoliticasLegalNote;
  history: PoliticasHistoryPanel;
};

export const politicas: PoliticasData = {
  chrome: {
    title: "Configuración · Políticas",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Políticas"
  },
  header: {
    breadcrumb: "Configuración / Políticas",
    title: "Políticas de RRHH",
    subtitle: "Reglas de vacaciones, permisos, horarios y descansos que aplica Mentra a todo el equipo.",
    actions: {
      secondary: "Historial de cambios",
      primary: "Nueva política"
    }
  },
  kpis: [
    {
      title: "Políticas activas",
      value: "18",
      detail: "3 actualizadas este mes",
      detailTone: "secondary"
    },
    {
      title: "Pendientes de firma",
      value: "5",
      detail: "2 colaboradores nuevos",
      detailTone: "warning"
    },
    {
      title: "Excepciones del mes",
      value: "3",
      detail: "Aprobadas por gerencia",
      detailTone: "info"
    },
    {
      title: "Cobertura de reglas",
      value: "92 %",
      detail: "Sobre el total de áreas",
      detailTone: "success"
    }
  ],
  tabs: ["Vacaciones", "Permisos", "Horarios", "Horas extra", "Descansos", "Aprobaciones"],
  activeTab: "Vacaciones",
  rules: {
    title: "Reglas de vacaciones",
    description: "6 reglas activas · se aplican a 17 colaboradores",
    // Widths of the export: `REGLA` grows into the 270px that the inner 736px leave.
    columns: [
      { label: "REGLA" },
      { label: "VALOR", width: 92 },
      { label: "ALCANCE", width: 118 },
      { label: "APROBACIÓN", width: 112 },
      { label: "ESTADO", width: 96 }
    ],
    rows: [
      {
        rule: "Días de vacaciones por año",
        value: "30 días",
        scope: "Todos",
        approval: "Gerencia",
        status: { label: "Activa", tone: "Positivo" }
      },
      {
        rule: "Antigüedad mínima para solicitar",
        value: "3 meses",
        scope: "Todos",
        approval: "Automática",
        status: { label: "Activa", tone: "Positivo" }
      },
      {
        rule: "Saldo negativo permitido",
        value: "−2 días",
        scope: "Jefaturas",
        approval: "RRHH",
        status: { label: "Activa", tone: "Positivo" }
      },
      {
        rule: "Ventana de solicitud",
        value: "15 días antes",
        scope: "Todos",
        approval: "Automática",
        status: { label: "Activa", tone: "Positivo" }
      },
      {
        rule: "Vacaciones en temporada alta",
        value: "Máx. 10 días",
        scope: "Salón y cocina",
        approval: "Gerencia",
        status: { label: "En revisión", tone: "Advertencia" }
      },
      {
        rule: "Acumulación máxima",
        value: "45 días",
        scope: "Todos",
        approval: "RRHH",
        // The only rule the frame draws switched off, on the recessed neutral badge.
        status: { label: "Inactiva", tone: "Neutro" }
      },
      {
        rule: "Permiso por matrimonio",
        value: "5 días",
        scope: "Todos",
        approval: "RRHH",
        status: { label: "Activa", tone: "Positivo" }
      },
      {
        rule: "Licencia por duelo",
        value: "8 días",
        scope: "Todos",
        approval: "RRHH",
        status: { label: "Activa", tone: "Positivo" }
      }
    ],
    footer: {
      note: "8 políticas configuradas · última actualización hoy 09:14",
      action: "Ver historial"
    }
  },
  compliance: {
    title: "Cumplimiento por política",
    description: "Porcentaje de colaboradores cubiertos por cada política.",
    // Fills transcribed as the export draws them inside the 340px track; the short
    // one (`Horas extra`, 13 de 17) is the only one painted in the warning tone.
    bars: [
      { label: "Vacaciones", covered: "17 de 17", fill: 340, tone: "success" },
      { label: "Permisos", covered: "15 de 17", fill: 299, tone: "success" },
      { label: "Horarios", covered: "17 de 17", fill: 340, tone: "success" },
      { label: "Horas extra", covered: "13 de 17", fill: 258, tone: "warning" },
      { label: "Descansos", covered: "16 de 17", fill: 320, tone: "success" }
    ]
  },
  exceptions: {
    title: "Excepciones recientes",
    rows: [
      {
        name: "María Sánchez",
        detail: "2 días extra por mudanza",
        stateTone: "success",
        stateLabel: "Aprobada"
      },
      {
        name: "Diego Rojas",
        detail: "Cambio de turno temporal",
        stateTone: "success",
        stateLabel: "Aprobada"
      },
      {
        name: "Paola Paredes",
        detail: "Reducción de jornada",
        stateTone: "warning",
        stateLabel: "Pendiente"
      }
    ]
  },
  legalNote: {
    title: "Las políticas aplican a toda la empresa",
    body: "Los cambios se reflejan en la siguiente nómina y en las solicitudes ya abiertas. Las excepciones requieren aprobación de gerencia."
  },
  history: {
    title: "Historial de versiones",
    description: "Quién cambió cada política y cuándo entró en vigor.",
    action: "Descargar registro",
    // Widths of the export: `CAMBIO` grows into the 654px that the inner 1120px leave.
    columns: [
      { label: "CAMBIO" },
      { label: "AUTOR", width: 150 },
      { label: "FECHA", width: 150 },
      { label: "ESTADO", width: 130 }
    ],
    rows: [
      {
        change: "Ventana de solicitud: 15 → 20 días",
        author: "Lucía Campos",
        date: "Hoy · 09:14",
        status: { label: "Vigente", tone: "Positivo" }
      },
      {
        change: "Vacaciones en temporada alta",
        author: "Jorge Ramírez",
        date: "Ayer · 16:40",
        status: { label: "En revisión", tone: "Advertencia" }
      }
    ]
  }
};
