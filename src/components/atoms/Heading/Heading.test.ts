import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Heading from '@atoms/Heading/Heading.astro';

describe('Heading', () => {
  it('renders slot content', async () => {
    const heading = await renderToString(Heading, { slots: { default: 'Projects' } });

    expect(heading).toContain('Projects');
  });

  it('sets id attribute', async () => {
    const heading = await renderToString(Heading, { props: { id: 'section-title' }, slots: { default: 'Title' } });

    expect(heading).toContain('id="section-title"');
  });
});
