// Fixture data for the `12 · Alertas` prototype screen. Every string is
// transcribed from frame 398114963:6138 of pdf4.fig, spelling and separators
// included (`Configuración · Alertas`, `94 % entregadas`, `Ayer · 18:30`). The frame
// is named `12 · Alertas` but its visible heading is the longer
// `Alertas y notificaciones` that lives in `Encabezado de página > Título > Título`.
import type { BadgeProps } from "../../stories/generated/Badge";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type AlertasChrome = {
  title: string;
  rangeLabel: string;
  userName: string;
  initials: string;
  activeNavItem: string;
};

/** Page heading block above the KPI row. */
export type AlertasHeader = {
  breadcrumb: string;
  title: string;
  subtitle: string;
  /** `Slot · Acciones`: the outlined test action and the primary save. */
  actions: {
    secondary: string;
    primary: string;
  };
};

/**
 * Tone of the semibold line under a KPI figure. This frame draws the neutral
 * secondary line of the three new alerts, the success one of the delivery rate, the
 * warning one of the unread share and the secondary one of the muted alerts.
 */
export type AlertasKpiTone = "secondary" | "success" | "warning";

/** One card of `Fila KPI`: title, figure and the semibold line under it. */
export type AlertasKpi = {
  title: string;
  value: string;
  detail: string;
  detailTone: AlertasKpiTone;
};

/** Tone of a badge of this frame, as the library spells it. */
export type BadgeTone = NonNullable<BadgeProps["tone"]>;

/**
 * The three delivery channels of `Encabezado tabla`, in export order. The alert rule
 * table draws one switch per channel under the `APP`, `CORREO` and `SMS` headers.
 */
export type AlertasChannelKey = "app" | "correo" | "sms";

/** One column of an `Encabezado tabla`: its label and its width in the export. */
export type AlertasColumn = {
  label: string;
  /** Absent on the single column that grows to fill the row. */
  width?: number;
};

/**
 * One `Alerta · <nombre>` row of `Reglas de alerta`: the name over its explanation
 * and the on/off state of each channel, keyed as the table headers spell it.
 */
export type AlertasRule = {
  name: string;
  detail: string;
  channels: Record<AlertasChannelKey, boolean>;
};

/** `Columna alertas`: the 768px rule table with its header block and its footer note. */
export type AlertasRules = {
  title: string;
  description: string;
  /** Brand link of the header block. */
  action: string;
  columns: AlertasColumn[];
  rules: AlertasRule[];
  footer: string;
};

/** One `Canal · <nombre>` row of `Panel · Canales`: name, hint and its state badge. */
export type AlertasChannel = {
  name: string;
  detail: string;
  status: { label: string; tone: BadgeTone };
};

/** `Panel · Canales`: the three configured channels and the state of each one. */
export type AlertasChannelsPanel = {
  title: string;
  channels: AlertasChannel[];
};

/** `Panel · Silencio`: the quiet-hours switch on the recessed row. */
export type AlertasQuietPanel = {
  title: string;
  description: string;
  row: { title: string; detail: string; enabled: boolean };
};

/** `Panel · Nota`: the info card that closes the lateral column. */
export type AlertasNotePanel = {
  title: string;
  body: string;
};

/** One `Envío · <alerta>` row of the recent-sends table, in export order. */
export type AlertasSend = {
  name: string;
  recipients: string;
  channel: string;
  /** Relative or short date, e.g. `Hoy · 07:02` or `12/03 · 20:00`. */
  date: string;
  status: { label: string; tone: BadgeTone };
};

/** `Panel · Envíos recientes`: full-width card under the two columns. */
export type AlertasSendsPanel = {
  title: string;
  description: string;
  action: string;
  columns: AlertasColumn[];
  rows: AlertasSend[];
};

/** Everything the screen renders, so a story can replace any region by prop. */
export type AlertasData = {
  chrome: AlertasChrome;
  header: AlertasHeader;
  kpis: AlertasKpi[];
  rules: AlertasRules;
  channels: AlertasChannelsPanel;
  quiet: AlertasQuietPanel;
  note: AlertasNotePanel;
  sends: AlertasSendsPanel;
};

export const alertas: AlertasData = {
  chrome: {
    title: "Configuración · Alertas",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Alertas"
  },
  header: {
    breadcrumb: "Configuración / Alertas",
    title: "Alertas y notificaciones",
    subtitle: "Elige qué avisos recibe cada rol y por qué canal se envían.",
    actions: {
      secondary: "Probar alerta",
      primary: "Guardar"
    }
  },
  kpis: [
    {
      title: "Alertas activas",
      value: "14",
      detail: "3 nuevas esta semana",
      detailTone: "secondary"
    },
    {
      title: "Enviadas este mes",
      value: "248",
      detail: "94 % entregadas",
      detailTone: "success"
    },
    {
      title: "Sin leer",
      value: "11",
      detail: "Personal de salón",
      detailTone: "warning"
    },
    {
      title: "Silenciadas",
      value: "2",
      detail: "Hasta el 30/04",
      detailTone: "secondary"
    }
  ],
  rules: {
    title: "Reglas de alerta",
    description: "14 alertas · define el canal de cada aviso.",
    action: "Añadir regla",
    // The growing `ALERTA` column plus the three 80px channel columns of the export.
    columns: [
      { label: "ALERTA" },
      { label: "APP", width: 80 },
      { label: "CORREO", width: 80 },
      { label: "SMS", width: 80 }
    ],
    // The six rules of the export, with the switch the frame draws on or off for
    // each channel. Only `Horas extra pendientes` has all three, and only
    // `Planilla cerrada` keeps the app channel off.
    rules: [
      {
        name: "Turno sin cubrir",
        detail: "La próxima semana",
        channels: { app: true, correo: true, sms: false }
      },
      {
        name: "Solicitud de vacaciones",
        detail: "Pendiente de tu aprobación",
        channels: { app: true, correo: true, sms: false }
      },
      {
        name: "Tardanza registrada",
        detail: "Más de 10 minutos",
        channels: { app: true, correo: false, sms: false }
      },
      {
        name: "Documento por vencer",
        detail: "Contratos e identificaciones",
        channels: { app: true, correo: true, sms: false }
      },
      {
        name: "Horas extra pendientes",
        detail: "Cierre de semana",
        channels: { app: true, correo: true, sms: true }
      },
      {
        name: "Planilla cerrada",
        detail: "Resumen mensual",
        channels: { app: false, correo: true, sms: false }
      }
    ],
    footer: "Los cambios se aplican a las alertas nuevas."
  },
  channels: {
    title: "Canales configurados",
    // App and mail are active; the SMS channel has spent its quota.
    channels: [
      { name: "App Mentra", detail: "Push al móvil", status: { label: "Activo", tone: "Positivo" } },
      { name: "Correo electrónico", detail: "rrhh@mentra.pe", status: { label: "Activo", tone: "Positivo" } },
      { name: "SMS", detail: "Solo para urgencias", status: { label: "Límite alcanzado", tone: "Advertencia" } }
    ]
  },
  quiet: {
    title: "No molestar",
    description: "Silencia las notificaciones fuera del horario laboral.",
    row: { title: "De 22:00 a 07:00", detail: "Excepto alertas críticas", enabled: true }
  },
  note: {
    title: "Las alertas críticas no se pueden silenciar",
    body: "Turnos sin cubrir y documentos vencidos se envían siempre por app y correo, sin importar el horario."
  },
  sends: {
    title: "Últimos envíos",
    description: "Historial de alertas enviadas al equipo.",
    action: "Ver todos",
    // The growing `ALERTA` column plus the four fixed ones of the export; their
    // 110 + 90 + 90 + 94 add up to the 384px the rows keep on the right.
    columns: [
      { label: "ALERTA" },
      { label: "DESTINATARIOS", width: 110 },
      { label: "CANAL", width: 90 },
      { label: "FECHA", width: 90 },
      { label: "ESTADO", width: 94 }
    ],
    // The four deliveries of the export, in its order: two delivered, one read and
    // one failed.
    rows: [
      {
        name: "Turno sin cubrir · Sábado",
        recipients: "6 personas",
        channel: "App",
        date: "Hoy · 07:02",
        status: { label: "Entregada", tone: "Positivo" }
      },
      {
        name: "Documento por vencer",
        recipients: "3 personas",
        channel: "Correo",
        date: "Ayer · 18:30",
        status: { label: "Entregada", tone: "Positivo" }
      },
      {
        name: "Solicitud de vacaciones",
        recipients: "1 persona",
        channel: "App",
        date: "Ayer · 09:15",
        status: { label: "Leída", tone: "Informativo" }
      },
      {
        name: "Horas extra pendientes",
        recipients: "4 personas",
        channel: "SMS",
        date: "12/03 · 20:00",
        status: { label: "Fallida", tone: "Negativo" }
      }
    ]
  }
};
