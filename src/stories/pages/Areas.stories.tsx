import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Areas } from '../../prototype/screens/Areas';

const meta = {
  title: 'Pages/09 · Áreas',
  component: Areas,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1180px] w-[1440px] bg-(--color-bg-canvas)">
      <Areas {...args} />
    </div>
  )
} satisfies Meta<typeof Areas>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Copy the design draws in frame 398114963:4323, verbatim, region by region. The
 * frame is named `09 · Áreas`, but the heading it renders is the longer
 * `Áreas y equipos` of `Encabezado de página > Título > Título`.
 */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Configuración · Áreas',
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
  // `Empresa` and `Alertas` under Configuración, with `Áreas` highlighted.
  // `MENTRA_SECTIONS` does not list them yet, and that shared rail is outside this
  // screen's surface, so neither those items nor their `aria-current` are asserted.
  'Con tecnología de',
  'MENTRA',
  // Page header
  'Configuración / Áreas',
  'Áreas y equipos',
  'Organiza el restaurante en áreas operativas y define quién responde por cada una.',
  'Importar organigrama',
  'Nueva área',
  // Fila KPI
  'Áreas activas',
  '6',
  'Dos sin responsable',
  'Colaboradores asignados',
  '17',
  'En 6 áreas',
  'Responsables',
  '5',
  'Uno por área',
  'Rotación 90 días',
  '4.2%',
  'Cocina concentra el 60%',
  // Áreas del restaurante
  'Áreas del restaurante',
  '6 áreas · 17 colaboradores asignados',
  'Editar orden',
  'Salón',
  'Activa',
  'Servicio en sala, reservas y atención al cliente.',
  'Lucía Campos',
  '6 pers.',
  'Cocina',
  'Preparación, mise en place y control de food cost.',
  'Diego Rojas',
  '5 pers.',
  'Barra',
  'Coctelería, cafetería y control de inventario de barra.',
  'Paola Paredes',
  '2 pers.',
  'Caja',
  'Cobros, arqueos y cierre de turno.',
  'Jorge Ramírez',
  '1 pers.',
  'Almacén',
  'Recepción de mercadería, inventarios y mermas.',
  'María Sánchez',
  'Limpieza',
  'Sin responsable',
  'Aseo de sala, baños y áreas comunes.',
  'Renzo Huamán',
  'Las áreas definen horarios, políticas y reportes por equipo.',
  'Ver organigrama',
  // Panel · Distribución de personal
  'Distribución de personal',
  '17 colaboradores repartidos en 6 áreas.',
  // Panel · Puntos de atención
  'Puntos de atención',
  'Limpieza sin responsable asignado',
  'Asigna un encargado para cerrar el turno.',
  'Cocina con 2 vacantes abiertas',
  'La carga cubre el 80% de la demanda.',
  'Barra con responsable interino',
  'Paola Paredes cubre hasta el 30/04.',
  // Panel · Responsables por área
  'Responsables por área',
  'Quién responde por cada área y desde cuándo.',
  'Asignar responsable',
  'Completo',
  'Interino',
  '—',
  'Sin asignar',
  'Vacante'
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

    // S5: the visible heading is `Áreas y equipos`, not the `09 · Áreas` frame name.
    // It is the single document heading of the page.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Áreas y equipos');
    expect(content.querySelectorAll('h1')).toHaveLength(1);

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // Canvas of this frame: 1440×1180, like the other seven except the 1203 of 06.
    expect(box(content)).toEqual({ w: 1440, h: 1180 });

    // Cuerpo closes at 972: a 138px KPI row, the 609px two-column block and the
    // 201px owners panel, 12px apart. It does not grow, so the padded canvas keeps
    // 29px under the owners panel; transcribed as the export draws it.
    const body = content.querySelector('[data-areas-body]') as HTMLElement;
    expect(box(body).h).toBe(972);

    // Four KPI cards at 279×138. The semibold detail line keeps its tone: muted for
    // the active areas and for the responsibles, success for the headcount and
    // warning for the rotation.
    const cards = [...content.querySelectorAll<HTMLElement>('[data-kpi-card]')];
    expect(cards.map((card) => card.dataset.kpiCard)).toEqual([
      'Áreas activas',
      'Colaboradores asignados',
      'Responsables',
      'Rotación 90 días'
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
      'secondary',
      'warning'
    ]);

    // `Dos columnas`: the 768px areas panel beside the 372px lateral column, 12px
    // apart. The areas panel keeps its natural 516px instead of stretching to the
    // 609px the lateral column fills.
    const areas = content.querySelector('[data-panel="Áreas del restaurante"]') as HTMLElement;
    expect(box(areas)).toEqual({ w: 768, h: 516 });
    const lateral = content.querySelector('[data-areas-columns] > [data-column="lateral"]') as HTMLElement;
    expect(box(lateral)).toEqual({ w: 372, h: 609 });

    // Header block, the six cards in three rows of two, and the 43px footer.
    expect(box(areas.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    const grid = areas.querySelector('[data-areas-grid]') as HTMLElement;
    expect(box(grid)).toEqual({ w: 768, h: 412 });
    const areaCards = [...grid.querySelectorAll<HTMLElement>('[data-area]')];
    expect(areaCards.map((card) => card.dataset.area)).toEqual([
      'Salón',
      'Cocina',
      'Barra',
      'Caja',
      'Almacén',
      'Limpieza'
    ]);
    expect(areaCards.map((card) => box(card).w)).toEqual([362, 362, 362, 362, 362, 362]);
    // `Barra` is the one card the export draws 1px shorter, because its description
    // and its owner line are set at 10.5px to fit the 334px inner width.
    expect(areaCards.map((card) => box(card).h)).toEqual([124, 124, 123, 124, 124, 124]);
    expect(box(areas.querySelector('[data-panel-footer]') as HTMLElement).h).toBe(43);

    // Five areas are active and one is drawn without a responsible.
    expect(grid.querySelectorAll('[data-area] [data-tone="Positivo"]')).toHaveLength(5);
    expect(grid.querySelectorAll('[data-area] [data-tone="Advertencia"]')).toHaveLength(1);
    expect(grid.querySelector('[data-area="Limpieza"] [data-tone]')?.textContent).toBe('Sin responsable');

    // `Panel · Distribución de personal`: six 13px label pairs over their 6px
    // tracks, whose fills carry the export's own widths and tones.
    const distribution = content.querySelector('[data-panel="Distribución de personal"]') as HTMLElement;
    expect(box(distribution)).toEqual({ w: 372, h: 359 });
    const bars = [...distribution.querySelectorAll<HTMLElement>('[data-distribution-bar]')];
    expect(bars.map((bar) => bar.dataset.distributionBar)).toEqual([
      'Salón',
      'Cocina',
      'Barra',
      'Almacén',
      'Caja',
      'Limpieza'
    ]);
    expect(bars.map((bar) => box(bar.querySelector('[data-track]') as HTMLElement).h)).toEqual([6, 6, 6, 6, 6, 6]);
    expect(bars.map((bar) => box(bar.querySelector('[data-fill]') as HTMLElement).w)).toEqual([
      340, 282, 112, 112, 58, 58
    ]);
    expect(bars.map((bar) => bar.querySelector('[data-fill-tone]')?.getAttribute('data-fill-tone'))).toEqual([
      'success',
      'success',
      'success',
      'success',
      'warning',
      'warning'
    ]);

    // `Panel · Puntos de atención`: three notices, the first one on the warning
    // surface; the third is the one the export shrinks to fit two lines.
    const coverage = content.querySelector('[data-panel="Puntos de atención"]') as HTMLElement;
    expect(box(coverage)).toEqual({ w: 372, h: 238 });
    const notices = [...coverage.querySelectorAll<HTMLElement>('[data-notice]')];
    expect(notices.map((notice) => notice.dataset.notice)).toEqual([
      'Limpieza sin responsable asignado',
      'Cocina con 2 vacantes abiertas',
      'Barra con responsable interino'
    ]);
    expect(notices.map((notice) => box(notice).h)).toEqual([53, 53, 48]);
    expect(notices.map((notice) => notice.getAttribute('data-notice-tone'))).toEqual([
      'warning',
      'neutral',
      'neutral'
    ]);

    // `Panel · Responsables por área`: 61px header, 31px of grid padding and two
    // rows of three 365×56 identities.
    const owners = content.querySelector('[data-panel="Responsables por área"]') as HTMLElement;
    expect(box(owners)).toEqual({ w: 1152, h: 201 });
    expect(box(owners.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    const ownersGrid = owners.querySelector('[data-owners-grid]') as HTMLElement;
    expect(box(ownersGrid)).toEqual({ w: 1152, h: 140 });
    const ownerCards = [...ownersGrid.querySelectorAll<HTMLElement>('[data-owner]')];
    expect(ownerCards.map((card) => card.dataset.owner)).toEqual([
      'Lucía Campos',
      'Diego Rojas',
      'Paola Paredes',
      'Jorge Ramírez',
      'María Sánchez',
      'Sin asignar'
    ]);
    expect(ownerCards.map(box)).toEqual([
      { w: 365, h: 56 },
      { w: 365, h: 56 },
      { w: 365, h: 56 },
      { w: 365, h: 56 },
      { w: 365, h: 56 },
      { w: 365, h: 56 }
    ]);
    expect(ownerCards.map((card) => card.querySelector('[data-tone]')?.textContent)).toEqual([
      'Completo',
      'Completo',
      'Interino',
      'Completo',
      'Completo',
      'Vacante'
    ]);
    expect(ownerCards.map((card) => card.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Positivo',
      'Positivo',
      'Advertencia',
      'Positivo',
      'Positivo',
      'Negativo'
    ]);

    // The header pair is 36px, the height the export draws, although the library
    // button is 44px tall.
    for (const label of ['Importar organigrama', 'Nueva área']) {
      const button = [...content.querySelectorAll('button')].find((node) => node.textContent === label);
      expect(button, label).toBeTruthy();
      expect(box(button as HTMLElement).h, label).toBe(36);
    }

    // `Editar orden`, `Ver organigrama` and `Asignar responsable` are text links of
    // the export, not button frames: they keep the brand link tone.
    for (const label of ['Editar orden', 'Ver organigrama', 'Asignar responsable']) {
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
