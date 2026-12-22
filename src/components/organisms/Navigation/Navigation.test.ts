import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Navigation from '@organisms/Navigation/Navigation.astro';

describe('Navigation', () => {
  it('renders navigation with id', async () => {
    const navigation = await renderToString(Navigation, {
      props: { locale: 'en', id: 'site-nav' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(navigation).toContain('id="site-nav"');
    expect(navigation).toContain('data-testid="navigation"');
  });

  it('renders links to main pages', async () => {
    const navigation = await renderToString(Navigation, {
      props: { locale: 'en', id: 'site-nav' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(navigation).toContain('/about/');
    expect(navigation).toContain('/projects/');
    expect(navigation).toContain('#contact');
  });

  it('renders CV download link', async () => {
    const navigation = await renderToString(Navigation, {
      props: { locale: 'en', id: 'site-nav' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(navigation).toContain('download');
  });
});
