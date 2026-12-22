import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import TimelineEntrySection from '@organisms/TimelineEntrySection/TimelineEntrySection.astro';

const section = {
  title: 'Platform development',
  items: ['Built analytics dashboard', 'Improved load time by 40%'],
};

describe('TimelineEntrySection', () => {
  it('renders section title and items', async () => {
    const timelineEntrySection = await renderToString(TimelineEntrySection, {
      props: { id: 'sec-1', section, locale: 'en' },
    });

    expect(timelineEntrySection).toContain('data-testid="disclosure"');
    expect(timelineEntrySection).toContain('Platform development');
    expect(timelineEntrySection).toContain('Built analytics dashboard');
    expect(timelineEntrySection).toContain('Improved load time by 40%');
  });

  it('renders stack badges when provided', async () => {
    const timelineEntrySection = await renderToString(TimelineEntrySection, {
      props: {
        id: 'sec-1',
        section: { ...section, stack: [{ label: 'React' }, { label: 'TypeScript' }] },
        locale: 'en',
        stackLabel: 'Stack',
      },
    });

    expect(timelineEntrySection).toContain('React');
    expect(timelineEntrySection).toContain('TypeScript');
  });

  it('renders project link when projectHref is provided', async () => {
    const timelineEntrySection = await renderToString(TimelineEntrySection, {
      props: {
        id: 'sec-1',
        section: { ...section, projectHref: '/projects/acme/' },
        locale: 'en',
        projectLinkLabel: 'See project',
      },
    });

    expect(timelineEntrySection).toContain('href="/projects/acme/"');
    expect(timelineEntrySection).toContain('See project');
  });
});
