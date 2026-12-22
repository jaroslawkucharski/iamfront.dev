import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Header from '@organisms/Header/Header.astro';

describe('Header', () => {
  it('renders a header with logo and navigation', async () => {
    const header = await renderToString(Header, {
      props: { locale: 'en' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(header).toContain('data-testid="header"');
    expect(header).toContain('data-testid="logo"');
    expect(header).toContain('id="site-nav"');
  });

  it('logo links to home', async () => {
    const header = await renderToString(Header, {
      props: { locale: 'en' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(header).toContain('data-testid="logo-link"');
    expect(header).toContain('href="/"');
  });
});
