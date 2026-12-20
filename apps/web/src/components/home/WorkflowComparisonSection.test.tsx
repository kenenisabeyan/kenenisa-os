import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { WORKFLOW_SHIFTS, WorkflowComparisonSection } from './WorkflowComparisonSection.js';

describe('WorkflowComparisonSection', () => {
  it('renders all paired workflow comparison domains cleanly without raw template symbols', () => {
    const html = renderToStaticMarkup(React.createElement(WorkflowComparisonSection));

    expect(html).toContain('Traditional Disconnected Workflow');
    expect(html).toContain('The KENENISA OS Operating System');
    expect(WORKFLOW_SHIFTS).toHaveLength(4);

    for (const shift of WORKFLOW_SHIFTS) {
      expect(html).toContain(shift.domain.replace(/&/g, '&amp;'));
      expect(html).toContain(shift.disconnected);
      expect(html).toContain(shift.unified);
    }

    expect(html).not.toContain('✓');
    expect(html).not.toContain('✕');
  });
});
