import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import FilterChip from '@molecules/FilterChip/FilterChip.astro';

describe('FilterChip', () => {
  it('renders label and hidden count', async () => {
    const filterChip = await renderToString(FilterChip, {
      props: { value: 'react', label: 'React', count: 5, controls: 'project-list' },
    });

    expect(filterChip).toContain('data-testid="filter-chip"');
    expect(filterChip).toContain('React');
    expect(filterChip).toContain('(5)');
  });

  it('renders as a button with aria-pressed="false"', async () => {
    const filterChip = await renderToString(FilterChip, {
      props: { value: 'react', label: 'React', count: 5, controls: 'project-list' },
    });

    expect(filterChip).toContain('aria-pressed="false"');
    expect(filterChip).toContain('aria-controls="project-list"');
  });
});
