import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import BadgeList from '@molecules/BadgeList/BadgeList.astro';

describe('BadgeList', () => {
  it('renders with data-testid and items from an array', async () => {
    const badgeList = await renderToString(BadgeList, {
      props: { label: 'Technologies', items: ['React', 'TypeScript'] },
    });

    expect(badgeList).toContain('data-testid="badge-list"');
    expect(badgeList).toContain('React');
    expect(badgeList).toContain('TypeScript');
    expect(badgeList).toContain('aria-label="Technologies"');
  });

  it('parses a comma-separated string', async () => {
    const badgeList = await renderToString(BadgeList, {
      props: { label: 'Skills', items: 'HTML, CSS, JS' },
    });

    expect(badgeList).toContain('HTML');
    expect(badgeList).toContain('CSS');
    expect(badgeList).toContain('JS');
  });

  it('renders linked badges with href', async () => {
    const badgeList = await renderToString(BadgeList, {
      props: { label: 'Links', items: [{ label: 'GitHub', href: 'https://github.com' }] },
    });

    expect(badgeList).toContain('href="https://github.com"');
    expect(badgeList).toContain('GitHub');
  });
});
