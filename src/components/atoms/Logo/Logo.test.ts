import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Logo from '@atoms/Logo/Logo.astro';

describe('Logo', () => {
  it('renders svg with data-testid and label', async () => {
    const logo = await renderToString(Logo);

    expect(logo).toContain('data-testid="logo"');
    expect(logo).toContain('iamfront.dev');
  });

  it('wraps in anchor with data-testid when href is given', async () => {
    const logo = await renderToString(Logo, { props: { href: '/' } });

    expect(logo).toContain('data-testid="logo-link"');
    expect(logo).toContain('href="/"');
  });

  it('svg is hidden when wrapped in anchor', async () => {
    const logo = await renderToString(Logo, { props: { href: '/' } });

    expect(logo).toContain('aria-hidden="true"');
  });
});
