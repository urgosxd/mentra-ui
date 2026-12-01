import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Usuarios } from '../../prototype/screens/Usuarios';

const meta = {
  title: 'Pages/07 · Usuarios',
  component: Usuarios,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1180px] w-[1440px] bg-(--color-bg-canvas)">
      <Usuarios {...args} />
    </div>
  )
} satisfies Meta<typeof Usuarios>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Copy the design draws in frame 398114963:1848, verbatim, region by region. The
 * frame is named `07 · Usuarios`, but the heading it renders is the longer
 * `Usuarios y roles` of `Encabezado de página > Título > Título`.
 */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Configuración · Usuarios y roles',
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
  // The frame also draws `Talento` under RRHH and `Políticas`, `Áreas`, `Documentos`,
  // `Empresa` and `Alertas` under Configuración. `MENTRA_SECTIONS` does not list them
  // yet, and that shared rail is outside this screen's surface, so they are not
  // asserted here.
  'Con tecnología de',
  'MENTRA',
  // Page header
  'Configuración / Usuarios',
  'Usuarios y roles',
  'Quién puede entrar a Mentra y qué puede hacer dentro de cada módulo.',
  // Fila KPI
  'Usuarios activos',
  '12',
  '2 invitaciones pendientes',
  'Administradores',
  '3',
  'Acceso total a la cuenta',
  'Últimos accesos',
  '9 de 12',
  'En las últimas 24 horas',
  'Cuentas bloqueadas',
  '1',
  'Por intentos fallidos',
  // Miembros del equipo
  'Miembros del equipo',
  '12 usuarios · 6 con acceso al módulo de RRHH',
  'Todos los roles',
  'Invitar usuario',
  'USUARIO',
  'ROL',
  'ACCESO',
  'ESTADO',
  '2FA',
  'ÚLTIMO ACCESO',
  'Equipo de gerencia',
  '▾',
  'Lucía Campos',
  'lucia.campos@mentra.pe',
  'Administradora',
  'Toda la cuenta',
  'Activa',
  'Sí',
  'Hoy · 08:12',
  'Jorge Ramírez',
  'jorge.ramirez@mentra.pe',
  'Gerente',
  'RRHH · Finanzas',
  'Hoy · 07:45',
  'María Sánchez',
  'maria.sanchez@mentra.pe',
  'Jefa de salón',
  'Ayer · 22:04',
  'Operaciones y cocina',
  'Diego Rojas',
  'diego.rojas@mentra.pe',
  'Analista',
  'Analíticas',
  'No',
  'Ayer · 18:30',
  'Paola Paredes',
  'paola.paredes@mentra.pe',
  'Cocina',
  'Invitación',
  '—',
  'Sin acceso aún',
  '▸',
  'Sin acceso activo',
  'Renzo Huamán',
  'renzo.huaman@mentra.pe',
  'Bloqueada',
  '12/02 · 3 intentos',
  'Mostrando 6 de 12 usuarios',
  'Página 1 de 2',
  // Panel · Registro de auditoría
  'Registro de auditoría',
  'Últimos cambios de acceso y permisos.',
  'Ver todo',
  'FECHA',
  'EVENTO',
  'TIPO',
  'Inició sesión desde Lima · Chrome',
  'Positivo',
  'Cambió el rol de Diego Rojas a Analista',
  'Informativo',
  'Exportó el reporte de asistencia de febrero',
  'Neutro',
  '3 intentos fallidos · cuenta bloqueada',
  'Negativo',
  // Panel · Roles
  'Roles',
  'Define qué módulos ve cada rol.',
  '1 usuario',
  'Control total, facturación y usuarios.',
  'Ve todas las áreas, no gestiona usuarios.',
  'Operaciones, horarios y asistencia.',
  '2 usuarios',
  'Solo lectura de tableros y reportes.',
  'Inventarios y food cost de su área.',
  // Panel · Seguridad
  'Seguridad de la cuenta',
  'Reglas que se aplican a todos los usuarios, incluidos los administradores.',
  'Exigir 2FA al iniciar sesión',
  'Cerrar sesión tras 8 h inactivas',
  'Permitir ingreso sin correo corporativo',
  'Ver registro de auditoría',
  // Panel · Invitaciones
  'Invitaciones pendientes',
  'Cocina · vence en 3 días',
  'Analíticas · vence hoy',
  'Sofía Delgado',
  'Reenviar'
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

    // S3: the visible heading is `Usuarios y roles`, not the `07 · Usuarios` frame
    // name. It is the single document heading of the page.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Usuarios y roles');
    expect(content.querySelectorAll('h1')).toHaveLength(1);

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // Canvas of this frame: 1440×1180, like 05 and 08-12 — not the 1203 of 06.
    expect(box(content)).toEqual({ w: 1440, h: 1180 });

    // Body: a 138px KPI row over two columns, inside the 1076px the 20px padding of
    // `Contenido` leaves. `Cuerpo` does not grow, so the export keeps 31px of canvas
    // under the columns; transcribed as drawn.
    const body = content.querySelector('[data-usuarios-body]') as HTMLElement;
    expect(box(body).h).toBe(970);

    // Four KPI cards at 279×138, and the semibold detail line keeps its tone: two
    // muted, the access figure in success and the locked accounts in danger.
    const cards = [...content.querySelectorAll<HTMLElement>('[data-kpi-card]')];
    expect(cards.map((card) => card.dataset.kpiCard)).toEqual([
      'Usuarios activos',
      'Administradores',
      'Últimos accesos',
      'Cuentas bloqueadas'
    ]);
    expect(cards.map(box)).toEqual([
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 },
      { w: 279, h: 138 }
    ]);
    expect(cards.map((card) => card.querySelector('[data-detail-tone]')?.getAttribute('data-detail-tone'))).toEqual([
      'secondary',
      'secondary',
      'success',
      'danger'
    ]);

    // An 810px members table beside a 330px roles column, 12px apart. The design
    // leaves the roles column at its natural 741px, top-aligned, not stretched.
    const table = content.querySelector('[data-table]') as HTMLElement;
    expect(box(table)).toEqual({ w: 810, h: 820 });
    expect(box(content.querySelector('[data-column="roles"]') as HTMLElement)).toEqual({ w: 330, h: 741 });

    // Header band: 72px, because the 44px filter row is taller than its own copy.
    expect(box(content.querySelector('[data-table-header]') as HTMLElement).h).toBe(72);
    expect(box(content.querySelector('[data-member-header]') as HTMLElement).h).toBe(30);
    expect(box(content.querySelector('[data-table-footer]') as HTMLElement).h).toBe(44);

    // Six columns in export order, the last one taking the rest of the row.
    const headerCells = [...content.querySelectorAll<HTMLElement>('[data-member-header] [data-column-cell]')];
    expect(headerCells.map((cell) => cell.textContent)).toEqual([
      'USUARIO',
      'ROL',
      'ACCESO',
      'ESTADO',
      '2FA',
      'ÚLTIMO ACCESO'
    ]);
    expect(headerCells.map((cell) => box(cell).w)).toEqual([208, 110, 140, 90, 60, 110]);

    // Three group bands of 38px and six member rows of 52px.
    const groups = [...content.querySelectorAll<HTMLElement>('[data-group]')];
    expect(groups.map((group) => group.dataset.group)).toEqual([
      'Equipo de gerencia',
      'Operaciones y cocina',
      'Sin acceso activo'
    ]);
    expect(groups.map((group) => box(group).h)).toEqual([38, 38, 38]);
    // `Sin acceso activo` folds with a collapsed chevron and still draws its row.
    expect(groups[2].textContent).toContain('▸');

    const members = [...content.querySelectorAll<HTMLElement>('[data-member]')];
    expect(members.map((row) => row.dataset.member)).toEqual([
      'Lucía Campos',
      'Jorge Ramírez',
      'María Sánchez',
      'Diego Rojas',
      'Paola Paredes',
      'Renzo Huamán'
    ]);
    expect(members.map((row) => box(row).h)).toEqual([52, 52, 52, 52, 52, 52]);

    // Status badges: four active accounts, one pending invitation, one locked one.
    expect(content.querySelectorAll('[data-member] [data-tone="Positivo"]')).toHaveLength(4);
    expect(content.querySelectorAll('[data-member] [data-tone="Advertencia"]')).toHaveLength(1);
    expect(content.querySelectorAll('[data-member] [data-tone="Negativo"]')).toHaveLength(1);
    expect(content.querySelector('[data-member="Paola Paredes"] [data-tone="Advertencia"]')?.textContent).toBe(
      'Invitación'
    );
    expect(content.querySelector('[data-member="Renzo Huamán"] [data-tone="Negativo"]')?.textContent).toBe(
      'Bloqueada'
    );

    // Pager: the range label plus four 32px cells, current page filled.
    const pager = content.querySelector('[data-pager]') as HTMLElement;
    const cells = [...pager.querySelectorAll('button')];
    expect(cells).toHaveLength(4);
    expect(cells.map((cell) => box(cell))).toEqual([
      { w: 32, h: 32 },
      { w: 32, h: 32 },
      { w: 32, h: 32 },
      { w: 32, h: 32 }
    ]);
    expect(pager.querySelector('[aria-current="page"]')?.textContent).toBe('1');
    expect(pager.textContent).toContain('Página 1 de 2');

    // Nested audit panel: 248px tall, 60px header over a 28px band and four 40px logs.
    const audit = content.querySelector('[data-panel="Registro de auditoría"]') as HTMLElement;
    expect(box(audit)).toEqual({ w: 810, h: 248 });
    expect(box(audit.querySelector('header') as HTMLElement).h).toBe(60);
    expect(box(audit.querySelector('[data-audit-header]') as HTMLElement).h).toBe(28);
    const logs = [...audit.querySelectorAll<HTMLElement>('[data-audit-row]')];
    expect(logs.map((row) => row.dataset.auditRow)).toEqual([
      'Lucía Campos',
      'Jorge Ramírez',
      'María Sánchez',
      'Renzo Huamán'
    ]);
    expect(logs.map((row) => box(row).h)).toEqual([40, 40, 40, 40]);
    expect(logs.map((row) => row.querySelector('[data-tone]')?.getAttribute('data-tone'))).toEqual([
      'Positivo',
      'Informativo',
      'Neutro',
      'Negativo'
    ]);

    // Roles column: 335 + 12 + 230 + 12 + 152, as the export stacks them.
    const panels = [...content.querySelectorAll<HTMLElement>('[data-column="roles"] [data-panel]')];
    expect(panels.map((panel) => panel.dataset.panel)).toEqual([
      'Roles',
      'Seguridad de la cuenta',
      'Invitaciones pendientes'
    ]);
    expect(panels.map((panel) => box(panel).h)).toEqual([335, 230, 152]);

    // Five role switches and three account-wide security switches, in document
    // order: the first three roles and the first two rules are on.
    const switches = [...content.querySelectorAll<HTMLInputElement>('input[role="switch"]')];
    expect(switches).toHaveLength(8);
    expect(switches.map((input) => input.checked)).toEqual([true, true, true, false, false, true, true, false]);
    expect(switches.map((input) => input.getAttribute('aria-label'))).toEqual([
      'Administradora',
      'Gerente',
      'Jefa de salón',
      'Analista',
      'Cocina',
      'Exigir 2FA al iniciar sesión',
      'Cerrar sesión tras 8 h inactivas',
      'Permitir ingreso sin correo corporativo'
    ]);
    // The library Switch is the 40×22 track of this frame, not a local redraw.
    expect(box(switches[0].parentElement as HTMLElement)).toEqual({ w: 40, h: 22 });

    // Two pending invitations with their 36px resend action each; the library
    // button is 44px tall, so this screen pins the export's 36px.
    const invitations = [...content.querySelectorAll<HTMLElement>('[data-invitation]')];
    expect(invitations.map((row) => box(row).h)).toEqual([44, 44]);
    expect(invitations.map((row) => row.querySelector('button')?.textContent)).toEqual(['Reenviar', 'Reenviar']);

    for (const label of ['Invitar usuario', 'Ver todo', 'Ver registro de auditoría']) {
      const button = [...content.querySelectorAll('button')].find((node) => node.textContent === label);
      expect(button, label).toBeTruthy();
      expect(box(button as HTMLElement).h, label).toBe(36);
    }

    // No panel clips what the export draws inside it.
    const overflow = [...content.querySelectorAll<HTMLElement>('[data-panel], [data-table]')]
      .map((el) => ({ panel: el.dataset.panel ?? 'Tabla', client: el.clientHeight, scroll: el.scrollHeight }))
      .filter((entry) => entry.scroll > entry.client);
    expect(overflow).toEqual([]);

    // The chrome is drawn once by the shared layout, and `Usuarios` is the active
    // rail item under Configuración.
    expect(content.querySelectorAll('aside')).toHaveLength(1);
    expect(content.querySelectorAll('button[aria-label="Asistente IA"]')).toHaveLength(1);
    expect(content.querySelector('aside [aria-current="page"]')?.textContent).toBe('Usuarios');
    const rail = content.querySelector('aside') as HTMLElement;
    for (const label of REAL_RAIL_UPPER) {
      const node = [...rail.querySelectorAll('span')].find((el) => el.textContent === label);
      expect(node, `section ${label}`).not.toBeUndefined();
      expect(getComputedStyle(node as HTMLElement).textTransform).toBe('uppercase');
    }
  }
};
