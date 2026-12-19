import { describe, it, expect } from 'vitest';
import { resolveActiveSectionFromRects } from './useScrollSpy.js';

describe('useScrollSpy section resolution', () => {
  it('returns null when no sections exist', () => {
    expect(resolveActiveSectionFromRects([], 200)).toBeNull();
  });

  it('picks the section straddling the viewport focal line', () => {
    const sections = [
      { id: 'hero', top: -400, bottom: 100 },
      { id: 'workstreams', top: 120, bottom: 520 },
      { id: 'roadmap', top: 560, bottom: 1400 },
    ];

    expect(resolveActiveSectionFromRects(sections, 250)).toBe('workstreams');
    expect(resolveActiveSectionFromRects(sections, 600)).toBe('roadmap');
  });

  it('falls back cleanly to last passed section or first section above fold', () => {
    const sections = [
      { id: 'hero', top: 80, bottom: 480 },
      { id: 'metrics', top: 520, bottom: 820 },
    ];

    expect(resolveActiveSectionFromRects(sections, 40)).toBe('hero');

    const gapped = [
      { id: 'hero', top: -500, bottom: -100 },
      { id: 'metrics', top: 50, bottom: 200 },
      { id: 'roadmap', top: 400, bottom: 900 },
    ];
    expect(resolveActiveSectionFromRects(gapped, 300)).toBe('metrics');
  });
});
