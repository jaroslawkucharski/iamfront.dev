import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import SkipLink from '@atoms/SkipLink/SkipLink.astro';

describe('SkipLink', () => {
  it('renders with data-testid and links to #main', async () => {
    const skipLink = await renderToString(SkipLink, { slots: { default: 'Skip to main content' } });

    expect(skipLink).toContain('data-testid="skip-link"');
    expect(skipLink).toContain('href="#main"');
    expect(skipLink).toContain('Skip to main content');
  });

  it('renders title when provided', async () => {
    const skipLink = await renderToString(SkipLink, { props: { title: 'Go to content' }, slots: { default: 'Skip' } });

    expect(skipLink).toContain('title="Go to content"');
  });
});
