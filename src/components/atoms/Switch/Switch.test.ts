import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Switch from '@atoms/Switch/Switch.astro';

describe('Switch', () => {
  it('renders with data-testid and role switch', async () => {
    const switchEl = await renderToString(Switch, { props: { label: 'Dark mode' } });

    expect(switchEl).toContain('data-testid="switch"');
    expect(switchEl).toContain('role="switch"');
    expect(switchEl).toContain('aria-label="Dark mode"');
  });

  it('defaults to unchecked', async () => {
    const switchEl = await renderToString(Switch, { props: { label: 'Dark mode' } });

    expect(switchEl).toContain('aria-checked="false"');
  });

  it('renders checked state', async () => {
    const switchEl = await renderToString(Switch, { props: { label: 'Dark mode', checked: true } });

    expect(switchEl).toContain('aria-checked="true"');
  });

  it('renders as anchor when href is provided', async () => {
    const switchEl = await renderToString(Switch, { props: { label: 'Language', href: '/pl/' } });

    expect(switchEl).toContain('data-testid="switch"');
    expect(switchEl).toContain('href="/pl/"');
  });
});
