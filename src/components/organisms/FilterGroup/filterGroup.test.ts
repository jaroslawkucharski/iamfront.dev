import { beforeEach, describe, expect, it } from 'vitest';

import { pageLoad } from '@tests/utils/events';

import '@organisms/FilterGroup/filterGroup';

const countForms = JSON.stringify({ one: '{count} project', other: '{count} projects' });

const buildFilterGroup = (initialSearch = '') => {
  document.body.innerHTML = `
    <div
      data-filter-group
      data-controls="project-list"
      data-chips-param="skills"
      data-count-forms='${countForms}'
      data-shown="{count}"
    >
      <div class="filter-group__chips">
        <div class="filter-group__search">
          <input data-chips-search type="text" />
        </div>
        <button data-chip="react" aria-pressed="false">React</button>
        <button data-chip="vue" aria-pressed="false">Vue</button>
        <button data-chip="typescript" aria-pressed="false">TypeScript</button>
        <span data-chips-empty hidden>No chips found</span>
        <button data-filter-clear hidden>Clear</button>
      </div>
      <span data-filter-status></span>
      <div data-filter-empty hidden>No results</div>
    </div>
    <ul id="project-list">
      <li data-skills="react,typescript">Project A</li>
      <li data-skills="vue">Project B</li>
      <li data-skills="react">Project C</li>
    </ul>
  `;
  document.documentElement.lang = 'en';
};

const chip = (name: string) => document.querySelector<HTMLButtonElement>(`[data-chip="${name}"]`)!;
const item = (index: number) => document.querySelectorAll<HTMLElement>('[data-skills]')[index]!;
const search = () => document.querySelector<HTMLInputElement>('[data-chips-search]')!;
const clearBtn = () => document.querySelector<HTMLButtonElement>('[data-filter-clear]')!;
const noMatch = () => document.querySelector<HTMLElement>('[data-chips-empty]')!;
const empty = () => document.querySelector<HTMLElement>('[data-filter-empty]')!;

describe('filterGroup script', () => {
  beforeEach(() => {
    history.replaceState(null, '', '/');
    buildFilterGroup();
    pageLoad();
  });

  it('shows all projects initially', () => {
    expect(item(0).hidden).toBe(false);
    expect(item(1).hidden).toBe(false);
    expect(item(2).hidden).toBe(false);
  });

  it('filters projects when a chip is selected', () => {
    chip('react').click();

    expect(item(0).hidden).toBe(false);
    expect(item(1).hidden).toBe(true);
    expect(item(2).hidden).toBe(false);
  });

  it('marks chip as pressed when selected', () => {
    chip('vue').click();

    expect(chip('vue').getAttribute('aria-pressed')).toBe('true');
  });

  it('shows clear button when a chip is selected', () => {
    chip('react').click();

    expect(clearBtn().hidden).toBe(false);
  });

  it('filters by multiple chips (OR logic)', () => {
    chip('react').click();

    const vueChip = document.querySelector<HTMLButtonElement>('[data-chip="vue"]')!;

    vueChip.click();

    expect(item(0).hidden).toBe(false);
    expect(item(1).hidden).toBe(false);
    expect(item(2).hidden).toBe(false);
  });

  it('deselects chip on second click', () => {
    chip('react').click();

    document.querySelector<HTMLButtonElement>('[data-chip="react"]')!.click();

    expect(document.querySelector<HTMLButtonElement>('[data-chip="react"]')!.getAttribute('aria-pressed')).toBe('false');
    expect(item(1).hidden).toBe(false);
  });

  it('clears all filters when clear button is clicked', () => {
    chip('vue').click();
    clearBtn().click();

    expect(item(0).hidden).toBe(false);
    expect(item(1).hidden).toBe(false);
    expect(chip('vue').getAttribute('aria-pressed')).toBe('false');
    expect(clearBtn().hidden).toBe(true);
  });

  it('shows empty state when no projects match', () => {
    document.querySelectorAll<HTMLElement>('[data-skills]').forEach((el) => {
      el.dataset.skills = 'angular';
    });

    chip('react').click();

    expect(empty().hidden).toBe(false);
  });

  it('filters chips by search query', () => {
    search().value = 'rea';
    search().dispatchEvent(new Event('input'));

    expect(chip('react').hidden).toBe(false);
    expect(chip('vue').hidden).toBe(true);
    expect(chip('typescript').hidden).toBe(true);
  });

  it('shows no-match message when search finds nothing', () => {
    search().value = 'angular';
    search().dispatchEvent(new Event('input'));

    expect(noMatch().hidden).toBe(false);
  });

  it('hides no-match message when search is cleared', () => {
    search().value = 'angular';
    search().dispatchEvent(new Event('input'));
    search().value = '';
    search().dispatchEvent(new Event('input'));

    expect(noMatch().hidden).toBe(true);
  });

  it('selects first matching chip on Enter', () => {
    search().value = 'rea';
    search().dispatchEvent(new Event('input'));
    search().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

    expect(chip('react').getAttribute('aria-pressed')).toBe('true');
  });
});
