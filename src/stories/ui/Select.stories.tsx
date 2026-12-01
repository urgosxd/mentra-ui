import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Select } from '../generated/Select';
import { tokenValue } from './styleProbe';

const meta = {
  title: 'UI/Select',
  component: Select,
  args: { size: 'Md', invalid: false, disabled: false },
  argTypes: {
    size: { control: 'select', options: ['Sm', 'Md', 'Lg'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' }
  }
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

const SIZES = ['Sm', 'Md', 'Lg'] as const;
type SelectSize = (typeof SIZES)[number];

type SelectState = 'Default' | 'Hover' | 'Focus' | 'Invalid' | 'Disabled';

/** The design's `Size` axis fixes the box height and the label size. */
const HEIGHT: Record<SelectSize, number> = { Sm: 32, Md: 36, Lg: 44 };
const FONT_SIZE: Record<SelectSize, string> = { Sm: '12px', Md: '14px', Lg: '14px' };

function getSelect(canvasElement: HTMLElement): HTMLSelectElement {
  const selects = canvasElement.querySelectorAll('select');
  expect(selects).toHaveLength(1);
  return selects[0] as HTMLSelectElement;
}

/** The border lives on the wrapper so the control keeps its native semantics. */
function getWrapper(select: HTMLSelectElement): HTMLElement {
  const wrapper = select.parentElement;
  expect(wrapper).not.toBeNull();
  return wrapper as HTMLElement;
}

function expectGeometry(select: HTMLSelectElement, size: SelectSize) {
  const wrapper = getWrapper(select);
  const style = getComputedStyle(wrapper);

  const rect = wrapper.getBoundingClientRect();
  expect(Math.round(rect.width)).toBe(190);
  expect(Math.round(rect.height)).toBe(HEIGHT[size]);

  expect(style.paddingLeft).toBe('16px');
  expect(style.paddingRight).toBe('16px');
  expect(style.columnGap).toBe('8px');
  expect(style.borderTopLeftRadius).toBe('8px');
  expect(getComputedStyle(select).fontSize).toBe(FONT_SIZE[size]);

  // The chevron follows the design: 12×12, 1.5px stroke, muted ink.
  const chevron = wrapper.querySelector('svg');
  expect(chevron).not.toBeNull();
  expect(Math.round((chevron as SVGElement).getBoundingClientRect().width)).toBe(12);
  expect(getComputedStyle(chevron as SVGElement).strokeWidth).toBe('1.5px');
  expect(getComputedStyle(chevron as SVGElement).stroke).toBe(tokenValue('--color-icon-muted'));
}

/**
 * One story per `Size` × `State` cell of the design's matrix.
 *
 * The stroke is a `:focus-within` / `data-*` rule on the wrapper, so Focus is a
 * real click and the rest are read off the computed style. Hover changes nothing:
 * the design's `State=Hover` cells repeat every `State=Default` token for Md and
 * Lg, and for Sm only swap the chevron from `color/text/secondary` to
 * `color/icon/muted` — the chevron keeps the muted ink in every cell here, see the
 * note in `../generated/Select`.
 */
function stateStory(size: SelectSize, state: SelectState): Story {
  return {
    args: { size, invalid: state === 'Invalid', disabled: state === 'Disabled' },
    play: async ({ canvasElement, userEvent }) => {
      const select = getSelect(canvasElement);
      const wrapper = getWrapper(select);

      expectGeometry(select, size);
      expect(select.value).toBe('');
      expect(select.options[0].textContent).toBe('Seleccionar');

      if (state === 'Hover') {
        const before = getComputedStyle(wrapper);
        await userEvent.hover(wrapper);
        const after = getComputedStyle(wrapper);
        expect(after.borderTopWidth).toBe(before.borderTopWidth);
        expect(after.borderTopColor).toBe(tokenValue('--color-border-subtle'));
        expect(getComputedStyle(select).color).toBe(tokenValue('--color-text-secondary'));
        return;
      }

      if (state === 'Focus') {
        await userEvent.click(select);
        expect(document.activeElement).toBe(select);

        const focused = getComputedStyle(wrapper);
        expect(focused.borderTopWidth).toBe('2px');
        expect(focused.borderTopColor).toBe(tokenValue('--color-border-focus'));
        return;
      }

      if (state === 'Invalid') {
        expect(wrapper.getAttribute('data-invalid')).toBe('true');
        expect(select.getAttribute('aria-invalid')).toBe('true');
        // Invalid is a 1px danger stroke; the label keeps its secondary ink.
        expect(getComputedStyle(wrapper).borderTopWidth).toBe('1px');
        expect(getComputedStyle(wrapper).borderTopColor).toBe(tokenValue('--color-text-danger'));
        expect(getComputedStyle(select).color).toBe(tokenValue('--color-text-secondary'));
        return;
      }

      if (state === 'Disabled') {
        expect(select.disabled).toBe(true);
        expect(wrapper.getAttribute('data-disabled')).toBe('true');
        expect(getComputedStyle(wrapper).borderTopColor).toBe(
          tokenValue('--color-border-subtle')
        );
        expect(getComputedStyle(select).color).toBe(tokenValue('--color-text-muted'));
        return;
      }

      // Default: 1px subtle stroke, secondary ink, no invalid/disabled marker.
      expect(wrapper.hasAttribute('data-invalid')).toBe(false);
      expect(wrapper.hasAttribute('data-disabled')).toBe(false);
      expect(getComputedStyle(wrapper).borderTopWidth).toBe('1px');
      expect(getComputedStyle(wrapper).borderTopColor).toBe(tokenValue('--color-border-subtle'));
      expect(getComputedStyle(select).color).toBe(tokenValue('--color-text-secondary'));
    }
  };
}

export const SmDefault: Story = stateStory('Sm', 'Default');
export const SmHover: Story = stateStory('Sm', 'Hover');
export const SmFocus: Story = stateStory('Sm', 'Focus');
export const SmInvalid: Story = stateStory('Sm', 'Invalid');
export const SmDisabled: Story = stateStory('Sm', 'Disabled');

export const MdDefault: Story = stateStory('Md', 'Default');
export const MdHover: Story = stateStory('Md', 'Hover');
export const MdFocus: Story = stateStory('Md', 'Focus');
export const MdInvalid: Story = stateStory('Md', 'Invalid');
export const MdDisabled: Story = stateStory('Md', 'Disabled');

export const LgDefault: Story = stateStory('Lg', 'Default');
export const LgHover: Story = stateStory('Lg', 'Hover');
export const LgFocus: Story = stateStory('Lg', 'Focus');
export const LgInvalid: Story = stateStory('Lg', 'Invalid');
export const LgDisabled: Story = stateStory('Lg', 'Disabled');

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <Select size="Sm" />
      <Select size="Md" />
      <Select size="Lg" />
      <Select size="Md" invalid />
      <Select size="Md" disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const wrappers = Array.from(canvasElement.querySelectorAll('select')).map(
      (select) => select.parentElement as HTMLElement
    );
    expect(wrappers.map((wrapper) => Math.round(wrapper.getBoundingClientRect().height))).toEqual([
      32, 36, 44, 36, 36
    ]);
    expect(wrappers.map((wrapper) => wrapper.getAttribute('data-invalid'))).toEqual([
      null,
      null,
      null,
      'true',
      null
    ]);
    expect(wrappers.map((wrapper) => wrapper.getAttribute('data-disabled'))).toEqual([
      null,
      null,
      null,
      null,
      'true'
    ]);
  }
};

export const DarkTheme: Story = {
  parameters: { semantic: 'dark' },
  render: () => <Select invalid />,
  play: async ({ canvasElement }) => {
    const select = getSelect(canvasElement);
    const wrapper = getWrapper(select);

    expect(getComputedStyle(wrapper).backgroundColor).toBe(
      tokenValue('--color-bg-surface', 'background-color')
    );
    expect(getComputedStyle(wrapper).borderTopColor).toBe(tokenValue('--color-text-danger'));
    // `color/text/danger` follows the dark block to red/300.
    expect(tokenValue('--color-text-danger')).toBe(tokenValue('--color-red-300'));
  }
};
