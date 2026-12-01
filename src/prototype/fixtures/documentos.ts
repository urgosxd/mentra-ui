// Fixture data for the `10 · Documentos` prototype screen. Every string is
// transcribed from frame 398114963:5106 of pdf4.fig, spelling and separators
// included (`Configuración · Documentos`, `48 documentos · 7 pendientes de firma`,
// `44 de 48 documentos al día · subió 6 pts este mes`). The frame is named
// `10 · Documentos` but its visible heading is the longer
// `Documentos y cumplimiento` that lives in `Encabezado de página > Título > Título`.
import type { BadgeProps } from "../../stories/generated/Badge";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type DocumentosChrome = {
  title: string;
  rangeLabel: string;
  userName: string;
  initials: string;
  activeNavItem: string;
};

/** Page heading block above the KPI row. */
export type DocumentosHeader = {
  breadcrumb: string;
  title: string;
  subtitle: string;
  /** `Slot · Acciones`: the outlined templates shortcut and the primary upload. */
  actions: {
    secondary: string;
    primary: string;
  };
};

/**
 * Tone of the semibold line under a KPI figure. This frame draws the success line of
 * the current documents, the warning one of the two pending groups and the danger one
 * of the collaborators without DNI; it draws no neutral one.
 */
export type DocumentosKpiTone = "success" | "warning" | "danger";

/** One card of `Fila KPI`: title, figure and the semibold line under it. */
export type DocumentosKpi = {
  title: string;
  value: string;
  detail: string;
  detailTone: DocumentosKpiTone;
};

/** Tone of a badge of this frame, as the library spells it. */
export type BadgeTone = NonNullable<BadgeProps["tone"]>;

/** `Insignia · <estado>`: the state of a document or the weight of a template. */
export type DocumentosStatus = {
  label: string;
  tone: BadgeTone;
};

/** One column of the document table: its label and its fixed width in the export. */
export type DocumentosColumn = {
  label: string;
  /** Absent on the single column that grows to fill the row. */
  width?: number;
};

/** One `Fila · <documento>` of the repository table, in export order. */
export type DocumentosRow = {
  /** `DOCUMENTO` column, e.g. `Contrato indefinido`; three rows repeat it. */
  document: string;
  /** `COLABORADOR` column, e.g. `Lucía Campos`. */
  collaborator: string;
  /** `VENCE` column: a date, `Sin vencimiento` or the `—` of the missing one. */
  expires: string;
  status: DocumentosStatus;
};

/** `Columna documentos`: the repository card with its filters, table and footer. */
export type DocumentosRepository = {
  title: string;
  description: string;
  /** Brand link of the header block. */
  action: string;
  /** `Filtros`: the four categories the frame draws as tabs. */
  tabs: string[];
  /** Label of the tab the export paints with its indicator. */
  activeTab: string;
  columns: DocumentosColumn[];
  rows: DocumentosRow[];
  footer: {
    note: string;
    action: string;
  };
};

/** `Panel · Cumplimiento documental`: the percentage and its single meter. */
export type DocumentosCompliance = {
  title: string;
  description: string;
  /** The 32px figure, e.g. `92%`. */
  value: string;
  /** Fill width in px inside the 340px track, as the export draws it. */
  fill: number;
  note: string;
};

/** One `Firma · <colaborador>`: the name over the document awaiting signature. */
export type DocumentosSignature = {
  name: string;
  /** Document the person has to sign. */
  document: string;
  /** The export warns on two of them and flags the renewal in the danger tone. */
  tone: "warning" | "danger";
};

/** `Panel · Firmas pendientes`. */
export type DocumentosSignatures = {
  title: string;
  signatures: DocumentosSignature[];
};

/** `Panel · Nota`: the info card that closes the lateral column. */
export type DocumentosNote = {
  title: string;
  body: string;
};

/** One `Plantilla · <nombre>` tile of `Grid plantillas`. */
export type DocumentosTemplate = {
  name: string;
  /** `Insignia · Obligatorio` or `Insignia · Opcional`. */
  requirement: DocumentosStatus;
  description: string;
};

/** `Panel · Plantillas de documentos`. */
export type DocumentosTemplates = {
  title: string;
  description: string;
  /** Brand link of the header block. */
  action: string;
  cards: DocumentosTemplate[];
};

/** Everything the screen renders, so a story can replace any region by prop. */
export type DocumentosData = {
  chrome: DocumentosChrome;
  header: DocumentosHeader;
  kpis: DocumentosKpi[];
  repository: DocumentosRepository;
  compliance: DocumentosCompliance;
  signatures: DocumentosSignatures;
  note: DocumentosNote;
  templates: DocumentosTemplates;
};

export const documentos: DocumentosData = {
  chrome: {
    title: "Configuración · Documentos",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Documentos"
  },
  header: {
    breadcrumb: "Configuración / Documentos",
    title: "Documentos y cumplimiento",
    subtitle: "Contratos, documentos legales y firmas pendientes de todo el equipo.",
    actions: {
      secondary: "Plantillas",
      primary: "Subir documento"
    }
  },
  kpis: [
    {
      title: "Documentos vigentes",
      value: "128",
      detail: "De 142 registrados",
      detailTone: "success"
    },
    {
      title: "Pendientes de firma",
      value: "7",
      detail: "3 vencen esta semana",
      detailTone: "warning"
    },
    {
      title: "Contratos por vencer",
      value: "4",
      detail: "Próximos 30 días",
      detailTone: "warning"
    },
    {
      title: "Sin DNI registrado",
      value: "2",
      detail: "Bloquean la planilla",
      detailTone: "danger"
    }
  ],
  repository: {
    title: "Repositorio del equipo",
    description: "48 documentos · 7 pendientes de firma",
    action: "Ver carpetas",
    tabs: ["Todos", "Contratos", "Legales", "Capacitación"],
    activeTab: "Todos",
    // The growing `DOCUMENTO` column plus the three fixed ones of the export. Their
    // 118 + 108 + 150 add up to the 376px the rows keep on the right.
    columns: [{ label: "DOCUMENTO" }, { label: "COLABORADOR", width: 118 }, { label: "VENCE", width: 108 }, { label: "ESTADO", width: 150 }],
    // The seven rows of the export, in its order. `Contrato indefinido` repeats three
    // times and is the only document signed and pending at once.
    rows: [
      {
        document: "Contrato indefinido",
        collaborator: "Lucía Campos",
        expires: "Sin vencimiento",
        status: { label: "Firmado", tone: "Positivo" }
      },
      {
        document: "Contrato indefinido",
        collaborator: "Diego Rojas",
        expires: "Sin vencimiento",
        status: { label: "Firmado", tone: "Positivo" }
      },
      {
        document: "Certificado de trabajo",
        collaborator: "María Sánchez",
        expires: "30/06/2025",
        status: { label: "Pendiente de firma", tone: "Advertencia" }
      },
      {
        document: "Contrato temporal",
        collaborator: "Paola Paredes",
        expires: "15/04/2025",
        status: { label: "Por vencer", tone: "Advertencia" }
      },
      {
        document: "Ficha de datos personales",
        collaborator: "Renzo Huamán",
        // The one collaborator the export draws without an expiry date.
        expires: "—",
        status: { label: "Incompleto", tone: "Negativo" }
      },
      {
        document: "Constancia de capacitación",
        collaborator: "Jorge Ramírez",
        expires: "31/12/2025",
        status: { label: "Firmado", tone: "Positivo" }
      },
      {
        document: "Contrato indefinido",
        collaborator: "Sofía Delgado",
        expires: "Sin vencimiento",
        status: { label: "Pendiente de firma", tone: "Advertencia" }
      }
    ],
    footer: {
      note: "Mostrando 7 de 48 documentos",
      action: "Página 1 de 7"
    }
  },
  compliance: {
    title: "Cumplimiento documental",
    description: "Documentos obligatorios por colaborador.",
    value: "92%",
    // The export fills 313px of the 340px track, the 92% of the figure.
    fill: 313,
    note: "44 de 48 documentos al día · subió 6 pts este mes"
  },
  signatures: {
    title: "Firmas pendientes",
    signatures: [
      { name: "María Sánchez", document: "Certificado de trabajo", tone: "warning" },
      { name: "Sofía Delgado", document: "Contrato indefinido", tone: "warning" },
      // The only renewal of the list, drawn in the danger tone.
      { name: "Paola Paredes", document: "Renovación de contrato", tone: "danger" }
    ]
  },
  note: {
    title: "Los documentos vencidos bloquean la planilla",
    body: "Mentra no incluye en la nómina a colaboradores con contrato vencido o ficha incompleta."
  },
  templates: {
    title: "Plantillas reutilizables",
    description: "Modelos legales listos para asignar a un colaborador.",
    action: "Editar plantillas",
    cards: [
      {
        name: "Contrato indefinido",
        requirement: { label: "Obligatorio", tone: "Informativo" },
        description: "Modelo base con cláusulas de confidencialidad."
      },
      {
        name: "Contrato temporal",
        // The only optional template of the grid.
        requirement: { label: "Opcional", tone: "Neutro" },
        description: "Para cubrir picos de demanda y reemplazos."
      },
      {
        name: "Ficha de datos personales",
        requirement: { label: "Obligatorio", tone: "Informativo" },
        description: "DNI, domicilio y contacto de emergencia."
      },
      {
        name: "Política de seguridad",
        requirement: { label: "Obligatorio", tone: "Informativo" },
        description: "Entrega de EPP y protocolo ante accidentes."
      }
    ]
  }
};
