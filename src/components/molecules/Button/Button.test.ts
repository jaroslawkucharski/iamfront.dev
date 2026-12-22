import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Button from '@molecules/Button/Button.astro';

describe('Button', () => {
  it('renders slot content with data-testid', async () => {
    const button = await renderToString(Button, { slots: { default: 'Send' } });

    expect(button).toContain('data-testid="button"');
    expect(button).toContain('Send');
  });

  it('defaults to type="button"', async () => {
    const button = await renderToString(Button, { slots: { default: 'x' } });

    expect(button).toContain('type="button"');
  });

  it('renders type="submit"', async () => {
    const button = await renderToString(Button, { props: { type: 'submit' }, slots: { default: 'Go' } });

    expect(button).toContain('type="submit"');
  });

  it('sets aria-label for icon variant', async () => {
    const button = await renderToString(Button, { props: { variant: 'icon', label: 'Close menu' } });

    expect(button).toContain('data-testid="button"');
    expect(button).toContain('aria-label="Close menu"');
  });

  it('sets aria-busy when busy', async () => {
    const button = await renderToString(Button, { props: { busy: true }, slots: { default: 'Loading' } });

    expect(button).toContain('aria-busy="true"');
  });

  it('renders an icon when icon prop is set', async () => {
    const button = await renderToString(Button, { props: { icon: 'arrow-right' }, slots: { default: 'Next' } });

    expect(button).toContain('data-icon="arrow-right"');
  });
});
