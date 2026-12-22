import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import ArrowLink from '@molecules/ArrowLink/ArrowLink.astro';

describe('ArrowLink', () => {
  it('renders with data-testid, slot content and href', async () => {
    const arrowLink = await renderToString(ArrowLink, {
      props: { href: '/projects', title: 'All projects' },
      slots: { default: 'View all' },
    });

    expect(arrowLink).toContain('data-testid="arrow-link"');
    expect(arrowLink).toContain('View all');
    expect(arrowLink).toContain('href="/projects"');
  });

  it('renders forward arrow icon by default', async () => {
    const arrowLink = await renderToString(ArrowLink, {
      props: { href: '/projects', title: 'Next' },
      slots: { default: 'Next' },
    });

    expect(arrowLink).toContain('data-icon="arrow-right"');
    expect(arrowLink).not.toContain('data-icon="arrow-left"');
  });

  it('renders back arrow when direction is back', async () => {
    const arrowLink = await renderToString(ArrowLink, {
      props: { href: '/projects', title: 'Back', direction: 'back' },
      slots: { default: 'Back' },
    });

    expect(arrowLink).toContain('data-icon="arrow-left"');
    expect(arrowLink).not.toContain('data-icon="arrow-right"');
  });
});
