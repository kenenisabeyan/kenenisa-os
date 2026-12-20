import { describe, it, expect, vi } from 'vitest';
import { canUseViewTransition, runViewTransition } from './viewTransitions.js';

describe('viewTransitions helper', () => {
  it('returns false cleanly when startViewTransition is unavailable or reduced motion is set', () => {
    expect(canUseViewTransition({}, undefined)).toBe(false);

    const startMock = vi.fn();
    expect(
      canUseViewTransition(
        { startViewTransition: startMock },
        { matchMedia: () => ({ matches: true }) },
      ),
    ).toBe(false);
    expect(startMock).not.toHaveBeenCalled();
  });

  it('invokes update inside startViewTransition when supported and motion is allowed', () => {
    const startMock = vi.fn((cb: () => void) => {
      cb();
      return {};
    });
    const updateMock = vi.fn();

    const used = runViewTransition(
      updateMock,
      { startViewTransition: startMock },
      { matchMedia: () => ({ matches: false }) },
    );

    expect(used).toBe(true);
    expect(startMock).toHaveBeenCalledTimes(1);
    expect(updateMock).toHaveBeenCalledTimes(1);
  });

  it('falls back gracefully to calling update once if startViewTransition throws', () => {
    const startMock = vi.fn(() => {
      throw new Error('Unsupported transition context');
    });
    const updateMock = vi.fn();

    const used = runViewTransition(
      updateMock,
      { startViewTransition: startMock },
      { matchMedia: () => ({ matches: false }) },
    );

    expect(used).toBe(false);
    expect(updateMock).toHaveBeenCalledTimes(1);
  });
});
