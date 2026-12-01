// Fixture data for the `06 · Apariencia` prototype screen. Every string is
// transcribed from frame 398114963:680 of pdf4.fig, spelling and separators included
// (`Configuración · Apariencia`, `GMT-5 · Lima`, `Con tecnología de`). The frame is
// the only one of the eight that is 1203px tall: it draws no KPI row and no tabs
// bar, just four settings panels over two columns, one preview panel and a save bar.
import type { BadgeProps } from "../../stories/generated/Badge";
import type { DashboardChrome } from "./indicadores";

/** Chrome of the shared layout, forwarded verbatim to `DashboardLayout`. */
export type { DashboardChrome };

/** Tone of the four state badges of the preview panel. */
export type PreviewBadgeTone = NonNullable<BadgeProps["tone"]>;

/** Page heading block above the settings columns. */
export type AparienciaHeader = {
  breadcrumb: string;
  title: string;
  subtitle: string;
};

/** One selectable cell of a `Segmentado` track. */
export type SegmentOption = {
  label: string;
  selected?: boolean;
};

/** Accent circle of the `Color de acento` row; the selection draws the 2px ring. */
export type AccentSwatch = {
  name: string;
  selected?: boolean;
};

/**
 * Right-hand control of a settings row. The export draws five of them: a switch,
 * a segmented track, a dialect of that track with a single fixed cell (`12 px`),
 * a 150px select and the four accent circles.
 */
export type AparienciaControl =
  | { kind: "switch"; label: string; on: boolean }
  | { kind: "segmented"; options: SegmentOption[] }
  | { kind: "static"; value: string }
  | { kind: "select"; label: string; value: string; options: string[] }
  | { kind: "swatches"; swatches: AccentSwatch[] };

/** One `Fila` of a settings panel: label, muted hint and the control on the right. */
export type AparienciaRow = {
  label: string;
  hint: string;
  control: AparienciaControl;
};

/** `Panel · <módulo>`: 65px header over 56px rows, hairline between them. */
export type AparienciaPanel = {
  title: string;
  description: string;
  rows: AparienciaRow[];
};

/** `Panel · Vista previa`: the example card and the type ladder of the export. */
export type AparienciaPreview = {
  title: string;
  description: string;
  note: string;
  card: {
    initials: string;
    name: string;
    role: string;
    badge: string;
    body: string;
    actions: { secondary: string; primary: string };
  };
  types: {
    title: string;
    subtitle: string;
    body: string;
    meta: string;
  };
  states: { label: string; tone: PreviewBadgeTone }[];
};

/** `Barra guardar`: the account-wide note and its two actions. */
export type AparienciaSaveBar = {
  note: string;
  actions: { secondary: string; primary: string };
};

export type AparienciaData = {
  chrome: DashboardChrome;
  header: AparienciaHeader;
  /** `Columna izquierda`: typography, theme, density and the help toggles. */
  left: AparienciaPanel[];
  /** `Columna derecha`: language/region and the device preferences. */
  right: AparienciaPanel[];
  preview: AparienciaPreview;
  saveBar: AparienciaSaveBar;
};

/** Data of frame 398114963:680, region by region, in export order. */
export const apariencia: AparienciaData = {
  chrome: {
    title: "Configuración · Apariencia",
    rangeLabel: "1 – 31 Mar 2025",
    userName: "Gerencia",
    initials: "LC",
    activeNavItem: "Apariencia",
  },
  header: {
    breadcrumb: "Configuración / Apariencia",
    title: "Apariencia",
    subtitle: "Define el tema, la densidad y el formato regional de la interfaz.",
  },
  left: [
    {
      title: "Tipografía",
      description: "Inter se usa en toda la app. El tamaño base afecta tablas y formularios.",
      rows: [
        {
          label: "Tamaño base",
          hint: "El tamaño base de la app es 12 px; los ejes de gráfico son la única excepción.",
          // The export frames a `Segmentado` with one cell and never paints it as
          // selected: the base size is fixed, so the cell is read-only.
          control: { kind: "static", value: "12 px" },
        },
        {
          label: "Números tabulares",
          hint: "Alinea cifras en columnas de sueldos y horas.",
          control: { kind: "switch", label: "Números tabulares", on: true },
        },
      ],
    },
    {
      title: "Tema",
      description: "Elige cómo se ve la interfaz. El modo oscuro está en beta.",
      rows: [
        {
          label: "Apariencia",
          hint: "Sigue la preferencia del sistema si eliges Automático.",
          control: {
            kind: "segmented",
            options: [
              { label: "Claro", selected: true },
              { label: "Oscuro" },
              { label: "Automático" },
            ],
          },
        },
        {
          label: "Color de acento",
          hint: "Se aplica a botones, enlaces y estados activos.",
          control: {
            kind: "swatches",
            swatches: [
              { name: "Verde", selected: true },
              { name: "Azul" },
              { name: "Violeta" },
              { name: "Ámbar" },
            ],
          },
        },
      ],
    },
    {
      title: "Densidad",
      description: "Cuánto espacio ocupa cada fila de tabla y lista.",
      rows: [
        {
          label: "Densidad de filas",
          hint: "Afecta tablas de personal, asistencia y candidatos.",
          control: {
            kind: "segmented",
            options: [{ label: "Compacta" }, { label: "Cómoda", selected: true }],
          },
        },
      ],
    },
    {
      title: "Ayudas y documentos",
      description: "Automatiza avisos y acompaña a quien recién empieza.",
      rows: [
        {
          label: "Escanear carné de sanidad",
          hint: "Avisa 30 días antes del vencimiento.",
          control: { kind: "switch", label: "Escanear carné de sanidad", on: true },
        },
        {
          label: "Guías contextuales",
          hint: "Consejos al abrir una pantalla por primera vez.",
          control: { kind: "switch", label: "Guías contextuales", on: false },
        },
      ],
    },
  ],
  right: [
    {
      title: "Idioma y región",
      description: "Formato de fechas, horas, moneda y números.",
      rows: [
        {
          label: "Idioma",
          hint: "Textos de la interfaz y del asistente.",
          control: {
            kind: "select",
            label: "Idioma",
            value: "Español (Perú)",
            options: ["Español (Perú)", "Español (Chile)", "Português (Brasil)"],
          },
        },
        {
          label: "Zona horaria",
          hint: "Horarios y marcas de asistencia usan esta zona.",
          control: {
            kind: "select",
            label: "Zona horaria",
            value: "GMT-5 · Lima",
            options: ["GMT-5 · Lima", "GMT-4 · La Paz", "GMT-3 · Buenos Aires"],
          },
        },
        {
          label: "Moneda",
          hint: "Se usa en sueldos, costos y reportes.",
          control: {
            kind: "segmented",
            options: [{ label: "S/", selected: true }, { label: "US$" }, { label: "€" }],
          },
        },
      ],
    },
    {
      title: "Preferencias",
      description: "Comportamiento de la app en este dispositivo.",
      rows: [
        {
          label: "Notificaciones por correo",
          hint: "Resumen diario de asistencia y alertas de turnos.",
          control: { kind: "switch", label: "Notificaciones por correo", on: true },
        },
        {
          label: "Reducir movimiento",
          hint: "Desactiva animaciones y transiciones.",
          control: { kind: "switch", label: "Reducir movimiento", on: false },
        },
        {
          label: "Alto contraste",
          hint: "Aumenta el contraste de textos y bordes.",
          control: { kind: "switch", label: "Alto contraste", on: false },
        },
      ],
    },
  ],
  preview: {
    title: "Vista previa",
    description: "Así se verán los componentes con el tema Claro y la densidad Cómoda.",
    note: "Se actualiza al instante",
    card: {
      initials: "CP",
      name: "Carla Pinto",
      role: "Moza · Salón",
      badge: "Activo",
      body: "Ejemplo de texto secundario con el contraste del tema actual.",
      actions: { secondary: "Ver ficha", primary: "Guardar" },
    },
    types: {
      title: "Título de sección",
      subtitle: "Subtítulo de panel",
      body: "Cuerpo de texto · 12 px · color secundario",
      meta: "META · 12 px · color atenuado",
    },
    states: [
      { label: "Activo", tone: "Positivo" },
      { label: "Tardanza", tone: "Advertencia" },
      { label: "Falta", tone: "Negativo" },
      { label: "Vacaciones", tone: "Informativo" },
    ],
  },
  saveBar: {
    note: "Los cambios se aplican a toda la cuenta de Mentra.",
    actions: { secondary: "Restablecer", primary: "Guardar cambios" },
  },
};
