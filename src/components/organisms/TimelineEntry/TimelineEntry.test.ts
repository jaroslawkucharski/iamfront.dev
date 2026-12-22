import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import TimelineEntry from '@organisms/TimelineEntry/TimelineEntry.astro';

const entry = {
  id: 'acme',
  name: 'Acme Corp',
  title: 'Frontend Developer',
  start: '2021-01',
};

describe('TimelineEntry', () => {
  it('renders company name and role', async () => {
    const timelineEntry = await renderToString(TimelineEntry, { props: { entry, locale: 'en' } });

    expect(timelineEntry).toContain('data-testid="timeline-entry"');
    expect(timelineEntry).toContain('Acme Corp');
    expect(timelineEntry).toContain('Frontend Developer');
  });

  it('sets id on the article', async () => {
    const timelineEntry = await renderToString(TimelineEntry, { props: { entry, locale: 'en' } });

    expect(timelineEntry).toContain('id="acme"');
  });

  it('renders sections when provided', async () => {
    const entryWithSections = {
      ...entry,
      sections: [{ title: 'Key project', items: ['Built dashboard'] }],
    };

    const timelineEntry = await renderToString(TimelineEntry, { props: { entry: entryWithSections, locale: 'en' } });

    expect(timelineEntry).toContain('Key project');
    expect(timelineEntry).toContain('Built dashboard');
  });
});
