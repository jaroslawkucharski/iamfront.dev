import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import SearchField from '@molecules/SearchField/SearchField.astro';

describe('SearchField', () => {
  it('renders a visually hidden label', async () => {
    const searchField = await renderToString(SearchField, {
      props: { label: 'Search projects', id: 'search', placeholder: 'Search...' },
    });

    expect(searchField).toContain('data-testid="search-field"');
    expect(searchField).toContain('Search projects');
    expect(searchField).toContain('for="search"');
  });

  it('renders an input of type search', async () => {
    const searchField = await renderToString(SearchField, {
      props: { label: 'Search', id: 'search' },
    });

    expect(searchField).toContain('type="search"');
    expect(searchField).toContain('id="search"');
  });

  it('renders placeholder text', async () => {
    const searchField = await renderToString(SearchField, {
      props: { label: 'Search', id: 'search', placeholder: 'Filter by name...' },
    });

    expect(searchField).toContain('Filter by name...');
  });
});
