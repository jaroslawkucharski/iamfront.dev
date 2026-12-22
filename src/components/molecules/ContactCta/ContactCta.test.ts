import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import ContactCta from '@molecules/ContactCta/ContactCta.astro';

describe('ContactCta', () => {
  it('renders a contact link', async () => {
    const contactCta = await renderToString(ContactCta, {
      props: { locale: 'en' },
      request: new Request('https://iamfront.dev/'),
    });

    expect(contactCta).toContain('data-testid="contact-cta"');
    expect(contactCta).toContain('#contact');
    expect(contactCta).toContain('aria-labelledby="contact-cta-title"');
  });

  it('uses locale-prefixed URL for pl', async () => {
    const contactCta = await renderToString(ContactCta, {
      props: { locale: 'pl' },
      request: new Request('https://iamfront.dev/pl/'),
    });

    expect(contactCta).toContain('/pl/');
  });
});
