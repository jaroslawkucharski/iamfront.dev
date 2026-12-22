import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import ExternalLinkList from '@molecules/ExternalLinkList/ExternalLinkList.astro';

const links = [
  { href: 'https://github.com/user', label: 'GitHub' },
  { href: 'https://linkedin.com/in/user', label: 'LinkedIn' },
];

describe('ExternalLinkList', () => {
  it('renders all links with labels', async () => {
    const externalLinkList = await renderToString(ExternalLinkList, {
      props: { label: 'Social links', links, newTabLabel: '(opens in new tab)' },
    });

    expect(externalLinkList).toContain('data-testid="external-link-list"');
    expect(externalLinkList).toContain('GitHub');
    expect(externalLinkList).toContain('LinkedIn');
    expect(externalLinkList).toContain('href="https://github.com/user"');
  });

  it('opens links in a new tab', async () => {
    const externalLinkList = await renderToString(ExternalLinkList, {
      props: { label: 'Social', links, newTabLabel: '(new tab)' },
    });

    expect(externalLinkList).toContain('target="_blank"');
  });

  it('renders accessible label for the list', async () => {
    const externalLinkList = await renderToString(ExternalLinkList, {
      props: { label: 'Social links', links, newTabLabel: '(new tab)' },
    });

    expect(externalLinkList).toContain('aria-label="Social links"');
  });
});
