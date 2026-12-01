import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Empresa } from '../../prototype/screens/Empresa';

const meta = {
  title: 'Pages/11 · Empresa',
  component: Empresa,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1180px] w-[1440px] bg-(--color-bg-canvas)">
      <Empresa {...args} />
    </div>
  )
} satisfies Meta<typeof Empresa>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Copy the design draws in frame 398114963:5661, verbatim, region by region. The
 * frame is named `11 · Empresa`, but the heading it renders is the longer
 * `Datos de la empresa` of `Encabezado de página > Título > Título`.
 */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Configuración · Empresa',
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
  // `Empresa` and `Alertas` under Configuración, with `Empresa` highlighted.
  // `MENTRA_SECTIONS` does not list them yet, and that shared rail is outside this
  // screen's surface, so neither those items nor their `aria-current` are asserted.
  'Con tecnología de',
  'MENTRA',
  // Page header
  'Configuración / Empresa',
  'Datos de la empresa',
  'Información tributaria, locales y parámetros que Mentra usa en planillas y reportes.',
  'Descartar',
  'Guardar cambios',
  // Fila KPI
  'Locales activos',
  '4',
  '▲ 1 nuevo este año',
  'Colaboradores en planilla',
  '12',
  '70,6 % del total',
  'Documentación al día',
  '82,4 %',
  '▲ 12,4 pts vs. trimestre',
  'Contratos por vencer',
  '2',
  'Revisar antes del 31/03',
  // Panel · Identidad fiscal
  'Identidad fiscal',
  'Estos datos aparecen en contratos, boletas y planillas.',
  'Razón social',
  'Mentra Restaurante S.A.C.',
  'RUC',
  '20601234567',
  'Nombre comercial',
  'Mentra',
  'Régimen tributario',
  'Régimen general',
  'Partida registral',
  '11023456',
  'Domicilio fiscal',
  'Av. Larco 123, Miraflores',
  // Panel · Locales
  'Locales',
  '2 locales activos · el personal se asigna por local.',
  'Añadir local',
  'LOCAL',
  'DIRECCIÓN',
  'COLABORADORES',
  'ESTADO',
  'Barranco',
  'Av. Grau 245, Barranco',
  '11',
  'Activo',
  'Miraflores',
  'Calle Berlín 320, Miraflores',
  '6',
  // Panel · Parámetros de planilla
  'Parámetros de planilla',
  'Se usan para calcular horas extra, descuentos y aportes.',
  'Moneda',
  'Soles (S/)',
  'Zona horaria',
  'GMT-5 · Lima',
  'Inicio de semana',
  'Lunes',
  'Cierre de planilla',
  '25 de cada mes',
  // Panel · Marca
  'Logo de la empresa',
  'Aparece en el sidebar y en los PDF exportados.',
  'PNG o SVG · máx. 2 MB',
  // Panel · Nota
  'Cambiar el RUC exige validación',
  'Si modificas el RUC o la razón social, Mentra pide adjuntar la ficha RUC vigente antes de guardar.',
  // Panel · Contacto de RRHH
  'Contacto de RRHH',
  'Recibe avisos de planilla y solicitudes.',
  'Responsable',
  'Lucía Campos',
  'Correo',
  'rrhh@mentra.pe',
  // Panel · Historial de cambios
  'Últimos cambios',
  'Quién modificó los datos de la empresa y cuándo.',
  'Ver registro completo',
  'Razón social actualizada',
  'Lucía Campos · Hoy · 08:40',
  'RUC validado con ficha SUNAT',
  'Lucía Campos · 12/03/2025',
  'Local de Miraflores añadido',
  'Jorge Ramírez · 28/02/2025'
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

const fontSize = (el: Element) => getComputedStyle(el).fontSize;

/** Section labels the frame draws in caps; the rail uppercases them through CSS. */
const REAL_RAIL_UPPER = ['Analíticas', 'Finanzas', 'Operaciones', 'RRHH', 'Configuración'];

export const Default: Story = {
  play: async ({ canvasElement, parameters }) => {
    // Layout guard: the resolved parameter decides the fullscreen frame, so a typo
    // such as `{ layout: 'bogus' }` (type-loose in Storybook 10.6) still fails.
    expect(parameters.layout).toBe('fullscreen');

    const content = screen(canvasElement);

    // S7: the visible heading is `Datos de la empresa`, not the `11 · Empresa` frame
    // name. It is the single document heading of the page.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Datos de la empresa');
    expect(content.querySelectorAll('h1')).toHaveLength(1);

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // Canvas of this frame: 1440×1180, like the other seven except the 1203 of 06.
    expect(box(content)).toEqual({ w: 1440, h: 1180 });

    // Cuerpo closes at 993: the 138px KPI row, the 701px two-column block and the
    // 130px history panel, 12px apart. It does not grow, so the padded canvas keeps
    // the remaining 63px; transcribed as the export draws it.
    const body = content.querySelector('[data-empresa-body]') as HTMLElement;
    expect(box(body).h).toBe(993);

    // Four KPI cards at 279×138. The semibold detail line carries four different
    // tones here: success for the new location, the neutral secondary for the
    // payroll share, info for the documentation delta and warning for the contracts.
    const cards = [...content.querySelectorAll<HTMLElement>('[data-kpi-card]')];
    expect(cards.map((card) => card.dataset.kpiCard)).toEqual([
      'Locales activos',
      'Colaboradores en planilla',
      'Documentación al día',
      'Contratos por vencer'
    ]);
    expect(cards.map(box)).toEqual([
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 }
    ]);
    expect(cards.map((card) => card.querySelector('[data-detail-tone]')?.getAttribute('data-detail-tone'))).toEqual([
      'success',
      'secondary',
      'info',
      'warning'
    ]);

    // `Dos columnas`: the 768px form column beside the 372px lateral one, 12px apart.
    // The lateral column keeps its natural 510px instead of stretching to the 701px
    // the form column fills.
    const columns = content.querySelector('[data-empresa-columns]') as HTMLElement;
    const main = columns.querySelector('[data-column="main"]') as HTMLElement;
    const lateral = columns.querySelector('[data-column="lateral"]') as HTMLElement;
    expect(box(main)).toEqual({ w: 768, h: 701 });
    expect(box(lateral)).toEqual({ w: 372, h: 510 });

    // `Panel · Identidad fiscal`: 16px inset, a 33px header and the 189px field grid
    // of three rows. Each field is 55px: the 15px label, a 4px step and the 36px
    // input the export draws, not the 44px control of the library.
    const identity = content.querySelector('[data-panel="Identidad fiscal"]') as HTMLElement;
    expect(box(identity)).toEqual({ w: 768, h: 268 });
    expect(box(identity.querySelector('[data-panel-header]') as HTMLElement).h).toBe(33);
    expect(box(identity.querySelector('[data-fields]') as HTMLElement).h).toBe(189);
    const identityFields = [...identity.querySelectorAll<HTMLElement>('[data-field]')];
    expect(identityFields.map((field) => field.dataset.field)).toEqual([
      'Razón social',
      'RUC',
      'Nombre comercial',
      'Régimen tributario',
      'Partida registral',
      'Domicilio fiscal'
    ]);
    expect(identityFields.map(box)).toEqual([
      { w: 362, h: 55 },
      { w: 362, h: 55 },
      { w: 362, h: 55 },
      { w: 362, h: 55 },
      { w: 362, h: 55 },
      { w: 362, h: 55 }
    ]);
    expect(identityFields.map((field) => box(field.querySelector('[data-input]') as HTMLElement).h)).toEqual([
      36, 36, 36, 36, 36, 36
    ]);
    expect(identityFields.map((field) => field.querySelector('[data-input]')?.textContent)).toEqual([
      'Mentra Restaurante S.A.C.',
      '20601234567',
      'Mentra',
      'Régimen general',
      '11023456',
      'Av. Larco 123, Miraflores'
    ]);

    // `Panel · Locales`: 61px header, the 31px table header of four fixed columns,
    // and the two 52px rows. `LOCAL` grows over the 300px of the export.
    const locations = content.querySelector('[data-panel="Locales"]') as HTMLElement;
    expect(box(locations)).toEqual({ w: 768, h: 196 });
    expect(box(locations.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    const tableHeader = locations.querySelector('[data-table-header]') as HTMLElement;
    expect(box(tableHeader)).toEqual({ w: 768, h: 31 });
    const headerCells = [...tableHeader.querySelectorAll<HTMLElement>('[data-column-cell]')];
    expect(headerCells.map((cell) => cell.textContent)).toEqual(['LOCAL', 'DIRECCIÓN', 'COLABORADORES', 'ESTADO']);
    expect(headerCells.map((cell) => box(cell).w)).toEqual([300, 200, 110, 90]);

    const rows = [...locations.querySelectorAll<HTMLElement>('[data-location]')];
    expect(rows.map((row) => row.dataset.location)).toEqual(['Barranco', 'Miraflores']);
    expect(rows.map((row) => box(row).h)).toEqual([52, 52]);
    // The first row is the one the export shrinks to 11.5px over 11px; the second
    // keeps the 12px of the panel. Both close at the same 52px height.
    expect(rows.map((row) => fontSize(row.querySelectorAll('span')[0]))).toEqual(['11.5px', '12px']);
    expect(rows.map((row) => fontSize(row.querySelectorAll('span')[1]))).toEqual(['11px', '12px']);
    expect(rows.map((row) => row.querySelectorAll('span')[2]?.textContent)).toEqual(['11', '6']);
    // Both locations are active, so both badges share the positive tone.
    expect(rows.map((row) => row.querySelector('[data-tone]')?.textContent)).toEqual(['Activo', 'Activo']);
    expect(rows.map((row) => row.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Positivo',
      'Positivo'
    ]);

    // `Panel · Parámetros de planilla`: title, its explanation and the four fields in
    // two rows, 14px apart like the two blocks of the identity panel.
    const payroll = content.querySelector('[data-panel="Parámetros de planilla"]') as HTMLElement;
    expect(box(payroll)).toEqual({ w: 768, h: 213 });
    const payrollFields = [...payroll.querySelectorAll<HTMLElement>('[data-field]')];
    expect(payrollFields.map((field) => field.dataset.field)).toEqual([
      'Moneda',
      'Zona horaria',
      'Inicio de semana',
      'Cierre de planilla'
    ]);
    expect(payrollFields.map(box)).toEqual([
      { w: 362, h: 55 },
      { w: 362, h: 55 },
      { w: 362, h: 55 },
      { w: 362, h: 55 }
    ]);
    expect(payrollFields.map((field) => field.querySelector('[data-input]')?.textContent)).toEqual([
      'Soles (S/)',
      'GMT-5 · Lima',
      'Lunes',
      '25 de cada mes'
    ]);

    // `Panel · Marca`: the 340×109 drop zone of the export, with the 44px monogram
    // tile the sidebar also draws and the format hint under it.
    const brand = content.querySelector('[data-panel="Logo de la empresa"]') as HTMLElement;
    expect(box(brand)).toEqual({ w: 372, h: 196 });
    const dropZone = brand.querySelector('[data-drop-zone]') as HTMLElement;
    expect(box(dropZone)).toEqual({ w: 340, h: 109 });
    const monogram = dropZone.querySelector('[data-monogram]') as HTMLElement;
    expect(box(monogram)).toEqual({ w: 44, h: 44 });
    expect(getComputedStyle(monogram).backgroundColor).toBe('rgb(22, 63, 53)');

    // `Panel · Nota`: the 14px inset info card of the export, not the library note.
    const note = content.querySelector('[data-panel="Cambiar el RUC exige validación"]') as HTMLElement;
    expect(box(note)).toEqual({ w: 372, h: 81 });
    expect(getComputedStyle(note).backgroundColor).toBe('rgb(234, 241, 246)');

    // `Panel · Contacto de RRHH`: two full-width fields inside the 16px inset.
    const contact = content.querySelector('[data-panel="Contacto de RRHH"]') as HTMLElement;
    expect(box(contact)).toEqual({ w: 372, h: 209 });
    const contactFields = [...contact.querySelectorAll<HTMLElement>('[data-field]')];
    expect(contactFields.map((field) => field.dataset.field)).toEqual(['Responsable', 'Correo']);
    expect(contactFields.map(box)).toEqual([
      { w: 340, h: 55 },
      { w: 340, h: 55 }
    ]);
    expect(contactFields.map((field) => field.querySelector('[data-input]')?.textContent)).toEqual([
      'Lucía Campos',
      'rrhh@mentra.pe'
    ]);

    // `Panel · Historial de cambios`: full-width card under the two columns, 61px
    // header and the 69px grid of three 362×53 change tiles.
    const history = content.querySelector('[data-panel="Últimos cambios"]') as HTMLElement;
    expect(box(history)).toEqual({ w: 1152, h: 130 });
    expect(box(history.querySelector('[data-panel-header]') as HTMLElement).h).toBe(61);
    const historyGrid = history.querySelector('[data-changes-grid]') as HTMLElement;
    expect(box(historyGrid).h).toBe(69);
    const changes = [...historyGrid.querySelectorAll<HTMLElement>('[data-change]')];
    expect(changes.map((change) => change.dataset.change)).toEqual([
      'Razón social actualizada',
      'RUC validado con ficha SUNAT',
      'Local de Miraflores añadido'
    ]);
    expect(changes.map(box)).toEqual([
      { w: 362, h: 53 },
      { w: 362, h: 53 },
      { w: 362, h: 53 }
    ]);
    expect(changes.map((change) => change.querySelectorAll('span')[1]?.textContent)).toEqual([
      'Lucía Campos · Hoy · 08:40',
      'Lucía Campos · 12/03/2025',
      'Jorge Ramírez · 28/02/2025'
    ]);

    // The header pair is 36px, the height the export draws, although the library
    // button is 44px tall.
    for (const label of ['Descartar', 'Guardar cambios']) {
      const button = [...content.querySelectorAll('button')].find((node) => node.textContent === label);
      expect(button, label).toBeTruthy();
      expect(box(button as HTMLElement).h, label).toBe(36);
    }

    // `Añadir local` and `Ver registro completo` are text links of the export, not
    // button frames: they keep the brand link tone.
    for (const label of ['Añadir local', 'Ver registro completo']) {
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
