import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Alertas } from '../../prototype/screens/Alertas';

const meta = {
  title: 'Pages/12 · Alertas',
  component: Alertas,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1180px] w-[1440px] bg-(--color-bg-canvas)">
      <Alertas {...args} />
    </div>
  )
} satisfies Meta<typeof Alertas>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Copy the design draws in frame 398114963:6138, verbatim, region by region. The
 * frame is named `12 · Alertas`, but the heading it renders is the longer
 * `Alertas y notificaciones` of `Encabezado de página > Título > Título`.
 */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Configuración · Alertas',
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
  'Apariencia',
  'Usuarios',
  // The frame also draws `Talento` under RRHH and `Políticas`, `Áreas`, `Documentos`,
  // `Empresa` and `Alertas` under Configuración, with `Alertas` highlighted.
  // `MENTRA_SECTIONS` does not list them yet, and that shared rail is outside this
  // screen's surface, so neither those items nor their `aria-current` are asserted.
  'Con tecnología de',
  'MENTRA',
  // Page header
  'Configuración / Alertas',
  'Alertas y notificaciones',
  'Elige qué avisos recibe cada rol y por qué canal se envían.',
  'Probar alerta',
  'Guardar',
  // Fila KPI
  'Alertas activas',
  '14',
  '3 nuevas esta semana',
  'Enviadas este mes',
  '248',
  '94 % entregadas',
  'Sin leer',
  '11',
  'Personal de salón',
  'Silenciadas',
  '2',
  'Hasta el 30/04',
  // Columna alertas · Reglas de alerta
  'Reglas de alerta',
  '14 alertas · define el canal de cada aviso.',
  'Añadir regla',
  'ALERTA',
  'APP',
  'CORREO',
  'SMS',
  'Turno sin cubrir',
  'La próxima semana',
  'Solicitud de vacaciones',
  'Pendiente de tu aprobación',
  'Tardanza registrada',
  'Más de 10 minutos',
  'Documento por vencer',
  'Contratos e identificaciones',
  'Horas extra pendientes',
  'Cierre de semana',
  'Planilla cerrada',
  'Resumen mensual',
  'Los cambios se aplican a las alertas nuevas.',
  // Columna lateral · Panel · Canales
  'Canales configurados',
  'App Mentra',
  'Push al móvil',
  'Activo',
  'Correo electrónico',
  'rrhh@mentra.pe',
  'Solo para urgencias',
  'Límite alcanzado',
  // Columna lateral · Panel · Silencio
  'No molestar',
  'Silencia las notificaciones fuera del horario laboral.',
  'De 22:00 a 07:00',
  'Excepto alertas críticas',
  // Columna lateral · Panel · Nota
  'Las alertas críticas no se pueden silenciar',
  'Turnos sin cubrir y documentos vencidos se envían siempre por app y correo, sin importar el horario.',
  // Panel · Envíos recientes
  'Últimos envíos',
  'Historial de alertas enviadas al equipo.',
  'Ver todos',
  'DESTINATARIOS',
  'CANAL',
  'FECHA',
  'ESTADO',
  'Turno sin cubrir · Sábado',
  '6 personas',
  'App',
  'Hoy · 07:02',
  'Entregada',
  '3 personas',
  'Correo',
  'Ayer · 18:30',
  '1 persona',
  'Ayer · 09:15',
  'Leída',
  '4 personas',
  '12/03 · 20:00',
  'Fallida'
];

function screen(canvasElement: HTMLElement): HTMLElement {
  const root = canvasElement.firstElementChild;
  expect(root).not.toBeNull();
  return root as HTMLElement;
}

const box = (el: Element) => {
  const rect = el.getBoundingClientRect();
  return { w: Math.round(rect.width), h: Math.round(rect.height) };
};

/** Section labels the frame draws in caps; the rail uppercases them through CSS. */
const REAL_RAIL_UPPER = ['Analíticas', 'Finanzas', 'Operaciones', 'RRHH', 'Configuración'];

/** The switch states `Reglas de alerta` draws, in export row order, APP/CORREO/SMS. */
const RULE_SWITCHES = [
  [true, true, false],
  [true, true, false],
  [true, false, false],
  [true, true, false],
  [true, true, true],
  [false, true, false]
];

export const Default: Story = {
  play: async ({ canvasElement, parameters }) => {
    // Layout guard: the resolved parameter decides the fullscreen frame, so a typo
    // such as `{ layout: 'bogus' }` (type-loose in Storybook 10.6) still fails.
    expect(parameters.layout).toBe('fullscreen');

    const content = screen(canvasElement);

    // S8: the visible heading is `Alertas y notificaciones`, not the `12 · Alertas`
    // frame name. It is the single document heading of the page.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Alertas y notificaciones');
    expect(content.querySelectorAll('h1')).toHaveLength(1);

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // Canvas of this frame: 1440×1180, like the other six except the 1203 of 06.
    expect(box(content)).toEqual({ w: 1440, h: 1180 });

    // Cuerpo closes at 925: the 138px KPI row, the 471px two-column block and the
    // 292px sends panel, 12px apart. It does not grow, so the padded canvas keeps
    // the remaining 131px; transcribed as the export draws it.
    const body = content.querySelector('[data-alertas-body]') as HTMLElement;
    expect(box(body).h).toBe(925);

    // Four KPI cards at 279×138. The semibold detail line carries three tones here:
    // the neutral secondary of the new alerts, the success of the delivery rate, the
    // warning of the unread share and the secondary of the muted ones again.
    const cards = [...content.querySelectorAll<HTMLElement>('[data-kpi-card]')];
    expect(cards.map((card) => card.dataset.kpiCard)).toEqual([
      'Alertas activas',
      'Enviadas este mes',
      'Sin leer',
      'Silenciadas'
    ]);
    expect(cards.map(box)).toEqual([
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 }
    ]);
    expect(cards.map((card) => card.querySelector('[data-detail-tone]')?.getAttribute('data-detail-tone'))).toEqual([
      'secondary',
      'success',
      'warning',
      'secondary'
    ]);
    expect(cards.map((card) => card.querySelectorAll('span')[1]?.textContent)).toEqual(['14', '248', '11', '2']);

    // `Dos columnas`: the 768px rule table beside the 372px lateral one, 12px apart.
    // The lateral column keeps its natural 411px instead of stretching to the 471px
    // the rule table fills.
    const columns = content.querySelector('[data-alertas-columns]') as HTMLElement;
    const main = columns.querySelector('[data-column="main"]') as HTMLElement;
    const lateral = columns.querySelector('[data-column="lateral"]') as HTMLElement;
    expect(box(main)).toEqual({ w: 768, h: 471 });
    expect(box(lateral)).toEqual({ w: 372, h: 411 });

    // `Reglas de alerta`: the 61px header block, the 31px table header of one growing
    // column and the three fixed 80px channels, the six 56px rows and the 43px note.
    const rules = main;
    expect(box(rules.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    const rulesHeader = rules.querySelector('[data-table-header]') as HTMLElement;
    expect(box(rulesHeader)).toEqual({ w: 768, h: 31 });
    const rulesHeaderCells = [...rulesHeader.querySelectorAll<HTMLElement>('[data-column-cell]')];
    expect(rulesHeaderCells.map((cell) => cell.textContent)).toEqual(['ALERTA', 'APP', 'CORREO', 'SMS']);
    expect(rulesHeaderCells.map((cell) => box(cell).w)).toEqual([460, 80, 80, 80]);

    const ruleRows = [...rules.querySelectorAll<HTMLElement>('[data-alert-rule]')];
    expect(ruleRows.map((row) => row.dataset.alertRule)).toEqual([
      'Turno sin cubrir',
      'Solicitud de vacaciones',
      'Tardanza registrada',
      'Documento por vencer',
      'Horas extra pendientes',
      'Planilla cerrada'
    ]);
    expect(ruleRows.map(box)).toEqual([
      { w: 768, h: 56 },
      { w: 768, h: 56 },
      { w: 768, h: 56 },
      { w: 768, h: 56 },
      { w: 768, h: 56 },
      { w: 768, h: 56 }
    ]);
    // The name over its explanation is the 32px two-line cell of the export; the 12px
    // explanation is the muted tone, one step below the secondary of the name's peers.
    expect(ruleRows.map((row) => row.querySelectorAll('span')[0]?.textContent)).toEqual([
      'Turno sin cubrir',
      'Solicitud de vacaciones',
      'Tardanza registrada',
      'Documento por vencer',
      'Horas extra pendientes',
      'Planilla cerrada'
    ]);
    expect(ruleRows.map((row) => row.querySelectorAll('span')[1]?.textContent)).toEqual([
      'La próxima semana',
      'Pendiente de tu aprobación',
      'Más de 10 minutos',
      'Contratos e identificaciones',
      'Cierre de semana',
      'Resumen mensual'
    ]);
    // One switch per channel, in header order, at the 40×22 track of the library.
    expect(ruleRows.map((row) => row.querySelectorAll('[role="switch"]').length)).toEqual([3, 3, 3, 3, 3, 3]);
    expect(
      ruleRows.map((row) =>
        [...row.querySelectorAll<HTMLInputElement>('[role="switch"]')].map((node) => node.checked)
      )
    ).toEqual(RULE_SWITCHES);
    const firstTrack = ruleRows[0].querySelector('[role="switch"]') as HTMLElement;
    expect(box(firstTrack)).toEqual({ w: 40, h: 22 });
    expect(box(rules.querySelector('[data-table-footer]') as HTMLElement).h).toBe(43);

    // `Panel · Canales`: the 16px inset card of the export, each channel row 28px with
    // its state badge. App and mail are active; SMS has spent its quota.
    const channels = content.querySelector('[data-panel="Canales configurados"]') as HTMLElement;
    expect(box(channels)).toEqual({ w: 372, h: 168 });
    const channelRows = [...channels.querySelectorAll<HTMLElement>('[data-channel]')];
    expect(channelRows.map((row) => row.dataset.channel)).toEqual(['App Mentra', 'Correo electrónico', 'SMS']);
    expect(channelRows.map(box)).toEqual([
      { w: 340, h: 28 },
      { w: 340, h: 28 },
      { w: 340, h: 28 }
    ]);
    expect(channelRows.map((row) => row.querySelector('[data-tone]')?.textContent)).toEqual([
      'Activo',
      'Activo',
      'Límite alcanzado'
    ]);
    expect(channelRows.map((row) => row.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Positivo',
      'Positivo',
      'Advertencia'
    ]);

    // `Panel · Silencio`: the quiet-hours switch on the recessed 340×51 row.
    const quiet = content.querySelector('[data-panel="No molestar"]') as HTMLElement;
    expect(box(quiet)).toEqual({ w: 372, h: 138 });
    const quietRow = quiet.querySelector('[data-quiet-row]') as HTMLElement;
    expect(box(quietRow)).toEqual({ w: 340, h: 51 });
    expect(getComputedStyle(quietRow).backgroundColor).toBe('rgb(237, 239, 234)');
    expect((quietRow.querySelector('[role="switch"]') as HTMLInputElement).checked).toBe(true);

    // `Panel · Nota`: the 14px inset info card of the export, not the library note.
    const note = content.querySelector('[data-panel="Las alertas críticas no se pueden silenciar"]') as HTMLElement;
    expect(box(note)).toEqual({ w: 372, h: 81 });
    expect(getComputedStyle(note).backgroundColor).toBe('rgb(234, 241, 246)');

    // `Panel · Envíos recientes`: full-width card under the two columns, 61px header,
    // the 31px table header of one growing column and four fixed ones, and four 50px
    // rows. The row is 50px because the state badge is 28px tall, not the 15px text.
    const sends = content.querySelector('[data-panel="Últimos envíos"]') as HTMLElement;
    expect(box(sends)).toEqual({ w: 1152, h: 292 });
    expect(box(sends.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    const sendsHeader = sends.querySelector('[data-table-header]') as HTMLElement;
    expect(box(sendsHeader)).toEqual({ w: 1152, h: 31 });
    const sendsHeaderCells = [...sendsHeader.querySelectorAll<HTMLElement>('[data-column-cell]')];
    expect(sendsHeaderCells.map((cell) => cell.textContent)).toEqual([
      'ALERTA',
      'DESTINATARIOS',
      'CANAL',
      'FECHA',
      'ESTADO'
    ]);
    expect(sendsHeaderCells.map((cell) => box(cell).w)).toEqual([688, 110, 90, 90, 94]);

    const sendRows = [...sends.querySelectorAll<HTMLElement>('[data-send]')];
    expect(sendRows.map((row) => row.dataset.send)).toEqual([
      'Turno sin cubrir · Sábado',
      'Documento por vencer',
      'Solicitud de vacaciones',
      'Horas extra pendientes'
    ]);
    expect(sendRows.map(box)).toEqual([
      { w: 1152, h: 50 },
      { w: 1152, h: 50 },
      { w: 1152, h: 50 },
      { w: 1152, h: 50 }
    ]);
    expect(sendRows.map((row) => row.querySelectorAll('span')[1]?.textContent)).toEqual([
      '6 personas',
      '3 personas',
      '1 persona',
      '4 personas'
    ]);
    expect(sendRows.map((row) => row.querySelectorAll('span')[3]?.textContent)).toEqual([
      'Hoy · 07:02',
      'Ayer · 18:30',
      'Ayer · 09:15',
      '12/03 · 20:00'
    ]);
    expect(sendRows.map((row) => row.querySelector('[data-tone]')?.textContent)).toEqual([
      'Entregada',
      'Entregada',
      'Leída',
      'Fallida'
    ]);
    expect(sendRows.map((row) => row.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Positivo',
      'Positivo',
      'Informativo',
      'Negativo'
    ]);

    // The header pair is 36px, the height the export draws, although the library
    // button is 44px tall.
    for (const label of ['Probar alerta', 'Guardar']) {
      const button = [...content.querySelectorAll('button')].find((node) => node.textContent === label);
      expect(button, label).toBeTruthy();
      expect(box(button as HTMLElement).h, label).toBe(36);
    }

    // `Añadir regla` and `Ver todos` are text links of the export, not button frames:
    // they keep the brand link tone.
    for (const label of ['Añadir regla', 'Ver todos']) {
      const link = [...content.querySelectorAll('span')].find((node) => node.textContent === label);
      expect(link, label).toBeDefined();
      expect(getComputedStyle(link as HTMLElement).color, label).toBe('rgb(22, 63, 53)');
    }

    // No panel clips what the export draws inside it.
    const overflow = [...content.querySelectorAll<HTMLElement>('[data-panel]')]
      .map((el) => ({ panel: el.dataset.panel, client: el.clientHeight, scroll: el.scrollHeight }))
      .filter((entry) => entry.scroll > entry.client);
    expect(overflow).toEqual([]);

    // The chrome is drawn once by the shared layout.
    expect(content.querySelectorAll('aside')).toHaveLength(1);
    expect(content.querySelectorAll('button[aria-label="Asistente IA"]')).toHaveLength(1);
    const rail = content.querySelector('aside') as HTMLElement;
    for (const label of REAL_RAIL_UPPER) {
      const node = [...rail.querySelectorAll('span')].find((el) => el.textContent === label);
      expect(node, `section ${label}`).toBeDefined();
      expect(getComputedStyle(node as HTMLElement).textTransform, `section ${label}`).toBe('uppercase');
    }
  }
};
