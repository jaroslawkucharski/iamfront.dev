import { renderToString } from '@tests/utils/render';
import { describe, expect, it } from 'vitest';

import Badge from '@atoms/Badge/Badge.astro';

describe('Badge', () => {
  it('renders slot content', async () => {
    const badge = await renderToString(Badge, { slots: { default: 'TypeScript' } });

    expect(badge).toContain('TypeScript');
  });

  it('renders as a custom tag', async () => {
    const badge = await renderToString(Badge, {
      props: { as: 'button', type: 'button' },
      slots: { default: 'Filter' },
    });

    expect(badge).toContain('data-testid="badge"');
    expect(badge).toContain('type="button"');
  });

  it('passes extra attributes', async () => {
    const badge = await renderToString(Badge, { props: { 'aria-label': 'skill' }, slots: { default: 'CSS' } });

    expect(badge).toContain('aria-label="skill"');
  });
});
