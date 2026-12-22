import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import Select from '@atoms/Select/Select.astro';

const options = [
  { value: '', label: 'Choose...' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
];

describe('Select', () => {
  it('renders with data-testid and all options', async () => {
    const select = await renderToString(Select, { props: { options } });

    expect(select).toContain('data-testid="select"');
    expect(select).toContain('React');
    expect(select).toContain('Vue');
    expect(select).toContain('Choose...');
  });

  it('marks empty value option as disabled', async () => {
    const select = await renderToString(Select, { props: { options } });

    expect(select).toContain('disabled');
  });

  it('passes extra attributes to the select', async () => {
    const select = await renderToString(Select, { props: { options, name: 'framework', id: 'fw' } });

    expect(select).toContain('name="framework"');
    expect(select).toContain('id="fw"');
  });
});
