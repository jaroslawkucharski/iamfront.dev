import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Link from '@atoms/Link/Link.astro';

describe('Link', () => {
  it('renders slot content with data-testid', async () => {
    const link = await renderToString(Link, { props: { href: '/about' }, slots: { default: 'About' } });

    expect(link).toContain('data-testid="link"');
    expect(link).toContain('About');
  });

  it('renders an anchor with href', async () => {
    const link = await renderToString(Link, { props: { href: '/about' }, slots: { default: 'About' } });

    expect(link).toContain('href="/about"');
  });

  it('renders as button when as="button"', async () => {
    const link = await renderToString(Link, { props: { as: 'button' }, slots: { default: 'Click' } });

    expect(link).toContain('data-testid="link"');
    expect(link).toContain('type="button"');
  });

  it('adds aria-current="page" when active', async () => {
    const link = await renderToString(Link, { props: { href: '/about', active: true }, slots: { default: 'About' } });

    expect(link).toContain('aria-current="page"');
  });

  it('opens in new tab when external', async () => {
    const link = await renderToString(Link, {
      props: { href: 'https://github.com', external: true },
      slots: { default: 'GitHub' },
    });

    expect(link).toContain('target="_blank"');
    expect(link).toContain('rel="noopener noreferrer"');
  });

  it('renders visually hidden new tab label', async () => {
    const link = await renderToString(Link, {
      props: { href: 'https://github.com', external: true, newTabLabel: '(opens in new tab)' },
      slots: { default: 'GitHub' },
    });

    expect(link).toContain('(opens in new tab)');
  });
});
