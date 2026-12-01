import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { AppSidebar } from '../generated/AppSidebar';
import { tokenValue } from './styleProbe';

const meta = {
  title: 'UI/AppSidebar',
  component: AppSidebar,
  parameters: { layout: 'fullscreen' },
  args: { activeItem: 'Personal' },
  argTypes: { activeItem: { control: 'text' } },
  render: (args) => (
    <div className="flex h-[767px] bg-(--color-bg-canvas)">
      <AppSidebar {...args} />
    </div>
  )
} satisfies Meta<typeof AppSidebar>;

export default meta;

type Story = StoryObj<typeof meta>;

function getNav(canvasElement: HTMLElement): HTMLElement {
  const nav = canvasElement.querySelector('nav');
  expect(nav).not.toBeNull();
  return nav as HTMLElement;
}

// The rail the pdf4 frames draw, label by label and group by group, in order. Read
// from `App Sidebar > Navegación` in the live design: the pdf3 export this component
// was generated from stops at `Usuarios`, while every frame for screens 05-12 also
// highlights `Talento` under RRHH and `Políticas`, `Áreas`, `Documentos`, `Empresa`
// and `Alertas` under CONFIGURACIÓN. T9 registers those six items additively, so the
// pre-existing items must keep their exact labels and their order.
const DESIGN_RAIL: { section: string; items: string[] }[] = [
  { section: 'Analíticas', items: ['Indicadores', 'Reportes'] },
  { section: 'Finanzas', items: ['Flujo de Caja', 'Estado de Resultados', 'Punto de Equilibrio'] },
  { section: 'Operaciones', items: ['Food Cost', 'Inventarios'] },
  { section: 'RRHH', items: ['Personal', 'Horarios', 'Asistencia', 'Talento'] },
  {
    section: 'Configuración',
    items: ['Apariencia', 'Usuarios', 'Políticas', 'Áreas', 'Documentos', 'Empresa', 'Alertas']
  }
];

/** Each collapsible group with its header label and the item labels in DOM order. */
function railGroups(nav: HTMLElement) {
  return Array.from(nav.querySelectorAll('[data-open]')).map((group) => ({
    section: group.querySelector('button[aria-expanded] > span')?.textContent ?? '',
    items: Array.from(group.querySelectorAll('li button')).map((item) => item.textContent)
  }));
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const aside = canvasElement.querySelector('aside');
    expect(aside).not.toBeNull();
    expect(aside?.textContent).toContain('MENTRA');

    const nav = getNav(canvasElement);
    expect(nav.getAttribute('aria-label')).toBe('Navegación principal');

    // Dashboard + the 18 items across the five groups.
    expect(nav.querySelectorAll('[data-state]')).toHaveLength(19);
    expect(nav.querySelectorAll('button[aria-expanded]')).toHaveLength(5);

    // Exactly one active route, and it is the Personal item drawn in the export.
    const current = nav.querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0].textContent).toBe('Personal');

    expect(aside?.textContent).toContain('Con tecnología de');
  }
};

// Design parity for screens 05-12: the six rail entries the pdf4 frames draw and the
// pdf3 export misses are rendered, in their design groups and positions, and every
// pre-existing item is still there with its exact label and order.
export const RegistersScreens05To12: Story = {
  play: async ({ canvasElement }) => {
    const nav = getNav(canvasElement);

    expect(railGroups(nav)).toEqual(DESIGN_RAIL);

    // `Dashboard` is drawn above the groups and keeps that place and its label.
    const rows = Array.from(nav.querySelectorAll('[data-state]'));
    expect(rows[0].textContent).toBe('Dashboard');
    expect(rows).toHaveLength(19);
  }
};

// The section header is the only collapsible control: collapsing FINANZAS must
// remove its three items while keeping the other groups intact.
export const CollapseSection: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const nav = getNav(canvasElement);
    const header = Array.from(nav.querySelectorAll('button[aria-expanded]')).find(
      (button) => button.textContent === 'Finanzas'
    ) as HTMLButtonElement;
    expect(header).toBeDefined();

    await userEvent.click(header);
    expect(header.getAttribute('aria-expanded')).toBe('false');
    expect(nav.textContent).not.toContain('Flujo de Caja');
    expect(nav.textContent).toContain('Food Cost');
  }
};

export const SelectItem: Story = {
  args: { onSelect: fn() },
  play: async ({ canvasElement, args, userEvent }) => {
    const horarios = Array.from(canvasElement.querySelectorAll('button')).find(
      (button) => button.textContent === 'Horarios'
    ) as HTMLButtonElement;

    await userEvent.click(horarios);
    expect(args.onSelect).toHaveBeenCalledWith('Horarios');
  }
};

export const DarkTheme: Story = {
  parameters: { semantic: 'dark' },
  play: async ({ canvasElement }) => {
    expect(document.documentElement.getAttribute('data-semantic')).toBe('dark');

    const nav = getNav(canvasElement);
    expect(nav.querySelectorAll('[aria-current="page"]')).toHaveLength(1);

    // The rail is `bg/brand` (brand-800 in light, slate-800 in dark) and its
    // navigation uses `text/on-brand`; both must resolve from the dark block.
    const aside = canvasElement.querySelector('aside') as HTMLElement;
    expect(getComputedStyle(aside).backgroundColor).toBe(
      tokenValue('--color-bg-brand', 'background-color')
    );
    expect(tokenValue('--color-bg-brand', 'background-color')).toBe(
      tokenValue('--color-slate-800', 'background-color')
    );

    const wordmark = Array.from(aside.querySelectorAll('span')).find(
      (span) => span.textContent === 'MENTRA'
    ) as HTMLElement;
    expect(getComputedStyle(wordmark).color).toBe(tokenValue('--color-text-on-brand'));

    const current = nav.querySelector('[aria-current="page"]') as HTMLElement;
    expect(getComputedStyle(current).backgroundColor).toBe(
      tokenValue('--color-bg-brand-muted', 'background-color')
    );
    expect(getComputedStyle(current).opacity).toBe('1');
  }
};
