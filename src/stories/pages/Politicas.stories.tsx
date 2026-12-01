import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Politicas } from '../../prototype/screens/Politicas';

const meta = {
  title: 'Pages/08 · Políticas',
  component: Politicas,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1180px] w-[1440px] bg-(--color-bg-canvas)">
      <Politicas {...args} />
    </div>
  )
} satisfies Meta<typeof Politicas>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Copy the design draws in frame 398114963:3038, verbatim, region by region. The
 * frame is named `08 · Políticas`, but the heading it renders is the longer
 * `Políticas de RRHH` of `Encabezado de página > Título > Título`.
 */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Configuración · Políticas',
  '1 – 31 Mar 2025',
  'LC',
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
  // `Empresa` and `Alertas` under Configuración, with `Políticas` highlighted.
  // `MENTRA_SECTIONS` does not list them yet, and that shared rail is outside this
  // screen's surface, so neither those items nor their `aria-current` are asserted.
  'Con tecnología de',
  'MENTRA',
  // Page header
  'Configuración / Políticas',
  'Políticas de RRHH',
  'Reglas de vacaciones, permisos, horarios y descansos que aplica Mentra a todo el equipo.',
  'Historial de cambios',
  'Nueva política',
  // Fila KPI
  'Políticas activas',
  '18',
  '3 actualizadas este mes',
  'Pendientes de firma',
  '5',
  '2 colaboradores nuevos',
  'Excepciones del mes',
  '3',
  'Aprobadas por gerencia',
  'Cobertura de reglas',
  '92 %',
  'Sobre el total de áreas',
  // Barra de tabs
  'Vacaciones',
  'Permisos',
  'Horarios',
  'Horas extra',
  'Descansos',
  'Aprobaciones',
  // Reglas de vacaciones
  'Reglas de vacaciones',
  '6 reglas activas · se aplican a 17 colaboradores',
  'REGLA',
  'VALOR',
  'ALCANCE',
  'APROBACIÓN',
  'ESTADO',
  'Días de vacaciones por año',
  '30 días',
  'Todos',
  'Gerencia',
  'Activa',
  'Antigüedad mínima para solicitar',
  '3 meses',
  'Automática',
  'Saldo negativo permitido',
  '−2 días',
  'Jefaturas',
  'RRHH',
  'Ventana de solicitud',
  '15 días antes',
  'Vacaciones en temporada alta',
  'Máx. 10 días',
  'Salón y cocina',
  'En revisión',
  'Acumulación máxima',
  '45 días',
  'Inactiva',
  'Permiso por matrimonio',
  '5 días',
  'Licencia por duelo',
  '8 días',
  '8 políticas configuradas · última actualización hoy 09:14',
  'Ver historial',
  // Panel · Cumplimiento
  'Cumplimiento por política',
  'Porcentaje de colaboradores cubiertos por cada política.',
  '17 de 17',
  '15 de 17',
  '13 de 17',
  '16 de 17',
  // Panel · Excepciones recientes
  'Excepciones recientes',
  'María Sánchez',
  '2 días extra por mudanza',
  'Aprobada',
  'Diego Rojas',
  'Cambio de turno temporal',
  'Paola Paredes',
  'Reducción de jornada',
  'Pendiente',
  // Panel · Nota legal
  'Las políticas aplican a toda la empresa',
  'Los cambios se reflejan en la siguiente nómina y en las solicitudes ya abiertas. Las excepciones requieren aprobación de gerencia.',
  // Panel · Historial de versiones
  'Historial de versiones',
  'Quién cambió cada política y cuándo entró en vigor.',
  'Descargar registro',
  'CAMBIO',
  'AUTOR',
  'FECHA',
  'Ventana de solicitud: 15 → 20 días',
  'Lucía Campos',
  'Hoy · 09:14',
  'Vigente',
  'Jorge Ramírez',
  'Ayer · 16:40'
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

export const Default: Story = {
  play: async ({ canvasElement, parameters }) => {
    // Layout guard: the resolved parameter decides the fullscreen frame, so a typo
    // such as `{ layout: 'bogus' }` (type-loose in Storybook 10.6) still fails.
    expect(parameters.layout).toBe('fullscreen');

    const content = screen(canvasElement);

    // S4: the visible heading is `Políticas de RRHH`, not the `08 · Políticas` frame
    // name. It is the single document heading of the page.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Políticas de RRHH');
    expect(content.querySelectorAll('h1')).toHaveLength(1);

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // Canvas of this frame: 1440×1180, like the other seven except the 1203 of 06.
    expect(box(content)).toEqual({ w: 1440, h: 1180 });

    // Cuerpo closes at 984: a 138px KPI row, the 44px tab bar, the 570px two-column
    // block and the 196px history panel, 12px apart. It does not grow, so the export
    // keeps 17px of the padded canvas under the history panel; transcribed as drawn.
    const body = content.querySelector('[data-politicas-body]') as HTMLElement;
    expect(box(body).h).toBe(984);

    // Four KPI cards at 279×138. The semibold detail line keeps its tone: muted for
    // the active policies, warning for the signatures, info for the exceptions and
    // success for the rule coverage.
    const cards = [...content.querySelectorAll<HTMLElement>('[data-kpi-card]')];
    expect(cards.map((card) => card.dataset.kpiCard)).toEqual([
      'Políticas activas',
      'Pendientes de firma',
      'Excepciones del mes',
      'Cobertura de reglas'
    ]);
    expect(cards.map(box)).toEqual([
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 }
    ]);
    expect(cards.map((card) => card.querySelector('[data-detail-tone]')?.getAttribute('data-detail-tone'))).toEqual([
      'secondary',
      'warning',
      'info',
      'success'
    ]);

    // `Barra de tabs`: the only tab bar of the eight frames. Six 44px tabs in a 44px
    // surface card, first one selected, and only its 41×2 indicator is drawn.
    const strip = content.querySelector('[data-tab-strip]') as HTMLElement;
    expect(box(strip).h).toBe(44);
    expect(strip.querySelector('[role="tablist"]')).not.toBeNull();
    const tabs = [...strip.querySelectorAll<HTMLElement>('[role="tab"]')];
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      'Vacaciones',
      'Permisos',
      'Horarios',
      'Horas extra',
      'Descansos',
      'Aprobaciones'
    ]);
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual([
      'true',
      'false',
      'false',
      'false',
      'false',
      'false'
    ]);
    expect(tabs.map((tab) => box(tab).h)).toEqual([44, 44, 44, 44, 44, 44]);
    expect(box(tabs[0].querySelector('[data-indicator]') as HTMLElement)).toEqual({ w: 41, h: 2 });
    expect(tabs.slice(1).map((tab) => getComputedStyle(tab.querySelector('[data-indicator]') as HTMLElement).opacity)).toEqual([
      '0',
      '0',
      '0',
      '0',
      '0'
    ]);

    // `Dos columnas`: the 768px rules panel beside the 372px lateral column, 12px
    // apart, and the rules panel keeps its natural 551px instead of stretching to
    // the 570px the lateral column fills.
    const rules = content.querySelector('[data-panel="Reglas de vacaciones"]') as HTMLElement;
    expect(box(rules)).toEqual({ w: 768, h: 551 });
    const lateral = content.querySelector('[data-politicas-columns] > [data-column="lateral"]') as HTMLElement;
    expect(box(lateral).w).toBe(372);

    // Header block, recessed band, eight 52px rows and the 43px footer.
    expect(box(rules.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    expect(box(rules.querySelector('[data-rules-header]') as HTMLElement).h).toBe(31);
    const ruleRows = [...rules.querySelectorAll<HTMLElement>('[data-rule]')];
    expect(ruleRows.map((row) => row.dataset.rule)).toEqual([
      'Días de vacaciones por año',
      'Antigüedad mínima para solicitar',
      'Saldo negativo permitido',
      'Ventana de solicitud',
      'Vacaciones en temporada alta',
      'Acumulación máxima',
      'Permiso por matrimonio',
      'Licencia por duelo'
    ]);
    expect(ruleRows.map((row) => box(row).h)).toEqual([52, 52, 52, 52, 52, 52, 52, 52]);
    expect(box(rules.querySelector('[data-rules-footer]') as HTMLElement).h).toBe(43);

    // Five columns in export order, the last one taking the rest of the row: the
    // 270px of `REGLA` are what the 736px inner width leaves after the fixed cells.
    const ruleHeaderCells = [...rules.querySelectorAll<HTMLElement>('[data-rules-header] [data-column-cell]')];
    expect(ruleHeaderCells.map((cell) => cell.textContent)).toEqual([
      'REGLA',
      'VALOR',
      'ALCANCE',
      'APROBACIÓN',
      'ESTADO'
    ]);
    expect(ruleHeaderCells.map((cell) => box(cell).w)).toEqual([270, 92, 118, 112, 96]);

    // Estado badges: six active rules, the one under review and the inactive one.
    expect(rules.querySelectorAll('[data-rule] [data-tone="Positivo"]')).toHaveLength(6);
    expect(rules.querySelectorAll('[data-rule] [data-tone="Advertencia"]')).toHaveLength(1);
    expect(rules.querySelectorAll('[data-rule] [data-tone="Neutro"]')).toHaveLength(1);
    expect(rules.querySelector('[data-rule="Vacaciones en temporada alta"] [data-tone]')?.textContent).toBe(
      'En revisión'
    );
    expect(rules.querySelector('[data-rule="Acumulación máxima"] [data-tone]')?.textContent).toBe('Inactiva');

    // `Panel · Cumplimiento`: five 6px tracks whose fills carry the export's own
    // widths, and only `Horas extra` is short enough to draw in the warning tone.
    const compliance = content.querySelector('[data-panel="Cumplimiento por política"]') as HTMLElement;
    expect(box(compliance)).toEqual({ w: 372, h: 272 });
    const bars = [...compliance.querySelectorAll<HTMLElement>('[data-compliance-bar]')];
    expect(bars.map((bar) => bar.dataset.complianceBar)).toEqual([
      'Vacaciones',
      'Permisos',
      'Horarios',
      'Horas extra',
      'Descansos'
    ]);
    expect(bars.map((bar) => box(bar.querySelector('[data-track]') as HTMLElement).h)).toEqual([6, 6, 6, 6, 6]);
    expect(bars.map((bar) => box(bar.querySelector('[data-fill]') as HTMLElement).w)).toEqual([
      340, 299, 340, 258, 320
    ]);
    expect(bars.map((bar) => bar.querySelector('[data-fill-tone]')?.getAttribute('data-fill-tone'))).toEqual([
      'success',
      'success',
      'success',
      'warning',
      'success'
    ]);

    // `Panel · Excepciones recientes`: three 31px rows, two approved and one pending.
    const exceptions = content.querySelector('[data-panel="Excepciones recientes"]') as HTMLElement;
    expect(box(exceptions).h).toBe(177);
    const exceptionRows = [...exceptions.querySelectorAll<HTMLElement>('[data-exception]')];
    expect(exceptionRows.map((row) => row.dataset.exception)).toEqual([
      'María Sánchez',
      'Diego Rojas',
      'Paola Paredes'
    ]);
    expect(exceptionRows.map((row) => box(row).h)).toEqual([31, 31, 31]);
    expect(exceptionRows.map((row) => row.querySelector('[data-exception-state]')?.getAttribute('data-exception-state'))).toEqual([
      'success',
      'success',
      'warning'
    ]);

    // `Panel · Nota legal`: the 14px inset info card, title over the whole note.
    const legalNote = content.querySelector('[data-panel="Las políticas aplican a toda la empresa"]') as HTMLElement;
    expect(box(legalNote).w).toBe(372);

    // `Panel · Historial de versiones`: 61px header, 31px band and two 52px changes.
    const history = content.querySelector('[data-panel="Historial de versiones"]') as HTMLElement;
    expect(box(history)).toEqual({ w: 1152, h: 196 });
    expect(box(history.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    expect(box(history.querySelector('[data-history-header]') as HTMLElement).h).toBe(31);
    const changes = [...history.querySelectorAll<HTMLElement>('[data-history-row]')];
    expect(changes.map((row) => row.dataset.historyRow)).toEqual([
      'Ventana de solicitud: 15 → 20 días',
      'Vacaciones en temporada alta'
    ]);
    expect(changes.map((row) => box(row).h)).toEqual([52, 52]);
    expect(changes.map((row) => row.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Positivo',
      'Advertencia'
    ]);
    const historyHeaderCells = [...history.querySelectorAll<HTMLElement>('[data-history-header] [data-column-cell]')];
    expect(historyHeaderCells.map((cell) => box(cell).w)).toEqual([654, 150, 150, 130]);

    // The header pair is 36px, the height the export draws, although the library
    // button is 44px tall.
    for (const label of ['Historial de cambios', 'Nueva política']) {
      const button = [...content.querySelectorAll('button')].find((node) => node.textContent === label);
      expect(button, label).toBeTruthy();
      expect(box(button as HTMLElement).h, label).toBe(36);
    }

    // `Ver historial` and `Descargar registro` are text links of the export, not
    // button frames: they keep the brand link tone instead of drawing a control.
    for (const label of ['Ver historial', 'Descargar registro']) {
      const link = [...content.querySelectorAll('span')].find((node) => node.textContent === label);
      expect(link, label).not.toBeUndefined();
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
      expect(node, `section ${label}`).not.toBeUndefined();
      expect(getComputedStyle(node as HTMLElement).textTransform).toBe('uppercase');
    }
  }
};
