import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import TimelineEntryLogo from '@molecules/TimelineEntryLogo/TimelineEntryLogo.astro';

describe('TimelineEntryLogo', () => {
  it('renders an icon when icon prop is given', async () => {
    const entryLogo = await renderToString(TimelineEntryLogo, {
      props: { name: 'Acme', icon: 'briefcase', locale: 'en' },
    });

    expect(entryLogo).toContain('data-testid="entry-logo-icon"');
    expect(entryLogo).toContain('data-icon="briefcase"');
    expect(entryLogo).toContain('aria-hidden="true"');
  });

  it('renders nothing when neither logo nor icon is provided', async () => {
    const entryLogo = await renderToString(TimelineEntryLogo, {
      props: { name: 'Acme', locale: 'en' },
    });

    expect(entryLogo.trim()).toBe('');
  });
});
