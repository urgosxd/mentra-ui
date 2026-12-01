// Fixture data for the `09 · Áreas` prototype screen. Every string is transcribed
// from frame 398114963:4323 of pdf4.fig, spelling and separators included
// (`Configuración · Áreas`, `6 áreas · 17 colaboradores asignados`, `4.2%` with a
// point and `—` as the initials of the unassigned area). The frame is named
// `09 · Áreas` but its visible heading is the longer `Áreas y equipos` that lives in
// `Encabezado de página > Título > Título`.
import type { BadgeProps } from "../../stories/generated/Badge";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type AreasChrome = {
  title: string;
  rangeLabel: string;
  userName: string;
  initials: string;
  activeNavItem: string;
};

/** Page heading block above the KPI row. */
export type AreasHeader = {
  breadcrumb: string;
  title: string;
  subtitle: string;
  /** `Slot · Acciones`: the outlined import shortcut and the primary creation action. */
  actions: {
    secondary: string;
    primary: string;
  };
};

/**
 * Tone of the semibold line under a KPI figure. This frame uses three of them: the
 * neutral one of the counts, success for the headcount and warning for the rotation.
 */
export type AreasKpiTone = "secondary" | "success" | "warning";

/** One card of `Fila KPI`: title, figure and the semibold line under it. */
export type AreasKpi = {
  title: string;
  value: string;
  detail: string;
  detailTone: AreasKpiTone;
};

/** Tone of a badge of this frame, as the library spells it. */
export type BadgeTone = NonNullable<BadgeProps["tone"]>;

/** `Insignia · <estado>`: the state of an area or of an owner. */
export type AreasStatus = {
  label: string;
  tone: BadgeTone;
};

/** One `Área · <nombre>` tile of `Grid áreas`. */
export type AreasAreaCard = {
  name: string;
  status: AreasStatus;
  description: string;
  initials: string;
  /** Name of the responsible the tile draws in its footer. */
  owner: string;
  /** Headcount of the tile, e.g. `6 pers.`. */
  headcount: string;
  /**
   * The export sets the copy of `Área · Barra` at 10.5px, because its description
   * and its owner line only fit the 334px inner width at that size. Only that tile
   * carries the flag.
   */
  compact?: boolean;
};

/** `Columna áreas`: the tile grid with its header block and its footer line. */
export type AreasAreasPanel = {
  title: string;
  description: string;
  action: string;
  cards: AreasAreaCard[];
  footer: {
    note: string;
    action: string;
  };
};

/** Tone of a distribution fill: the export warns on the two thinnest areas. */
export type DistributionTone = "success" | "warning";

/** One `Barra · <área>` of `Panel · Distribución de personal`. */
export type DistributionBar = {
  label: string;
  /** Headcount of the area, e.g. `6`. */
  count: string;
  /** Fill width in px inside the 340px track, as the export draws it. */
  fill: number;
  tone: DistributionTone;
};

/** `Panel · Distribución de personal`. */
export type DistributionPanel = {
  title: string;
  description: string;
  bars: DistributionBar[];
};

/** One `Aviso · <punto>` of `Panel · Puntos de atención`. */
export type CoverageNotice = {
  title: string;
  body: string;
  /** The export paints the unresolved one on the warning surface. */
  tone: "warning" | "neutral";
  /**
   * The export shrinks the third notice to 10.5px over 10px so its two lines fit
   * the 320px inner width. Only that notice carries the flag.
   */
  compact?: boolean;
};

/** `Panel · Puntos de atención`. */
export type CoveragePanel = {
  title: string;
  notices: CoverageNotice[];
};

/** One `Resp · <responsable>` tile of `Grid responsables`. */
export type AreasOwnerCard = {
  name: string;
  /** Area the person answers for. */
  area: string;
  initials: string;
  status: AreasStatus;
};

/** `Panel · Responsables por área`. */
export type AreasOwnersPanel = {
  title: string;
  description: string;
  action: string;
  owners: AreasOwnerCard[];
};

/** Everything the screen renders, so a story can replace any region by prop. */
export type AreasData = {
  chrome: AreasChrome;
  header: AreasHeader;
  kpis: AreasKpi[];
  areas: AreasAreasPanel;
  distribution: DistributionPanel;
  coverage: CoveragePanel;
  owners: AreasOwnersPanel;
};

export const areas: AreasData = {
  chrome: {
    title: "Configuración · Áreas",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Áreas"
  },
  header: {
    breadcrumb: "Configuración / Áreas",
    title: "Áreas y equipos",
    subtitle: "Organiza el restaurante en áreas operativas y define quién responde por cada una.",
    actions: {
      secondary: "Importar organigrama",
      primary: "Nueva área"
    }
  },
  kpis: [
    {
      title: "Áreas activas",
      value: "6",
      detail: "Dos sin responsable",
      detailTone: "secondary"
    },
    {
      title: "Colaboradores asignados",
      value: "17",
      detail: "En 6 áreas",
      detailTone: "success"
    },
    {
      title: "Responsables",
      value: "5",
      detail: "Uno por área",
      detailTone: "secondary"
    },
    {
      title: "Rotación 90 días",
      value: "4.2%",
      detail: "Cocina concentra el 60%",
      detailTone: "warning"
    }
  ],
  areas: {
    title: "Áreas del restaurante",
    description: "6 áreas · 17 colaboradores asignados",
    action: "Editar orden",
    // The six tiles in export order; only `Barra` is set at the smaller size the
    // frame uses to keep its longer copy on one line.
    cards: [
      {
        name: "Salón",
        status: { label: "Activa", tone: "Positivo" },
        description: "Servicio en sala, reservas y atención al cliente.",
        initials: "LC",
        owner: "Lucía Campos",
        headcount: "6 pers."
      },
      {
        name: "Cocina",
        status: { label: "Activa", tone: "Positivo" },
        description: "Preparación, mise en place y control de food cost.",
        initials: "DR",
        owner: "Diego Rojas",
        headcount: "5 pers."
      },
      {
        name: "Barra",
        status: { label: "Activa", tone: "Positivo" },
        description: "Coctelería, cafetería y control de inventario de barra.",
        initials: "PP",
        owner: "Paola Paredes",
        headcount: "2 pers.",
        compact: true
      },
      {
        name: "Caja",
        status: { label: "Activa", tone: "Positivo" },
        description: "Cobros, arqueos y cierre de turno.",
        initials: "JR",
        owner: "Jorge Ramírez",
        headcount: "1 pers."
      },
      {
        name: "Almacén",
        status: { label: "Activa", tone: "Positivo" },
        description: "Recepción de mercadería, inventarios y mermas.",
        initials: "MS",
        owner: "María Sánchez",
        headcount: "2 pers."
      },
      {
        name: "Limpieza",
        // The one area the frame draws without a responsible.
        status: { label: "Sin responsable", tone: "Advertencia" },
        description: "Aseo de sala, baños y áreas comunes.",
        initials: "RH",
        owner: "Renzo Huamán",
        headcount: "1 pers."
      }
    ],
    footer: {
      note: "Las áreas definen horarios, políticas y reportes por equipo.",
      action: "Ver organigrama"
    }
  },
  distribution: {
    title: "Distribución de personal",
    description: "17 colaboradores repartidos en 6 áreas.",
    // Fills transcribed as the export draws them inside the 340px track; the two
    // single-person areas are the ones painted in the warning tone.
    bars: [
      { label: "Salón", count: "6", fill: 340, tone: "success" },
      { label: "Cocina", count: "5", fill: 282, tone: "success" },
      { label: "Barra", count: "2", fill: 112, tone: "success" },
      { label: "Almacén", count: "2", fill: 112, tone: "success" },
      { label: "Caja", count: "1", fill: 58, tone: "warning" },
      { label: "Limpieza", count: "1", fill: 58, tone: "warning" }
    ]
  },
  coverage: {
    title: "Puntos de atención",
    notices: [
      {
        title: "Limpieza sin responsable asignado",
        body: "Asigna un encargado para cerrar el turno.",
        tone: "warning"
      },
      {
        title: "Cocina con 2 vacantes abiertas",
        body: "La carga cubre el 80% de la demanda.",
        tone: "neutral"
      },
      {
        title: "Barra con responsable interino",
        body: "Paola Paredes cubre hasta el 30/04.",
        tone: "neutral",
        compact: true
      }
    ]
  },
  owners: {
    title: "Responsables por área",
    description: "Quién responde por cada área y desde cuándo.",
    action: "Asignar responsable",
    owners: [
      { name: "Lucía Campos", area: "Salón", initials: "LC", status: { label: "Completo", tone: "Positivo" } },
      { name: "Diego Rojas", area: "Cocina", initials: "DR", status: { label: "Completo", tone: "Positivo" } },
      // The interim owner is the only warning badge of this grid.
      { name: "Paola Paredes", area: "Barra", initials: "PP", status: { label: "Interino", tone: "Advertencia" } },
      { name: "Jorge Ramírez", area: "Caja", initials: "JR", status: { label: "Completo", tone: "Positivo" } },
      { name: "María Sánchez", area: "Almacén", initials: "MS", status: { label: "Completo", tone: "Positivo" } },
      { name: "Sin asignar", area: "Limpieza", initials: "—", status: { label: "Vacante", tone: "Negativo" } }
    ]
  }
};
