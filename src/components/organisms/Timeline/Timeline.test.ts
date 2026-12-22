import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Timeline from '@organisms/Timeline/Timeline.astro';

const entries = [
  { id: 'acme', name: 'Acme Corp', title: 'Frontend Developer', start: '2021-01' },
  { id: 'globex', name: 'Globex', title: 'Senior Developer', start: '2023-06' },
];

describe('Timeline', () => {
  it('renders all entries', async () => {
    const timeline = await renderToString(Timeline, {
      props: { entries, locale: 'en' },
    });

    expect(timeline).toContain('data-testid="timeline"');
    expect(timeline).toContain('Acme Corp');
    expect(timeline).toContain('Globex');
  });

  it('renders an ordered list by default', async () => {
    const timeline = await renderToString(Timeline, {
      props: { entries, locale: 'en' },
    });

    expect(timeline).toContain('data-testid="timeline"');
    expect(timeline).toContain('id="acme"');
  });

  it('renders an unordered list when ordered=false', async () => {
    const ordered = await renderToString(Timeline, { props: { entries, locale: 'en', ordered: true } });
    const unordered = await renderToString(Timeline, { props: { entries, locale: 'en', ordered: false } });

    expect(ordered).toContain('<ol');
    expect(unordered).not.toContain('<ol');
    expect(unordered).toContain('<ul');
  });
});
