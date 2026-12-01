import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Switch } from '../generated/Switch';
import { declaredStateValues, tokenValue } from './styleProbe';

const meta = {
  title: 'UI/Switch',
  component: Switch,
  args: { label: 'Activar', defaultChecked: false, disabled: false },
  argTypes: {
    label: { control: 'text' },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' }
  }
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

function getTrack(canvasElement: HTMLElement): HTMLInputElement {
  const tracks = canvasElement.querySelectorAll('input[role="switch"]');
  expect(tracks).toHaveLength(1);
  return tracks[0] as HTMLInputElement;
}

/** The design's 18×18 `Thumb`, rendered as a sibling span over the track. */
function getThumb(canvasElement: HTMLElement): HTMLElement {
  const thumbs = canvasElement.querySelectorAll('span > span');
  expect(thumbs).toHaveLength(1);
  return thumbs[0] as HTMLElement;
}

/**
 * The track is a real `<input type="checkbox" role="switch">` with
 * `appearance: none`, so On/Off and Disabled are DOM facts and the paint is read
 * from the computed style.
 */
function expectTrack(
  track: HTMLInputElement,
  expected: { background: string; border?: string }
) {
  const style = getComputedStyle(track);
  expect(style.backgroundColor).toBe(tokenValue(expected.background, 'background-color'));
  expect(style.borderTopWidth).toBe(expected.border === undefined ? '0px' : '2px');
  if (expected.border !== undefined) {
    expect(style.borderTopColor).toBe(tokenValue(expected.border));
  }

  const rect = track.getBoundingClientRect();
  expect(Math.round(rect.width)).toBe(40);
  expect(Math.round(rect.height)).toBe(22);
}

/**
 * The thumb travels 18px between the two design positions (x=2 off, x=20 on), so
 * its offset inside the track is asserted as geometry rather than as a transform.
 */
function expectThumb(thumb: HTMLElement, expected: { on: boolean }) {
  const style = getComputedStyle(thumb);
  expect(style.backgroundColor).toBe(tokenValue('--color-bg-surface', 'background-color'));

  const rect = thumb.getBoundingClientRect();
  expect(Math.round(rect.width)).toBe(18);
  expect(Math.round(rect.height)).toBe(18);

  const track = (thumb.parentElement as HTMLElement).querySelector('input') as HTMLElement;
  const trackRect = track.getBoundingClientRect();
  expect(Math.round(rect.left - trackRect.left)).toBe(expected.on ? 20 : 2);
  expect(Math.round(rect.top - trackRect.top)).toBe(2);
}

const onChange = fn();

export const OffDefault: Story = {
  play: async ({ canvasElement }) => {
    const track = getTrack(canvasElement);

    expect(track.checked).toBe(false);
    expect(track.getAttribute('aria-label')).toBe('Activar');
    expectTrack(track, { background: '--color-border-strong' });
    expectThumb(getThumb(canvasElement), { on: false });
  }
};

export const OnDefault: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const track = getTrack(canvasElement);

    expect(track.checked).toBe(true);
    expectTrack(track, { background: '--color-bg-brand' });
    expectThumb(getThumb(canvasElement), { on: true });
  }
};

export const OffHover: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const track = getTrack(canvasElement);
    expectTrack(track, { background: '--color-border-strong' });

    await userEvent.hover(track);

    const declared = declaredStateValues(track, 'background-color');
    expect(
      declared.some((value) => value.includes('--color-text-secondary')),
      'Off/Hover darkens the track to color/text/secondary'
    ).toBe(true);
  }
};

export const OnHover: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement, userEvent }) => {
    const track = getTrack(canvasElement);

    await userEvent.hover(track);

    // On/Hover swaps the brand fill for its muted step, not for the Off colour.
    const declared = declaredStateValues(track, 'background-color');
    expect(declared.some((value) => value.includes('--color-bg-brand-muted'))).toBe(true);
    expectThumb(getThumb(canvasElement), { on: true });
  }
};

export const OffFocus: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const track = getTrack(canvasElement);

    await userEvent.tab();
    expect(document.activeElement).toBe(track);


    // Focus adds a 2px stroke inside the track; the fill stays at its rest value.
    expectTrack(track, { background: '--color-border-strong', border: '--color-border-focus' });
  }
};

export const OnFocus: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement, userEvent }) => {
    const track = getTrack(canvasElement);

    await userEvent.tab();
    expect(document.activeElement).toBe(track);

    // On/Focus is the muted brand fill under a color/action/primary stroke, so the
    // focused switch is visibly darker than its resting On state.
    expectTrack(track, { background: '--color-bg-brand-muted', border: '--color-action-primary' });
    expectThumb(getThumb(canvasElement), { on: true });
  }
};

export const OffDisabled: Story = {
  args: { disabled: true, onChange },
  play: async ({ canvasElement, userEvent }) => {
    const track = getTrack(canvasElement);

    expect(track.disabled).toBe(true);
    expectTrack(track, { background: '--color-action-disabled' });

    await userEvent.click(track);
    expect(track.checked).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
    expectThumb(getThumb(canvasElement), { on: false });
  }
};

export const OnDisabled: Story = {
  args: { defaultChecked: true, disabled: true, onChange },
  play: async ({ canvasElement, userEvent }) => {
    const track = getTrack(canvasElement);

    expect(track.checked).toBe(true);
    expect(track.disabled).toBe(true);
    expectTrack(track, { background: '--color-bg-sunken' });

    await userEvent.click(track);
    expect(onChange).not.toHaveBeenCalled();

    // Hovering a disabled track must not repaint it: the pointer still rests over
    // it even though the control ignores the click.
    await userEvent.hover(track);
    expectTrack(track, { background: '--color-bg-sunken' });
    expectThumb(getThumb(canvasElement), { on: true });
  }
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <Switch />
      <Switch defaultChecked />
      <Switch disabled />
      <Switch defaultChecked disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const tracks = Array.from(canvasElement.querySelectorAll('input'));
    expect(tracks.map((track) => track.checked)).toEqual([false, true, false, true]);
    expect(tracks.map((track) => track.disabled)).toEqual([false, false, true, true]);
    expect(tracks.map((track) => getComputedStyle(track).backgroundColor)).toEqual([
      tokenValue('--color-border-strong', 'background-color'),
      tokenValue('--color-bg-brand', 'background-color'),
      tokenValue('--color-action-disabled', 'background-color'),
      tokenValue('--color-bg-sunken', 'background-color')
    ]);
  }
};

export const DarkTheme: Story = {
  parameters: { semantic: 'dark' },
  render: () => (
    <div style={{ display: 'inline-flex', gap: 16, alignItems: 'center' }}>
      <Switch />
      <Switch defaultChecked />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [off, on] = Array.from(canvasElement.querySelectorAll('input'));

    expect(getComputedStyle(off).backgroundColor).toBe(
      tokenValue('--color-border-strong', 'background-color')
    );
    expect(getComputedStyle(on).backgroundColor).toBe(
      tokenValue('--color-bg-brand', 'background-color')
    );
    // `color/border/strong` follows the dark block to slate/500.
    expect(tokenValue('--color-border-strong', 'background-color')).toBe(
      tokenValue('--color-slate-500', 'background-color')
    );
  }
};
