import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Initials from '@atoms/Initials/Initials.astro';

describe('Initials', () => {
  it('extracts two initials from a full name', async () => {
    const initials = await renderToString(Initials, { props: { text: 'Jaroslaw Kucharski' } });

    expect(initials).toContain('data-testid="initials"');
    expect(initials).toContain('JK');
  });

  it('is hidden from assistive tech', async () => {
    const initials = await renderToString(Initials, { props: { text: 'John Doe' } });

    expect(initials).toContain('aria-hidden="true"');
  });
});
