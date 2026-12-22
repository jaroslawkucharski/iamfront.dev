import { describe, expect, it } from 'vitest';

import { person } from '@config/site';
import { renderToString } from '@tests/utils/render';

import ContactLinks from '@organisms/ContactLinks/ContactLinks.astro';

describe('ContactLinks', () => {
  it('renders GitHub and LinkedIn links', async () => {
    const contactLinks = await renderToString(ContactLinks, { props: { locale: 'en' } });

    expect(contactLinks).toContain('data-testid="contact-links"');
    expect(contactLinks).toContain('GitHub');
    expect(contactLinks).toContain('LinkedIn');
  });

  it('renders an email link', async () => {
    const contactLinks = await renderToString(ContactLinks, { props: { locale: 'en' } });

    expect(contactLinks).toContain('mail');
  });

  it('opens profile links in new tab', async () => {
    const contactLinks = await renderToString(ContactLinks, { props: { locale: 'en' } });

    expect(contactLinks).toContain(person.github);
    expect(contactLinks).toContain('target="_blank"');
  });
});
