import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import InlineBadgeList from '@organisms/InlineBadgeList/InlineBadgeList.astro';

describe('InlineBadgeList', () => {
  it('renders label and items', async () => {
    const inlineBadgeList = await renderToString(InlineBadgeList, {
      props: {
        label: 'at:',
        items: [{ label: 'Acme', href: '/about/#acme' }],
      },
    });

    expect(inlineBadgeList).toContain('data-testid="inline-badge-list"');
    expect(inlineBadgeList).toContain('at:');
    expect(inlineBadgeList).toContain('Acme');
    expect(inlineBadgeList).toContain('href="/about/#acme"');
  });
});
