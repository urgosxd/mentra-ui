import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Textarea } from '../generated/Textarea';
import { tokenValue } from './styleProbe';

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  args: { disabled: false, invalid: false },
  argTypes: {
    defaultValue: { control: 'text' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' }
  }
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

const VALUE = 'Escribe una observación sobre el turno';

function getField(canvasElement: HTMLElement): HTMLTextAreaElement {
  const fields = canvasElement.querySelectorAll('textarea');
  expect(fields).toHaveLength(1);
  return fields[0] as HTMLTextAreaElement;
}

/**
 * The design fixes the field's geometry in all five cells: 280×96, 12px/10px
 * padding, 8px radius, 14px type over a 20px line.
 */
function expectGeometry(field: HTMLTextAreaElement) {
  const style = getComputedStyle(field);
  expect(style.paddingLeft).toBe('12px');
  expect(style.paddingRight).toBe('12px');
  expect(style.paddingTop).toBe('10px');
  expect(style.paddingBottom).toBe('10px');
  expect(style.borderTopLeftRadius).toBe('8px');
  expect(style.fontSize).toBe('14px');
  expect(style.lineHeight).toBe('20px');

  const rect = field.getBoundingClientRect();
  expect(Math.round(rect.width)).toBe(280);
  expect(Math.round(rect.height)).toBe(96);
}

function expectStroke(
  field: HTMLTextAreaElement,
  expected: { background: string; border: string; borderWidth?: string }
) {
  const style = getComputedStyle(field);
  expect(style.backgroundColor).toBe(tokenValue(expected.background, 'background-color'));
  expect(style.borderTopColor).toBe(tokenValue(expected.border));
  expect(style.borderTopWidth).toBe(expected.borderWidth ?? '1px');
}

export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const field = getField(canvasElement);

    expectGeometry(field);
    expect(field).toHaveValue(VALUE);
    expectStroke(field, { background: '--color-bg-surface', border: '--color-border-subtle' });
    expect(getComputedStyle(field).color).toBe(tokenValue('--color-text-secondary'));
    expect(field.disabled).toBe(false);
    expect(field.getAttribute('aria-invalid')).toBeNull();
    expect(field.hasAttribute('data-invalid')).toBe(false);

    // Real interaction: the field is editable and keeps a second line.
    await userEvent.clear(field);
    await expect(field).toHaveValue('');
    await userEvent.type(field, 'Turno noche');
    await expect(field).toHaveValue('Turno noche');
  }
};

export const Hover: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const field = getField(canvasElement);

    await userEvent.hover(field);

    // The design's State=Hover cell repeats every Default token — no colour, width
    // or label change — so hovering must leave the field exactly as it was.
    expectStroke(field, { background: '--color-bg-surface', border: '--color-border-subtle' });
    expect(getComputedStyle(field).color).toBe(tokenValue('--color-text-secondary'));
  }
};

export const Focus: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const field = getField(canvasElement);
    expect(getComputedStyle(field).borderTopWidth).toBe('1px');

    await userEvent.tab();
    expect(document.activeElement).toBe(field);

    // Focus doubles the stroke and paints it with the focus token.
    expectStroke(field, {
      background: '--color-bg-surface',
      border: '--color-border-focus',
      borderWidth: '2px'
    });
  }
};

export const Invalid: Story = {
  args: { invalid: true },
  play: async ({ canvasElement }) => {
    const field = getField(canvasElement);

    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(field.getAttribute('data-invalid')).toBe('true');
    // Invalid is a 1px danger stroke, not a thickened one.
    expectStroke(field, { background: '--color-bg-surface', border: '--color-text-danger' });
  }
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const field = getField(canvasElement);

    expect(field.disabled).toBe(true);
    // Disabled keeps the subtle stroke and drops the copy to text/muted.
    expectStroke(field, { background: '--color-bg-surface', border: '--color-border-subtle' });
    expect(getComputedStyle(field).color).toBe(tokenValue('--color-text-muted'));
    await expect(field).toHaveValue(VALUE);
  }
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'flex-start' }}>
      <Textarea />
      <Textarea invalid />
      <Textarea disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const fields = Array.from(canvasElement.querySelectorAll('textarea'));
    expect(fields).toHaveLength(3);
    expect(fields.map((field) => field.getAttribute('aria-invalid'))).toEqual([
      null,
      'true',
      null
    ]);
    expect(fields.map((field) => field.disabled)).toEqual([false, false, true]);
    expect(fields.map((field) => getComputedStyle(field).borderTopColor)).toEqual([
      tokenValue('--color-border-subtle'),
      tokenValue('--color-text-danger'),
      tokenValue('--color-border-subtle')
    ]);
  }
};

export const DarkTheme: Story = {
  parameters: { semantic: 'dark' },
  render: () => <Textarea invalid />,
  play: async ({ canvasElement }) => {
    const field = getField(canvasElement);

    expect(getComputedStyle(field).backgroundColor).toBe(
      tokenValue('--color-bg-surface', 'background-color')
    );
    // The dark block repaints both the surface (slate/900) and the danger ink.
    expect(getComputedStyle(field).borderTopColor).toBe(tokenValue('--color-text-danger'));
    expect(tokenValue('--color-text-danger')).toBe(tokenValue('--color-red-300'));
  }
};
