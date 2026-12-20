import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useLazyMenu } from '@/hooks/use-lazy-component';

const OpenMenu = () => <div role="menu">items</div>;

const Harness = ({ load }: { load: () => Promise<ComponentType> }) => {
  const { Menu, triggerProps } = useLazyMenu(load);
  return Menu ? (
    <Menu />
  ) : (
    <button type="button" {...triggerProps}>
      Open
    </button>
  );
};

describe('useLazyMenu', () => {
  afterEach(cleanup);

  it('preloads on hover without opening, then opens on click', async () => {
    const load = vi.fn(async () => OpenMenu);
    render(<Harness load={load} />);
    const trigger = screen.getByRole('button', { name: 'Open' });
    expect(load).not.toHaveBeenCalled();
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');

    fireEvent.pointerEnter(trigger);
    expect(load).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).toBeNull();

    fireEvent.click(trigger);
    expect(await screen.findByRole('menu')).toBeTruthy();
  });

  it('opens with the down arrow key', async () => {
    render(<Harness load={async () => OpenMenu} />);
    fireEvent.keyDown(screen.getByRole('button'), { key: 'ArrowDown' });
    expect(await screen.findByRole('menu')).toBeTruthy();
  });

  it('keeps the trigger after a failed load and retries', async () => {
    const load = vi
      .fn<() => Promise<ComponentType>>()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue(OpenMenu);
    render(<Harness load={load} />);

    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(load).toHaveBeenCalledOnce());
    expect(screen.getByRole('button')).toBeTruthy();

    fireEvent.click(screen.getByRole('button'));
    expect(await screen.findByRole('menu')).toBeTruthy();
  });
});
