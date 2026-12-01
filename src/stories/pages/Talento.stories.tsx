import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Talento } from '../../prototype/screens/Talento';

const meta = {
  title: 'Pages/05 · Talento',
  component: Talento,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className="h-[1180px] w-[1440px] bg-(--color-bg-canvas)">
      <Talento {...args} />
    </div>
  )
} satisfies Meta<typeof Talento>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Copy the design draws in frame 398114963:154, verbatim, region by region. */
const DESIGN_TEXTS = [
  // Topbar chrome
  'Talento · Banco de candidatos',
  '1 – 31 Mar 2025',
  'Gerencia',
  // Page header + actions
  'RRHH / Talento',
  'Talento',
  'Banco de candidatos para restaurantes: busca el perfil que necesitas y compara su afinidad con el puesto.',
  'Filtros',
  '＋ Nuevo registro',
  // KPI row
  'Candidatos en el banco',
  '16',
  '6 perfiles nuevos este mes',
  'Con afinidad ≥ 80 %',
  '6',
  'Para los puestos abiertos',
  'Postulaciones esta semana',
  '7',
  'Cocina y salón',
  'Tiempo medio de cobertura',
  '12 días',
  '+3 días vs. mes anterior',
  // Search panel
  'Describe el perfil que buscas',
  'Buscar perfil',
  'Prueba:',
  'Cocinero con 5 años',
  'Bartender bilingüe',
  'Moza con inglés',
  'Administrador con costos',
  '“Moza con inglés avanzado, medio tiempo”',
  'Área: Salón',
  'Idioma: Inglés (intermedio +)',
  'Edad 18 – 35',
  // Candidates panel
  '6 perfiles ordenados por afinidad',
  'Afinidad con tu búsqueda',
  'Rosa Huamán Quispe',
  'Cocinera · Cocina',
  '92 %',
  'EXPERIENCIA',
  '6 años',
  'DISTRITO',
  'Wanchaq',
  'PRETENSIÓN',
  'S/ 2 200',
  'QU Nativo',
  'EN Básico',
  'Luis Alberto Condori',
  'Chef de partida · Cocina',
  '84 %',
  '9 años',
  'Santiago',
  'S/ 3 200',
  'EN Intermedio',
  'Camila Rojas Vargas',
  'Moza · Salón',
  '81 %',
  '3 años',
  'Cusco',
  'S/ 1 400',
  'EN Avanzado',
  'FR Básico',
  'Jhonatan Mamani Ccahua',
  'Bartender · Barra',
  '76 %',
  '5 años',
  'San Sebastián',
  'S/ 2 000',
  'Andrea Salas Pinto',
  'Jefa de salón · Salón',
  '74 %',
  '8 años',
  'S/ 3 000',
  'PT Intermedio',
  'Kevin Huallpa Ttito',
  'Ayudante de cocina · Cocina',
  '68 %',
  '1 año',
  'S/ 1 130',
  'QU Intermedio',
  'Mostrando 1 – 6 de 16 perfiles',
  '‹',
  '›',
  // Candidate profile panel
  'Perfil del candidato',
  '27 años · Wanchaq · Postuló el 03/03/2025',
  '92 % de afinidad',
  'Muy por encima del promedio',
  '✓ Cocina',
  '✓ 6 años de exp.',
  '≈ Inglés básico',
  'Datos clave',
  'DISPONIBILIDAD',
  'Tiempo completo',
  'CARNÉ DE SANIDAD',
  'Vigente',
  'TELÉFONO',
  '+51 984 556 312',
  'CORREO',
  'rosa.human@ejemplo.com',
  'Idiomas',
  'Quechua',
  'Nativo',
  'Inglés',
  'Básico',
  'Experiencia',
  'Cocinera de línea — Restaurante Inka Fusión',
  '2021 – 2025 · Estación caliente para 180 cubiertos diarios',
  'Ayudante de cocina — Picantería Doña María',
  '2019 – 2021 · Fondos, guisos y entradas',
  'Referencias',
  'Lucía Paredes — Jefa de cocina, Inka Fusión',
  'Contactada el 12/02 · +51 987 654 321',
  'Marco Quispe — Chef ejecutivo, Delfines',
  'Contactada el 18/02 · +51 912 345 678',
  'Nota de selección',
  'Cumple los 2 años de experiencia y el inglés intermedio. Falta confirmar disponibilidad para turnos rotativos antes de la entrevista final.',
  'Ver CV',
  'Contactar'
];

function screen(canvasElement: HTMLElement): HTMLElement {
  const root = canvasElement.firstElementChild;
  expect(root).not.toBeNull();
  return root as HTMLElement;
}

export const Default: Story = {
  play: async ({ canvasElement, parameters }) => {
    // Layout guard. The `sb-main-fullscreen` class this parameter is supposed to
    // apply never reaches a body reachable from `play` in this runner: portable
    // stories render into their own container. The resolved parameter is asserted
    // from the story context instead, so a typo such as `{ layout: 'bogus' }`
    // (type-loose in Storybook 10.6) still fails.
    expect(parameters.layout).toBe('fullscreen');

    const content = screen(canvasElement);

    // S1: the page heading is exactly `Talento`, drawn once as the document heading.
    const heading = within(content).getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Talento');

    for (const text of DESIGN_TEXTS) {
      expect(content.textContent).toContain(text);
    }

    // The export draws the search prompt as the field's placeholder copy.
    expect(
      content.querySelector(
        'input[placeholder="Moza con inglés avanzado y 2 años de experiencia, medio tiempo"]'
      )
    ).not.toBeNull();

    // Six candidate cards, ordered by affinity, two per row.
    const candidates = content.querySelectorAll('[data-candidate]');
    expect(candidates).toHaveLength(6);
    // The export frames each card at 323px inside a 658px body; the 1px hairline of
    // the panel is drawn inside the same 690px box, so both cards render 322px wide.
    expect(candidates[0].getBoundingClientRect().width).toBe(322);
    expect(candidates[1].getBoundingClientRect().top).toBe(candidates[0].getBoundingClientRect().top);
    expect(candidates[0].textContent).toContain('Rosa Huamán Quispe');
    expect(candidates[5].textContent).toContain('Kevin Huallpa Ttito');
    // Three matches at or above 80 % paint the success badge, three the warning one.
    expect(content.querySelectorAll('[data-candidate] [data-tone="Positivo"]')).toHaveLength(3);
    expect(content.querySelectorAll('[data-candidate] [data-tone="Advertencia"]')).toHaveLength(3);

    // Pills of the search panel: four suggestions plus the three active filters.
    expect(content.querySelectorAll('[data-suggestion]')).toHaveLength(4);
    expect(content.querySelectorAll('[data-filter-pill]')).toHaveLength(3);
    // The search chip of the active filters is the only one on the brand surface.
    expect(content.querySelectorAll('[data-active-search]')).toHaveLength(1);

    // Profile panel: the 92 % affinity bar and the two language bars.
    const affinity = content.querySelector('[data-affinity-fill]');
    expect(affinity).not.toBeNull();
    expect((affinity as HTMLElement).style.width).toBe('92%');
    const languages = content.querySelectorAll('[data-language]');
    expect(languages).toHaveLength(2);
    expect((languages[1].querySelector('[data-language-fill]') as HTMLElement).style.width).toBe('25%');

    // Pager of the list panel: previous, three pages, next.
    expect(content.querySelectorAll('[data-page]')).toHaveLength(5);

    // Geometry of the export: 279×138 KPI cards over a 690px column and a 450px panel.
    const kpiCards = content.querySelectorAll('[data-kpi-card]');
    expect(kpiCards).toHaveLength(4);
    expect(kpiCards[0].getBoundingClientRect().width).toBe(279);
    expect(kpiCards[0].getBoundingClientRect().height).toBe(138);

    expect(content.querySelector('[data-panel="Búsqueda de perfil"]')?.getBoundingClientRect().width).toBe(690);
    expect(content.querySelector('[data-panel="Candidatos"]')?.getBoundingClientRect().width).toBe(690);
    expect(content.querySelector('[data-panel="Perfil del candidato"]')?.getBoundingClientRect().width).toBe(450);

    // No panel clips what the export draws inside it.
    const overflow = [...content.querySelectorAll<HTMLElement>('[data-panel]')]
      .map((el) => ({ panel: el.dataset.panel, client: el.clientHeight, scroll: el.scrollHeight }))
      .filter((entry) => entry.scroll > entry.client);
    expect(overflow).toEqual([]);

    // The chrome is drawn once by the shared layout.
    expect(content.querySelectorAll('aside')).toHaveLength(1);
    expect(content.querySelectorAll('button[aria-label="Asistente IA"]')).toHaveLength(1);
  }
};
