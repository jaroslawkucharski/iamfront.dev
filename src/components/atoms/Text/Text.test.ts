import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Text from '@atoms/Text/Text.astro';

describe('Text', () => {
  it('renders slot content with data-testid', async () => {
    const text = await renderToString(Text, { slots: { default: 'Hello world' } });

    expect(text).toContain('data-testid="text"');
    expect(text).toContain('Hello world');
  });

  it('renders a custom tag while keeping data-testid', async () => {
    const text = await renderToString(Text, { props: { as: 'span' }, slots: { default: 'Note' } });

    expect(text).toContain('data-testid="text"');
    expect(text).toContain('Note');
  });
});
