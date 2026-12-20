import { describe, it, expect, vi } from 'vitest';
import { canUseViewTransition, isPrimaryNavClick, runViewTransition } from './viewTransitions.js';

describe('viewTransitions helper', () => {
  it('identifies primary unmodified navigation clicks safely', () => {
    expect(isPrimaryNavClick(undefined)).toBe(true);
    expect(isPrimaryNavClick({ button: 0 })).toBe(true);
    expect(isPrimaryNavClick({ ctrlKey: true, button: 0 })).toBe(false);
    expect(isPrimaryNavClick({ metaKey: true, button: 0 })).toBe(false);
    expect(isPrimaryNavClick({ shiftKey: true, button: 0 })).toBe(false);
    expect(isPrimaryNavClick({ button: 1 })).toBe(false);
  });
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
