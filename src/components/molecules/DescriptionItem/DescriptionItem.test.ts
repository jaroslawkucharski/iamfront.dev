import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import DescriptionItem from '@molecules/DescriptionItem/DescriptionItem.astro';

describe('DescriptionItem', () => {
  it('renders term and content', async () => {
    const descriptionItem = await renderToString(DescriptionItem, {
      props: { term: 'Role' },
      slots: { default: 'Frontend Developer' },
    });

    expect(descriptionItem).toContain('Role');
    expect(descriptionItem).toContain('Frontend Developer');
  });

  it('renders dt with data-term and dd with data-description', async () => {
    const descriptionItem = await renderToString(DescriptionItem, {
      props: { term: 'Company' },
      slots: { default: 'Acme' },
    });

    expect(descriptionItem).toContain('data-testid="term"');
    expect(descriptionItem).toContain('data-testid="description"');
  });
});
