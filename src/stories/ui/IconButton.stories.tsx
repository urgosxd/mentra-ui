import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { IconButton } from '../generated/IconButton';
import { declaredStateValues, tokenValue } from './styleProbe';

const meta = {
  title: 'UI/IconButton',
  component: IconButton,
  args: { size: 'Md', style: 'Primary', label: 'Agregar', disabled: false },
  argTypes: {
    size: { control: 'select', options: ['Sm', 'Md', 'Lg'] },
    style: { control: 'select', options: ['Primary', 'Tertiary'] },
    label: { control: 'text' },
    disabled: { control: 'boolean' }
  }
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

type IconButtonSize = 'Sm' | 'Md' | 'Lg';
type IconButtonStyle = 'Primary' | 'Tertiary';
type IconButtonState = 'Default' | 'Hover' | 'Focus' | 'Disabled';

/** Height = glyph + twice the inline padding, so the button is square. */
const SIZE: Record<IconButtonSize, { box: number; glyph: number; padding: string }> = {
  Sm: { box: 28, glyph: 14, padding: '7px' },
  Md: { box: 36, glyph: 16, padding: '10px' },
  Lg: { box: 44, glyph: 18, padding: '13px' }
};

const STYLES: IconButtonStyle[] = ['Primary', 'Tertiary'];
const SIZES: IconButtonSize[] = ['Sm', 'Md', 'Lg'];

function getButton(canvasElement: HTMLElement): HTMLButtonElement {
  const buttons = canvasElement.querySelectorAll('button');
  expect(buttons).toHaveLength(1);
  return buttons[0] as HTMLButtonElement;
}

function getGlyph(button: HTMLButtonElement): SVGElement {
  const glyphs = button.querySelectorAll('svg');
  expect(glyphs).toHaveLength(1);
  return glyphs[0] as unknown as SVGElement;
}

function expectGeometry(button: HTMLButtonElement, size: IconButtonSize) {
  const geometry = SIZE[size];
  const style = getComputedStyle(button);

  const rect = button.getBoundingClientRect();
  expect(Math.round(rect.width)).toBe(geometry.box);
  expect(Math.round(rect.height)).toBe(geometry.box);
  expect(style.paddingLeft).toBe(geometry.padding);
  expect(style.paddingRight).toBe(geometry.padding);
  expect(style.borderTopLeftRadius).toBe('8px');

  const glyph = getGlyph(button).getBoundingClientRect();
  expect(Math.round(glyph.width)).toBe(geometry.glyph);
  expect(Math.round(glyph.height)).toBe(geometry.glyph);
}

/**
 * One story per `Size` × `Style` × `State` cell of the design's 24-variant matrix.
 *
 * Hover is a `:hover` rule and cannot be computed under synthetic pointer events,
 * so it is read back from the declarations the rule carries; Focus is real
 * (`userEvent.tab()` on the only focusable element in the canvas).
 */
function variantStory(
  size: IconButtonSize,
  buttonStyle: IconButtonStyle,
  state: IconButtonState
): Story {
  const primary = buttonStyle === 'Primary';

  // Resting tokens per style, straight from the design.
  const skin = primary
    ? { background: '--color-bg-brand', border: '--color-bg-brand', ink: '--color-bg-surface' }
    : {
        background: '--color-bg-surface',
        border: '--color-border-subtle',
        ink: '--color-text-primary'
      };

  return {
    args: {
      size,
      style: buttonStyle,
      label: 'Agregar',
      disabled: state === 'Disabled'
    },
    play: async ({ canvasElement, userEvent }) => {
      const button = getButton(canvasElement);
      const glyph = getGlyph(button);

      expect(button.getAttribute('type')).toBe('button');
      expect(button.getAttribute('aria-label')).toBe('Agregar');
      expect(button.getAttribute('data-size')).toBe(size);
      expect(button.getAttribute('data-style')).toBe(buttonStyle);
      expectGeometry(button, size);

      if (state === 'Hover') {
        await userEvent.hover(button);

        const declared = declaredStateValues(button, 'background-color');
        if (primary) {
          // Primary/Hover repeats the Default fill: the design repaints nothing.
          expect(declared.some((value) => value.includes('--color-bg-brand'))).toBe(true);
          expect(getComputedStyle(button).backgroundColor).toBe(
            tokenValue('--color-bg-brand', 'background-color')
          );
        } else {
          expect(
            declared.some((value) => value.includes('--color-bg-sunken')),
            'Tertiary/Hover washes the surface with color/bg/sunken'
          ).toBe(true);
          expect(getComputedStyle(button).borderTopColor).toBe(
            tokenValue('--color-border-subtle')
          );
        }
        expect(getComputedStyle(glyph).stroke).toBe(tokenValue(skin.ink));
        return;
      }

      if (state === 'Focus') {
        await userEvent.tab();
        expect(document.activeElement).toBe(button);

        // Focus is a 2px stroke of the same colour the design gives the border:
        // `color/border/focus` on Tertiary, but `color/bg/brand` on Primary —
        // i.e. the Primary ring is the fill colour, per the design cell.
        expect(getComputedStyle(button).borderTopWidth).toBe('2px');
        expect(getComputedStyle(button).borderTopColor).toBe(
          tokenValue(primary ? '--color-bg-brand' : '--color-border-focus')
        );
        expect(getComputedStyle(glyph).stroke).toBe(tokenValue(skin.ink));
        return;
      }

      if (state === 'Disabled') {
        expect(button.disabled).toBe(true);
        await userEvent.click(button);

        // Hovering a disabled button must not repaint it either: Tertiary has a
        // hover wash that the Disabled cell has to outrank.
        await userEvent.hover(button);

        // Disabled flattens Primary to brand/300 with a data/2 glyph; Tertiary
        // keeps its surface and hairline and drops the glyph to icon/muted.
        expect(getComputedStyle(button).backgroundColor).toBe(
          tokenValue(primary ? '--color-brand-300' : '--color-bg-surface', 'background-color')
        );
        expect(getComputedStyle(button).borderTopColor).toBe(
          tokenValue(primary ? '--color-brand-300' : '--color-border-subtle')
        );
        expect(getComputedStyle(glyph).stroke).toBe(
          tokenValue(primary ? '--color-data-2' : '--color-icon-muted')
        );
        return;
      }

      expect(button.disabled).toBe(false);
      expect(getComputedStyle(button).backgroundColor).toBe(
        tokenValue(skin.background, 'background-color')
      );
      expect(getComputedStyle(button).borderTopWidth).toBe('1px');
      expect(getComputedStyle(button).borderTopColor).toBe(tokenValue(skin.border));
      expect(getComputedStyle(glyph).stroke).toBe(tokenValue(skin.ink));
    }
  };
}

export const SmPrimaryDefault: Story = variantStory('Sm', 'Primary', 'Default');
export const SmPrimaryHover: Story = variantStory('Sm', 'Primary', 'Hover');
export const SmPrimaryFocus: Story = variantStory('Sm', 'Primary', 'Focus');
export const SmPrimaryDisabled: Story = variantStory('Sm', 'Primary', 'Disabled');
export const SmTertiaryDefault: Story = variantStory('Sm', 'Tertiary', 'Default');
export const SmTertiaryHover: Story = variantStory('Sm', 'Tertiary', 'Hover');
export const SmTertiaryFocus: Story = variantStory('Sm', 'Tertiary', 'Focus');
export const SmTertiaryDisabled: Story = variantStory('Sm', 'Tertiary', 'Disabled');

export const MdPrimaryDefault: Story = variantStory('Md', 'Primary', 'Default');
export const MdPrimaryHover: Story = variantStory('Md', 'Primary', 'Hover');
export const MdPrimaryFocus: Story = variantStory('Md', 'Primary', 'Focus');
export const MdPrimaryDisabled: Story = variantStory('Md', 'Primary', 'Disabled');
export const MdTertiaryDefault: Story = variantStory('Md', 'Tertiary', 'Default');
export const MdTertiaryHover: Story = variantStory('Md', 'Tertiary', 'Hover');
export const MdTertiaryFocus: Story = variantStory('Md', 'Tertiary', 'Focus');
export const MdTertiaryDisabled: Story = variantStory('Md', 'Tertiary', 'Disabled');

export const LgPrimaryDefault: Story = variantStory('Lg', 'Primary', 'Default');
export const LgPrimaryHover: Story = variantStory('Lg', 'Primary', 'Hover');
export const LgPrimaryFocus: Story = variantStory('Lg', 'Primary', 'Focus');
export const LgPrimaryDisabled: Story = variantStory('Lg', 'Primary', 'Disabled');
export const LgTertiaryDefault: Story = variantStory('Lg', 'Tertiary', 'Default');
export const LgTertiaryHover: Story = variantStory('Lg', 'Tertiary', 'Hover');
export const LgTertiaryFocus: Story = variantStory('Lg', 'Tertiary', 'Focus');
export const LgTertiaryDisabled: Story = variantStory('Lg', 'Tertiary', 'Disabled');

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      {SIZES.map((size) =>
        STYLES.map((buttonStyle) => (
          <IconButton key={`${size}-${buttonStyle}`} size={size} style={buttonStyle} />
        ))
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const buttons = Array.from(canvasElement.querySelectorAll('button'));
    expect(buttons).toHaveLength(SIZES.length * STYLES.length);
    expect(buttons.map((button) => button.getAttribute('data-size'))).toEqual([
      'Sm',
      'Sm',
      'Md',
      'Md',
      'Lg',
      'Lg'
    ]);
    expect(buttons.map((button) => Math.round(button.getBoundingClientRect().height))).toEqual([
      28, 28, 36, 36, 44, 44
    ]);
    expect(buttons.map((button) => getComputedStyle(button).backgroundColor)).toEqual([
      tokenValue('--color-bg-brand', 'background-color'),
      tokenValue('--color-bg-surface', 'background-color'),
      tokenValue('--color-bg-brand', 'background-color'),
      tokenValue('--color-bg-surface', 'background-color'),
      tokenValue('--color-bg-brand', 'background-color'),
      tokenValue('--color-bg-surface', 'background-color')
    ]);
  }
};

export const DarkTheme: Story = {
  parameters: { semantic: 'dark' },
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <IconButton style="Primary" />
      <IconButton style="Tertiary" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [primary, tertiary] = Array.from(canvasElement.querySelectorAll('button'));

    expect(getComputedStyle(primary).backgroundColor).toBe(
      tokenValue('--color-bg-brand', 'background-color')
    );
    expect(getComputedStyle(getGlyph(primary)).stroke).toBe(
      tokenValue('--color-bg-surface')
    );
    expect(getComputedStyle(tertiary).backgroundColor).toBe(
      tokenValue('--color-bg-surface', 'background-color')
    );
    expect(getComputedStyle(tertiary).borderTopColor).toBe(
      tokenValue('--color-border-subtle')
    );
    // The dark block repaints the brand fill to slate/800.
    expect(tokenValue('--color-bg-brand', 'background-color')).toBe(
      tokenValue('--color-slate-800', 'background-color')
    );
  }
};
