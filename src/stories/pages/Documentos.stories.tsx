import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import { Documentos } from '../../prototype/screens/Documentos';

const meta = {
  title: 'Pages/10 · Documentos',
  component: Documentos,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1180px] w-[1440px] bg-(--color-bg-canvas)">
      <Documentos {...args} />
    </div>
  )
} satisfies Meta<typeof Documentos>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Copy the design draws in frame 398114963:5106, verbatim, region by region. The
 * frame is named `10 · Documentos`, but the heading it renders is the longer
 * `Documentos y cumplimiento` of `Encabezado de página > Título > Título`.
 */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Configuración · Documentos',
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
  // `Empresa` and `Alertas` under Configuración, with `Documentos` highlighted.
  // `MENTRA_SECTIONS` does not list them yet, and that shared rail is outside this
  // screen's surface, so neither those items nor their `aria-current` are asserted.
  'Con tecnología de',
  'MENTRA',
  // Page header
  'Configuración / Documentos',
  'Documentos y cumplimiento',
  'Contratos, documentos legales y firmas pendientes de todo el equipo.',
  'Plantillas',
  'Subir documento',
  // Fila KPI
  'Documentos vigentes',
  '128',
  'De 142 registrados',
  'Pendientes de firma',
  '7',
  '3 vencen esta semana',
  'Contratos por vencer',
  '4',
  'Próximos 30 días',
  'Sin DNI registrado',
  '2',
  'Bloquean la planilla',
  // Repositorio del equipo
  'Repositorio del equipo',
  '48 documentos · 7 pendientes de firma',
  'Ver carpetas',
  'Todos',
  'Contratos',
  'Legales',
  'Capacitación',
  'DOCUMENTO',
  'COLABORADOR',
  'VENCE',
  'ESTADO',
  'Contrato indefinido',
  'Lucía Campos',
  'Sin vencimiento',
  'Firmado',
  'Diego Rojas',
  'Certificado de trabajo',
  'María Sánchez',
  '30/06/2025',
  'Pendiente de firma',
  'Contrato temporal',
  'Paola Paredes',
  '15/04/2025',
  'Por vencer',
  'Ficha de datos personales',
  'Renzo Huamán',
  '—',
  'Incompleto',
  'Constancia de capacitación',
  'Jorge Ramírez',
  '31/12/2025',
  'Sofía Delgado',
  'Mostrando 7 de 48 documentos',
  'Página 1 de 7',
  // Panel · Cumplimiento documental
  'Cumplimiento documental',
  'Documentos obligatorios por colaborador.',
  '92%',
  '44 de 48 documentos al día · subió 6 pts este mes',
  // Panel · Firmas pendientes
  'Firmas pendientes',
  'Renovación de contrato',
  // Panel · Nota
  'Los documentos vencidos bloquean la planilla',
  'Mentra no incluye en la nómina a colaboradores con contrato vencido o ficha incompleta.',
  // Panel · Plantillas de documentos
  'Plantillas reutilizables',
  'Modelos legales listos para asignar a un colaborador.',
  'Editar plantillas',
  'Obligatorio',
  'Modelo base con cláusulas de confidencialidad.',
  'Opcional',
  'Para cubrir picos de demanda y reemplazos.',
  'DNI, domicilio y contacto de emergencia.',
  'Política de seguridad',
  'Entrega de EPP y protocolo ante accidentes.'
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

    // S6: the visible heading is `Documentos y cumplimiento`, not the
    // `10 · Documentos` frame name. It is the single document heading of the page.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Documentos y cumplimiento');
    expect(content.querySelectorAll('h1')).toHaveLength(1);

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // Canvas of this frame: 1440×1180, like the other seven except the 1203 of 06.
    expect(box(content)).toEqual({ w: 1440, h: 1180 });

    // Cuerpo closes at 897: a 138px KPI row, the 543px two-column block and the
    // 192px templates panel, 12px apart. It does not grow, so the padded canvas
    // keeps 59px under the templates panel; transcribed as the export draws it.
    const body = content.querySelector('[data-documentos-body]') as HTMLElement;
    expect(box(body).h).toBe(897);

    // Four KPI cards at 279×138. The semibold detail line carries four different
    // tones here: success for the current documents, warning for the two pending
    // groups and danger for the collaborators without DNI.
    const cards = [...content.querySelectorAll<HTMLElement>('[data-kpi-card]')];
    expect(cards.map((card) => card.dataset.kpiCard)).toEqual([
      'Documentos vigentes',
      'Pendientes de firma',
      'Contratos por vencer',
      'Sin DNI registrado'
    ]);
    expect(cards.map(box)).toEqual([
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 }
    ]);
    expect(cards.map((card) => card.querySelector('[data-detail-tone]')?.getAttribute('data-detail-tone'))).toEqual([
      'success',
      'warning',
      'warning',
      'danger'
    ]);

    // `Dos columnas`: the 768px repository beside the 372px lateral column, 12px
    // apart. The lateral column keeps its natural 455px instead of stretching to
    // the 543px the repository fills.
    const repository = content.querySelector('[data-panel="Repositorio del equipo"]') as HTMLElement;
    expect(box(repository)).toEqual({ w: 768, h: 543 });
    const lateral = content.querySelector('[data-documentos-columns] > [data-column="lateral"]') as HTMLElement;
    expect(box(lateral)).toEqual({ w: 372, h: 455 });

    // 61px header, the 58px filter strip, the 31px table header, seven 50px rows
    // and the 43px footer close the 543px of the repository card.
    expect(box(repository.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    expect(box(repository.querySelector('[data-filters]') as HTMLElement).h).toBe(58);
    expect(box(repository.querySelector('[data-table-header]') as HTMLElement).h).toBe(31);
    const rows = [...repository.querySelectorAll<HTMLElement>('[data-row]')];
    expect(rows.map((row) => row.dataset.row)).toEqual([
      'Contrato indefinido',
      'Contrato indefinido',
      'Certificado de trabajo',
      'Contrato temporal',
      'Ficha de datos personales',
      'Constancia de capacitación',
      'Contrato indefinido'
    ]);
    expect(rows.map((row) => box(row).h)).toEqual([50, 50, 50, 50, 50, 50, 50]);
    expect(box(repository.querySelector('[data-table-footer]') as HTMLElement).h).toBe(43);

    // The state of every row is a badge, and each one carries its own tone: three
    // signed, two pending signature, one about to expire and one incomplete.
    expect(rows.map((row) => row.querySelector('[data-tone]')?.textContent)).toEqual([
      'Firmado',
      'Firmado',
      'Pendiente de firma',
      'Por vencer',
      'Incompleto',
      'Firmado',
      'Pendiente de firma'
    ]);
    expect(rows.map((row) => row.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Positivo',
      'Positivo',
      'Advertencia',
      'Advertencia',
      'Negativo',
      'Positivo',
      'Advertencia'
    ]);
    // The fourth column is the one that holds the badge, and the document, the
    // collaborator and the expiry dates are the export's own strings.
    expect(rows.map((row) => box(row.lastElementChild as HTMLElement).w)).toEqual([150, 150, 150, 150, 150, 150, 150]);
    expect(rows.map((row) => row.querySelectorAll('span')[2]?.textContent)).toEqual([
      'Sin vencimiento',
      'Sin vencimiento',
      '30/06/2025',
      '15/04/2025',
      '—',
      '31/12/2025',
      'Sin vencimiento'
    ]);

    // `Filtros`: the four categories of the export as tabs. `Todos` is the selected
    // one and the only one whose 41px indicator is painted; the other three keep the
    // export's 39px indicator hidden.
    const tabs = [...repository.querySelectorAll<HTMLElement>('[role="tab"]')];
    expect(tabs.map((tab) => tab.textContent)).toEqual(['Todos', 'Contratos', 'Legales', 'Capacitación']);
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false', 'false']);
    expect(tabs.map((tab) => box(tab).h)).toEqual([44, 44, 44, 44]);
    expect(tabs.map((tab) => box(tab.querySelector('[data-indicator]') as HTMLElement).w)).toEqual([41, 39, 39, 39]);
    expect(tabs.map((tab) => getComputedStyle(tab.querySelector('[data-indicator]') as HTMLElement).opacity)).toEqual([
      '1',
      '0',
      '0',
      '0'
    ]);

    // `Panel · Cumplimiento documental`: the 32px percentage over the 8px track
    // whose 313px fill is the 92% of the export.
    const compliance = content.querySelector('[data-panel="Cumplimiento documental"]') as HTMLElement;
    expect(box(compliance)).toEqual({ w: 372, h: 173 });
    const track = compliance.querySelector('[data-track]') as HTMLElement;
    expect(box(track)).toEqual({ w: 340, h: 8 });
    expect(box(compliance.querySelector('[data-fill]') as HTMLElement).w).toBe(313);

    // `Panel · Firmas pendientes`: three 31px identity pairs, the second line in the
    // warning tone except the contract renewal, which the export paints in danger.
    const signatures = content.querySelector('[data-panel="Firmas pendientes"]') as HTMLElement;
    expect(box(signatures)).toEqual({ w: 372, h: 177 });
    const pending = [...signatures.querySelectorAll<HTMLElement>('[data-signature]')];
    expect(pending.map((entry) => entry.dataset.signature)).toEqual([
      'María Sánchez',
      'Sofía Delgado',
      'Paola Paredes'
    ]);
    expect(pending.map(box)).toEqual([
      { w: 340, h: 31 },
      { w: 340, h: 31 },
      { w: 340, h: 31 }
    ]);
    expect(pending.map((entry) => entry.querySelectorAll('span')[1]?.textContent)).toEqual([
      'Certificado de trabajo',
      'Contrato indefinido',
      'Renovación de contrato'
    ]);
    expect(
      pending.map((entry) => entry.querySelectorAll('span')[1]?.getAttribute('data-signature-tone'))
    ).toEqual(['warning', 'warning', 'danger']);

    // `Panel · Nota`: the 14px inset info card of the export, not the library note.
    const note = content.querySelector('[data-panel="Los documentos vencidos bloquean la planilla"]') as HTMLElement;
    expect(box(note)).toEqual({ w: 372, h: 81 });
    expect(getComputedStyle(note).backgroundColor).toBe('rgb(234, 241, 246)');

    // `Panel · Plantillas de documentos`: 61px header and the 131px grid of four
    // 271px templates. The third one is 16px shorter because its description fits a
    // single line.
    const templates = content.querySelector('[data-panel="Plantillas reutilizables"]') as HTMLElement;
    expect(box(templates)).toEqual({ w: 1152, h: 192 });
    expect(box(templates.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    const grid = templates.querySelector('[data-templates-grid]') as HTMLElement;
    expect(box(grid)).toEqual({ w: 1152, h: 131 });
    const cards2 = [...grid.querySelectorAll<HTMLElement>('[data-template]')];
    expect(cards2.map((card) => card.dataset.template)).toEqual([
      'Contrato indefinido',
      'Contrato temporal',
      'Ficha de datos personales',
      'Política de seguridad'
    ]);
    expect(cards2.map((card) => box(card).w)).toEqual([271, 271, 271, 271]);
    expect(cards2.map((card) => box(card).w)).toEqual([271, 271, 271, 271]);
    // The export frames the third tile at 99px, because Figma fits its description in
    // a single 16px line inside the 247px box. Chromium measures that same string at
    // 249px, so it wraps like its neighbours and all four tiles close at 115px; the
    // grid still closes at the export's 131px.
    await waitFor(() => expect(cards2.map((card) => box(card).h)).toEqual([115, 115, 115, 115]));
    expect(cards2.map((card) => card.querySelector('[data-tone]')?.textContent)).toEqual([
      'Obligatorio',
      'Opcional',
      'Obligatorio',
      'Obligatorio'
    ]);
    expect(cards2.map((card) => card.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Informativo',
      'Neutro',
      'Informativo',
      'Informativo'
    ]);

    // The header pair is 36px, the height the export draws, although the library
    // button is 44px tall.
    for (const label of ['Plantillas', 'Subir documento']) {
      const button = [...content.querySelectorAll('button')].find((node) => node.textContent === label);
      expect(button, label).toBeTruthy();
      expect(box(button as HTMLElement).h, label).toBe(36);
    }

    // `Ver carpetas`, `Editar plantillas` and `Página 1 de 7` are text links of the
    // export, not button frames: they keep the brand link tone.
    for (const label of ['Ver carpetas', 'Editar plantillas', 'Página 1 de 7']) {
      const link = [...content.querySelectorAll('span')].find((node) => node.textContent === label);
      expect(link, label).toBeDefined();
      expect(getComputedStyle(link as HTMLElement).color, label).toBe('rgb(22, 63, 53)');
    }

    // No panel clips what the export draws inside it, and the repository card has
    // the 543px its seven rows add up to.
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
      expect(getComputedStyle(node as HTMLElement).textTransform).toBe('uppercase');
    }
  }
};
