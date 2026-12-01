import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Radio } from '../generated/Radio';
import { declaredStateValues, tokenValue } from './styleProbe';

const meta = {
  title: 'UI/Radio',
  component: Radio,
  args: { label: 'Opción', defaultChecked: false, disabled: false },
  argTypes: {
    label: { control: 'text' },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' }
  }
} satisfies Meta<typeof Radio>;

export default meta;

type Story = StoryObj<typeof meta>;

function getCircle(canvasElement: HTMLElement): HTMLInputElement {
  const circles = canvasElement.querySelectorAll('input[type="radio"]');
  expect(circles).toHaveLength(1);
  return circles[0] as HTMLInputElement;
}

/** The design's 8×8 `Dot` ellipse, rendered as a sibling span. */
function getDot(canvasElement: HTMLElement): HTMLElement {
  const dots = canvasElement.querySelectorAll('span > span');
  expect(dots).toHaveLength(1);
  return dots[0] as HTMLElement;
}

/**
 * The circle is a real `<input type="radio">` with `appearance: none`. On/Off is
 * the DOM's `checked`, Disabled its native `disabled`, and the paint is read from
 * the computed style instead of from class names.
 */
function expectCircle(
  circle: HTMLInputElement,
  expected: { background: string; border: string; borderWidth?: string }
) {
  const style = getComputedStyle(circle);
  expect(style.backgroundColor).toBe(tokenValue(expected.background, 'background-color'));
  expect(style.borderTopColor).toBe(tokenValue(expected.border));
  expect(style.borderTopWidth).toBe(expected.borderWidth ?? '1px');
  // Fully rounded: the pill radius resolves to at least half the 18px box.
  expect(Number.parseFloat(style.borderTopLeftRadius)).toBeGreaterThanOrEqual(9);

  const rect = circle.getBoundingClientRect();
  expect(Math.round(rect.width)).toBe(18);
  expect(Math.round(rect.height)).toBe(18);
}

function expectDot(dot: HTMLElement, expected: { color: string | null }) {
  const style = getComputedStyle(dot);
  if (expected.color === null) {
    expect(style.display).toBe('none');
    return;
  }
  expect(style.display).not.toBe('none');
  expect(style.backgroundColor).toBe(tokenValue(expected.color, 'background-color'));
  expect(Math.round(dot.getBoundingClientRect().width)).toBe(8);
  expect(Math.round(dot.getBoundingClientRect().height)).toBe(8);
}

const onChange = fn();

export const OffDefault: Story = {
  play: async ({ canvasElement }) => {
    const circle = getCircle(canvasElement);

    expect(circle.checked).toBe(false);
    expect(circle.getAttribute('aria-label')).toBe('Opción');
    expectCircle(circle, { background: '--color-bg-surface', border: '--color-icon-muted' });
    expectDot(getDot(canvasElement), { color: null });
  }
};

export const OnDefault: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const circle = getCircle(canvasElement);

    expect(circle.checked).toBe(true);
    // On keeps the surface fill: the selection is the 2px brand ring plus the dot.
    expectCircle(circle, {
      background: '--color-bg-surface',
      border: '--color-bg-brand',
      borderWidth: '2px'
    });
    expectDot(getDot(canvasElement), { color: '--color-bg-brand' });
  }
};

export const OffHover: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const circle = getCircle(canvasElement);
    expectCircle(circle, { background: '--color-bg-surface', border: '--color-icon-muted' });

    await userEvent.hover(circle);

    const declared = declaredStateValues(circle, 'border');

    expect(
      declared.some((value) => value.includes('--color-border-strong')),
      'Off/Hover warms the ring to color/border/strong'
    ).toBe(true);
    expectDot(getDot(canvasElement), { color: null });
  }
};

export const OnHover: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement, userEvent }) => {
    const circle = getCircle(canvasElement);

    await userEvent.hover(circle);

    // On/Hover keeps the 2px brand ring; the warmer Off border must not apply.
    const declared = declaredStateValues(circle, 'border');
    expect(declared.some((value) => value.includes('--color-bg-brand'))).toBe(true);
    expect(getComputedStyle(circle).borderTopWidth).toBe('2px');
    expectDot(getDot(canvasElement), { color: '--color-bg-brand' });
  }
};

export const OffFocus: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const circle = getCircle(canvasElement);

    await userEvent.tab();
    expect(document.activeElement).toBe(circle);

    expectCircle(circle, {
      background: '--color-bg-surface',
      border: '--color-icon-muted',
      borderWidth: '2px'
    });
    expectDot(getDot(canvasElement), { color: null });
  }
};

export const OnFocus: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement, userEvent }) => {
    const circle = getCircle(canvasElement);

    await userEvent.tab();
    expect(document.activeElement).toBe(circle);

    expectCircle(circle, {
      background: '--color-bg-surface',
      border: '--color-bg-brand',
      borderWidth: '2px'
    });
    expectDot(getDot(canvasElement), { color: '--color-bg-brand' });
  }
};

export const OffDisabled: Story = {
  args: { disabled: true, onChange },
  play: async ({ canvasElement, userEvent }) => {
    const circle = getCircle(canvasElement);

    expect(circle.disabled).toBe(true);
    expectCircle(circle, { background: '--color-bg-sunken', border: '--color-border-subtle' });

    await userEvent.click(circle);
    expect(circle.checked).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
    expectDot(getDot(canvasElement), { color: null });
  }
};

export const OnDisabled: Story = {
  args: { defaultChecked: true, disabled: true, onChange },
  play: async ({ canvasElement, userEvent }) => {
    const circle = getCircle(canvasElement);

    expect(circle.checked).toBe(true);
    expect(circle.disabled).toBe(true);
    // Disabled/On keeps the 2px ring and the dot, both flattened to brand/300.
    expectCircle(circle, {
      background: '--color-bg-sunken',
      border: '--color-brand-300',
      borderWidth: '2px'
    });
    expectDot(getDot(canvasElement), { color: '--color-brand-300' });

    await userEvent.click(circle);
    expect(onChange).not.toHaveBeenCalled();

    // The pointer still rests over a disabled circle, so the Disabled cell must
    // win over every hover cell: hovering may not widen the ring back to 1px.
    await userEvent.hover(circle);
    expectCircle(circle, {
      background: '--color-bg-sunken',
      border: '--color-brand-300',
      borderWidth: '2px'
    });
    expectDot(getDot(canvasElement), { color: '--color-brand-300' });
  }
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <Radio name="states-off" />
      <Radio name="states-on" defaultChecked />
      <Radio name="states-disabled-off" disabled />
      <Radio name="states-disabled-on" defaultChecked disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    // Each control gets its own radio group name, so `defaultChecked` is not
    // overwritten by a later member of the same group.
    const circles = Array.from(canvasElement.querySelectorAll('input'));
    expect(circles.map((circle) => circle.checked)).toEqual([false, true, false, true]);
    expect(circles.map((circle) => circle.disabled)).toEqual([false, false, true, true]);
    expect(circles.map((circle) => getComputedStyle(circle).borderTopColor)).toEqual([
      tokenValue('--color-icon-muted'),
      tokenValue('--color-bg-brand'),
      tokenValue('--color-border-subtle'),
      tokenValue('--color-brand-300')
    ]);
  }
};

export const DarkTheme: Story = {
  parameters: { semantic: 'dark' },
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <Radio name="dark-off" />
      <Radio name="dark-on" defaultChecked />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [off, on] = Array.from(canvasElement.querySelectorAll('input'));

    // `color/icon/muted` follows the dark block to slate/400 while the brand ring
    // moves to slate/800; neither may keep its light value.
    expect(getComputedStyle(off).borderTopColor).toBe(tokenValue('--color-icon-muted'));
    expect(getComputedStyle(on).borderTopColor).toBe(tokenValue('--color-bg-brand'));
    expect(tokenValue('--color-icon-muted')).toBe(tokenValue('--color-slate-400'));
  }
};
