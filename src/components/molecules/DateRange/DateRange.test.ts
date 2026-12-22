import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import DateRange from '@molecules/DateRange/DateRange.astro';

describe('DateRange', () => {
  it('formats start and end dates in English', async () => {
    const dateRange = await renderToString(DateRange, {
      props: { start: '2020-03', end: '2023-07', locale: 'en' },
    });

    expect(dateRange).toContain('data-testid="date-range"');
    expect(dateRange).toContain('March 2020');
    expect(dateRange).toContain('July 2023');
  });

  it('shows "Present" when end is omitted', async () => {
    const dateRange = await renderToString(DateRange, {
      props: { start: '2022-01', locale: 'en' },
    });

    expect(dateRange).toContain('present');
  });

  it('renders year-only dates', async () => {
    const dateRange = await renderToString(DateRange, {
      props: { start: '2019', end: '2021', locale: 'en' },
    });

    expect(dateRange).toContain('2019');
    expect(dateRange).toContain('2021');
  });

  it('formats dates in Polish for pl locale', async () => {
    const dateRange = await renderToString(DateRange, {
      props: { start: '2021-06', locale: 'pl' },
    });

    expect(dateRange).toContain('czerwiec 2021');
  });
});
