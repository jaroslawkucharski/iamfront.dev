import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Input from '@atoms/Input/Input.astro';

describe('Input', () => {
  it('renders a single-line input by default', async () => {
    const input = await renderToString(Input, { props: { name: 'email' } });

    expect(input).toContain('data-testid="input"');
    expect(input).toContain('name="email"');
  });

  it('renders a textarea when multiline', async () => {
    const input = await renderToString(Input, { props: { multiline: true } });

    expect(input).toContain('data-testid="input"');
    expect(input).toContain('data-multiline');
  });

  it('sets default rows on textarea', async () => {
    const input = await renderToString(Input, { props: { multiline: true } });

    expect(input).toContain('rows="6"');
  });

  it('allows custom rows', async () => {
    const input = await renderToString(Input, { props: { multiline: true, rows: 4 } });

    expect(input).toContain('rows="4"');
  });

  it('passes extra attributes', async () => {
    const input = await renderToString(Input, { props: { required: true, 'aria-invalid': 'true' } });

    expect(input).toContain('required');
    expect(input).toContain('aria-invalid="true"');
  });
});
