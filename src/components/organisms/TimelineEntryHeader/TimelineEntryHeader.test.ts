import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import TimelineEntryHeader from '@organisms/TimelineEntryHeader/TimelineEntryHeader.astro';

describe('TimelineEntryHeader', () => {
  it('renders company name', async () => {
    const timelineEntryHeader = await renderToString(TimelineEntryHeader, {
      props: { name: 'Acme Corp', locale: 'en' },
    });

    expect(timelineEntryHeader).toContain('data-testid="timeline-entry-header"');
    expect(timelineEntryHeader).toContain('Acme Corp');
  });

  it('renders role and date range', async () => {
    const timelineEntryHeader = await renderToString(TimelineEntryHeader, {
      props: { name: 'Acme', role: 'Frontend Developer', start: '2021-01', locale: 'en' },
    });

    expect(timelineEntryHeader).toContain('Frontend Developer');
    expect(timelineEntryHeader).toContain('January 2021');
  });

  it('wraps name in a link when url is provided', async () => {
    const timelineEntryHeader = await renderToString(TimelineEntryHeader, {
      props: { name: 'Acme', url: 'https://acme.com', locale: 'en' },
    });

    expect(timelineEntryHeader).toContain('href="https://acme.com"');
    expect(timelineEntryHeader).toContain('target="_blank"');
  });

  it('renders role note', async () => {
    const timelineEntryHeader = await renderToString(TimelineEntryHeader, {
      props: { name: 'Acme', role: 'Developer', roleNote: 'part-time', locale: 'en' },
    });

    expect(timelineEntryHeader).toContain('part-time');
  });
});
