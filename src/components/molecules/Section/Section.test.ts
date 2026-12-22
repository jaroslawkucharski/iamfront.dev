import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Section from '@molecules/Section/Section.astro';

describe('Section', () => {
  it('renders title and content', async () => {
    const section = await renderToString(Section, {
      props: { id: 'projects', title: 'Projects' },
      slots: { default: 'Content here' },
    });

    expect(section).toContain('data-testid="section"');
    expect(section).toContain('Projects');
    expect(section).toContain('Content here');
  });

  it('sets id and aria-labelledby', async () => {
    const section = await renderToString(Section, {
      props: { id: 'projects', title: 'Projects' },
      slots: { default: 'x' },
    });

    expect(section).toContain('id="projects"');
    expect(section).toContain('aria-labelledby="projects-title"');
    expect(section).toContain('id="projects-title"');
  });

  it('renders aside slot in split layout', async () => {
    const section = await renderToString(Section, {
      props: { id: 'sec', title: 'Title', layout: 'split' },
      slots: { default: 'Main', aside: 'Sidebar content' },
    });

    expect(section).toContain('Sidebar content');
    expect(section).toContain('Main');
  });
});
