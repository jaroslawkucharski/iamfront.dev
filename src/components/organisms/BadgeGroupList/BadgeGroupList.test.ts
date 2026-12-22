import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import BadgeGroupList from '@organisms/BadgeGroupList/BadgeGroupList.astro';

describe('BadgeGroupList', () => {
  it('renders group labels and items', async () => {
    const badgeGroupList = await renderToString(BadgeGroupList, {
      props: {
        groups: [
          { label: 'Languages', items: ['TypeScript', 'JavaScript'] },
          { label: 'Frameworks', items: ['React', 'Astro'] },
        ],
      },
    });

    expect(badgeGroupList).toContain('data-testid="description-list"');
    expect(badgeGroupList).toContain('Languages');
    expect(badgeGroupList).toContain('TypeScript');
    expect(badgeGroupList).toContain('Frameworks');
    expect(badgeGroupList).toContain('React');
  });
});
