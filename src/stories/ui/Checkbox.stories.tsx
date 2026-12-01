import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Checkbox } from '../generated/Checkbox';
import { declaredStateValues, tokenValue } from './styleProbe';

const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  args: { label: 'Aceptar', defaultChecked: false, disabled: false },
  argTypes: {
    label: { control: 'text' },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' }
  }
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

function getBox(canvasElement: HTMLElement): HTMLInputElement {
  const boxes = canvasElement.querySelectorAll('input[type="checkbox"]');
  expect(boxes).toHaveLength(1);
  return boxes[0] as HTMLInputElement;
}

function getTick(canvasElement: HTMLElement): SVGElement {
  const ticks = canvasElement.querySelectorAll('svg');
  expect(ticks).toHaveLength(1);
  return ticks[0] as unknown as SVGElement;
}

/**
 * The box is a real `<input type="checkbox">` with `appearance: none`, so its
 * state is readable from the DOM (`checked`, `disabled`) and its paint from the
 * computed style. The design fixes the geometry in all eight cells, so it is
 * asserted once here instead of in every story.
 */
function expectBox(
  box: HTMLInputElement,
  expected: { background: string; border: string; borderWidth?: string }
) {
  const style = getComputedStyle(box);
  expect(style.backgroundColor).toBe(tokenValue(expected.background, 'background-color'));
  expect(style.borderTopColor).toBe(tokenValue(expected.border));
  expect(style.borderTopWidth).toBe(expected.borderWidth ?? '1px');
  expect(style.borderTopLeftRadius).toBe('4px');

  const rect = box.getBoundingClientRect();
  expect(Math.round(rect.width)).toBe(18);
  expect(Math.round(rect.height)).toBe(18);
}

const onChange = fn();

export const OffDefault: Story = {
  play: async ({ canvasElement }) => {
    const box = getBox(canvasElement);

    expect(box.checked).toBe(false);
    expect(box.getAttribute('aria-label')).toBe('Aceptar');
    expectBox(box, { background: '--color-bg-surface', border: '--color-icon-muted' });
    // Off draws no tick at all.
    expect(getComputedStyle(getTick(canvasElement)).display).toBe('none');
  }
};

export const OnDefault: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const box = getBox(canvasElement);

    expect(box.checked).toBe(true);
    expectBox(box, { background: '--color-bg-brand', border: '--color-bg-brand' });

    const tick = getTick(canvasElement);
    expect(getComputedStyle(tick).display).not.toBe('none');
    expect(getComputedStyle(tick).stroke).toBe(tokenValue('--color-bg-surface'));
  }
};

// Hover is a `:hover` rule, which the browser derives from real pointer input
// only; `storybook/test`'s `userEvent` dispatches synthetic events, so the
// interaction is performed and the state is read back from the declarations the
// rule carries (see `declaredStateStyle` in `./styleProbe`).
export const OffHover: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const box = getBox(canvasElement);
    expectBox(box, { background: '--color-bg-surface', border: '--color-icon-muted' });

    await userEvent.hover(box);

    // The component writes the hover stroke as the `border` shorthand, the only
    // form the CSSOM can read back when it carries `var()`.
    const declared = declaredStateValues(box, 'border');
    expect(
      declared.some((value) => value.includes('--color-border-strong')),
      'Off/Hover warms the stroke to color/border/strong'
    ).toBe(true);
  }
};

export const OnHover: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement, userEvent }) => {
    const box = getBox(canvasElement);

    await userEvent.hover(box);

    // On/Hover keeps the brand fill and stroke; the checked rule outranks the
    // Off hover rule, which must not leak the warmer border into this cell.
    const declared = declaredStateValues(box, 'border');
    expect(declared.some((value) => value.includes('--color-bg-brand'))).toBe(true);
    expect(
      getComputedStyle(box).backgroundColor,
      'On/Hover keeps the brand fill'
    ).toBe(tokenValue('--color-bg-brand', 'background-color'));
  }
};

// Focus is real: `userEvent.tab()` moves keyboard focus, so `:focus-visible`
// resolves normally and the stroke width is measurable.
export const OffFocus: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const box = getBox(canvasElement);

    await userEvent.tab();
    expect(document.activeElement).toBe(box);

    expectBox(box, {
      background: '--color-bg-surface',
      border: '--color-icon-muted',
      borderWidth: '2px'
    });
  }
};

export const OnFocus: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement, userEvent }) => {
    const box = getBox(canvasElement);

    await userEvent.tab();
    expect(document.activeElement).toBe(box);

    expectBox(box, {
      background: '--color-bg-brand',
      border: '--color-bg-brand',
      borderWidth: '2px'
    });
  }
};

export const OffDisabled: Story = {
  args: { disabled: true, onChange },
  play: async ({ canvasElement, userEvent }) => {
    const box = getBox(canvasElement);

    expect(box.disabled).toBe(true);
    expectBox(box, { background: '--color-bg-sunken', border: '--color-border-subtle' });

    await userEvent.click(box);
    expect(box.checked).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  }
};

export const OnDisabled: Story = {
  args: { defaultChecked: true, disabled: true, onChange },
  play: async ({ canvasElement, userEvent }) => {
    const box = getBox(canvasElement);

    expect(box.checked).toBe(true);
    expect(box.disabled).toBe(true);
    // Disabled/On flattens the fill to brand/300 and the tick to data/2.
    expectBox(box, { background: '--color-brand-300', border: '--color-brand-300' });
    expect(getComputedStyle(getTick(canvasElement)).stroke).toBe(tokenValue('--color-data-2'));

    await userEvent.click(box);
    expect(onChange).not.toHaveBeenCalled();

    // The pointer still rests over a disabled box, so the Disabled cell must win
    // over every hover cell: the flattening may not be undone by hovering.
    await userEvent.hover(box);
    expectBox(box, { background: '--color-brand-300', border: '--color-brand-300' });
    expect(getComputedStyle(getTick(canvasElement)).stroke).toBe(tokenValue('--color-data-2'));
  }
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <Checkbox />
      <Checkbox defaultChecked />
      <Checkbox disabled />
      <Checkbox defaultChecked disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const boxes = Array.from(canvasElement.querySelectorAll('input'));
    expect(boxes.map((box) => box.checked)).toEqual([false, true, false, true]);
    expect(boxes.map((box) => box.disabled)).toEqual([false, false, true, true]);
    expect(boxes.map((box) => getComputedStyle(box).backgroundColor)).toEqual([
      tokenValue('--color-bg-surface', 'background-color'),
      tokenValue('--color-bg-brand', 'background-color'),
      tokenValue('--color-bg-sunken', 'background-color'),
      tokenValue('--color-brand-300', 'background-color')
    ]);
  }
};

export const DarkTheme: Story = {
  parameters: { semantic: 'dark' },
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <Checkbox />
      <Checkbox defaultChecked />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [off, on] = Array.from(canvasElement.querySelectorAll('input'));

    // The dark block repaints the surface and the brand fill to slate/900 and
    // slate/800; in the light theme those two are distinct colours.
    expect(getComputedStyle(off).backgroundColor).toBe(
      tokenValue('--color-bg-surface', 'background-color')
    );
    expect(getComputedStyle(on).backgroundColor).toBe(
      tokenValue('--color-bg-brand', 'background-color')
    );
    expect(tokenValue('--color-bg-brand', 'background-color')).toBe(
      tokenValue('--color-slate-800', 'background-color')
    );
  }
};
