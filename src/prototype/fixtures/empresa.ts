// Fixture data for the `11 · Empresa` prototype screen. Every string is
// transcribed from frame 398114963:5661 of pdf4.fig, spelling and separators
// included (`Configuración · Empresa`, `2 locales activos · el personal se asigna
// por local.`, `Lucía Campos · Hoy · 08:40`). The frame is named `11 · Empresa` but
// its visible heading is the longer `Datos de la empresa` that lives in
// `Encabezado de página > Título > Título`.
import type { BadgeProps } from "../../stories/generated/Badge";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type EmpresaChrome = {
  title: string;
  rangeLabel: string;
  userName: string;
  initials: string;
  activeNavItem: string;
};

/** Page heading block above the KPI row. */
export type EmpresaHeader = {
  breadcrumb: string;
  title: string;
  subtitle: string;
  /** `Slot · Acciones`: the outlined discard and the primary save. */
  actions: {
    secondary: string;
    primary: string;
  };
};

/**
 * Tone of the semibold line under a KPI figure. This frame draws the success line of
 * the new location, the neutral secondary one of the payroll share, the info one of
 * the documentation delta and the warning one of the contracts about to expire.
 */
export type EmpresaKpiTone = "secondary" | "success" | "info" | "warning";

/** One card of `Fila KPI`: title, figure and the semibold line under it. */
export type EmpresaKpi = {
  title: string;
  value: string;
  detail: string;
  detailTone: EmpresaKpiTone;
};

/** Tone of a badge of this frame, as the library spells it. */
export type BadgeTone = NonNullable<BadgeProps["tone"]>;

/**
 * One `Campo · <nombre>`: the 12px label over the 36px input that shows the stored
 * value. The export draws every input of this frame with the secondary text tone,
 * because none of them is focused.
 */
export type EmpresaField = {
  label: string;
  value: string;
};

/**
 * `Panel · Identidad fiscal` and `Panel · Parámetros de planilla` share the same
 * shape: a title, its explanation and a two-per-row grid of 362px fields.
 */
export type EmpresaFieldPanel = {
  title: string;
  description: string;
  fields: EmpresaField[];
};

/** One column of the `Panel · Locales` table: its label and its width in the export. */
export type EmpresaLocationColumn = {
  label: string;
  /** Absent on the single column that grows to fill the row. */
  width?: number;
};

/** One `Local · <nombre>` row of the locations table, in export order. */
export type EmpresaLocation = {
  name: string;
  address: string;
  /** `COLABORADORES` column: the headcount of the location, as the export prints it. */
  headcount: string;
  status: { label: string; tone: BadgeTone };
  /**
   * `Local · Barranco` is the row the export shrinks to 11.5px over 11px; the second
   * one keeps the 12px of the panel. Both still close at the same 52px height.
   */
  dense?: boolean;
};

/** `Panel · Locales`: the header block, the table and its two rows. */
export type EmpresaLocations = {
  title: string;
  description: string;
  /** Brand link of the header block. */
  action: string;
  columns: EmpresaLocationColumn[];
  rows: EmpresaLocation[];
};

/** `Panel · Marca`: the drop zone with the monogram tile and the format hint. */
export type EmpresaBrand = {
  title: string;
  description: string;
  /** Letter drawn inside the 44px tile, the same one the sidebar uses. */
  monogram: string;
  hint: string;
};

/** `Panel · Nota`: the info card that closes the lateral column. */
export type EmpresaNote = {
  title: string;
  body: string;
};

/** One `Cambio · <punto>` tile: what changed and the author line under it. */
export type EmpresaChange = {
  title: string;
  /** Author and date, e.g. `Lucía Campos · 12/03/2025`. */
  meta: string;
};

/** `Panel · Historial de cambios`: full-width card under the two columns. */
export type EmpresaHistory = {
  title: string;
  description: string;
  action: string;
  changes: EmpresaChange[];
};

/** Everything the screen renders, so a story can replace any region by prop. */
export type EmpresaData = {
  chrome: EmpresaChrome;
  header: EmpresaHeader;
  kpis: EmpresaKpi[];
  identity: EmpresaFieldPanel;
  locations: EmpresaLocations;
  payroll: EmpresaFieldPanel;
  brand: EmpresaBrand;
  note: EmpresaNote;
  contact: EmpresaFieldPanel;
  history: EmpresaHistory;
};

export const empresa: EmpresaData = {
  chrome: {
    title: "Configuración · Empresa",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Empresa"
  },
  header: {
    breadcrumb: "Configuración / Empresa",
    title: "Datos de la empresa",
    subtitle: "Información tributaria, locales y parámetros que Mentra usa en planillas y reportes.",
    actions: {
      secondary: "Descartar",
      primary: "Guardar cambios"
    }
  },
  kpis: [
    {
      title: "Locales activos",
      value: "4",
      detail: "▲ 1 nuevo este año",
      detailTone: "success"
    },
    {
      title: "Colaboradores en planilla",
      value: "12",
      detail: "70,6 % del total",
      detailTone: "secondary"
    },
    {
      title: "Documentación al día",
      value: "82,4 %",
      detail: "▲ 12,4 pts vs. trimestre",
      detailTone: "info"
    },
    {
      title: "Contratos por vencer",
      value: "2",
      detail: "Revisar antes del 31/03",
      detailTone: "warning"
    }
  ],
  identity: {
    title: "Identidad fiscal",
    description: "Estos datos aparecen en contratos, boletas y planillas.",
    fields: [
      { label: "Razón social", value: "Mentra Restaurante S.A.C." },
      { label: "RUC", value: "20601234567" },
      { label: "Nombre comercial", value: "Mentra" },
      { label: "Régimen tributario", value: "Régimen general" },
      { label: "Partida registral", value: "11023456" },
      { label: "Domicilio fiscal", value: "Av. Larco 123, Miraflores" }
    ]
  },
  locations: {
    title: "Locales",
    description: "2 locales activos · el personal se asigna por local.",
    action: "Añadir local",
    // The growing `LOCAL` column plus the three fixed ones of the export. Their
    // 200 + 110 + 90 add up to the 400px the rows keep on the right.
    columns: [
      { label: "LOCAL" },
      { label: "DIRECCIÓN", width: 200 },
      { label: "COLABORADORES", width: 110 },
      { label: "ESTADO", width: 90 }
    ],
    // The two locations of the export, in its order. Both are active.
    rows: [
      {
        name: "Barranco",
        address: "Av. Grau 245, Barranco",
        headcount: "11",
        status: { label: "Activo", tone: "Positivo" },
        // The only row the export draws at 11.5px over 11px.
        dense: true
      },
      {
        name: "Miraflores",
        address: "Calle Berlín 320, Miraflores",
        headcount: "6",
        status: { label: "Activo", tone: "Positivo" }
      }
    ]
  },
  payroll: {
    title: "Parámetros de planilla",
    description: "Se usan para calcular horas extra, descuentos y aportes.",
    fields: [
      { label: "Moneda", value: "Soles (S/)" },
      { label: "Zona horaria", value: "GMT-5 · Lima" },
      { label: "Inicio de semana", value: "Lunes" },
      { label: "Cierre de planilla", value: "25 de cada mes" }
    ]
  },
  brand: {
    title: "Logo de la empresa",
    description: "Aparece en el sidebar y en los PDF exportados.",
    monogram: "M",
    hint: "PNG o SVG · máx. 2 MB"
  },
  note: {
    title: "Cambiar el RUC exige validación",
    body: "Si modificas el RUC o la razón social, Mentra pide adjuntar la ficha RUC vigente antes de guardar."
  },
  contact: {
    title: "Contacto de RRHH",
    description: "Recibe avisos de planilla y solicitudes.",
    fields: [
      { label: "Responsable", value: "Lucía Campos" },
      { label: "Correo", value: "rrhh@mentra.pe" }
    ]
  },
  history: {
    title: "Últimos cambios",
    description: "Quién modificó los datos de la empresa y cuándo.",
    action: "Ver registro completo",
    changes: [
      { title: "Razón social actualizada", meta: "Lucía Campos · Hoy · 08:40" },
      { title: "RUC validado con ficha SUNAT", meta: "Lucía Campos · 12/03/2025" },
      { title: "Local de Miraflores añadido", meta: "Jorge Ramírez · 28/02/2025" }
    ]
  }
};
