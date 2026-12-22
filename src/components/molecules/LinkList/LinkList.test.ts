import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import LinkList from '@molecules/LinkList/LinkList.astro';

const links = [
  { href: '/about', title: 'About page', label: 'About' },
  { href: '/projects', title: 'Projects page', label: 'Projects' },
];

describe('LinkList', () => {
  it('renders all links', async () => {
    const linkList = await renderToString(LinkList, { props: { links } });

    expect(linkList).toContain('data-testid="link-list"');
    expect(linkList).toContain('href="/about"');
    expect(linkList).toContain('About');
    expect(linkList).toContain('href="/projects"');
    expect(linkList).toContain('Projects');
  });

  it('includes an arrow icon on each link', async () => {
    const linkList = await renderToString(LinkList, { props: { links } });

    expect(linkList).toContain('arrow-right');
  });
});
