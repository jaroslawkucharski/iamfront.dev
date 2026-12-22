import { renderToString } from '@tests/utils/render';
import { describe, expect, it } from 'vitest';

import { person } from '@config/site';

import Footer from '@organisms/Footer/Footer.astro';

describe('Footer', () => {
  it('renders person name and copyright year', async () => {
    const footer = await renderToString(Footer, {
      props: { locale: 'en' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(footer).toContain('data-testid="footer"');
    expect(footer).toContain(person.name);
    expect(footer).toContain(String(new Date().getFullYear()));
  });

  it('links to privacy page', async () => {
    const footer = await renderToString(Footer, {
      props: { locale: 'en' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(footer).toContain('privacy');
  });

  it('links to accessibility page', async () => {
    const footer = await renderToString(Footer, {
      props: { locale: 'en' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(footer).toContain('accessibility');
  });
});
