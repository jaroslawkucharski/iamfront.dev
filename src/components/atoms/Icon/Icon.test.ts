import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Icon from '@atoms/Icon/Icon.astro';

describe('Icon', () => {
  it('renders a lucide icon with data-icon and aria-hidden', async () => {
    const icon = await renderToString(Icon, { props: { name: 'mail' } });

    expect(icon).toContain('data-icon="mail"');
    expect(icon).toContain('aria-hidden="true"');
    expect(icon).toContain('focusable="false"');
  });

  it('renders a custom icon with data-icon', async () => {
    const icon = await renderToString(Icon, { props: { name: 'external' } });

    expect(icon).toContain('data-icon="external"');
    expect(icon).toContain('aria-hidden="true"');
  });
});
