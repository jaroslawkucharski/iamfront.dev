import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import FooterLinks from '@molecules/FooterLinks/FooterLinks.astro';

const links = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
];

describe('FooterLinks', () => {
  it('renders all links', async () => {
    const footerLinks = await renderToString(FooterLinks, { props: { links } });

    expect(footerLinks).toContain('data-testid="footer-links"');
    expect(footerLinks).toContain('href="/about"');
    expect(footerLinks).toContain('About');
    expect(footerLinks).toContain('href="/projects"');
    expect(footerLinks).toContain('Projects');
  });
});
