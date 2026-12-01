import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Apariencia } from '../../prototype/screens/Apariencia';

const meta = {
  title: 'Pages/06 · Apariencia',
  component: Apariencia,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1203px] w-[1440px] bg-(--color-bg-canvas)">
      <Apariencia {...args} />
    </div>
  )
} satisfies Meta<typeof Apariencia>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Copy the design draws in frame 398114963:680, verbatim, region by region. */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Configuración · Apariencia',
  '1 – 31 Mar 2025',
  'Gerencia',
  // Sidebar rail. The shared rail lowercases its section labels in the DOM and draws
  // them uppercase through `text-transform`; `REAL_RAIL_UPPER` below checks that.
  'Dashboard',
  'Analíticas',
  'Indicadores',
  'Reportes',
  'Finanzas',
  'Flujo de Caja',
  'Estado de Resultados',
  'Punto de Equilibrio',
  'Operaciones',
  'Food Cost',
  'Inventarios',
  'RRHH',
  'Personal',
  'Horarios',
  'Asistencia',
  'Configuración',
  'Usuarios',
  'Con tecnología de',
  'MENTRA',
  // Page header
  'Configuración / Apariencia',
  'Define el tema, la densidad y el formato regional de la interfaz.',
  // Panel · Tipografía
  'Tipografía',
  'Inter se usa en toda la app. El tamaño base afecta tablas y formularios.',
  'Tamaño base',
  'El tamaño base de la app es 12 px; los ejes de gráfico son la única excepción.',
  '12 px',
  'Números tabulares',
  'Alinea cifras en columnas de sueldos y horas.',
  // Panel · Tema
  'Tema',
  'Elige cómo se ve la interfaz. El modo oscuro está en beta.',
  'Sigue la preferencia del sistema si eliges Automático.',
  'Claro',
  'Oscuro',
  'Automático',
  'Color de acento',
  'Se aplica a botones, enlaces y estados activos.',
  // Panel · Densidad
  'Densidad',
  'Cuánto espacio ocupa cada fila de tabla y lista.',
  'Densidad de filas',
  'Afecta tablas de personal, asistencia y candidatos.',
  'Compacta',
  'Cómoda',
  // Panel · Ayudas y documentos
  'Ayudas y documentos',
  'Automatiza avisos y acompaña a quien recién empieza.',
  'Escanear carné de sanidad',
  'Avisa 30 días antes del vencimiento.',
  'Guías contextuales',
  'Consejos al abrir una pantalla por primera vez.',
  // Panel · Idioma y región
  'Idioma y región',
  'Formato de fechas, horas, moneda y números.',
  'Idioma',
  'Textos de la interfaz y del asistente.',
  'Español (Perú)',
  'Zona horaria',
  'Horarios y marcas de asistencia usan esta zona.',
  'GMT-5 · Lima',
  'Moneda',
  'Se usa en sueldos, costos y reportes.',
  'S/',
  'US$',
  '€',
  // Panel · Preferencias
  'Preferencias',
  'Comportamiento de la app en este dispositivo.',
  'Notificaciones por correo',
  'Resumen diario de asistencia y alertas de turnos.',
  'Reducir movimiento',
  'Desactiva animaciones y transiciones.',
  'Alto contraste',
  'Aumenta el contraste de textos y bordes.',
  // Panel · Vista previa
  'Vista previa',
  'Así se verán los componentes con el tema Claro y la densidad Cómoda.',
  'Se actualiza al instante',
  'CP',
  'Carla Pinto',
  'Moza · Salón',
  'Activo',
  'Ejemplo de texto secundario con el contraste del tema actual.',
  'Ver ficha',
  'Guardar',
  'Título de sección',
  'Subtítulo de panel',
  'Cuerpo de texto · 12 px · color secundario',
  'META · 12 px · color atenuado',
  'Tardanza',
  'Falta',
  'Vacaciones',
  // Barra guardar
  'Los cambios se aplican a toda la cuenta de Mentra.',
  'Restablecer',
  'Guardar cambios'
];

function screen(canvasElement: HTMLElement): HTMLElement {
  const root = canvasElement.firstElementChild;
  expect(root).not.toBeNull();
  return root as HTMLElement;
}

/** Section labels the frame draws in caps; the rail uppercases them through CSS. */
const REAL_RAIL_UPPER = ['Analíticas', 'Finanzas', 'Operaciones', 'RRHH', 'Configuración'];

export const Default: Story = {
  play: async ({ canvasElement, parameters }) => {
    // Layout guard: the resolved parameter decides the fullscreen frame, so a typo
    // such as `{ layout: 'bogus' }` (type-loose in Storybook 10.6) still fails.
    expect(parameters.layout).toBe('fullscreen');

    const content = screen(canvasElement);

    // S2: the page heading is exactly `Apariencia`, drawn once as the document heading.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Apariencia');
    expect(content.querySelectorAll('h1')).toHaveLength(1);

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // The frame is the only one of the eight that is 1203px tall: its settings stack
    // does not fit the 1180px used by 05 and 07-12.
    expect(Math.round(content.getBoundingClientRect().height)).toBe(1203);
    expect(Math.round(content.getBoundingClientRect().width)).toBe(1440);

    // Frame 398114963:680 draws no KPI row and no tabs bar: seven panels plus the
    // save bar are the whole body.
    expect(content.querySelectorAll('[data-panel]')).toHaveLength(7);
    expect(content.querySelectorAll('[data-kpi-card]')).toHaveLength(0);
    expect(content.querySelectorAll('[data-save-bar]')).toHaveLength(1);

    // Two 570px columns of settings panels, then a 1152px preview panel.
    const left = content.querySelector('[data-column="left"]') as HTMLElement;
    const right = content.querySelector('[data-column="right"]') as HTMLElement;
    expect(Math.round(left.getBoundingClientRect().width)).toBe(570);
    expect(Math.round(right.getBoundingClientRect().width)).toBe(570);
    expect(Math.round(left.getBoundingClientRect().height)).toBe(688);
    expect(Math.round(right.getBoundingClientRect().height)).toBe(478);
    expect(
      Math.round((content.querySelector('[data-panel="Vista previa"]') as HTMLElement).getBoundingClientRect().width)
    ).toBe(1152);

    // Panel geometry of the export: 65px header over 56px rows.
    const panel = (label: string) =>
      Math.round((content.querySelector(`[data-panel="${label}"]`) as HTMLElement).getBoundingClientRect().height);
    expect(panel('Tipografía')).toBe(177);
    expect(panel('Densidad')).toBe(121);
    expect(panel('Idioma y región')).toBe(233);
    expect(panel('Preferencias')).toBe(233);
    // 1024px of body, not the 1001px that the 1180px frames of 05 and 07-12 leave:
    // 688 columns + 252 preview + 60 save bar over two 12px gutters.
    expect(panel('Vista previa')).toBe(252);
    expect(Math.round((content.querySelector('[data-apariencia-body]') as HTMLElement).getBoundingClientRect().height)).toBe(1024);

    // Six switches in document order — left column first, then the language panel's
    // neighbours — three of them on: tabular numbers, health-card scanning and the
    // mail digest. The other three rest on the off track.
    const switches = [...content.querySelectorAll<HTMLInputElement>('input[role="switch"]')];
    expect(switches).toHaveLength(6);
    expect(switches.map((input) => input.checked)).toEqual([true, true, false, true, false, false]);
    expect(switches.map((input) => input.getAttribute('aria-label'))).toEqual([
      'Números tabulares',
      'Escanear carné de sanidad',
      'Guías contextuales',
      'Notificaciones por correo',
      'Reducir movimiento',
      'Alto contraste'
    ]);

    // Four segmented tracks: 3 + 2 + 3 selectable cells plus the fixed `12 px` cell
    // the export never paints, so exactly three cells carry the selection.
    expect(content.querySelectorAll('[data-segmented]')).toHaveLength(4);
    expect(content.querySelectorAll('[data-segment]')).toHaveLength(8);
    expect(content.querySelectorAll('[data-segment][data-selected]')).toHaveLength(3);
    expect(
      [...content.querySelectorAll('[data-segment][data-selected]')].map((cell) => cell.textContent)
    ).toEqual(['Claro', 'Cómoda', 'S/']);
    expect(content.querySelectorAll('[data-static]')).toHaveLength(1);
    expect(content.querySelector('[data-static]')?.textContent).toBe('12 px');

    // Two selects of the language panel, 150×32 each.
    const selects = [...content.querySelectorAll<HTMLSelectElement>('[data-panel="Idioma y región"] select')];
    expect(selects).toHaveLength(2);
    expect(selects.map((select) => select.value)).toEqual(['Español (Perú)', 'GMT-5 · Lima']);
    expect(Math.round(selects[0].closest('span')!.getBoundingClientRect().height)).toBe(32);

    // Accent swatches: four 26px circles, the first one ringed as the active colour.
    const swatches = [...content.querySelectorAll('[data-swatch]')];
    expect(swatches.map((swatch) => swatch.getAttribute('data-swatch'))).toEqual([
      'Verde',
      'Azul',
      'Violeta',
      'Ámbar'
    ]);
    expect(content.querySelectorAll('[data-swatch][data-selected]')).toHaveLength(1);
    expect(Math.round(swatches[0].getBoundingClientRect().width)).toBe(26);

    // Preview panel: the example card plus the four state badges below the type ladder.
    expect(content.querySelectorAll('[data-preview-card]')).toHaveLength(1);
    expect(content.querySelectorAll('[data-preview-card] [data-tone="Positivo"]')).toHaveLength(1);
    expect(content.querySelectorAll('[data-preview-states] [data-tone]')).toHaveLength(4);

    // The save bar keeps its two actions.
    const saveBar = content.querySelector('[data-save-bar]') as HTMLElement;
    expect([...saveBar.querySelectorAll('button')].map((button) => button.textContent)).toEqual([
      'Restablecer',
      'Guardar cambios'
    ]);

    // No panel clips what the export draws inside it.
    const overflow = [...content.querySelectorAll<HTMLElement>('[data-panel]')]
      .map((el) => ({ panel: el.dataset.panel, client: el.clientHeight, scroll: el.scrollHeight }))
      .filter((entry) => entry.scroll > entry.client);
    expect(overflow).toEqual([]);

    // The chrome is drawn once by the shared layout, and `Apariencia` is the active rail item.
    expect(content.querySelectorAll('aside')).toHaveLength(1);
    expect(content.querySelectorAll('button[aria-label="Asistente IA"]')).toHaveLength(1);
    expect(content.querySelector('aside [aria-current="page"]')?.textContent).toBe('Apariencia');
    const rail = content.querySelector('aside') as HTMLElement;
    for (const label of REAL_RAIL_UPPER) {
      const node = [...rail.querySelectorAll('span')].find((el) => el.textContent === label);
      expect(node, `section ${label}`).not.toBeUndefined();
      expect(getComputedStyle(node as HTMLElement).textTransform).toBe('uppercase');
    }
  }
};
