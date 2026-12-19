import { describe, it, expect } from 'vitest';
import { easeOutQuint, computeScrollDuration, computeScrollMetrics } from './smoothScroll.js';

describe('smoothScroll utilities', () => {
  it('bounds easeOutQuint cleanly from 0 to 1 monotonically', () => {
    expect(easeOutQuint(-0.5)).toBe(0);
    expect(easeOutQuint(0)).toBe(0);
    expect(easeOutQuint(0.5)).toBeGreaterThan(0.9);
    expect(easeOutQuint(1)).toBe(1);
    expect(easeOutQuint(1.5)).toBe(1);
  });

  it('scales scroll duration smoothly within responsive bounds', () => {
    expect(computeScrollDuration(10)).toBe(180);
    expect(computeScrollDuration(200)).toBeGreaterThanOrEqual(300);
    expect(computeScrollDuration(-400)).toBe(computeScrollDuration(400));
    expect(computeScrollDuration(10000)).toBe(680);
  });

  it('computes accurate scroll direction, ratio, percent, and bottom threshold', () => {
    const topIdle = computeScrollMetrics(0, 0, 2000, 800);
    expect(topIdle).toEqual({
      scrollY: 0,
      maxScrollY: 1200,
      ratio: 0,
      percent: 0,
      direction: 'idle',
      isScrolled: false,
      isNearBottom: false,
    });

    const scrollingDown = computeScrollMetrics(600, 400, 2000, 800);
    expect(scrollingDown.direction).toBe('down');
    expect(scrollingDown.percent).toBe(50);
    expect(scrollingDown.isScrolled).toBe(true);
    expect(scrollingDown.isNearBottom).toBe(false);

    const nearBottomScrollingUp = computeScrollMetrics(1100, 1180, 2000, 800);
    expect(nearBottomScrollingUp.direction).toBe('up');
    expect(nearBottomScrollingUp.isNearBottom).toBe(true);
  });
});
